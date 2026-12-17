"use strict";
const TRIES = 5;
const $ = id => document.getElementById(id);
const box = $("box");
let state = "idle", times = [], timer = 0, shownAt = 0;

function set(cls, text) { state = cls; box.className = cls; box.textContent = text; }
function renderTries() {
  $("n").textContent = `${times.length}/${TRIES}`;
  $("tries").replaceChildren(...times.map(t => Object.assign(document.createElement("span"), { textContent: `${t} ms` })));
  $("best").textContent = localStorage.getItem("reaction-best") ? `${localStorage.getItem("reaction-best")} ms` : "-";
}

function startWait() {
  set("wait", "Wait for green…");
  timer = setTimeout(() => { shownAt = performance.now(); set("go", "CLICK!"); }, 1500 + Math.random() * 2500);
}

function press() {
  if (state === "idle" || state === "early") return startWait();
  if (state === "result") { times = []; renderTries(); return startWait(); }
  if (state === "wait") {
    clearTimeout(timer);
    return set("early", "Too early! Click to try again.");
  }
  if (state === "go") {
    const ms = Math.round(performance.now() - shownAt);
    times.push(ms);
    renderTries();
    if (times.length < TRIES) return set("idle", `${ms} ms. Click for the next try.`);
    const avg = Math.round(times.reduce((a, b) => a + b, 0) / TRIES);
    const best = Number(localStorage.getItem("reaction-best")) || Infinity;
    if (avg < best) localStorage.setItem("reaction-best", avg);
    renderTries();
    set("result", `Average: ${avg} ms${avg < best ? " (new best!)" : ""}. Click to go again.`);
  }
}

box.addEventListener("pointerdown", e => { e.preventDefault(); press(); });
box.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); press(); } });
box.addEventListener("click", e => e.preventDefault());
renderTries();
