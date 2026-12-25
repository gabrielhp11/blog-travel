(function () {
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function matchesQuery(text, query) {
    const haystack = normalize(text);
    return normalize(query).trim().split(/\s+/).filter(Boolean).every(word => haystack.includes(word));
  }
  function initialize() {
    const groups = [...document.querySelectorAll('[data-regional-groups] [data-topic]')];
    const form = document.querySelector('.regional-search');
    const input = document.getElementById('regional-query');
    if (!form || !input || !groups.length) return;
    const count = document.querySelector('[data-guide-count]');
    const empty = document.querySelector('[data-search-empty]');
    const links = new Map([...document.querySelectorAll('[data-topic-link]')].map(link => [link.dataset.topicLink, link]));
    const entries = groups.map(group => ({
      group, cards:[...group.querySelectorAll('[data-search]')], link:links.get(group.dataset.topic)
    }));
    function update() {
      let total = 0;
      for (const {group, cards, link} of entries) {
        let visible = 0;
        for (const card of cards) {
          card.hidden = !matchesQuery(card.dataset.search, input.value);
          if (!card.hidden) visible++;
        }
        group.hidden = visible === 0;
        if (link) link.hidden = visible === 0;
        total += visible;
      }
      if (count) count.textContent = total + ' ' + (total === 1 ? count.dataset.countSingular : count.dataset.countLabel);
      if (empty) empty.hidden = total !== 0;
    }
    form.hidden = false;
    form.addEventListener('submit', event => { event.preventDefault(); update(); });
    input.addEventListener('input', update);
    form.querySelector('[data-clear-search]')?.addEventListener('click', () => {
      input.value = '';
      update();
      input.focus();
    });
    update();
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {normalize, matchesQuery};
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize);
  else initialize();
})();
