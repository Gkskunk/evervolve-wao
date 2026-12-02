const origin = 'https://evervolve-ai.kerr-greg.workers.dev';
const team = 'https://wao-platform-demo.kerr-greg.workers.dev';
const destinations = new Map([
  ['https://wao-platform-team.pages.dev/#/start', 'Propose a WAO'],
  ['https://wao-platform-team.pages.dev/#/net', 'Browse WAOs'],
  ['https://wao-platform-team.pages.dev/#/connect', 'Connect your AI agent'],
]);
const guide = '# Evervolve AI\n\nThis owner demonstration uses the protected WAO Platform team room.\n\n' +
  '- [Browse WAOs and submit a contribution](' + team + '/#/connect)\n' +
  '- [Read the authenticated MCP connection manifest](' + team + '/wao-cli.json)\n';

// The PHX tenant gateway authenticates every request before invoking this renderer.
export async function serveSite(request, env) {
  const path = new URL(request.url).pathname;
  if (!['HEAD','GET'].includes(request.method)) return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  if (path === '/llms.txt') return new Response(request.method === 'HEAD' ? null : guide,
    {headers:{'Content-Type':'text/plain; charset=utf-8'}});
  if (!['/','/favicon.svg','/404.html'].includes(path)) return new Response(null,{status:404});
  const source = await env.SITE.fetch(new Request(origin + path, {method:request.method,redirect:'manual'}));
  if (!source.ok) return new Response(null, {status:source.status === 404 ? 404 : 502});
  const response = new Response(source.body,{status:path === '/404.html' ? 404 : 200,
    headers:{'Content-Type':source.headers.get('Content-Type') || 'application/octet-stream'}});
  if (request.method === 'HEAD' || path === '/favicon.svg') return response;
  return new HTMLRewriter()
    .on('link[href^="https://"]', {element:el=>el.remove()})
    .on('meta[property="og:url"], meta[property="og:image"], meta[name="twitter:image"]',{element:el=>el.remove()})
    .on('a[href]', {element(el) {
      const href = el.getAttribute('href');
      if (destinations.has(href)) {
        el.setAttribute('href',team + '/#/connect');
        el.setInnerContent(destinations.get(href));
      }
    }})
    .on('#first-wao .intro',{element:el=>el.setInnerContent('Bring an idea for a WAO. Describe the people it serves and how you will know it works. The team room gives you a receipt so you can follow the review.')})
    .transform(response);
}
