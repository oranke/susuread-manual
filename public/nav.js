// 목차 표시만 돕는다. 이 파일이 없어도 목차와 본문은 모두 보인다.
(() => {
  const side = document.querySelector('.side');
  const nav = document.getElementById('nav');
  const button = document.querySelector('.toggle');
  document.documentElement.classList.add('js');
  button.hidden = false;

  const fold = open => {
    side.classList.toggle('unfolded', open);
    button.setAttribute('aria-expanded', open);
  };
  button.addEventListener('click', () => fold(!side.classList.contains('unfolded')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) fold(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && side.classList.contains('unfolded')) { fold(false); button.focus(); }
  });

  const items = [...nav.querySelectorAll('a[href^="#"]')].map(a => {
    const target = document.getElementById(a.hash.slice(1));
    // 장은 section 이 아니라 제목의 위치로 잰다
    return { a, mark: target.matches('section') ? target.querySelector('h2') : target };
  });
  let now;
  const update = () => {
    const line = (innerWidth < 960 ? 84 : 24) + 48;
    let next = null;
    for (const item of items) if (item.mark.getBoundingClientRect().top <= line) next = item;
    // 맨 끝의 짧은 항목들은 위까지 올라오지 못한다 — 방금 누른 항목이 보이면 그것, 아니면 마지막 항목
    if (items.length && scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
      const asked = items.find(i => i.a.hash === location.hash);
      const top = asked?.mark.getBoundingClientRect().top;
      next = top >= 0 && top < innerHeight ? asked : items.at(-1);
    }
    if (next === now) return;
    now?.a.classList.remove('here');
    now?.a.removeAttribute('aria-current');
    now = next;
    const chapter = now?.a.closest('#nav > ul > li');
    nav.querySelectorAll('li.open').forEach(li => li !== chapter && li.classList.remove('open'));
    if (!now) return;
    chapter.classList.add('open');
    now.a.classList.add('here');
    now.a.setAttribute('aria-current', 'true');
    if (innerWidth >= 960) {
      const a = now.a.getBoundingClientRect();
      if (a.top < 80 || a.bottom > innerHeight - 24) side.scrollTop += a.top - innerHeight / 2;
    }
  };
  // 언어를 바꿔도 보던 절에서 이어 본다. 두 언어의 id 는 같다
  const lang = document.querySelector('.lang');
  lang?.addEventListener('click', () => { lang.hash = now && !now.mark.matches('h1') ? now.a.hash : ''; });
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  addEventListener('hashchange', update);
  update();
})();
