/* ===== Лаб 11: like + tab + lightbox + хайлт (Лаб 6-ын цомог дээр) ===== */
(function () {
    "use strict";

    const {
        createCounter, toggleInSet, filterByTab, initTabs,
        createLightbox, escapeHtml, initEcho
    } = window.Lab11;

    // Лаб 6-ын 5 зураг. category нь tab-д ашиглагдана (nature / city / sky).
    const photos = [
        { id: "p1", title: "Хонгорын элс",      category: "nature", src: "images/1.jpg", alt: "Хонгорын гол дээр усалж буй тэмээнүүд, ард нь алтан элсэн манхан",            text: "Сэврэй сумын Хонгорын голын эрэг дээрх тэмээний сүрэг.", likes: 3 },
        { id: "p2", title: "Хөвсгөл нуур",      category: "nature", src: "images/2.jpg", alt: "Хөвсгөл нуурын эрэг, усан онгоцны зогсоол, ногоон тал дахь жуулчны бааз", text: "Хөвсгөл нуурын эрэг, усан онгоцны зогсоол ба жуулчны бааз.", likes: 5 },
        { id: "p3", title: "Нуур дээрх солонго", category: "sky",    src: "images/3.jpg", alt: "Нуурын дээгүүр хоёр давхар солонго татсан үүлэрхэг тэнгэр",                 text: "Орой нарны туяанд нуурын дээгүүр татсан солонго.", likes: 2 },
        { id: "p4", title: "Чингис хаан",       category: "city",   src: "images/4.jpg", alt: "Чингис хааны сууж буй хүрэл хөшөө",                                         text: "Улаанбаатар хот дахь Чингис хааны хөшөө.", likes: 7 },
        { id: "p5", title: "Мөстэй уулс",       category: "sky",    src: "images/5.jpg", alt: "Цастай, мөсөн голтой уулс ба цэнхэр тэнгэрийн цагаан үүл",                  text: "Алтайн нурууны мөсөн гол ба өндөр уулс.", likes: 1 }
    ];

    // Зураг бүрт тусдаа closure counter
    const counters = new Map(photos.map((p) => [p.id, createCounter(p.likes)]));

    const state = {
        tab: "all",
        query: "",
        liked: new Set(),     // immutable: toggleInSet-ээр л солигдоно
        flipped: new Set()    // эргэсэн картууд (дахин зурахад хадгална)
    };

    const grid = document.getElementById("grid");
    const status = document.getElementById("status");
    const lightbox = createLightbox(document.getElementById("lightbox"));

    function visiblePhotos() {
        const q = state.query.toLowerCase();
        return filterByTab(photos, state.tab)
            .filter((p) => p.title.toLowerCase().includes(q));
    }

    /**
     * animate=true  : stagger animation тоглоно (tab, хайлт солигдоход)
     * animate=false : like дарахад картууд дахин "гарч ирэхгүй"
     */
    function render(animate) {
        // Render-ээс өмнө аль товч фокустай байсныг санана
        const active = document.activeElement;
        let focusKey = null;
        if (active && active.dataset) {
            if (active.dataset.like) focusKey = ["like", active.dataset.like];
            else if (active.dataset.open) focusKey = ["open", active.dataset.open];
        }

        const list = visiblePhotos();
        grid.classList.toggle("gallery--static", !animate);

        // innerHTML-д орох бүх текст escapeHtml-ээр дамжина
        grid.innerHTML = list.map((p, i) => {
            const id = escapeHtml(p.id);
            const title = escapeHtml(p.title);
            const liked = state.liked.has(p.id);
            const flipped = state.flipped.has(p.id);
            return `
            <article class="flip-card${flipped ? " is-flipped" : ""}" style="--i:${i}" data-id="${id}">
                <div class="flip-card__inner">
                    <div class="flip-card__face flip-card__face--front">
                        <button type="button" class="flip-card__open" data-open="${id}"
                                aria-label="Томруулж харах: ${title}">
                            <img class="flip-card__img" src="${escapeHtml(p.src)}" alt="${escapeHtml(p.alt)}"
                                 width="800" height="600" loading="lazy">
                        </button>
                        <button type="button" class="btn btn--like" data-like="${id}"
                                aria-pressed="${liked}">
                            <span aria-hidden="true">${liked ? "♥" : "♡"}</span>
                            <span class="sr-only">Таалагдсан:</span>
                            <span>${counters.get(p.id).get()}</span>
                            <span class="sr-only">${title}</span>
                        </button>
                        <button type="button" class="btn btn--flip" data-flip="${id}"
                                aria-label="Эргүүлэх: ${title}">Эргүүлэх</button>
                    </div>
                    <div class="flip-card__face flip-card__face--back">
                        <h3>${title}</h3>
                        <p class="flip-card__text">${escapeHtml(p.text)}</p>
                        <button type="button" class="btn btn--flip" data-flip="${id}"
                                aria-label="Буцах: ${title}">Буцах</button>
                    </div>
                </div>
            </article>`;
        }).join("");

        status.textContent = list.length
            ? `${list.length} зураг харагдаж байна`
            : "Зураг олдсонгүй";

        // Render дараа focus-ийг буцаана (innerHTML нь хуучин товчийг устгасан)
        if (focusKey) {
            const [kind, id] = focusKey;
            const el = grid.querySelector(`[data-${kind}="${CSS.escape(id)}"]`);
            if (el) el.focus();
        }
    }

    // Event delegation: like, flip, томруулах
    grid.addEventListener("click", (event) => {
        const likeBtn = event.target.closest("[data-like]");
        if (likeBtn) {
            const id = likeBtn.dataset.like;
            state.liked = toggleInSet(state.liked, id);          // immutable
            const counter = counters.get(id);
            if (state.liked.has(id)) counter.inc(); else counter.dec();
            render(false);
            return;
        }

        const flipBtn = event.target.closest("[data-flip]");
        if (flipBtn) {
            // Дахин зурахгүй: transition хадгалагдахын тулд class-ыг шууд сольж,
            // төлвийг state.flipped-д ч бичнэ.
            const card = flipBtn.closest(".flip-card");
            const id = card.dataset.id;
            state.flipped = toggleInSet(state.flipped, id);
            const flipped = state.flipped.has(id);
            card.classList.toggle("is-flipped", flipped);
            const target = card.querySelector(
                flipped
                    ? ".flip-card__face--back .btn--flip"
                    : ".flip-card__face--front .btn--flip"
            );
            setTimeout(() => target.focus(), 360);
            return;
        }

        const openBtn = event.target.closest("[data-open]");
        if (openBtn) {
            const list = visiblePhotos();
            const index = list.findIndex((p) => p.id === openBtn.dataset.open);
            if (index !== -1) lightbox.open(list, index, openBtn);
        }
    });

    initTabs(document.getElementById("tabs"), (tab) => {
        state.tab = tab;
        render(true);
    });

    initEcho(
        document.getElementById("q"),
        document.getElementById("echo"),
        (q) => { state.query = q; render(true); }
    );

    render(true);
})();
