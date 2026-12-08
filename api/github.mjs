// Live GitHub numbers for the portfolio (open source pull requests + contribution calendar).
// Vercel caches the response at the edge for 6 hours and serves a stale copy while it refreshes,
// so the site updates itself without redeploying. Set GITHUB_TOKEN in the Vercel project
// settings (any token, no scopes needed) to avoid GitHub's anonymous rate limits.

const USER = 'Mrun25';

const headers = {
  'User-Agent': 'mrunmayee-portfolio',
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})
};

async function gh(url) {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

export default async function handler(req, res) {
  try {
    // 1. every pull request the user opened (up to 300), grouped by repository
    const items = [];
    for (let page = 1; page <= 3; page++) {
      const j = await gh(`https://api.github.com/search/issues?q=author:${USER}+type:pr&per_page=100&page=${page}&sort=created&order=desc`);
      items.push(...j.items);
      if (j.items.length < 100) break;
    }
    const repos = {};
    for (const it of items) {
      const full = it.repository_url.split('/repos/')[1];
      if (full.toLowerCase().startsWith(`${USER.toLowerCase()}/`)) continue; // own repositories do not count as upstream work
      const state = it.pull_request && it.pull_request.merged_at ? 'merged' : it.state === 'open' ? 'open' : 'closed';
      const r = (repos[full] ||= { repo: full, merged: 0, open: 0, closed: 0, latest: null });
      r[state] += 1;
      if (!r.latest || it.created_at > r.latest.at) r.latest = { title: it.title, url: it.html_url, at: it.created_at };
    }
    const list = Object.values(repos);
    const totals = list.reduce((a, r) => ({ merged: a.merged + r.merged, open: a.open + r.open, closed: a.closed + r.closed }), { merged: 0, open: 0, closed: 0 });
    totals.total = totals.merged + totals.open + totals.closed;

    // 2. profile numbers
    const user = await gh(`https://api.github.com/users/${USER}`);

    // 3. contribution calendar (public, no token needed)
    let contributions = [];
    try {
      const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`);
      if (r.ok) contributions = ((await r.json()).contributions || []).map((d) => [d.date, d.count || 0, d.level || 0]);
    } catch { /* the calendar is optional */ }

    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
    res.status(200).json({ updated: new Date().toISOString(), totals, repos: list, publicRepos: user.public_repos, contributions });
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: String(e && e.message || e) });
  }
}
