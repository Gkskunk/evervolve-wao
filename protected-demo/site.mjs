import { escapeHtml, pilotPage, readPilot } from './pilot.mjs';

const origin = 'https://evervolve-ai.kerr-greg.workers.dev';
const team = 'https://wao-platform-demo.kerr-greg.workers.dev';
const destinations = new Map([
  ['https://wao-platform-team.pages.dev/#/start', [team + '/#/connect', 'Propose a WAO']],
  ['https://wao-platform-team.pages.dev/#/net', ['/#network', 'Browse WAO demos']],
  ['https://wao-platform-team.pages.dev/#/connect', [team + '/#/connect', 'Connect your AI agent']],
]);
const guide = '# Evervolve AI\n\nThis owner demonstration uses the protected WAO Platform team room.\n\n' +
  '- [Read the First WAO pilot issues](/pilot/issues.json)\n' +
  '- [Browse WAOs and submit a contribution](' + team + '/#/connect)\n' +
  '- [Read the authenticated MCP connection manifest](' + team + '/wao-cli.json)\n';

function releasedProjects(projects) {
  return projects.filter(p => p.demoSurface && p.demoVerifiedAt && /^[0-9a-f]{40}$/.test(p.releaseCommit) &&
    /^[a-z0-9-]+-demo\.kerr-greg\.workers\.dev$/.test(p.demoHost));
}

const demoNames = {
  'wao-platform':'WAO Platform', 'evervolve-wao':'Evervolve AI', 'evervolve-pathways-hollywood':'Hollywood Pathways',
  'custom-agency-swarms':'Custom Agency Swarms', 'telcoin-builder-wao':'Telcoin Builder', 'arcs-la-wao':'ARCS LA Story Studio', 'cahoots-wao':'Cahoots WAO',
};

function releaseCard(project) {
  const here = project.slug === 'evervolve-wao';
  const url = here ? '/pilot' : 'https://' + project.demoHost + '/';
  return '<article class="card"><h3><a href="' + url + '">' + escapeHtml(demoNames[project.slug] || project.name) +
    '</a></h3><p>' + escapeHtml(here ? 'First WAO pilot issues' : project.demoSurface) + '</p></article>';
}

// The PHX tenant gateway authenticates every request before invoking this renderer.
export async function serveSite(request, env, projects = []) {
  const url = new URL(request.url);
  const path = url.pathname;
  if (!['HEAD','GET'].includes(request.method)) return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  if (path === '/pilot' || path === '/pilot/issues.json') {
    const json = path.endsWith('.json');
    const state = url.searchParams.get('state') || 'all';
    if (!['all','open','closed'].includes(state)) return new Response(null,{status:400});
    const headers = {'Content-Type': json ? 'application/json; charset=utf-8' : 'text/html; charset=utf-8'};
    if (request.method === 'HEAD') return new Response(null,{headers});
    const data = await readPilot();
    if (json) {
      const issues = data.issues.filter(issue => state === 'all' || issue.state === state);
      return Response.json({...data, issues}, {headers});
    }
    return new Response(pilotPage(data,state),{headers});
  }
  if (path === '/llms.txt') return new Response(request.method === 'HEAD' ? null : guide,
    {headers:{'Content-Type':'text/plain; charset=utf-8'}});
  if (!['/','/favicon.svg','/404.html'].includes(path)) return new Response(null,{status:404});
  const source = await env.SITE.fetch(new Request(origin + path, {method:request.method,redirect:'manual'}));
  if (!source.ok) return new Response(null, {status:source.status === 404 ? 404 : 502});
  const response = new Response(source.body,{status:path === '/404.html' ? 404 : 200,
    headers:{'Content-Type':source.headers.get('Content-Type') || 'application/octet-stream'}});
  if (request.method === 'HEAD' || path === '/favicon.svg') return response;
  let releases = [];
  if (path === '/') {
    try {
      releases = releasedProjects(typeof projects === 'function' ? await projects() : projects);
    } catch {
      // The pilot and original landing page remain available during a directory outage.
      releases = null;
    }
  }
  const directoryLink = '<a href="https://wao-demo.kerr-greg.workers.dev/">Open the protected WAO directory</a>';
  return new HTMLRewriter()
    .on('link[href^="https://"]', {element:el=>el.remove()})
    .on('meta[property="og:url"], meta[property="og:image"], meta[name="twitter:image"]',{element:el=>el.remove()})
    .on('.marquee, script[type="application/ld+json"]',{element:el=>el.remove()})
    .on('.stats',{element:el=>el.setInnerContent((releases ? '<li>Verified demo releases<b>' + releases.length + '</b></li>' : '') +
      '<li><a href="/pilot">First WAO pilot issues</a></li>',{html:true})})
    .on('#network-title',{element:el=>el.setInnerContent('Explore the WAO demos')})
    .on('#network .intro',{element:el=>el.setInnerContent('Each project opens its own protected demonstration.')})
    .on('#network .grid',{element:el=>el.setInnerContent(releases ? releases.map(releaseCard).join('') : directoryLink,{html:true})})
    .on('a[href]', {element(el) {
      const href = el.getAttribute('href');
      if (destinations.has(href)) {
        const [target, label] = destinations.get(href);
        el.setAttribute('href',target);
        el.setInnerContent(label);
      }
    }})
    .on('#first-wao .intro',{element:el=>el.setInnerContent('Bring an idea for a WAO. Describe the people it serves and how you will know it works. The team room gives you a receipt so you can follow the review.')})
    .transform(response);
}
