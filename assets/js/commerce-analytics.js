/* Record only public guide paths and button placement. Never collect search text or checkout URLs. */
(function () {
  if (typeof window === 'undefined') return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  document.addEventListener('click', function (event) {
    const link = event.target.closest && event.target.closest('a[href]');
    if (!link || !/^https?:\/\//i.test(link.getAttribute('href') || '')) return;
    const sponsored = (link.getAttribute('rel') || '').split(/\s+/).includes('sponsored');
    const offerButton = link.matches('.hero a.btn, .buying-next a.btn, .cta-block a.btn');
    if (!sponsored && !offerButton) return;
    const placement = link.closest('.buying-next') ? 'summary' : link.closest('.hero') ? 'hero' : link.closest('.cta-block') ? 'final' : 'body';
    window.va('event', {name: 'Seller click', data: {guide: location.pathname, placement: placement, type: sponsored ? 'affiliate' : 'official'}});
  });
})();
