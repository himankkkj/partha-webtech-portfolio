// A tiny stand-in for Express that runs inside the browser.
// GitHub Pages cannot run Node.js or MySQL, so the routes from server.js are
// registered here instead, and fetch() calls to them are answered locally.
// Every request is printed to the "Server console" panel.
function createApp() {
  const routes = {};
  const app = {
    get: (path, handler) => { routes['GET ' + path] = handler; },
    post: (path, handler) => { routes['POST ' + path] = handler; },
  };

  const realFetch = window.fetch.bind(window);
  window.fetch = (url, options = {}) => {
    const method = (options.method || 'GET').toUpperCase();
    const [path, query = ''] = String(url).split('?');
    const handler = routes[method + ' ' + path];
    if (!handler) return realFetch(url, options);

    return new Promise((resolve) => {
      const req = {
        body: options.body ? JSON.parse(options.body) : {},
        query: Object.fromEntries(new URLSearchParams(query)),
      };
      let code = 200;
      const finish = (text, type) => {
        log(method, path + (query ? '?' + query : ''), code, text);
        setTimeout(() => resolve(new Response(text, { status: code, headers: { 'Content-Type': type } })), 120);
      };
      const res = {
        status(c) { code = c; return res; },
        json(obj) { finish(JSON.stringify(obj), 'application/json'); },
        send(text) { finish(String(text), 'text/plain'); },
      };
      handler(req, res);
    });
  };
  return app;
}

function log(method, path, code, text) {
  const box = document.getElementById('console');
  if (!box) return;
  const line = document.createElement('div');
  line.className = code < 400 ? 'ok' : 'err';
  const short = text.length > 140 ? text.slice(0, 140) + '...' : text;
  line.textContent = `${method} ${path}  ${code}  ${short}`;
  box.appendChild(line);
  box.scrollTop = box.scrollHeight;
}
