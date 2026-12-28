(() => {
  const base = document.currentScript.src;
  const logo = new URL('assets/tdb-white-logo.svg', base);
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('widget.css', base);
  const site = 'https://www.thedawoodibohras.com/';

  const topics = [
    ['Faith & heritage', '۞', [['Who are the Dawoodi Bohras?', 'about-the-bohras/'], ['What is Ashara Mubaraka?', 'about-the-bohras/ashara-mubaraka/'], ['Tell me about the heritage', 'about-the-bohras/heritage/']]],
    ['Culture & traditions', '✵', [['What is Bohra cuisine like?', 'cuisine/'], ['What is the traditional dress?', 'dress/'], ['Which language is spoken?', 'language/']]],
    ['Project Rise', '❦', [['What is Project Rise?', 'project-rise/'], ['Latest Project Rise stories', 'category/project-rise/']]]
  ];
  const all = topics.flatMap(t => t[2]);
  const root = document.createElement('div');
  root.id = 'tdb-chat';
  root.innerHTML = `
    <button class="fab" aria-label="Open chat" aria-expanded="false"></button>
    <section class="panel" aria-label="Chat" hidden>
      <header>
        <img src="${logo}" alt="">
        <button data-act="new" aria-label="New chat">+</button>
        <button data-act="size" aria-label="Expand or shrink">⤢</button>
        <button data-act="close" aria-label="Close chat">×</button>
      </header>
      <div class="body" aria-live="polite">
        <div class="home">
          <h2>Salaam.<br>Which chapter shall we open?</h2>
          <p>Contents</p>
          <div class="doors">${topics.map((t, i) => `<button data-topic="${i}" aria-pressed="false"><b>${t[1]}</b>${t[0]}</button>`).join('')}</div>
          <div class="subs"></div>
        </div>
        <div class="log"></div>
      </div>
      <form>
        <input placeholder="Ask a question" aria-label="Your question" autocomplete="off">
        <button aria-label="Send" disabled>↑</button>
      </form>
    </section>`;

  const $ = s => root.querySelector(s);
  const panel = $('.panel'), body = $('.body'), log = $('.log'), home = $('.home'), subs = $('.subs');
  const fab = $('.fab'), input = $('input'), sendBtn = $('form button');

  const toggle = open => {
    panel.hidden = !open;
    fab.hidden = open;
    fab.setAttribute('aria-expanded', open);
    if (open) input.focus(); else fab.focus();
  };
  const bubble = (cls, text) => {
    const el = document.createElement('div');
    el.className = cls;
    el.textContent = text;
    log.append(el);
    body.scrollTop = body.scrollHeight;
    return el;
  };
  const send = text => {
    text = text.trim();
    if (!text) return;
    if (panel.hidden) toggle(true);
    home.hidden = true;
    bubble('me', text);
    const wait = bubble('typing', '');
    wait.innerHTML = '<i></i><i></i><i></i>';
    setTimeout(() => {
      if (!wait.isConnected) return; // chat was reset
      wait.remove();
      // Demo reply: connect your backend here
      const reply = bubble('bot', 'Live replies are off in this preview.');
      const match = all.find(q => q[0] === text);
      const link = document.createElement('a');
      link.href = site + (match ? match[1] : '');
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Read more on the website';
      reply.append(link);
      body.scrollTop = body.scrollHeight;
    }, 800);
  };

  input.oninput = () => sendBtn.disabled = !input.value.trim();
  $('form').onsubmit = e => { e.preventDefault(); send(input.value); input.value = ''; sendBtn.disabled = true; };
  fab.onclick = () => toggle(true);
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-q], [data-topic], [data-act], [data-open]');
    if (!b) return;
    const { q, topic, act } = b.dataset;
    if (q) send(q);
    else if (topic) {
      root.querySelectorAll('[data-topic]').forEach(d => d.setAttribute('aria-pressed', d === b));
      subs.innerHTML = topics[topic][2].map(x => `<button data-q="${x[0]}">${x[0]}</button>`).join('');
      subs.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    else if (act === 'new') { log.innerHTML = ''; subs.innerHTML = ''; home.hidden = false; body.scrollTop = 0; }
    else if (act === 'size') panel.classList.toggle('big');
    else if (act === 'close') toggle(false);
    else toggle(true);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) toggle(false); });

  css.onload = () => document.body.append(root);
  document.head.append(css);
})();