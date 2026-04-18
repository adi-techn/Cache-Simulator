const BASE = "http://localhost:8080/cache";

export const init = (type, cap) =>
  fetch(`${BASE}/init?type=${type}&capacity=${cap}`, { method: "GET" });

export const put = (k, v) =>
  fetch(`${BASE}/put?key=${k}&value=${v}`, { method: "GET" });

export const get = (k) =>
  fetch(`${BASE}/get?key=${k}`);

export const display = () =>
  fetch(`${BASE}/display`).then(res => res.json());