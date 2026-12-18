document.addEventListener("DOMContentLoaded", () => {
    const UI_TEXT = {
        bn: {
            nav_home: "হোম",
            nav_works: "শখের কাজ",
            nav_gallery: "গ্যালারি",
            nav_moments: "স্মরণীয় ঘটনা",
            nav_private: "বিস্তারিত তথ্য",
            theme_btn: "থিম বদলান",
            lang_btn: "EN",
            yt_watch: "YouTube-এ দেখুন",
            back_home: "হোম পেজে যান",
            footer_copy: '© ২০২৬ <span class="highlight-accent">ইফতি সিদ্দিক ইশাম</span>। সর্বস্বত্ব সংরক্ষিত।',
            footer_social: 'যোগাযোগ ও <span class="highlight-accent">সোশাল মিডিয়া</span>',
            hero_badge: "স্বাগতম আমার জগতে",
            hero_title: 'আমি <span class="highlight-accent">ইফতি সিদ্দিক ইশাম</span>',
            hero_subtitle: "ডিজিটাল ক্রিয়েটর • ভিডিও এডিটর • গ্রাফিক্স ডিজাইনার • ওয়েব ও টেক",
            hero_bio: 'ডিজাইন, ভিডিও, ওয়েব ও টেকনোলজি নিয়ে কাজ করতে ভালোবাসি। নিচে আমার <span class="highlight-accent">পড়াশোনা</span>, <span class="highlight-accent">শখের কাজ</span> এবং <span class="highlight-accent">ক্যামেরাবন্দি মুহূর্ত</span> তুলে ধরা হলো।',
            hero_btn_works: "সব শখের কাজ দেখুন",
            hero_btn_gallery: "ছবি ও ভিডিও গ্যালারি",
            edu_title: 'আমার <span class="highlight-accent">পড়াশোনা</span>',
            edu_subtitle: 'শিক্ষা জীবন ও <span class="highlight-accent">একাডেমিক তথ্য</span>',
            edu1_tag: "বর্তমান",
            edu1_name: "বীরশ্রেষ্ঠ নূর মোহাম্মদ পাবলিক কলেজ",
            edu1_addr: "পিলখানা, ঢাকা-১২০৫",
            edu1_desc: "একাদশ শ্রেণি (ইন্টারমিডিয়েট প্রথম বর্ষ), বিজ্ঞান বিভাগ।",
            edu2_tag: "SSC সম্পন্ন",
            edu2_name: "আবদুল মালেক মাস্টার কিন্ডারগার্টেন এন্ড হাই স্কুল",
            edu2_addr: "বেরাইদের চালা, শ্রীপুর, গাজীপুর",
            edu2_desc: "মাধ্যমিক স্কুল সার্টিফিকেট (SSC), বিজ্ঞান বিভাগ।",
            edu_web: "ওয়েবসাইট",
            edu_fb: "ফেইসবুক",
            home_works_title: 'শখের <span class="highlight-accent">কাজ</span>',
            home_works_sub: 'ডিজাইন, ভিডিও, ওয়েব ও টেক কাজের <span class="highlight-accent">ঝলক</span>',
            home_works_more: "আরও কাজ দেখতে এখানে ক্লিক করুন →",
            home_gal_title: 'ক্যামেরাবন্দি <span class="highlight-accent">মুহূর্ত</span>',
            home_gal_sub: "ক্লিক করে ছবি বড় করে দেখুন",
            home_gal_more: "আরও দেখুন →",
            home_mom_title: 'স্মরণীয় <span class="highlight-accent">ঘটনা</span>',
            home_mom_sub: "শিরোনাম বা ছবিতে ক্লিক করে বিস্তারিত গল্প দেখুন",
            home_mom_more: "সব স্মরণীয় ঘটনা পড়ুন →",
            works_title: 'শখের <span class="highlight-accent">কাজ</span>',
            works_sub: 'ডিজাইন ও ভিডিও <span class="highlight-accent">প্রজেক্টসমূহ</span>',
            filter_all: "সবগুলো",
            filter_design: "ডিজাইন",
            filter_video: "ভিডিও",
            gallery_title: 'ছবি ও ভিডিও <span class="highlight-accent">গ্যালারি</span>',
            gallery_sub: "বিভিন্ন সময়ে ক্যামেরাবন্দি করা ছবি ও ভিডিও (ক্লিক করে ছবি বড় করে দেখুন)",
            filter_photo: "ছবি",
            moments_title: 'স্মরণীয় <span class="highlight-accent">ঘটনা</span>',
            moments_sub: "আমার কিছু বিশেষ মুহূর্তগুলো (বিস্তারিত গল্প ও ছবি দেখতে কার্ডে ক্লিক করুন)",
            private_title: 'বিস্তারিত <span class="highlight-accent">তথ্য</span>',
            private_sub: "এই তথ্যগুলো দেখতে সঠিক পাসওয়ার্ড দিন",
            private_placeholder: "পাসওয়ার্ড লিখুন...",
            private_unlock: "আনলক করুন",
            private_lock: "লক করুন",
            private_wrong_pass: "পাসওয়ার্ড ভুল! সঠিক পাসওয়ার্ড দিন।",
            private_records: [
                { label: "নাম", value: "ইফতি সিদ্দিক ইশাম" },
                { label: "জন্মতারিখ", value: "১৭ এপ্রিল ২০০৯" },
                { label: "উচ্চতা", value: "৫ ফিট ৮ ইঞ্চি" },
                { label: "পিতা", value: "মোঃ এখলাছ উদ্দিন" },
                { label: "মাতা", value: "মোছাঃ শিউলী আক্তার" },
                { label: "ভাই", value: "১জন (ছোটো)" },
                { label: "বোন", value: "নাই" },
                { label: "ভাইয়ের নাম", value: "মোঃ ইফাত সিদ্দিক" }
            ]
        },
        en: {
            nav_home: "Home",
            nav_works: "Works",
            nav_gallery: "Gallery",
            nav_moments: "Moments",
            nav_private: "Private Info",
            theme_btn: "Change Theme",
            lang_btn: "বাং",
            yt_watch: "Watch on YouTube",
            back_home: "Back to Home",
            footer_copy: '© 2026 <span class="highlight-accent">Ifti Siddik Isham</span>. All rights reserved.',
            footer_social: 'Connect & <span class="highlight-accent">Social Media</span>',
            hero_badge: "Welcome to My World",
            hero_title: 'I am <span class="highlight-accent">Ifti Siddik Isham</span>',
            hero_subtitle: "Digital Creator • Video Editor • Graphic Designer • Web & Tech",
            hero_bio: 'I love working with design, video, web, and technology. Below are highlights of my <span class="highlight-accent">education</span>, <span class="highlight-accent">creative works</span>, and <span class="highlight-accent">captured moments</span>.',
            hero_btn_works: "Explore All Works",
            hero_btn_gallery: "Photo & Video Gallery",
            edu_title: 'My <span class="highlight-accent">Education</span>',
            edu_subtitle: 'Academic Journey & <span class="highlight-accent">Institution Info</span>',
            edu1_tag: "Current",
            edu1_name: "Birsreshtha Noor Mohammad Public College",
            edu1_addr: "Pilkhana, Dhaka-1205",
            edu1_desc: "Class XI (Higher Secondary First Year), Science Group.",
            edu2_tag: "SSC Completed",
            edu2_name: "Abdul Malek Master Kindergarten & High School",
            edu2_addr: "Beraider Chala, Sreepur, Gazipur",
            edu2_desc: "Secondary School Certificate (SSC), Science Group.",
            edu_web: "Website",
            edu_fb: "Facebook",
            home_works_title: 'Creative <span class="highlight-accent">Works</span>',
            home_works_sub: 'Highlights of <span class="highlight-accent">design, video, web & tech</span>',
            home_works_more: "Click here to view more works →",
            home_gal_title: 'Captured <span class="highlight-accent">Moments</span>',
            home_gal_sub: "Click any photo to view larger",
            home_gal_more: "See more →",
            home_mom_title: 'Memorable <span class="highlight-accent">Events</span>',
            home_mom_sub: "Click a title or photo to read the full story",
            home_mom_more: "Read all memorable events →",
            works_title: 'Creative <span class="highlight-accent">Works</span>',
            works_sub: 'Design & Video <span class="highlight-accent">Projects</span>',
            filter_all: "All",
            filter_design: "Design",
            filter_video: "Video",
            gallery_title: 'Photo & Video <span class="highlight-accent">Gallery</span>',
            gallery_sub: "Photos and videos captured over time (click a photo to view larger)",
            filter_photo: "Photos",
            moments_title: 'Memorable <span class="highlight-accent">Events</span>',
            moments_sub: "Some of my special moments (click a card to read the story & see photos)",
            private_title: 'Private <span class="highlight-accent">Details</span>',
            private_sub: "Enter the correct password to view these details",
            private_placeholder: "Enter password...",
            private_unlock: "Unlock",
            private_lock: "Lock",
            private_wrong_pass: "Incorrect password! Please enter the right password.",
            private_records: [
                { label: "Name", value: "Ifti Siddik Isham" },
                { label: "Date of Birth", value: "17 April 2009" },
                { label: "Height", value: "5 ft 8 in" },
                { label: "Father", value: "Md. Ekhlash Uddin" },
                { label: "Mother", value: "Mosammat Shiuli Akter" },
                { label: "Brother", value: "1 (Younger)" },
                { label: "Sister", value: "None" },
                { label: "Brother's Name", value: "Md. Ifat Siddik" }
            ]
        }
    };

    let currentLang = localStorage.getItem("portfolio_lang") || "bn";
    if (!UI_TEXT[currentLang]) currentLang = "bn";
    document.documentElement.setAttribute("lang", currentLang);

    function getLocalized(item, lang) {
        if (item && item[lang]) {
            return { ...item, ...item[lang] };
        }
        return item;
    }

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
    function buildWorkCard(rawItem) {
        const item = getLocalized(rawItem, currentLang);
        const t = UI_TEXT[currentLang];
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
                        ${t.yt_watch}
                    </a>
                `;
            }
        } else if (item.image) {
            mediaHtml = `
                <div class="natural-media-box">
                    <img src="${item.image}" alt="${item.title || "Design Work"}" class="zoomable" loading="lazy" decoding="async">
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
    const homeWorksContainer = document.getElementById("home-works-container");

    function renderWorks() {
        if (worksContainer && typeof WORKS_DATA_LIST !== "undefined") {
            worksContainer.innerHTML = "";
            WORKS_DATA_LIST.forEach((item) => {
                worksContainer.appendChild(buildWorkCard(item));
            });
        }
        if (homeWorksContainer && typeof WORKS_DATA_LIST !== "undefined") {
            homeWorksContainer.innerHTML = "";
            WORKS_DATA_LIST.filter((item) => item.showOnHome).forEach((item) => {
                homeWorksContainer.appendChild(buildWorkCard(item));
            });
        }
    }

    // ৩. data.js থেকে গ্যালারি (Gallery) রেন্ডার করা
    function buildGalleryItem(item) {
        const t = UI_TEXT[currentLang];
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
                ${watchUrl ? `<div class="gallery-video-footer"><a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="btn secondary-btn yt-open-btn">${t.yt_watch}</a></div>` : ""}
            `;
        } else if (item.src) {
            wrapper.innerHTML = `
                <img src="${item.src}" alt="${item.alt || "Gallery Photo"}" class="zoomable" loading="lazy" decoding="async">
            `;
        }
        return wrapper;
    }

    const galleryContainer = document.getElementById("gallery-container");
    const homeGalleryContainer = document.getElementById("home-gallery-container");

    function renderGallery() {
        if (galleryContainer && typeof GALLERY_DATA_LIST !== "undefined") {
            galleryContainer.innerHTML = "";
            GALLERY_DATA_LIST.forEach((item) => {
                galleryContainer.appendChild(buildGalleryItem(item));
            });
        }
        if (homeGalleryContainer && typeof GALLERY_DATA_LIST !== "undefined") {
            homeGalleryContainer.innerHTML = "";
            GALLERY_DATA_LIST.filter((item) => item.showOnHome).forEach((item) => {
                homeGalleryContainer.appendChild(buildGalleryItem(item));
            });
        }
    }

    // ৪. data.js থেকে স্মরণীয় ঘটনা (Moments) রেন্ডার করা (একাধিক ভিডিও ও প্রিভিউ লিমিট সাপোর্টসহ)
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

    function buildMomentCard(rawItem) {
        const item = getLocalized(rawItem, currentLang);
        const article = document.createElement("article");
        article.className = "moment-card";
        if (item.id) article.setAttribute("data-id", item.id);
        article.setAttribute("data-date", item.date || "");
        article.setAttribute("data-title", item.title || "");
        article.setAttribute("data-story", item.story || "");

        const ytList = getMomentYoutubeList(item);
        article.setAttribute("data-youtubes", JSON.stringify(ytList));
        article.setAttribute("data-youtube", ytList[0] || "");

        if (Array.isArray(rawItem.previewYoutubes)) {
            article.setAttribute("data-preview-youtubes", JSON.stringify(rawItem.previewYoutubes));
        }
        if (typeof rawItem.previewVideoLimit === "number") {
            article.setAttribute("data-preview-video-limit", String(rawItem.previewVideoLimit));
        }

        const allPhotos = Array.isArray(item.photos) ? item.photos : [];
        article.setAttribute("data-all-photos", JSON.stringify(allPhotos));

        let previewPhotos = allPhotos;
        if (Array.isArray(rawItem.previewPhotos) && rawItem.previewPhotos.length > 0) {
            previewPhotos = rawItem.previewPhotos
                .map((idxOrSrc) => {
                    if (typeof idxOrSrc === "number") return allPhotos[idxOrSrc];
                    return allPhotos.find((p) => p.src === idxOrSrc) || { src: idxOrSrc, alt: item.title };
                })
                .filter(Boolean);
        } else {
            const limit = typeof rawItem.previewLimit === "number" ? rawItem.previewLimit : 4;
            previewPhotos = allPhotos.slice(0, Math.max(0, limit));
        }

        const remainingCount = Math.max(0, allPhotos.length - previewPhotos.length);

        const photosHtml = previewPhotos
            .map((p, idx) => {
                const isLastWithMore = remainingCount > 0 && idx === previewPhotos.length - 1;
                if (isLastWithMore) {
                    return `
                        <div class="moment-preview-more">
                            <img src="${p.src}" alt="${p.alt || item.title}" loading="lazy" decoding="async">
                            <span class="moment-more-badge">+${remainingCount}</span>
                        </div>
                    `;
                }
                return `<img src="${p.src}" alt="${p.alt || item.title}" loading="lazy" decoding="async">`;
            })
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
    const homeMomentsContainer = document.getElementById("home-moments-container");

    function renderMoments() {
        if (momentsContainer && typeof MOMENTS_DATA_LIST !== "undefined") {
            momentsContainer.innerHTML = "";
            MOMENTS_DATA_LIST.forEach((item) => {
                momentsContainer.appendChild(buildMomentCard(item));
            });
        }
        if (homeMomentsContainer && typeof MOMENTS_DATA_LIST !== "undefined") {
            homeMomentsContainer.innerHTML = "";
            MOMENTS_DATA_LIST.filter((item) => item.showOnHome).forEach((item) => {
                homeMomentsContainer.appendChild(buildMomentCard(item));
            });
        }
        bindMomentCardEvents();
    }

    // ৫. ক্যাটাগরি ফিল্টার
    function getFilterCards() {
        return document.querySelectorAll(
            ".works-masonry-grid .card[data-category], .portfolio-grid .card[data-category], .natural-media-grid .natural-media-item[data-category]"
        );
    }

    function applyActiveFilter() {
        const activeBtn = document.querySelector(".filter-btn.active");
        const category = activeBtn ? activeBtn.getAttribute("data-filter") : "all";
        getFilterCards().forEach((card) => {
            const cardCat = card.getAttribute("data-category");
            card.style.display = category === "all" || cardCat === category ? "" : "none";
        });
    }

    const filterBtns = document.querySelectorAll(".filter-btn");
    if (filterBtns.length > 0) {
        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                applyActiveFilter();
            });
        });
    }

    // ৬. পাশের ছবিতে যাওয়ার সুবিধাসহ লাইটবক্স
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox hidden";
    lightbox.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="Close">&times;</button>
        <button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous">&#8592;</button>
        <img src="" alt="Preview">
        <button type="button" class="lightbox-nav lightbox-next" aria-label="Next">&#8594;</button>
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
        lightboxImg.alt = galleryList[currentIndex].alt || "Preview";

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

    function bindZoomables() {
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
    }

    // ৭. স্মরণীয় ঘটনার মোডাল
    const momentModal = document.createElement("div");
    momentModal.className = "moment-modal hidden";
    momentModal.innerHTML = `
        <div class="moment-modal-box" role="dialog" aria-modal="true">
            <button type="button" class="moment-modal-close" aria-label="Close">&times;</button>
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
            frame.title = fallbackTitle || "YouTube Video";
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

    function bindMomentCardEvents() {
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
                let previewYtList = ytList;

                const rawPreviewYt = card.getAttribute("data-preview-youtubes");
                const rawYtLimit = card.getAttribute("data-preview-video-limit");

                if (rawPreviewYt) {
                    try {
                        const parsed = JSON.parse(rawPreviewYt);
                        if (Array.isArray(parsed) && parsed.length > 0) {
                            previewYtList = parsed
                                .map((idxOrUrl) => (typeof idxOrUrl === "number" ? ytList[idxOrUrl] : idxOrUrl))
                                .filter(Boolean);
                        }
                    } catch {}
                } else if (rawYtLimit !== null && rawYtLimit !== "") {
                    const limitNum = Math.max(0, Number(rawYtLimit));
                    previewYtList = ytList.slice(0, limitNum);
                }

                previewYtList.forEach((rawYt) => {
                    const embedUrl = toYoutubeEmbedUrl(rawYt);
                    if (!embedUrl) return;
                    const frame = document.createElement("iframe");
                    frame.src = embedUrl;
                    frame.title = card.getAttribute("data-title") || "YouTube Video";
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

                let photos = [];
                try {
                    photos = JSON.parse(card.getAttribute("data-all-photos") || "[]");
                } catch {
                    photos = [];
                }
                if (!photos.length) {
                    photos = Array.from(card.querySelectorAll("img")).map((img) => ({
                        src: img.getAttribute("src"),
                        alt: img.getAttribute("alt") || titleText
                    }));
                }

                modalDateEl.textContent = dateText;
                modalTitleEl.textContent = titleText;
                modalStoryEl.textContent = storyText;
                renderModalMedia(photos, [], titleText, ytList);
                momentModal.classList.remove("hidden");
            });
        });
    }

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
    // পাসওয়ার্ড বদলাতে চাইলে শুধু নিচের লাইনের লেখাটি পরিবর্তন করো:
    const PRIVATE_PASSWORD = "135791";

    const privateForm = document.getElementById("private-lock-form");
    const privateInput = document.getElementById("private-pass-input");
    const privateError = document.getElementById("private-error-msg");
    const privateDetails = document.getElementById("private-details-card");

    function renderPrivateRows() {
        if (!privateDetails) return;
        const records = UI_TEXT[currentLang].private_records;
        privateDetails.innerHTML = "";

        records.forEach((item) => {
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
        lockBtn.textContent = UI_TEXT[currentLang].private_lock;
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

            if (entered === PRIVATE_PASSWORD) {
                renderPrivateRows();
                privateDetails.classList.remove("hidden");
                if (privateError) privateError.textContent = "";
                privateInput.value = "";
            } else {
                privateDetails.innerHTML = "";
                privateDetails.classList.add("hidden");
                if (privateError) {
                    privateError.textContent = UI_TEXT[currentLang].private_wrong_pass;
                }
            }
        });
    }

    // ৯. পেজের স্থির টেক্সট অনুবাদ ও ভাষা বাটন
    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("portfolio_lang", lang);
        document.documentElement.setAttribute("lang", lang);

        const t = UI_TEXT[lang];

        const langBtn = document.getElementById("lang-toggle");
        if (langBtn) langBtn.textContent = t.lang_btn;

        if (themeBtn) themeBtn.textContent = t.theme_btn;

        // Navbar links
        const navLinks = document.querySelectorAll(".nav-links a");
        const navKeys = ["nav_home", "nav_works", "nav_gallery", "nav_moments", "nav_private"];
        navLinks.forEach((a, idx) => {
            if (navKeys[idx]) a.textContent = t[navKeys[idx]];
        });

        // Back to home buttons
        document.querySelectorAll(".back-home-wrap .btn").forEach((btn) => {
            btn.textContent = t.back_home;
        });

        // Footer
        document.querySelectorAll(".footer").forEach((footer) => {
            const pList = footer.querySelectorAll("p");
            if (pList.length > 1) {
                pList[0].innerHTML = t.footer_social;
                pList[pList.length - 1].innerHTML = t.footer_copy;
            } else if (pList.length === 1) {
                pList[0].innerHTML = t.footer_copy;
            }
        });

        // Home page specific elements
        const badge = document.querySelector(".hero .badge");
        if (badge) badge.textContent = t.hero_badge;

        const heroH1 = document.querySelector(".hero h1");
        if (heroH1) heroH1.innerHTML = t.hero_title;

        const heroSub = document.querySelector(".hero .subtitle");
        if (heroSub) heroSub.textContent = t.hero_subtitle;

        const heroBio = document.querySelector(".hero .bio");
        if (heroBio) heroBio.innerHTML = t.hero_bio;

        const heroBtns = document.querySelectorAll(".hero-btns .btn");
        if (heroBtns[0]) heroBtns[0].textContent = t.hero_btn_works;
        if (heroBtns[1]) heroBtns[1].textContent = t.hero_btn_gallery;

        const eduSection = document.getElementById("education");
        if (eduSection) {
            const h2 = eduSection.querySelector(".section-header h2");
            const p = eduSection.querySelector(".section-header p");
            if (h2) h2.innerHTML = t.edu_title;
            if (p) p.innerHTML = t.edu_subtitle;

            const eduCards = eduSection.querySelectorAll(".portfolio-grid .card");
            if (eduCards[0]) {
                eduCards[0].querySelector(".tag").textContent = t.edu1_tag;
                eduCards[0].querySelector("h3").textContent = t.edu1_name;
                const addrNode = eduCards[0].querySelector(".edu-address");
                if (addrNode) addrNode.lastChild.textContent = " " + t.edu1_addr;
                const descP = eduCards[0].querySelectorAll(".card-body > p")[1];
                if (descP) descP.textContent = t.edu1_desc;
            }
            if (eduCards[1]) {
                eduCards[1].querySelector(".tag").textContent = t.edu2_tag;
                eduCards[1].querySelector("h3").textContent = t.edu2_name;
                const addrNode = eduCards[1].querySelector(".edu-address");
                if (addrNode) addrNode.lastChild.textContent = " " + t.edu2_addr;
                const descP = eduCards[1].querySelectorAll(".card-body > p")[1];
                if (descP) descP.textContent = t.edu2_desc;
            }

            eduSection.querySelectorAll(".edu-links").forEach((group) => {
                const links = group.querySelectorAll(".edu-link span");
                if (links[0]) links[0].textContent = t.edu_web;
                if (links[1]) links[1].textContent = t.edu_fb;
            });
        }

        // Works page or home works section
        if (worksContainer) {
            const sec = worksContainer.closest(".section");
            if (sec) {
                const h2 = sec.querySelector(".section-header h2");
                const p = sec.querySelector(".section-header p");
                if (h2) h2.innerHTML = t.works_title;
                if (p) p.innerHTML = t.works_sub;
            }
            const fBtns = document.querySelectorAll(".filter-btn");
            if (fBtns[0]) fBtns[0].textContent = t.filter_all;
            if (fBtns[1]) fBtns[1].textContent = t.filter_design;
            if (fBtns[2]) fBtns[2].textContent = t.filter_video;
        } else if (homeWorksContainer) {
            const sec = homeWorksContainer.closest(".section");
            if (sec) {
                const h2 = sec.querySelector(".section-header h2");
                const p = sec.querySelector(".section-header p");
                const moreBtn = sec.querySelector(".section-footer-btn .btn");
                if (h2) h2.innerHTML = t.home_works_title;
                if (p) p.innerHTML = t.home_works_sub;
                if (moreBtn) moreBtn.textContent = t.home_works_more;
            }
        }

        // Gallery page or home gallery section
        if (galleryContainer) {
            const sec = galleryContainer.closest(".section");
            if (sec) {
                const h2 = sec.querySelector(".section-header h2");
                const p = sec.querySelector(".section-header p");
                if (h2) h2.innerHTML = t.gallery_title;
                if (p) p.textContent = t.gallery_sub;
            }
            const fBtns = document.querySelectorAll(".filter-btn");
            if (fBtns[0]) fBtns[0].textContent = t.filter_all;
            if (fBtns[1]) fBtns[1].textContent = t.filter_photo;
            if (fBtns[2]) fBtns[2].textContent = t.filter_video;
        } else if (homeGalleryContainer) {
            const sec = homeGalleryContainer.closest(".section");
            if (sec) {
                const h2 = sec.querySelector(".section-header h2");
                const p = sec.querySelector(".section-header p");
                const moreBtn = sec.querySelector(".section-footer-btn .btn");
                if (h2) h2.innerHTML = t.home_gal_title;
                if (p) p.textContent = t.home_gal_sub;
                if (moreBtn) moreBtn.textContent = t.home_gal_more;
            }
        }

        // Moments page or home moments section
        if (momentsContainer) {
            const sec = momentsContainer.closest(".section");
            if (sec) {
                const h2 = sec.querySelector(".section-header h2");
                const p = sec.querySelector(".section-header p");
                if (h2) h2.innerHTML = t.moments_title;
                if (p) p.textContent = t.moments_sub;
            }
        } else if (homeMomentsContainer) {
            const sec = homeMomentsContainer.closest(".section");
            if (sec) {
                const h2 = sec.querySelector(".section-header h2");
                const p = sec.querySelector(".section-header p");
                const moreBtn = sec.querySelector(".section-footer-btn .btn");
                if (h2) h2.innerHTML = t.home_mom_title;
                if (p) p.textContent = t.home_mom_sub;
                if (moreBtn) moreBtn.textContent = t.home_mom_more;
            }
        }

        // Private page elements
        if (privateForm) {
            const sec = privateForm.closest(".section");
            if (sec) {
                const h2 = sec.querySelector(".section-header h2");
                const p = sec.querySelector(".section-header p");
                if (h2) h2.innerHTML = t.private_title;
                if (p) p.textContent = t.private_sub;
            }
            if (privateInput) privateInput.placeholder = t.private_placeholder;
            const submitBtn = privateForm.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.textContent = t.private_unlock;
            if (privateDetails && !privateDetails.classList.contains("hidden")) {
                renderPrivateRows();
            }
        }

        renderWorks();
        renderGallery();
        renderMoments();
        applyActiveFilter();
        bindZoomables();
    }

    const langToggleBtn = document.getElementById("lang-toggle");
    if (langToggleBtn) {
        langToggleBtn.addEventListener("click", () => {
            const nextLang = currentLang === "bn" ? "en" : "bn";
            applyLanguage(nextLang);
        });
    }

    applyLanguage(currentLang);
});