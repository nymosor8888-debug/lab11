"use strict";

/* ---------- 1. Theme (dark / light) ---------- */
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isLight = theme === "light";
    themeBtn.setAttribute("aria-pressed", String(isLight));
    themeLabel.textContent = isLight ? "Харанхуй горим" : "Цайвар горим";
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) { /* хадгалах боломжгүй */ }

const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
applyTheme(saved || (prefersLight ? "light" : "dark"));

themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* алгасна */ }
});

/* ---------- 2. Hamburger цэс ---------- */
const navToggle = document.getElementById("navToggle");
const navList = document.getElementById("navList");

navToggle.addEventListener("click", () => {
    const open = navList.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.textContent = open ? "✕" : "☰";
});

/* Flip card, like, tab, lightbox, хайлт нь js/app.js дотор. */
