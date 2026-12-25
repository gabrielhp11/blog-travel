// Countries are ISO 3166-1 alpha-2 codes. Coverage is limited to the seller's
// published list for the linked offer. A missing country means unverified.
const eu = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ');
const europe = [...eu, 'GB','CH','NO','IS','LI','AL','AD','BA','BY','MD','MC','ME','MK','RS','SM','UA','VA','XK','RU'];
const advanced = 'US GB IE'.split(' ');
const hero = 'AT BE BG HR CY DK EE CZ FI FR DE GR HU IS IE IT LV LT LI LU MT NL NO PL PT RO SK SI SE CH'.split(' ');
const records = {};
function add(slugs, countries, source, scope) {
  for (const slug of slugs.split(' ')) records[slug] = {countries, source, scope};
}

add('stud-performance', ['US'], 'https://studperformance.com/d/', 'US shipping reported; other destinations unverified');
add('neurozoom', ['US'], 'https://getneurozoom.cc/help/shipping.php', 'US shipping stated; other destinations unverified');
add('manjuba-caps', ['US'], 'https://www.manjubadrops.com/edcaps-dtc', 'US shipping stated; other destinations unverified');
add('vigosurge', ['US'], 'https://getvigosurge.cc/help/shipping.php', 'US shipping stated; other destinations unverified');
add('neurofortis-pro', ['US'], 'https://getneurofortis.com/', 'US shipping stated; other destinations unverified');

// The individual shipping tables explicitly list the US, UK and Ireland.
for (const [slug, domain] of [
  ['digestistart','digestistart24.com'], ['primebiome','primebiome24.com'],
  ['femicore','femicore24.com'], ['menovelle','menovelle24.com'],
  ['nervogen-pro-v2','thenervogen24.com'], ['denticore-v2','denticore24.com'],
  ['vertigenics-v2','getmyvertigenics24.com'], ['synaptigen-v2','synaptigen24.com'],
  ['oxydental','oxydental24.com']
]) add(slug, advanced, 'https://' + domain + '/help/shipping.php', 'US, UK, Ireland');
add('thyrafemme-balance', advanced, 'https://getthyrafemme.cc/help/shipping.php', 'US, UK, Ireland');

// The manufacturer's geographic targeting policy lists these destinations.
add('advanced-prostate-formula advanced-muscle-plus advanced-joint-support advanced-vision-formula advanced-mitochondrial-formula circo2 advanced-amino-formula advanced-memory-formula glp-1-plus integrative-digestive-formula curcumitol-q pep-tonic brainamp',
  advanced, 'https://www.advancedbionutritionals.com/affiliate/program.htm', 'US, UK, Ireland');

add('herosana-caliber', hero, 'https://herosana.com/herosana-affiliate-page-ds24', 'Seller-listed European countries');
add('glucosana', [...eu,'CH'], 'https://myglucosana.com/glucosana-dtc-bb-fe', 'EU, Switzerland');
add('slimsana', [...eu,'CH'], 'https://myslimsana.com/slimsana-pdp-fe', 'EU, Switzerland');
add('qbx-chlorella qbx-kraeuteressenz', ['DE'], 'https://qbiohack.com/policies/shipping-policy', 'Germany');

// These policies mention US delivery. International destinations are not inferred.
add('selfplus-age-plus', ['US'], 'https://selfplus-care.com/shipping-policy', 'US only');
add('pineal-guardian-v2', ['US'], 'https://pinealguardianvip.com/ds/shipping.php', 'US; other destinations unverified');
add('pineal-xt-v2', ['US'], 'https://pxt.pinealxt.com/shipping.html', 'US; other destinations unverified');
add('rhythmone', ['US'], 'https://rhythmoneprotocol.com/ds/shippingvip.php', 'US; other destinations unverified');
add('eznaturals-moringa', ['US'], 'https://eznaturals.co/shipping-policy/', 'US; other destinations unverified');
add('elixolve-sleep-strips', ['US'], 'https://elixolve.com/shop/sleep-strips', 'US; other destinations unverified');

// Digital subscriptions are access, not physical delivery. Exclude countries
// the provider explicitly restricts and retain country-specific terms.
const digital = ['US', ...eu, 'GB','CH','NO','IS','LI','AL','AD','BA','MD','MC','ME','MK','RS','SM','UA','VA','XK'];
add('skillshare', digital, 'https://help.skillshare.com/hc/en-us/articles/49052822164237-Where-is-Skillshare-available', 'Digital access');
add('coursera-plus', digital, 'https://www.coursera.support/s/article/learner-000001475?language=en_US', 'Digital access; content and checkout may vary');
add('canva-pro', digital, 'https://www.canva.com/help/payment-options/', 'Digital access; plans and payments may vary');

module.exports = {eu, europe, records};
