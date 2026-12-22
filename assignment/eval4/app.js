// Frontend for the Railway Management Portal
let user = null;
const $ = (id) => document.getElementById(id);

async function api(url, method = 'GET', data) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: data ? JSON.stringify(data) : undefined,
  });
  const type = res.headers.get('Content-Type') || '';
  return { ok: res.ok, body: type.includes('json') ? await res.json() : await res.text() };
}

function say(el, text, ok) { el.textContent = text; el.className = 'msg ' + (ok ? 'ok' : 'err'); }
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const badge = (s) => `<span class="badge ${s}">${s}</span>`;

// Login
$('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const r = await api('/login', 'POST', Object.fromEntries(new FormData(e.target)));
  if (!r.ok) return say(e.target.querySelector('.msg'), r.body, false);
  user = r.body;
  e.target.reset();
  show();
});

// Register
$('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const r = await api('/register', 'POST', Object.fromEntries(new FormData(e.target)));
  say(e.target.querySelector('.msg'), r.ok ? r.body + '. You can log in now.' : r.body, r.ok);
  if (r.ok) e.target.reset();
});

$('logout').addEventListener('click', () => { user = null; show(); });

// Show the right screen for the logged-in role
async function show() {
  $('auth').classList.toggle('hidden', !!user);
  $('userbar').classList.toggle('hidden', !user);
  $('staff').classList.toggle('hidden', user?.role !== 'staff');
  $('passenger').classList.toggle('hidden', user?.role !== 'passenger');
  if (!user) return;
  $('who').textContent = `${user.username} (${user.role})`;
  if (user.role === 'staff') loadStaff(); else loadPassenger();
}

// Staff: change a train's status
async function loadStaff() {
  const trains = (await api('/viewTrains')).body;
  $('staffTrains').innerHTML = trains.map((t) => `
    <tr>
      <td>${t.train_id}</td><td>${esc(t.train_name)}</td><td>${esc(t.source)} to ${esc(t.destination)}</td>
      <td>${badge(t.status)}</td>
      <td><select data-id="${t.train_id}">
        ${['on-time', 'delayed', 'cancelled'].map((s) => `<option ${s === t.status ? 'selected' : ''}>${s}</option>`).join('')}
      </select></td>
    </tr>`).join('');
  $('staffTrains').querySelectorAll('select').forEach((sel) => sel.addEventListener('change', async () => {
    const r = await api('/updateTrainStatus', 'POST', { train_id: sel.dataset.id, status: sel.value });
    say($('staffMsg'), r.body, r.ok);
    loadStaff();
  }));
}

// Passenger: list trains, book, and list my tickets
async function loadPassenger() {
  const trains = (await api('/viewTrains')).body;
  $('passengerTrains').innerHTML = trains.map((t) => `
    <tr>
      <td>${esc(t.train_name)}</td><td>${esc(t.source)} to ${esc(t.destination)}</td><td>${badge(t.status)}</td>
      <td><input type="date" id="date-${t.train_id}" ${t.status === 'cancelled' ? 'disabled' : ''}></td>
      <td><button class="small" data-id="${t.train_id}" ${t.status === 'cancelled' ? 'disabled' : ''}>Book</button></td>
    </tr>`).join('');
  $('passengerTrains').querySelectorAll('button').forEach((b) => b.addEventListener('click', async () => {
    const date = $('date-' + b.dataset.id).value;
    if (!date) return say($('bookMsg'), 'Pick a departure date first.', false);
    const r = await api('/bookTicket', 'POST', { user_id: user.id, train_id: b.dataset.id, departure_time: date });
    say($('bookMsg'), r.body, r.ok);
    loadTickets();
  }));
  loadTickets();
}

async function loadTickets() {
  const tickets = (await api('/viewBookedTickets?user_id=' + user.id)).body;
  $('myTickets').innerHTML = tickets.length
    ? tickets.map((t) => `<tr><td>#${t.ticket_id}</td><td>${esc(t.train_name)}</td><td>${esc(t.source)} to ${esc(t.destination)}</td><td>${esc(t.departure_time)}</td><td>${badge(t.status)}</td></tr>`).join('')
    : '<tr><td colspan="5" class="muted">No tickets yet. Pick a date and book a train above.</td></tr>';
}

// Greeting from GET /
api('/').then((r) => { $('welcome').textContent = r.body; });
