// Frontend: sends JSON to the Express routes and shows the replies.
async function post(url, data) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

// Admin forms: each one posts its fields to the route in data-url
document.querySelectorAll('form[data-url]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const reply = await post(form.dataset.url, data);
    const msg = form.querySelector('.msg');
    const failed = reply.error || /No /.test(reply.message);
    msg.textContent = reply.message || reply.error;
    msg.className = 'msg ' + (failed ? 'err' : 'ok');
    if (!failed) form.reset();
  });
});

// Display page: POST /getCars and fill the table
async function loadCars() {
  const cars = await post('/getCars', {});
  document.getElementById('cars').innerHTML = cars.map((c) => `
    <tr>
      <td>${c.vehicle_id}</td>
      <td>${escape(c.vehicle_type)}</td>
      <td>Rs ${c.price}</td>
      <td><span class="badge ${c.availability ? 'yes' : 'no'}">${c.availability ? 'Yes' : 'No'}</span></td>
      <td>${escape(c.staff_name)}</td>
      <td>${escape(c.staff_role)}</td>
    </tr>`).join('');
  const free = cars.filter((c) => c.availability).length;
  document.getElementById('stats').textContent = `${cars.length} cars in the fleet, ${free} available right now.`;
}

function escape(s) {
  return String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
}

// Simple routing: #/ -> home, #/admin -> admin, #/display -> display
function route() {
  const page = { '#/admin': 'admin', '#/display': 'display' }[location.hash] || 'home';
  ['home', 'admin', 'display'].forEach((id) => document.getElementById(id).classList.toggle('hidden', id !== page));
  document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('on', a.dataset.page === page));
  if (page !== 'admin') loadCars();
}
window.addEventListener('hashchange', route);
route();
