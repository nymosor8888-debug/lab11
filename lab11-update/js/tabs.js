/* ===== 2. Tabs: цэвэр функцүүд + DOM хэсэг ===== */
(function (root) {
    "use strict";

    /* ---------- Цэвэр функцүүд (DOM-д хамаарахгүй, тест хийхэд амар) ---------- */

    // -1 → сүүлийн, n → 0 гэх мэт тойрч эргэнэ
    function wrapIndex(index, count) {
        if (!count || count < 1) return 0;
        return ((index % count) + count) % count;
    }

    // Товчлуураас шинэ tab-ын индекс. Хамаагүй товч бол null.
    function tabIndexFromKey(key, current, count) {
        switch (key) {
            case "ArrowRight": return wrapIndex(current + 1, count);
            case "ArrowLeft":  return wrapIndex(current - 1, count);
            case "Home":       return 0;
            case "End":        return Math.max(0, count - 1);
            default:           return null;
        }
    }

    // "all" бол бүгдийг, үгүй бол category таарсныг. Оригинал массивыг өөрчлөхгүй.
    function filterByTab(items, tab) {
        if (tab === "all") return [...items];
        return items.filter((item) => item.category === tab);
    }

    /* ---------- DOM хэсэг ---------- */

    // root доторх [role=tab] товчнуудад roving tabindex + сумтай удирдлага өгнө.
    function initTabs(container, onChange) {
        const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
        const panel = document.getElementById("panel");

        function select(index, moveFocus) {
            tabs.forEach((tab, i) => {
                const active = i === index;
                tab.setAttribute("aria-selected", String(active));
                tab.tabIndex = active ? 0 : -1;      // roving tabindex
            });
            if (panel) panel.setAttribute("aria-labelledby", tabs[index].id);
            if (moveFocus) tabs[index].focus();
            onChange(tabs[index].dataset.tab, index);
        }

        tabs.forEach((tab, i) => {
            tab.addEventListener("click", () => select(i, false));
            tab.addEventListener("keydown", (event) => {
                const next = tabIndexFromKey(event.key, i, tabs.length);
                if (next === null) return;
                event.preventDefault();
                select(next, true);
            });
        });

        select(0, false);
    }

    const api = { wrapIndex, tabIndexFromKey, filterByTab, initTabs };
    if (typeof module !== "undefined" && module.exports) module.exports = api;
    else root.Lab11 = Object.assign(root.Lab11 || {}, api);
})(typeof window !== "undefined" ? window : globalThis);
