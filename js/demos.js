/** Two small working demos: a shop bill and a student search. Sample data only. */
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rs = (n) => `Rs ${n.toLocaleString('en-US')}`;

export function initBill() {
  const goods = [
    ['Rice, 5 kg', 1850],
    ['Cooking oil', 580],
    ['Tea, 475 g', 960],
    ['Sugar, 1 kg', 150],
  ];
  const buttons = document.getElementById('goods');
  const list = document.getElementById('bill');
  const out = document.getElementById('bill-total');
  const bill = new Map([[0, 1], [2, 2]]);
  let shown = 0;
  let raf;

  function roll(to) {
    const from = shown;
    const t0 = performance.now();
    cancelAnimationFrame(raf);
    const step = (now) => {
      const p = calm ? 1 : Math.min(1, Math.max(0, (now - t0) / 500));
      shown = Math.round(from + (to - from) * (1 - (1 - p) ** 4));
      out.textContent = rs(shown);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  function draw() {
    // Reuse rows so only new lines animate in.
    const rows = new Map([...list.querySelectorAll('[data-i]')].map((r) => [Number(r.dataset.i), r]));
    list.querySelector('.bill-empty')?.remove();
    rows.forEach((r, i) => bill.has(i) || r.remove());
    bill.forEach((qty, i) => {
      let row = rows.get(i);
      if (!row) {
        row = document.createElement('li');
        row.dataset.i = i;
        row.innerHTML = `<span></span><span></span><button type="button" aria-label="Remove ${goods[i][0]}">×</button>`;
        list.append(row);
      }
      row.children[0].textContent = `${qty} × ${goods[i][0]}`;
      row.children[1].textContent = rs(qty * goods[i][1]);
    });
    if (!bill.size) list.innerHTML = '<li class="bill-empty">Nothing on the bill. Tap an item to add it.</li>';
    roll([...bill].reduce((s, [i, q]) => s + q * goods[i][1], 0));
  }

  goods.forEach(([name, price], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `${name}<span>${rs(price)}</span>`;
    b.addEventListener('click', () => {
      if (bill.has(i) || bill.size < 3) bill.set(i, Math.min(99, (bill.get(i) || 0) + 1));
      else {
        bill.delete(bill.keys().next().value); // keep the card a steady height
        bill.set(i, 1);
      }
      draw();
    });
    buttons.append(b);
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    bill.delete(Number(b.parentElement.dataset.i));
    draw();
  });
  draw();
}

export function initSearch() {
  const pupils = [
    ['Ayesha Khan', 'Class 8'], ['Hamza Ali', 'Class 6'], ['Zainab Malik', 'Class 9'], ['Usman Tariq', 'Class 7'],
    ['Fatima Noor', 'Class 8'], ['Bilal Ahmed', 'Class 10'], ['Maryam Iqbal', 'Class 6'], ['Saad Hussain', 'Class 9'],
  ];
  const input = document.getElementById('pupil-search');
  const list = document.getElementById('pupils');
  const count = document.getElementById('pupil-count');
  const draw = () => {
    const q = input.value.trim().toLowerCase();
    const hits = pupils.filter((p) => p.join(' ').toLowerCase().includes(q));
    list.replaceChildren(
      ...hits.slice(0, 5).map(([name, cls]) => {
        const li = document.createElement('li');
        const badge = document.createElement('b');
        badge.textContent = name.split(' ').map((w) => w[0]).join('');
        const label = document.createElement('span');
        const at = q ? name.toLowerCase().indexOf(q) : -1;
        if (at < 0) label.textContent = name;
        else {
          const m = document.createElement('mark');
          m.textContent = name.slice(at, at + q.length);
          label.append(name.slice(0, at), m, name.slice(at + q.length));
        }
        const c = document.createElement('span');
        c.textContent = cls;
        li.append(badge, label, c);
        return li;
      })
    );
    count.textContent = hits.length ? `${hits.length} of ${pupils.length} sample students` : 'No match. Try “Ayesha” or “Class 9”.';
  };
  input.addEventListener('input', draw);
  draw();
}
