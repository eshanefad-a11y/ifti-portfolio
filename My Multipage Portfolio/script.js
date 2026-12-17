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

    // ১.৫. ব্যাকগ্রাউন্ডে ডানদিকে গ্যালারির ছবির ছোট ও কাত করা কালেকশন
    if (typeof GALLERY_DATA_LIST !== "undefined" && !document.querySelector(".bg-gallery-backdrop")) {
        const bgPhotos = GALLERY_DATA_LIST.filter((item) => item.type === "photo" && item.src);
        if (bgPhotos.length > 0) {
            const backdrop = document.createElement("div");
            backdrop.className = "bg-gallery-backdrop";
            backdrop.setAttribute("aria-hidden", "true");

            const tilesToRender = [];
            const targetCount = Math.max(bgPhotos.length, 24);
            for (let i = 0; i < targetCount; i++) {
                tilesToRender.push(bgPhotos[i % bgPhotos.length]);
            }

            backdrop.innerHTML = tilesToRender
                .map(
                    (photo) => `
                <div class="bg-gallery-tile">
                    <img src="${photo.src}" alt="" loading="lazy" decoding="async">
                </div>
            `
                )
                .join("");

            document.body.prepend(backdrop);
        }
    }

    // সাধারণ, লাইভ, শর্টস, এম্বেড বা সরাসরি আইডি—সব ধরণের YouTube ইনপুট থেকে embed লিংক তৈরি
    function toYoutubeEmbedUrl(url) {
        if (!url || !url.trim()) return "";
        const raw = url.trim();

        if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) {
            return `https://www.youtube.com/embed/${raw}`;
        }

        if (raw.includes("/embed/")) {
            return raw;
        }

        try {
            const parsed = new URL(raw);
            const pathParts = parsed.pathname.split("/").filter(Boolean);

            if (parsed.hostname.includes("youtu.be")) {
                const id = pathParts[0] || "";
                return id ? `https://www.youtube.com/embed/${id}` : "";
            }

            if (parsed.hostname.includes("youtube.com")) {
                const v = parsed.searchParams.get("v");
                if (v) return `https://www.youtube.com/embed/${v}`;

                if (pathParts.length >= 2 && ["live", "shorts", "embed", "v"].includes(pathParts[0])) {
                    return `https://www.youtube.com/embed/${pathParts[1]}`;
                }
            }
        } catch {
            const match = raw.match(/(?:v=|\/live\/|\/shorts\/|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
            if (match && match[1]) {
                return `https://www.youtube.com/embed/${match[1]}`;
            }
            return raw;
        }

        return raw;
    }

    // যেকোনো YouTube লিংক বা embed লিংক থেকে সরাসরি দেখার watch লিংক তৈরি
    function toYoutubeWatchUrl(url) {
        if (!url || !url.trim()) return "";
        const raw = url.trim();

        if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) {
            return `https://www.youtube.com/watch?v=${raw}`;
        }

        try {
            const parsed = new URL(raw);
            const pathParts = parsed.pathname.split("/").filter(Boolean);

            if (parsed.hostname.includes("youtu.be") && pathParts[0]) {
                return `https://www.youtube.com/watch?v=${pathParts[0]}`;
            }

            if (parsed.hostname.includes("youtube.com")) {
                const v = parsed.searchParams.get("v");
                if (v) return `https://www.youtube.com/watch?v=${v}`;

                if (pathParts.length >= 2 && ["live", "shorts", "embed", "v"].includes(pathParts[0])) {
                    return `https://www.youtube.com/watch?v=${pathParts[1]}`;
                }
            }
        } catch {
            const match = raw.match(/(?:v=|\/live\/|\/shorts\/|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
            if (match && match[1]) {
                return `https://www.youtube.com/watch?v=${match[1]}`;
            }
        }

        return raw;
    }

    // ২. data.js থেকে শখের কাজ (Works) রেন্ডার করা
    function buildWorkCard(item) {
        const card = document.createElement("div");
        card.className = "card";
        card.setAttribute("data-category", item.category || "design");
        if (item.id) card.setAttribute("data-id", item.id);

        let mediaHtml = "";
        let ytButtonHtml = "";

        if (item.category === "video" && item.youtube) {
            const embedUrl = toYoutubeEmbedUrl(item.youtube);
            const watchUrl = toYoutubeWatchUrl(item.youtube);

            mediaHtml = `
                <div class="video-embed-box">
                    <iframe src="${embedUrl}" title="${item.title || "YouTube Video"}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
            `;

            if (watchUrl) {
                ytButtonHtml = `
                    <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="btn secondary-btn yt-open-btn">
                        YouTube-এ দেখুন
                    </a>
                `;
            }
        } else if (item.image) {
            mediaHtml = `
                <div class="natural-media-box">
                    <img src="${item.image}" alt="${item.title || "ডিজাইন কাজ"}" class="zoomable" loading="lazy" decoding="async">
                </div>
            `;
        }

        const accentPart = item.accentTitle ? ` <span class="highlight-accent">${item.accentTitle}</span>` : "";

        card.innerHTML = `
            ${mediaHtml}
            <div class="card-body">
                <span class="tag">${item.tag || ""}</span>
                <h3>${item.title || ""}${accentPart}</h3>
                <p>${item.desc || ""}</p>
                ${ytButtonHtml}
            </div>
        `;
        return card;
    }

    const worksContainer = document.getElementById("works-container");
    if (worksContainer && typeof WORKS_DATA_LIST !== "undefined") {
        worksContainer.innerHTML = "";
        WORKS_DATA_LIST.forEach((item) => {
            worksContainer.appendChild(buildWorkCard(item));
        });
    }

    const homeWorksContainer = document.getElementById("home-works-container");
    if (homeWorksContainer && typeof WORKS_DATA_LIST !== "undefined") {
        homeWorksContainer.innerHTML = "";
        WORKS_DATA_LIST.filter((item) => item.showOnHome).forEach((item) => {
            homeWorksContainer.appendChild(buildWorkCard(item));
        });
    }

    // ৩. data.js থেকে গ্যালারি (Gallery) রেন্ডার করা
    function buildGalleryItem(item) {
        const wrapper = document.createElement("div");
        wrapper.className = "natural-media-item";
        wrapper.setAttribute("data-category", item.type === "video" ? "video" : "photo");

        if (item.type === "video" && item.youtube) {
            const embedUrl = toYoutubeEmbedUrl(item.youtube);
            const watchUrl = toYoutubeWatchUrl(item.youtube);
            wrapper.innerHTML = `
                <div class="video-embed-box">
                    <iframe src="${embedUrl}" title="${item.title || "YouTube Video"}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
                ${watchUrl ? `<div class="gallery-video-footer"><a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="btn secondary-btn yt-open-btn">YouTube-এ দেখুন</a></div>` : ""}
            `;
        } else if (item.src) {
            wrapper.innerHTML = `
                <img src="${item.src}" alt="${item.alt || "গ্যালারির ছবি"}" class="zoomable" loading="lazy" decoding="async">
            `;
        }
        return wrapper;
    }

    const galleryContainer = document.getElementById("gallery-container");
    if (galleryContainer && typeof GALLERY_DATA_LIST !== "undefined") {
        galleryContainer.innerHTML = "";
        GALLERY_DATA_LIST.forEach((item) => {
            galleryContainer.appendChild(buildGalleryItem(item));
        });
    }

    const homeGalleryContainer = document.getElementById("home-gallery-container");
    if (homeGalleryContainer && typeof GALLERY_DATA_LIST !== "undefined") {
        homeGalleryContainer.innerHTML = "";
        GALLERY_DATA_LIST.filter((item) => item.showOnHome).forEach((item) => {
            homeGalleryContainer.appendChild(buildGalleryItem(item));
        });
    }

    // ৪. data.js থেকে স্মরণীয় ঘটনা (Moments) রেন্ডার করা (একাধিক ভিডিও সাপোর্টসহ)
    function getMomentYoutubeList(item) {
        const list = [];
        if (Array.isArray(item.youtubes)) {
            item.youtubes.forEach((u) => {
                if (u && u.trim() && !list.includes(u.trim())) list.push(u.trim());
            });
        }
        if (item.youtube && item.youtube.trim() && !list.includes(item.youtube.trim())) {
            list.unshift(item.youtube.trim());
        }
        return list;
    }

    function buildMomentCard(item) {
        const article = document.createElement("article");
        article.className = "moment-card";
        if (item.id) article.setAttribute("data-id", item.id);
        article.setAttribute("data-date", item.date || "");
        article.setAttribute("data-title", item.title || "");
        article.setAttribute("data-story", item.story || "");

        const ytList = getMomentYoutubeList(item);
        article.setAttribute("data-youtubes", JSON.stringify(ytList));
        article.setAttribute("data-youtube", ytList[0] || "");

        const photosHtml = (item.photos || [])
            .map((p) => `<img src="${p.src}" alt="${p.alt || item.title}" loading="lazy" decoding="async">`)
            .join("");

        article.innerHTML = `
            <div class="moment-date">${item.date || ""}</div>
            <h3>${item.title || ""}</h3>
            <p class="moment-excerpt">${item.excerpt || item.story || ""}</p>
            <div class="moment-media-grid">${photosHtml}</div>
        `;
        return article;
    }

    const momentsContainer = document.getElementById("moments-container");
    if (momentsContainer && typeof MOMENTS_DATA_LIST !== "undefined") {
        momentsContainer.innerHTML = "";
        MOMENTS_DATA_LIST.forEach((item) => {
            momentsContainer.appendChild(buildMomentCard(item));
        });
    }

    const homeMomentsContainer = document.getElementById("home-moments-container");
    if (homeMomentsContainer && typeof MOMENTS_DATA_LIST !== "undefined") {
        homeMomentsContainer.innerHTML = "";
        MOMENTS_DATA_LIST.filter((item) => item.showOnHome).forEach((item) => {
            homeMomentsContainer.appendChild(buildMomentCard(item));
        });
    }

    // ৫. ক্যাটাগরি ফিল্টার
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

    // ৬. পাশের ছবিতে যাওয়ার সুবিধাসহ লাইটবক্স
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

    // ৭. স্মরণীয় ঘটনার মোডাল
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

    document.querySelectorAll(".moments-page-grid .moment-card, .home-moments-grid .moment-card").forEach((card) => {
        let ytList = [];
        try {
            ytList = JSON.parse(card.getAttribute("data-youtubes") || "[]");
        } catch {
            ytList = [];
        }
        const singleYt = card.getAttribute("data-youtube") || "";
        if (!ytList.length && singleYt.trim()) ytList = [singleYt.trim()];

        const mediaGrid = card.querySelector(".moment-media-grid");
        if (mediaGrid && ytList.length) {
            ytList.forEach((rawYt) => {
                const embedUrl = toYoutubeEmbedUrl(rawYt);
                if (!embedUrl) return;
                const frame = document.createElement("iframe");
                frame.src = embedUrl;
                frame.title = card.getAttribute("data-title") || "YouTube ভিডিও";
                frame.className = "moment-youtube-thumb";
                frame.allow =
                    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
                frame.referrerPolicy = "strict-origin-when-cross-origin";
                frame.allowFullscreen = true;
                mediaGrid.appendChild(frame);
            });
        }

        card.addEventListener("click", (e) => {
            if (e.target.closest("video, iframe, a")) return;
            const dateText = card.getAttribute("data-date") || "";
            const titleText = card.getAttribute("data-title") || "";
            const storyText = card.getAttribute("data-story") || "";

            const photos = Array.from(card.querySelectorAll("img")).map((img) => ({
                src: img.getAttribute("src"),
                alt: img.getAttribute("alt") || titleText
            }));

            modalDateEl.textContent = dateText;
            modalTitleEl.textContent = titleText;
            modalStoryEl.textContent = storyText;
            renderModalMedia(photos, [], titleText, ytList);
            momentModal.classList.remove("hidden");
        });
    });

    function closeMomentModal() {
        momentModal.querySelectorAll("video").forEach((v) => v.pause());
        modalVideosEl.innerHTML = "";
        momentModal.classList.add("hidden");
    }

    modalCloseBtn.addEventListener("click", closeMomentModal);
    momentModal.addEventListener("click", (e) => {
        if (e.target === momentModal) closeMomentModal();
    });

    // ৮. পাসওয়ার্ড সুরক্ষিত বিস্তারিত তথ্য (private.html)
    const PASS_B64 = "MTIzNDU2"; // পাসওয়ার্ড: 123456

    const PRIVATE_RECORDS = [
        { label: "নাম", value: "ইফতি সিদ্দিক ইশাম" },
        { label: "জন্মতারিখ", value: "১৭ এপ্রিল ২০০৯" },
        { label: "উচ্চতা", value: "৫ ফিট ৮ ইঞ্চি" },
        { label: "পিতা", value: "মোঃ এখলাছ উদ্দিন" },
        { label: "মাতা", value: "মোছাঃ শিউলী আক্তার" },
        { label: "ভাই", value: "১জন (ছোটো)" },
        { label: "বোন", value: "নাই" },
        { label: "ভাইয়ের নাম", value: "মোঃ ইফাত সিদ্দিক" }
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

        PRIVATE_RECORDS.forEach((item) => {
            const row = document.createElement("div");
            row.className = "private-row";

            const labelEl = document.createElement("span");
            labelEl.className = "private-label";
            labelEl.textContent = item.label;

            const valEl = document.createElement("span");
            valEl.textContent = item.value;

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