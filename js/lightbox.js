/* ===== 3. Lightbox: stepIndex, captionText + DOM ===== */
(function (root) {
    "use strict";

    /* ---------- Цэвэр функцүүд ---------- */

    // delta = +1 (дараах), -1 (өмнөх). Төгсгөлд тойрно.
    function stepIndex(current, delta, count) {
        if (!count || count < 1) return 0;
        return (((current + delta) % count) + count) % count;
    }

    function captionText(photo, index, count) {
        return `${index + 1} / ${count} — ${photo.title}`;
    }

    /* ---------- DOM хэсэг ---------- */

    function createLightbox(box) {
        const img = box.querySelector("#lbImg");
        const caption = box.querySelector("#lbCaption");
        const btnClose = box.querySelector("#lbClose");
        const btnPrev = box.querySelector("#lbPrev");
        const btnNext = box.querySelector("#lbNext");

        let items = [];
        let index = 0;
        let returnFocusTo = null;
        let returnId = null;

        function show() {
            const photo = items[index];
            img.src = photo.src;
            img.alt = photo.alt;
            caption.textContent = captionText(photo, index, items.length); // textContent: аюулгүй
        }

        function step(delta) {
            index = stepIndex(index, delta, items.length);
            show();
        }

        function onKeydown(event) {
            if (event.key === "Escape") { event.preventDefault(); close(); }
            else if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
            else if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
            else if (event.key === "Tab") trapFocus(event);
        }

        // Tab дарахад lightbox-ийн 3 товчийн дотор тойрно
        function trapFocus(event) {
            const focusables = [btnClose, btnPrev, btnNext];
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault(); last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault(); first.focus();
            }
        }

        function open(list, startIndex, trigger) {
            items = list;
            index = startIndex;
            returnFocusTo = trigger;
            returnId = trigger && trigger.dataset ? trigger.dataset.open : null;
            show();
            if (!box.open) box.showModal();
            document.body.style.overflow = "hidden";
            document.addEventListener("keydown", onKeydown);
            btnClose.focus();
        }

        function close() {
            if (box.open) box.close();
            document.body.style.overflow = "";
            document.removeEventListener("keydown", onKeydown);

            // Focus буцаалт: trigger хэвээр байвал түүнд, үгүй бол data-open-оор нь олно
            let target = returnFocusTo;
            if (!target || !document.contains(target)) {
                target = returnId
                    ? document.querySelector(`[data-open="${CSS.escape(returnId)}"]`)
                    : null;
            }
            if (target) target.focus();
        }

        btnClose.addEventListener("click", close);
        btnPrev.addEventListener("click", () => step(-1));
        btnNext.addEventListener("click", () => step(1));
        box.addEventListener("cancel", (event) => {
            event.preventDefault();
            close();
        });
        // Арын харанхуй хэсэг дээр дарвал хаах (хулганатай хэрэглэгчид)
        box.addEventListener("click", (event) => { if (event.target === box) close(); });

        return { open, close };
    }

    const api = { stepIndex, captionText, createLightbox };
    if (typeof module !== "undefined" && module.exports) module.exports = api;
    else root.Lab11 = Object.assign(root.Lab11 || {}, api);
})(typeof window !== "undefined" ? window : globalThis);
