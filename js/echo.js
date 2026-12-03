/* ===== 4. echo.js: XSS-ийг засах, escapeHtml, debounce ===== */
(function (root) {
    "use strict";

    /*
     * ХУУЧИН (ЭМЗЭГ) КОД, ердийн XSS нүх:
     *
     *   output.innerHTML = "Таны хайлт: " + input.value;
     *
     * Хэрэглэгч <img src=x onerror=alert(1)> гэж бичвэл браузер үүнийг HTML гэж
     * задлаад onerror дотрох JavaScript-ийг ажиллуулна.
     *
     * ЗАСВАР 1: innerHTML-д ордог бүх өгөгдлийг escapeHtml-ээр дамжуулна.
     * ЗАСВАР 2 (хамгийн сайн): текст харуулахад textContent ашиглана.
     */

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;")
            .replace(/`/g, "&#96;");
    }

    // Сүүлчийн дуудлагаас хойш `wait` мс өнгөрсний дараа л нэг удаа ажиллана.
    function debounce(fn, wait = 250) {
        let timer = null;
        function debounced(...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), wait);
        }
        debounced.cancel = () => clearTimeout(timer);
        return debounced;
    }

    // input-ийн утгыг output-д аюулгүйгээр цуглуулж (echo) харуулна
    function initEcho(input, output, onQuery) {
        const update = debounce(() => {
            const q = input.value.trim();
            output.replaceChildren();
            if (q) {
                const label = document.createTextNode("Таны хайлт: ");
                const mark = document.createElement("mark");
                mark.textContent = q;
                output.append(label, mark);
            }
            onQuery(q);
        }, 250);
        input.addEventListener("input", update);
    }

    const api = { escapeHtml, debounce, initEcho };
    if (typeof module !== "undefined" && module.exports) module.exports = api;
    else root.Lab11 = Object.assign(root.Lab11 || {}, api);
})(typeof window !== "undefined" ? window : globalThis);
