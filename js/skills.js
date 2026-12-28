/**
 * Skills, each tied to where it was used. `in` lists project ids from projects.js.
 * Only list a project under a skill if its code really uses it.
 */
import { projects, jumpTo } from './projects.js';

const groups = [
  ['Front end', [
    ['React', 'What I use most, at work and in my own projects.', ['dukaan', 'diyar', 'worklink']],
    ['Next.js', 'For sites that need to load fast and show up on Google.', ['wessmaa', 'worklink', 'brightstar']],
    ['TypeScript', 'Catches mistakes before your customers do.', ['worklink', 'diyar']],
    ['JavaScript', 'Whole apps without a framework, when one isn’t needed.', ['nexora', 'haven', 'deepfeel']],
    ['Tailwind CSS', 'Consistent screens on every device, built quickly.', ['dukaan', 'worklink', 'diyar']],
    ['Chart.js', 'Turns raw numbers into charts people can read.', ['nexora', 'velora']],
  ]],
  ['Back end', [
    ['Node.js', 'Runs the server behind Diyar: accounts, orders and image uploads.', ['diyar']],
    ['Express', 'Clean APIs that connect the screens to the data.', ['diyar']],
    ['Live chat', 'Messages in WorkLink arrive the moment they’re sent.', ['worklink']],
    ['Secure login', 'Hashed passwords and signed sessions, so accounts stay private.', ['worklink', 'diyar']],
  ]],
  ['Data', [
    ['PostgreSQL', 'Keeps WorkLink’s workers, bookings and messages in order.', ['worklink']],
    ['MySQL', 'Database design and queries, first used in an online store project.', []],
    ['Supabase', 'A database with login and storage included, for getting live sooner.', []],
    ['Offline apps', 'Dukaan Manager keeps billing when the internet drops.', ['dukaan']],
  ]],
  ['Mobile and design', [
    ['React Native', 'Phone apps at QA Sonic, and Legal Advisor, an app I designed and built myself.', []],
    ['Figma', 'You see and click through the design before I write any code.', []],
  ]],
];

export function initSkills() {
  const list = document.getElementById('skill-groups');
  const card = document.getElementById('skill-card');
  const shots = card.querySelector('.proof-shots');
  const text = card.querySelector('.proof-text');
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  let current;

  function show(button, name, note, ids) {
    if (current === button) return;
    current?.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    current = button;
    shots.innerHTML = ids.length
      ? ids.map((id, i) => `<img src="/projects/${id}/desktop-small.webp" width="800" height="500" alt="" style="--i:${i};--n:${ids.length}">`).join('')
      : `<span class="proof-word">${name}</span>`;
    text.innerHTML = `<p class="proof-note">${note}</p>${
      ids.length ? `<p class="proof-links"><span>Used in</span>${ids.map((id) => `<button type="button" data-id="${id}">${byId[id].name}</button>`).join('')}</p>` : ''
    }`;
  }

  groups.forEach(([title, skills]) => {
    const group = document.createElement('div');
    group.className = 'skill-group';
    group.innerHTML = `<h3>${title}</h3>`;
    const row = document.createElement('div');
    row.className = 'skill-row';
    skills.forEach(([name, note, ids]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      b.setAttribute('aria-pressed', 'false');
      const pick = () => show(b, name, note, ids);
      b.addEventListener('click', pick);
      b.addEventListener('focus', pick);
      b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && pick());
      row.append(b);
    });
    group.append(row);
    list.append(group);
  });
  const [name, note, ids] = groups[0][1][0];
  show(list.querySelector('button'), name, note, ids);
  text.addEventListener('click', (e) => e.target.dataset.id && jumpTo(e.target.dataset.id));
}
