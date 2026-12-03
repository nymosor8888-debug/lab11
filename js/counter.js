/* ===== 1. createCounter (closure) + toggleInSet (immutable Set) ===== */
(function (root) {
    "use strict";

    /**
     * Closure: `count` нь гаднаас шууд харагдахгүй, зөвхөн доорх функцээр өөрчлөгдөнө.
     */
    function createCounter(initial = 0) {
        let count = initial;
        return {
            inc() { count += 1; return count; },
            dec() { count = Math.max(0, count - 1); return count; },
            get() { return count; },
            reset() { count = initial; return count; }
        };
    }

    /**
     * Immutable: оригинал Set-ийг өөрчлөхгүй, ШИНЭ Set буцаана.
     * value байвал хасна, байхгүй бол нэмнэ.
     */
    function toggleInSet(set, value) {
        const next = new Set(set);
        if (next.has(value)) {
            next.delete(value);
        } else {
            next.add(value);
        }
        return next;
    }

    const api = { createCounter, toggleInSet };
    if (typeof module !== "undefined" && module.exports) module.exports = api;
    else root.Lab11 = Object.assign(root.Lab11 || {}, api);
})(typeof window !== "undefined" ? window : globalThis);
