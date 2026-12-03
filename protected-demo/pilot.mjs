import snapshot from './pilot-snapshot.json' with {type: 'json'};

const repo = 'https://github.com/Gkskunk/wao-platform';
const api = 'https://api.github.com/repos/Gkskunk/wao-platform/issues?state=all&sort=created&direction=asc&per_page=30';
const numbers = snapshot.issues.map(issue => issue.number);
const escapes = {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'};
export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => escapes[char]);

// Use only the nine public issues filed for the First WAO pilot. Never forward a caller's headers.
export async function readPilot(requestIssues = (url, init) => fetch(url, init)) {
  let fallbackReason = 'source_unreachable';
  try {
    const response = await requestIssues(api, {
      headers:{'User-Agent':'Evervolve-First-WAO', Accept:'application/vnd.github+json'},
      redirect:'manual', signal:AbortSignal.timeout(5000), cf:{cacheEverything:true, cacheTtlByStatus:{'200-299':300,'400-599':0}},
    });
    if (!response.ok) {
      fallbackReason = 'github_http_' + response.status;
      throw new Error('GitHub unavailable');
    }
    fallbackReason = 'incomplete_source';
    const rows = await response.json();
    const issues = numbers.map(number => {
      const row = rows.find(candidate => candidate.number === number);
      if (!row || row.pull_request || row.html_url !== repo + '/issues/' + number ||
          !['open','closed'].includes(row.state) || typeof row.title !== 'string' ||
          !row.title.trim() || !Number.isFinite(Date.parse(row.updated_at))) throw new Error('Issue unavailable');
      return {number, title:row.title, state:row.state, updated_at:row.updated_at};
    });
    return {source:repo, retrieval:'github', checkedAt:new Date().toISOString(), issues};
  } catch {
    return {source:repo, retrieval:'release_snapshot', fallbackReason, ...snapshot};
  }
}

const formatTime = timestamp => escapeHtml(timestamp.slice(0,19).replace('T',' ') + ' UTC');

export function pilotPage(data, filter) {
  const tabs = ['all','open','closed'].map(state => {
    const count = data.issues.filter(issue => state === 'all' || issue.state === state).length;
    return '<a ' + (state === filter ? 'aria-current="page" ' : '') + 'href="/pilot?state=' + state + '">' +
      state[0].toUpperCase() + state.slice(1) + ' (' + count + ')</a>';
  }).join(' ');
  const list = data.issues.filter(row => filter === 'all' || row.state === filter).map(row =>
    '<li><a href="' + repo + '/issues/' + row.number + '"><span>#' + row.number + '</span> ' +
    escapeHtml(row.title) + '</a><small>' + row.state + ' · Updated ' + formatTime(row.updated_at) + '</small></li>'
  ).join('');
  const attribution = data.retrieval === 'github' ? 'GitHub checked' : 'GitHub lookup unavailable. Showing the release snapshot from';
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>First WAO pilot issues · Evervolve AI</title><meta name="robots" content="noindex,nofollow">
<style>
:root{color-scheme:dark;font:1rem/1.6 Inter,system-ui,sans-serif;color:#e9e7e2;background:#101114}
body{max-width:52rem;margin:auto;padding:clamp(1rem,5vw,3rem)}a{color:#f4cc7e;text-underline-offset:.2em}
h1{font:500 clamp(2.3rem,6vw,4.1rem)/1.08 Georgia,serif;letter-spacing:-.035em;margin:1em 0 .3em}
p{max-width:42rem}small,li span{color:#b4b4b8}small{display:block}nav{display:flex;gap:.65rem;flex-wrap:wrap;margin:1.6rem 0}
nav a{padding:.3rem .8rem;border:1px solid #646468;border-radius:2rem;text-decoration:none}
nav [aria-current]{background:#f4cc7e;color:#161419}ul{list-style:none;padding:0}li{border-top:1px solid #38383d;padding:1rem 0}
li a{font-weight:600}footer{margin-top:2.5rem;border-top:1px solid #38383d;padding-top:1rem}a:focus-visible{outline:3px solid white;outline-offset:3px}
</style><main><a href="/">← Evervolve AI</a><h1>First WAO pilot issues</h1>
<p>These nine issues came from testing the Evervolve workspace on WAO Platform. Open an issue to see the original report and its discussion.</p>
<small>${attribution} ${formatTime(data.checkedAt)}.</small>
<nav aria-label="Filter issues by state">${tabs}</nav>${list ? '<ul>' + list + '</ul>' : '<p>No ' + filter + ' issues in this pilot.</p>'}
<footer><a href="/pilot/issues.json">Issue data (JSON)</a> · <a href="/#network">Explore WAO demos</a></footer></main></html>`;
}
