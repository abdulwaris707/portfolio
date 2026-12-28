/**
 * Selected work. To add a project, add an entry here and put
 * desktop.webp (1440x900) and phone.webp (390x844) in public/projects/<id>/.
 */
export const projects = [
  {
    id: 'dukaan',
    name: 'Dukaan Manager',
    kind: 'Shop billing and stock',
    text: 'Billing, stock, customer credit and expenses for a small shop. It works offline, so the counter keeps moving when the internet doesn’t.',
    built: 'React',
    url: 'https://dukaan-manager-one.vercel.app/',
  },
  {
    id: 'nexora',
    name: 'Nexora',
    kind: 'Analytics dashboard',
    text: 'Revenue, customers, products and orders in one dark workspace. Press Ctrl K to search all of it, or change the date range and watch the charts redraw.',
    built: 'JavaScript, Chart.js',
    url: 'https://nexora-wariz777.vercel.app/',
  },
  {
    id: 'brightstar',
    name: 'Bright Star',
    kind: 'School portal',
    text: 'One portal for the office, teachers, students and parents. Attendance, marks, timetables, fee invoices and payroll all live here.',
    built: 'Next.js',
    url: 'https://bright-star-school-portal.vercel.app/',
  },
  {
    id: 'lumora',
    name: 'Lumora',
    kind: 'Fashion store',
    text: 'A clothing shop with the parts shoppers notice when they are missing: product search, a wishlist, and a bag that stays out of the way until it is needed.',
    built: 'HTML, CSS, JavaScript',
    url: 'https://lumora-tau-flax.vercel.app/',
  },
  {
    id: 'wessmaacrm',
    name: 'Wessmaa CRM',
    kind: 'Sales pipeline',
    text: 'Helps sales teams find local businesses on Google Maps, organise them as leads and follow each one through to a sale.',
    built: 'React',
    url: 'https://wessmaa-crm.vercel.app/',
  },
  {
    id: 'velora',
    name: 'Velora',
    kind: 'Personal finance',
    text: 'A money tracker that starts from rupees, not dollars. Log a transaction, set a budget or a savings goal, and see where the month went.',
    built: 'JavaScript, Chart.js',
    url: 'https://velora-wariz777.vercel.app/',
  },
  {
    id: 'worklink',
    name: 'WorkLink',
    kind: 'Service marketplace',
    text: 'Find an electrician, cleaner or tutor, compare prices and reviews, book a time and chat before they arrive.',
    built: 'Next.js',
    url: 'https://work-link-xi.vercel.app/',
  },
  {
    id: 'haven',
    name: 'Haven',
    kind: 'Property marketplace',
    text: 'Homes across Islamabad, Lahore and Karachi, priced in crore. Search by city or sector, save the ones you like, and compare them side by side.',
    built: 'HTML, CSS, JavaScript',
    url: 'https://haven-blush.vercel.app/',
  },
  {
    id: 'deepfeel',
    name: 'DeepFeel',
    kind: 'Perfume store',
    text: 'A fragrance shop that sells by mood. Pick woody, fresh or warm and it suggests a scent to match.',
    built: 'HTML, CSS, JavaScript',
    url: 'https://deep-feel.vercel.app/',
  },
  {
    id: 'diyar',
    name: 'Diyar',
    kind: 'Furniture showroom',
    text: 'An online showroom for solid timber furniture. Big photographs, quiet type, and a catalogue you can order from.',
    built: 'React',
    url: 'https://diyar-q4xh.vercel.app/',
  },
  {
    id: 'masterclass',
    name: 'Masterclass',
    kind: 'Landing page',
    text: 'A single page for WESSMAA’s LinkedIn course, with two clear choices: join now or download the e-book.',
    built: 'HTML, CSS, JavaScript',
    url: 'https://wessmaa-link.vercel.app/',
  },
];

/** Quick links above the pages, so nobody has to scroll through all of them. */
export function renderIndex(list, container) {
  list.innerHTML = projects.map((p) => `<li><button type="button">${p.name}</button></li>`).join('');
  list.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    const i = [...list.children].indexOf(li);
    // Pages are sticky, so add up their heights instead of asking where they are now.
    const above = [...container.children].slice(0, i).reduce((sum, s) => sum + s.offsetHeight, 0);
    window.scrollTo({ top: container.getBoundingClientRect().top + window.scrollY + above });
    container.children[i].querySelector('.btn').focus({ preventScroll: true });
  });
}

export function renderProjects(container) {
  container.innerHTML = projects
    .map(
      (p) => `
    <article class="sheet sheet--${p.id}" aria-labelledby="p-${p.id}">
      <div class="sheet-page">
        <div class="sheet-text">
          <p class="sheet-kind">${p.kind}</p>
          <h3 class="sheet-name" id="p-${p.id}">${p.name}</h3>
          <p class="sheet-desc">${p.text}</p>
          <p class="sheet-built">Built with ${p.built}</p>
          <a class="btn btn--sheet" href="${p.url}" target="_blank" rel="noopener">Open ${p.name}</a>
        </div>
        <a class="sheet-shots" href="${p.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
          <img class="shot-desktop" src="/projects/${p.id}/desktop.webp" width="1800" height="1125" alt="" loading="lazy" decoding="async">
          <img class="shot-phone" src="/projects/${p.id}/phone.webp" width="585" height="1266" alt="" loading="lazy" decoding="async">
        </a>
      </div>
    </article>`
    )
    .join('');
}
