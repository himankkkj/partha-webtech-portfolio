"""Generates content/assignment.html.  Run:  python make_assignment.py  (then python build.py)"""
from pathlib import Path

EVALS = [
    ("1", "Event feedback form", "Plain HTML, CSS and JavaScript", "eval1/index.html",
     "A two-step page: sign in first, then rate the event. Everything happens on one page; JavaScript decides which part is visible.",
     ["Sign-in rules: the name may only contain letters, and the password needs 5 to 10 characters.",
      "A correct sign-in swaps the form for a home page listing the event schedule.",
      "Feedback on food and internet is accepted only when both questions are answered, then a short summary appears."],
     ["Error text is written into the page rather than shown with <code>alert()</code>, so it still works inside an embedded page.",
      "The feedback check looks for a selected radio button in each group.",
      "New styling: underlined inputs, a bordered card and a clear event list."],
     [("index.html", "eval1/index.html"), ("sihFeedback.js", "eval1/sihFeedback.js"), ("sihFeedback.css", "eval1/sihFeedback.css")]),
    ("2", "Car rental back office", "Express, MySQL and a JSON API", "eval2/index.html",
     "A small rental company keeps its staff and its cars in MySQL. An Express server offers routes to add, change, remove and list them, and the front end talks to those routes with JSON.",
     ["<code>staff</code> and <code>vehicle</code> tables, joined by a foreign key on <code>staff_id</code>.",
      "Adding a car is refused when the staff member it is assigned to does not exist.",
      "Listing cars uses a JOIN so each car shows the name and role of the staff member in charge."],
     ["Node.js and MySQL cannot run on a static host, so pressing Run starts the same routes inside the browser (<code>browser-server.js</code>), with in-memory tables. The log at the bottom of the app prints each request.",
      "Update and delete say so when the vehicle ID does not exist.",
      "Home, admin and listing screens are combined into one app with a menu."],
     [("schema.sql", "eval2/schema.sql"), ("server.js", "eval2/server.js"), ("index.html", "eval2/index.html"),
      ("app.js", "eval2/app.js"), ("browser-server.js", "eval2/browser-server.js")]),
    ("3", "Event registration", "React components and routing", "eval3/app/index.html",
     "A React app for signing up to events. After logging in, the user sees the list of events next to a sign-up form, and after submitting, a page confirming the registration.",
     ["State lives in <code>App</code> (<code>useState</code>) and reaches the pages through props.",
      "React Router decides the screen: <code>/events</code> for the list and form, <code>/registration</code> for the confirmation.",
      "The confirmation route sends the user back to <code>/events</code> if nothing has been submitted yet."],
     ["The <code>EventPage</code> and <code>RegistrationPage</code> components were added, since <code>App</code> imports them.",
      "Uses <code>HashRouter</code> and React 18's <code>createRoot</code>, so it works when hosted as static files.",
      "Shows login errors on the page and fills in the email after logging in; includes a log out button."],
     [("App.jsx", "eval3/src/App.jsx"), ("main.jsx", "eval3/src/main.jsx"),
      ("LoginForm.jsx", "eval3/src/components/LoginForm.jsx"), ("EventList.jsx", "eval3/src/components/EventList.jsx"),
      ("RegistrationForm.jsx", "eval3/src/components/RegistrationForm.jsx"),
      ("RegistrationDetails.jsx", "eval3/src/components/RegistrationDetails.jsx"),
      ("EventPage.jsx", "eval3/src/pages/EventPage.jsx"), ("RegistrationPage.jsx", "eval3/src/pages/RegistrationPage.jsx"),
      ("styles.css", "eval3/src/styles/styles.css")]),
    ("4", "Railway operations", "Roles, bookings and joins", "eval4/index.html",
     "A railway system with two kinds of users. Staff keep train statuses up to date; passengers look up trains, book seats and check their tickets. On start-up the server builds its own database and sample data.",
     ["Three tables (<code>users</code>, <code>trains</code>, <code>tickets</code>), with ENUM columns for roles and statuses and foreign keys on tickets.",
      "Register and log in for both roles; staff can change a train to on-time, delayed or cancelled.",
      "Passengers list trains, book a ticket and see only their own tickets, through a JOIN filtered by user."],
     ["The final <code>console.log</code> now has the backticks its template string needs.",
      "A front end was added with one screen per role. Pressing Run starts the routes inside the browser, and the log prints each request.",
      "Cancelled trains cannot be booked, and each ticket shows whether it is booked or cancelled."],
     [("server.js", "eval4/server.js"), ("index.html", "eval4/index.html"), ("app.js", "eval4/app.js"),
      ("browser-server.js", "eval4/browser-server.js")]),
]


def ul(items):
    return "".join(f"        <li>{s}</li>\n" for s in items)


out = '''<section class="head">
  <div class="shell">
    <p class="kicker">Lab work</p>
    <h1>Assignment</h1>
    <p class="intro">Four lab evaluations from the Web Technologies course, from a single HTML form up to a full system with user roles. Pick a file to read its code, then press Run it to try the program on this page.</p>
    <div class="facts">
      <div><b>01</b><span>HTML, CSS, JS</span></div>
      <div><b>02</b><span>Express and MySQL</span></div>
      <div><b>03</b><span>React</span></div>
      <div><b>04</b><span>Full system</span></div>
    </div>
  </div>
</section>

<main class="shell rows">
'''
for n, title, sub, run, intro, covers, adjusted, files in EVALS:
    items = []
    for i, (name, path) in enumerate(files):
        sel = "true" if i == 0 else "false"
        items.append(f'          <button type="button" aria-selected="{sel}" data-src="assignment/{path}">{name}</button>')
    items = "\n".join(items)
    out += f'''  <section class="row" id="e{n}">
    <header><h2>Evaluation {n}</h2><p>{title}<br>{sub}</p></header>
    <div class="body wide">
      <p class="big">{intro}</p>
      <h3>What it covers</h3>
      <ul class="dash">
{ul(covers)}      </ul>
      <h3>Adjusted for the web</h3>
      <ul class="dash">
{ul(adjusted)}      </ul>
      <h3>Code</h3>
      <div class="codebox">
        <div class="files" aria-label="Files">
{items}
        </div>
        <pre><code>Loading...</code></pre>
      </div>
      <div class="actions">
        <button type="button" class="go" data-run="assignment/{run}">Run it</button>
        <a class="go ghost" href="assignment/{run}" target="_blank" rel="noopener">Open separately</a>
      </div>
      <div class="stage" hidden>
        <iframe title="Evaluation {n} running"></iframe>
      </div>
    </div>
  </section>

'''
out += "</main>\n"

root = Path(__file__).parent
missing = [p for *_, files in EVALS for _, p in files if not (root / "assignment" / p).exists()]
missing += [e[3] for e in EVALS if not (root / "assignment" / e[3]).exists()]
assert not missing, f"missing files: {missing}"
(root / "content" / "assignment.html").write_text(out, encoding="utf-8")
print("wrote content/assignment.html")
