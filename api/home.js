const catalog = require('../lib/regional-catalog.json');
const {groupFor, languageFor, render} = require('../lib/regional-page');

module.exports = function home(req, res) {
  const country = String(req.headers['x-vercel-ip-country'] || '').toUpperCase();
  const group = groupFor(country);
  const lang = languageFor(req.headers['accept-language'], country);
  const html = render(catalog, group, {country, lang});
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Vary', 'X-Vercel-IP-Country, Accept-Language');
  res.statusCode = 200;
  res.end(req.method === 'HEAD' ? undefined : html);
};
