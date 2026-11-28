document.addEventListener("DOMContentLoaded", () => {
    // ১. থিম পরিবর্তন
    const themeBtn = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("portfolio_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const current = document.documentElement.getAttribute("data-theme");
            const next = current === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("portfolio_theme", next);
        });
    }

    // ২. ক্যাটাগরি ফিল্টার
    const filterBtns = document.querySelectorAll(".filter-btn");
    const filterCards = document.querySelectorAll(
        ".works-masonry-grid .card[data-category], .portfolio-grid .card[data-category], .natural-media-grid .natural-media-item[data-category]"
    );

    if (filterBtns.length > 0 && filterCards.length > 0) {
        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const category = btn.getAttribute("data-filter");
                filterCards.forEach((card) => {
                    const cardCat = card.getAttribute("data-category");
                    if (category === "all" || cardCat === category) {
                        card.style.display = "";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }

    // ৩. পাশের ছবিতে যাওয়ার সুবিধাসহ লাইটবক্স
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox hidden";
    lightbox.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="বন্ধ করুন">&times;</button>
        <button type="button" class="lightbox-nav lightbox-prev" aria-label="আগের ছবি">&#8592;</button>
        <img src="" alt="বড় ছবি">
        <button type="button" class="lightbox-nav lightbox-next" aria-label="পরের ছবি">&#8594;</button>
        <span class="lightbox-counter"></span>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector("img");
    const closeLightboxBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");
    const counterEl = lightbox.querySelector(".lightbox-counter");

    let galleryList = [];
    let currentIndex = 0;

    function updateLightboxView() {
        if (!galleryList.length) return;
        lightboxImg.src = galleryList[currentIndex].src;
        lightboxImg.alt = galleryList[currentIndex].alt || "বড় ছবি";

        const showNav = galleryList.length > 1;
        prevBtn.classList.toggle("hidden", !showNav);
        nextBtn.classList.toggle("hidden", !showNav);
        counterEl.classList.toggle("hidden", !showNav);
        if (showNav) {
            counterEl.textContent = `${currentIndex + 1} / ${galleryList.length}`;
        }
    }

    function openLightboxWithGroup(items, startIndex = 0) {
        galleryList = items;
        currentIndex = startIndex;
        updateLightboxView();
        lightbox.classList.remove("hidden");
    }

    function closeLightbox() {
        lightbox.classList.add("hidden");
        galleryList = [];
    }

    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!galleryList.length) return;
        currentIndex = (currentIndex - 1 + galleryList.length) % galleryList.length;
        updateLightboxView();
    });

    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!galleryList.length) return;
        currentIndex = (currentIndex + 1) % galleryList.length;
        updateLightboxView();
    });

    closeLightboxBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("hidden")) {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") prevBtn.click();
            if (e.key === "ArrowRight") nextBtn.click();
        }
    });

    const generalZoomables = Array.from(document.querySelectorAll("img.zoomable")).filter(
        (img) => !img.closest(".moment-modal")
    );
    if (generalZoomables.length > 0) {
        const generalItems = generalZoomables.map((img) => ({
            src: img.getAttribute("src") || img.src,
            alt: img.alt
        }));
        generalZoomables.forEach((img, idx) => {
            img.addEventListener("click", () => {
                openLightboxWithGroup(generalItems, idx);
            });
        });
    }

    // সাধারণ YouTube লিংক (watch?v=... বা youtu.be/...) কে embed লিংকে রূপান্তর
    function toYoutubeEmbedUrl(url) {
        if (!url || !url.trim()) return "";
        const raw = url.trim();
        if (raw.includes("/embed/")) return raw;

        try {
            const parsed = new URL(raw);
            if (parsed.hostname.includes("youtu.be")) {
                const id = parsed.pathname.replace("/", "").trim();
                return id ? `https://www.youtube.com/embed/${id}` : "";
            }
            if (parsed.hostname.includes("youtube.com")) {
                const v = parsed.searchParams.get("v");
                return v ? `https://www.youtube.com/embed/${v}` : "";
            }
        } catch {
            return raw;
        }
        return raw;
    }

    // ৪. স্মরণীয় ঘটনার মোডাল (YouTube লিংক সাপোর্টসহ)
    const MOMENTS_DATA = {
        "farewell": {
            date: "স্কুল জীবন",
            title: "স্কুলের বিদায় অনুষ্ঠান",
            story: "শিক্ষক, বন্ধু আর দীর্ঘদিনের পরিচিত প্রাঙ্গণ ছেড়ে নতুন পথে পা রাখার দিনটি ছিল আবেগ ও আনন্দে ভরা। এখানে সেই দিনের বিস্তারিত অনুভূতি ও স্মৃতিগুলো গুছিয়ে রাখবে।",
            youtube: "",
            photos: [
                { src: "assets/Moments/farewell-1.jpg", alt: "স্কুলের বিদায় অনুষ্ঠান ১" },
                { src: "assets/Moments/farewell-2.jpg", alt: "স্কুলের বিদায় অনুষ্ঠান ২" },
                { src: "assets/Moments/farewell-3.jpg", alt: "স্কুলের বিদায় অনুষ্ঠান ৩" }
            ]
        },
        "new-chapter": {
            date: "নতুন যাত্রা",
            title: "নতুন অধ্যায়ের শুরু",
            story: "নতুন পরিবেশ, নতুন পড়াশোনা আর নতুন স্বপ্নের সাথে মানিয়ে নেওয়ার শুরুটা ছিল বেশ শিক্ষণীয়। নিচের ছবিগুলোতে ক্লিক করে বড় করে দেখো।",
            youtube: "",
            photos: [
                { src: "assets/Moments/chapter-1.jpg", alt: "নতুন অধ্যায়ের শুরু ১" },
                { src: "assets/Moments/chapter-2.jpg", alt: "নতুন অধ্যায়ের শুরু ২" }
            ]
        }
    };

    const momentModal = document.createElement("div");
    momentModal.className = "moment-modal hidden";
    momentModal.innerHTML = `
        <div class="moment-modal-box" role="dialog" aria-modal="true">
            <button type="button" class="moment-modal-close" aria-label="বন্ধ করুন">&times;</button>
            <div class="moment-modal-date"></div>
            <h3 class="moment-modal-title"></h3>
            <p class="moment-modal-story"></p>
            <div class="moment-modal-photos"></div>
            <div class="moment-modal-videos"></div>
        </div>
    `;
    document.body.appendChild(momentModal);

    const modalDateEl = momentModal.querySelector(".moment-modal-date");
    const modalTitleEl = momentModal.querySelector(".moment-modal-title");
    const modalStoryEl = momentModal.querySelector(".moment-modal-story");
    const modalPhotosEl = momentModal.querySelector(".moment-modal-photos");
    const modalVideosEl = momentModal.querySelector(".moment-modal-videos");
    const modalCloseBtn = momentModal.querySelector(".moment-modal-close");

    function renderModalMedia(photos = [], videos = [], fallbackTitle = "", embeds = []) {
        modalPhotosEl.innerHTML = "";
        modalVideosEl.innerHTML = "";

        photos.forEach((photo, idx) => {
            const img = document.createElement("img");
            img.src = photo.src;
            img.alt = photo.alt || fallbackTitle;
            img.addEventListener("click", (e) => {
                e.stopPropagation();
                openLightboxWithGroup(photos, idx);
            });
            modalPhotosEl.appendChild(img);
        });

        // ছবির গ্রিডের ভেতরেই ছবির সমান সাইজে YouTube ভিডিও বসানো
        const uniqueEmbeds = [];
        embeds.forEach((iframeSrc) => {
            const embedUrl = toYoutubeEmbedUrl(iframeSrc);
            if (!embedUrl || uniqueEmbeds.includes(embedUrl)) return;
            uniqueEmbeds.push(embedUrl);

            const frame = document.createElement("iframe");
            frame.src = embedUrl;
            frame.title = fallbackTitle || "YouTube ভিডিও";
            frame.style.width = "100%";
            frame.style.aspectRatio = "4 / 3";
            frame.style.border = "1px solid var(--border-color)";
            frame.style.borderRadius = "12px";
            frame.style.background = "#050914";
            frame.style.display = "block";
            frame.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
            frame.referrerPolicy = "strict-origin-when-cross-origin";
            frame.allowFullscreen = true;

            modalPhotosEl.appendChild(frame);
        });

        videos.forEach((src) => {
            const vid = document.createElement("video");
            vid.className = "moment-modal-video";
            vid.controls = true;
            vid.preload = "metadata";
            vid.src = src;
            vid.addEventListener("click", (e) => e.stopPropagation());
            modalVideosEl.appendChild(vid);
        });
    }

    // স্মরণীয় ঘটনার কার্ডে data-youtube থাকলে ছোট ছবিগুলোর মতো পরিমিত সাইজে YouTube প্লেয়ার যুক্ত করা
    document.querySelectorAll(".moments-page-grid .moment-card, .home-moments-grid .moment-card").forEach((card) => {
        const ytRaw = card.getAttribute("data-youtube") || "";
        const embedUrl = toYoutubeEmbedUrl(ytRaw);
        const mediaGrid = card.querySelector(".moment-media-grid");

        if (embedUrl && mediaGrid && !mediaGrid.querySelector("iframe")) {
            const frame = document.createElement("iframe");
            frame.src = embedUrl;
            frame.title = card.getAttribute("data-title") || "YouTube ভিডিও";
            frame.className = "moment-youtube-thumb";
            frame.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
            frame.referrerPolicy = "strict-origin-when-cross-origin";
            frame.allowFullscreen = true;
            mediaGrid.appendChild(frame);
        }
    });

    function openMomentModal(momentId) {
        const data = MOMENTS_DATA[momentId];
        if (!data) return;

        modalDateEl.textContent = data.date || "";
        modalTitleEl.textContent = data.title || "";
        modalStoryEl.textContent = data.story || "";
        renderModalMedia(
            data.photos || [],
            data.videos || [],
            data.title,
            data.youtube ? [data.youtube] : []
        );

        momentModal.classList.remove("hidden");
    }

    function openMomentCardModal(card) {
        const dateText =
            card.getAttribute("data-date") ||
            card.querySelector(".moment-date")?.textContent.trim() ||
            "";
        const titleText =
            card.getAttribute("data-title") ||
            card.querySelector("h3")?.textContent.trim() ||
            "";
        const storyText =
            card.getAttribute("data-story") ||
            card.querySelector(".moment-excerpt, p")?.textContent.trim() ||
            "";
        const ytAttr = card.getAttribute("data-youtube") || "";

        const photos = Array.from(card.querySelectorAll("img")).map((img) => ({
            src: img.getAttribute("src"),
            alt: img.getAttribute("alt") || titleText
        }));

        const embeds = [];
        if (ytAttr.trim()) {
            embeds.push(ytAttr.trim());
        } else {
            card.querySelectorAll("iframe").forEach((fr) => {
                const s = fr.getAttribute("src");
                if (s && !embeds.includes(s)) embeds.push(s);
            });
        }

        modalDateEl.textContent = dateText;
        modalTitleEl.textContent = titleText;
        modalStoryEl.textContent = storyText;
        renderModalMedia(photos, [], titleText, embeds);

        momentModal.classList.remove("hidden");
    }

    function closeMomentModal() {
        const activeVideos = momentModal.querySelectorAll("video");
        activeVideos.forEach((v) => v.pause());
        momentModal.querySelector(".moment-modal-videos").innerHTML = "";
        momentModal.classList.add("hidden");
    }

    modalCloseBtn.addEventListener("click", closeMomentModal);
    momentModal.addEventListener("click", (e) => {
        if (e.target === momentModal) closeMomentModal();
    });

    document.querySelectorAll(".moment-preview-card[data-moment-id]").forEach((card) => {
        card.addEventListener("click", () => {
            const id = card.getAttribute("data-moment-id");
            openMomentModal(id);
        });
    });

    document.querySelectorAll(".moments-page-grid .moment-card, .home-moments-grid .moment-card").forEach((card) => {
        card.addEventListener("click", (e) => {
            if (e.target.closest("video, iframe, a")) return;
            openMomentCardModal(card);
        });
    });

    // ৫. শুধুমাত্র শখের কাজের ভিডিও কার্ডে "বড় করে দেখুন" বাটন রাখা হলো (গ্যালারি ও হোমের ভিডিও কার্ডে নয়)
    document.querySelectorAll(".works-masonry-grid .card[data-category='video'], .portfolio-grid .card[data-category='video']").forEach((item) => {
        const titleText = item.querySelector("h3")?.textContent.trim() || "ভিডিও";
        const descText = item.querySelector(".card-body p")?.textContent.trim() || "";
        const tagText = item.querySelector(".tag")?.textContent.trim() || "ভিডিও";
        const videoEl = item.querySelector("video");
        const iframeEl = item.querySelector("iframe");

        const videoSrc = videoEl
            ? videoEl.getAttribute("data-src") || videoEl.querySelector("source")?.getAttribute("src")
            : "";
        const iframeSrc = iframeEl ? iframeEl.getAttribute("src") : "";

        if (!videoSrc && !iframeSrc) return;

        const expandBtn = document.createElement("button");
        expandBtn.type = "button";
        expandBtn.className = "btn secondary-btn";
        expandBtn.textContent = "বড় করে দেখুন";
        expandBtn.style.marginTop = "12px";
        expandBtn.style.padding = "7px 14px";
        expandBtn.style.fontSize = "0.88rem";

        expandBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (videoEl) videoEl.pause();
            modalDateEl.textContent = tagText;
            modalTitleEl.textContent = titleText;
            modalStoryEl.textContent = descText;
            renderModalMedia([], videoSrc ? [videoSrc] : [], titleText, iframeSrc ? [iframeSrc] : []);
            momentModal.classList.remove("hidden");
        });

        const targetContainer = item.querySelector(".card-body") || item;
        targetContainer.appendChild(expandBtn);
    });

    // ৬. পাসওয়ার্ড সুরক্ষিত বিস্তারিত তথ্য (private.html)
    const PASS_B64 = "MTIzNA==";

    const ENCODED_RECORDS = [
        {
            labelB64: "'4Kao4Ka+4Kau'",
            valueB64: "4KaB4KaH4KaW4Ka44Kao4KaJ4Kaw4Kak4Ka+4Kaw4Ka/4KaW"
        },
        {
            labelB64: "4KaJ4Kaa4KeN4Kaa4Kak4Ka+",
            valueB64: "4KaH4KaW4Ka84Ka44KeN4Kaa4KeHIOCmoeCnh+CnjeCmleCnjeCmrw=="
        },
        {
            labelB64: "4Kas4KeB4KCV4KeH4KawIOCnp+CmvuCnng==",
            valueB64: "4KaH4KaW4Ka84Ka44KeN4Kaa4KeHIOCmoeCnh+CnjeCmleCnjeCmrw=="
        },
        {
            labelB64: "4Ka44KeN4Kaa4KeN4Kaw4Ka/4KaJ4Ka/4Ka44KeN4Kaf4KaP4KawIOCnp+CnjeCmnw==",
            valueB64: "4KaH4KaW4Ka84Ka44KeN4Kaa4KeHIOCmoeCnh+CnjeCmleCnjeCmrw=="
        }
    ];

    function decodeB64(b64Str) {
        try {
            return decodeURIComponent(escape(atob(b64Str)));
        } catch {
            return "";
        }
    }

    const privateForm = document.getElementById("private-lock-form");
    const privateInput = document.getElementById("private-pass-input");
    const privateError = document.getElementById("private-error-msg");
    const privateDetails = document.getElementById("private-details-card");

    function renderPrivateRows() {
        if (!privateDetails) return;
        privateDetails.innerHTML = "";

        ENCODED_RECORDS.forEach((item) => {
            const row = document.createElement("div");
            row.className = "private-row";

            const labelEl = document.createElement("span");
            labelEl.className = "private-label";
            labelEl.textContent = decodeB64(item.labelB64);

            const valEl = document.createElement("span");
            valEl.textContent = decodeB64(item.valueB64);

            row.appendChild(labelEl);
            row.appendChild(valEl);
            privateDetails.appendChild(row);
        });

        const lockBtn = document.createElement("button");
        lockBtn.type = "button";
        lockBtn.className = "btn secondary-btn";
        lockBtn.textContent = "লক করুন";
        lockBtn.addEventListener("click", () => {
            privateDetails.innerHTML = "";
            privateDetails.classList.add("hidden");
            if (privateInput) privateInput.value = "";
            if (privateError) privateError.textContent = "";
        });

        privateDetails.appendChild(lockBtn);
    }

    if (privateForm && privateInput && privateDetails) {
        privateForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const entered = privateInput.value.trim();
            const correctPass = decodeB64(PASS_B64);

            if (entered === correctPass) {
                renderPrivateRows();
                privateDetails.classList.remove("hidden");
                if (privateError) privateError.textContent = "";
                privateInput.value = "";
            } else {
                privateDetails.innerHTML = "";
                privateDetails.classList.add("hidden");
                if (privateError) {
                    privateError.textContent = "পাসওয়ার্ড ভুল! সঠিক পাসওয়ার্ড দিন।";
                }
            }
        });
    }
});