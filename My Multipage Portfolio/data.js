// ১. শখের কাজ (Works - works.html ও index.html এর জন্য)
const WORKS_DATA_LIST = [
    {
        id: "poster-1",
        showOnHome: true,
        category: "design",
        image: "assets/Design/1.jpeg",
        youtube: "",
        bn: {
            tag: "ডিজাইন",
            title: "পোস্টার",
            accentTitle: "ডিজাইন",
            desc: "ইভেন্টের জন্য তৈরি ডিজাইন।"
        },
        en: {
            tag: "Design",
            title: "Poster",
            accentTitle: "Design",
            desc: "Design created for an event."
        }
    },
    {
        id: "poster-2",
        showOnHome: true,
        category: "design",
        image: "assets/Design/2.jpeg",
        youtube: "",
        bn: {
            tag: "ডিজাইন",
            title: "পোস্টার",
            accentTitle: "ডিজাইন",
            desc: "অনুশীলনের উদ্দেশ্যে তৈরি ডিজাইন।"
        },
        en: {
            tag: "Design",
            title: "Poster",
            accentTitle: "Design",
            desc: "Design created for practice."
        }
    },
    {
        id: "video-1",
        showOnHome: false,
        category: "video",
        image: "",
        youtube: "https://www.youtube.com/embed/4cUC5sFa_Tw?si=pDjWnkC75Rf7OybX",
        bn: {
            tag: "ভিডিও",
            title: "ভিডিও",
            accentTitle: "এডিটিং",
            desc: "অনুশীলনের উদ্দেশ্যে তৈরি ভিডিও"
        },
        en: {
            tag: "Video",
            title: "Video",
            accentTitle: "Editing",
            desc: "Video edited for practice."
        }
    },
    {
        id: "profile-design-1",
        showOnHome: false,
        category: "design",
        image: "assets/Design/3.jpeg",
        youtube: "",
        bn: {
            tag: "ডিজাইন",
            title: "নিজের ছবি",
            accentTitle: "ডিজাইন",
            desc: "নিজের নাম ও ছবি দিয়ে শখ করে তৈরি ডিজাইন।"
        },
        en: {
            tag: "Design",
            title: "Portrait",
            accentTitle: "Design",
            desc: "Personal design created with my name and photo out of interest."
        }
    },
    {
        id: "video-2",
        showOnHome: true,
        category: "video",
        image: "",
        youtube: "https://www.youtube.com/embed/ig_-y18xr10?si=BS5c_sd42Mhu-O-2",
        bn: {
            tag: "ভিডিও",
            title: "ভিডিও",
            accentTitle: "ভিডিও",
            desc: "গ্রামের নদীকে কেন্দ্র করে তৈরি ভিডিও"
        },
        en: {
            tag: "Video",
            title: "Video",
            accentTitle: "Project",
            desc: "Video centered around a village river."
        }
    },
    {
        id: "business-card-1",
        showOnHome: false,
        category: "design",
        image: "assets/Design/4.jpeg",
        youtube: "",
        bn: {
            tag: "ডিজাইন",
            title: "বিসনেস কার্ড",
            accentTitle: "ডিজাইন",
            desc: "অনুশীলনের উদ্দেশ্যে তৈরি ডিজাইন।"
        },
        en: {
            tag: "Design",
            title: "Business Card",
            accentTitle: "Design",
            desc: "Design created for practice."
        }
    },
    {
        id: "video-3",
        showOnHome: false,
        category: "video",
        image: "",
        youtube: "https://www.youtube.com/embed/1FDkYNtyVrQ?si=0Dioy9xbhbw3-g43",
        bn: {
            tag: "ভিডিও",
            title: "ভিডিও",
            accentTitle: "এডিটিং",
            desc: "অনুশীলনের উদ্দেশ্যে তৈরি ভিডিও"
        },
        en: {
            tag: "Video",
            title: "Video",
            accentTitle: "Editing",
            desc: "Video edited for practice."
        }
    },
    {
        id: "post-design-1",
        showOnHome: true,
        category: "design",
        image: "assets/Design/5.jpeg",
        youtube: "",
        bn: {
            tag: "ডিজাইন",
            title: "পোস্ট",
            accentTitle: "ডিজাইন",
            desc: "সোশাল মিডিয়ায় পোস্টের জন্য তৈরি ডিজাইন।"
        },
        en: {
            tag: "Design",
            title: "Social Post",
            accentTitle: "Design",
            desc: "Design created for social media posts."
        }
    },
    {
        id: "video-4",
        showOnHome: true,
        category: "video",
        image: "",
        youtube: "https://www.youtube.com/embed/6UTRXhs6e7c?si=BX5Bm4wFEhphJtRF",
        bn: {
            tag: "ভিডিও",
            title: "ভিডিও",
            accentTitle: "এডিটিং",
            desc: "ছোটো ভাইয়ের আবদারে তার ভিডিওর এডিট করে দেওয়া"
        },
        en: {
            tag: "Video",
            title: "Video",
            accentTitle: "Editing",
            desc: "Edited a video at my younger brother's request."
        }
    }
];

// ২. গ্যালারি (Gallery - gallery.html ও index.html এর ক্যামেরাবন্দি মুহূর্ত)
const GALLERY_DATA_LIST = [
    { type: "photo", src: "assets/Gallery/1.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/2.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/3.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/4.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/5.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/6.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/7.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/8.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/9.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/10.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/11.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/12.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/13.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/14.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/15.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/16.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/17.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/18.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/19.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/20.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/21.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/22.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/23.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/24.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/25.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/26.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/27.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/28.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/29.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/30.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "video", youtube: "https://www.youtube.com/embed/5l51_tI4cEA?si=gjG6v1Yy4Y6Q6TuD", title: "YouTube Video", showOnHome: false },
    { type: "photo", src: "assets/Gallery/31.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/32.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/33.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/34.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/35.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/36.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/37.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/38.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/39.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/40.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/41.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/42.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/43.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/44.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/45.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/46.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/47.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/48.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/49.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/50.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/51.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/52.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/53.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/54.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/55.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/56.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/57.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/58.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/59.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/60.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/61.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/62.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "video", youtube: "https://www.youtube.com/embed/IskhN7tbUoo?si=bcfJSmktND1RfGLF", title: "YouTube Video", showOnHome: false },
    { type: "photo", src: "assets/Gallery/63.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/64.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/65.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/66.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/67.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/68.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/69.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/70.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/71.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/72.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/73.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/74.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/75.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/76.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/77.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/78.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/79.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/80.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/81.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/82.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/83.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/84.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/85.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/86.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/87.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/88.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/89.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/90.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
    { type: "photo", src: "assets/Gallery/91.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/92.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/93.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/94.jpeg", alt: "গ্যালারির ছবি", showOnHome: false },
    { type: "photo", src: "assets/Gallery/95.jpeg", alt: "গ্যালারির ছবি", showOnHome: true },
];

// ৩. স্মরণীয় ঘটনা (Moments - moments.html ও index.html এর জন্য)
const MOMENTS_DATA_LIST = [
    {
        id: "school-farewell",
        showOnHome: true,
        previewLimit: 4,
        previewPhotos: [0, 1, 2, 3,], // অথবা ["assets/Moments/School/1.jpg", "..."]
        previewVideoLimit: 1,
        previewYoutubes: [0],
        youtubes: [
            "https://youtu.be/H1pWNbD8E0w?si=eMuJiThmjtpKIKFG"
        ],
        photos: [
            { src: "assets/Moments/School/1.jpeg", alt: "স্কুলের বিদায় অনুষ্ঠান ১" },
            { src: "assets/Moments/School/2.jpeg", alt: "স্কুলের বিদায় অনুষ্ঠান ২" },
            { src: "assets/Moments/School/3.jpeg", alt: "স্কুলের বিদায় অনুষ্ঠান ৩" },
            { src: "assets/Moments/School/4.jpeg", alt: "স্কুলের বিদায় অনুষ্ঠান ৪" },
            { src: "assets/Moments/School/5.jpeg", alt: "স্কুলের বিদায় অনুষ্ঠান ৫" },
            { src: "assets/Moments/School/6.jpeg", alt: "স্কুলের বিদায় অনুষ্ঠান ৬" }
        ],
        bn: {
            date: "১৬/০৪/২০২৬ খ্রীঃ",
            title: "স্কুলের বিদায় অনুষ্ঠান",
            excerpt: "আবদুল মালেক মাস্টার কিন্ডারগার্টেন এন্ড হাই স্কুল থেকে বিদায়ের স্মৃতি...",
            story: "সাধারণত মানুষ স্কুল লাইফের জন্য যে সময় পায় আমি সেই সময়ের অধিকাংশ সময় কওমী মাদরাসা নামক জেলখানায় বন্দি ছিলাম। তাই আমি আমার হাই স্কুল লাইফে শুধুমাত্র একটি স্কুলেই অধ্যায়নের সুযোগ পাই। স্কুলটি হচ্ছে আবদুল মালেক মাস্টার কিন্ডারগার্টেন এন্ড হাই স্কুল। এখানে আমি ২০২৪ সাল থেকে পড়াশোনা করি এবং ২০২৬ সালের SSC পরীক্ষা দেওয়ার মাধ্যমে আমার জীবনের একমাত্র হাই স্কুল থেকে বিদায় নেই যেখানে আমি মাত্র দুই বছর পড়াশোনা করি। যখন আমাদের বিদায় অনুষ্ঠান হয় আমার তখন মনে হচ্ছিলো আমি যেনো এইতো কিছুদিন আগে এই স্কুলে এসে ভর্তি হই। যদিও এই কথাটি সবাই বলে। আগে এই কথাটি শুনে অনেক হাসতাম। কিন্তু সেদিন আমি নিজেই উপলব্ধি করতে পারি এই কথার অর্থ। আমি খুব মিস করবো আমার সেই স্কুল যেখানে আমি আমার দুটি বছর কাটিয়েছি।"
        },
        en: {
            date: "16/04/2026",
            title: "School Farewell Ceremony",
            excerpt: "Farewell memories after completing the 2026 SSC exam from Abdul Malek Master Kindergarten & High School...",
            story: "During the years typically spent in school life, I spent much of my time in a madrasa environment. Because of that, I got the chance to study in only one high school—Abdul Malek Master Kindergarten & High School. I studied there starting in 2024 and said farewell after taking my 2026 SSC exam, spending two memorable years there. During the farewell event, it felt as if I had just enrolled a short while ago—something I used to laugh at when others said it, until I truly felt its meaning that day. I will deeply miss the school where I spent those two years."
        }
    },
    {
        id: "victory-day-2026",
        showOnHome: true,
        previewLimit: 4,
        previewPhotos: [0, 4, 12, 9], // অথবা ["assets/Moments/School/1.jpg", "..."]
        previewVideoLimit: 1, // কার্ডে সর্বোচ্চ ১টি ভিডিও প্রিভিউ হবে
        previewYoutubes: [0],
        // previewYoutubes: [0], // নির্দিষ্ট ভিডিওর ইনডেক্স বা লিংক দিতে চাইলে এই লাইনটি ব্যবহার করো
        youtubes: [
            "https://youtu.be/aEecBRbCi1A",
            "https://youtu.be/Ye_FSGrQsH8?si=a1gp1dUseVkCdwQ3",
            "https://youtu.be/SPzIyKpjYe8",
            "https://youtube.com/shorts/iOFgf_X95yw?feature=share",
            "https://www.youtube.com/live/ghyD9Q4rFfg?si=dEoFIs6DOzpIt4Yx",
        ],
        photos: [
            { src: "assets/Moments/16December2026/1.jpeg", alt: "16December2026 1" },
            { src: "assets/Moments/16December2026/2.jpeg", alt: "16December2026 2" },
            { src: "assets/Moments/16December2026/3.jpeg", alt: "16December2026 3" },
            { src: "assets/Moments/16December2026/4.jpeg", alt: "16December2026 4" },
            { src: "assets/Moments/16December2026/5.jpeg", alt: "16December2026 5" },
            { src: "assets/Moments/16December2026/6.jpeg", alt: "16December2026 6" },
            { src: "assets/Moments/16December2026/7.jpeg", alt: "16December2026 7" },
            { src: "assets/Moments/16December2026/8.jpeg", alt: "16December2026 8" },
            { src: "assets/Moments/16December2026/9.jpeg", alt: "16December2026 9" },
            { src: "assets/Moments/16December2026/10.jpeg", alt: "16December2026 10" },
            { src: "assets/Moments/16December2026/11.jpeg", alt: "16December2026 11" },
            { src: "assets/Moments/16December2026/12.jpeg", alt: "16December2026 12" },
            { src: "assets/Moments/16December2026/13.jpeg", alt: "16December2026 13" }
        ],
        bn: {
            date: "১৪/১২/২০২৬ খ্রীঃ ও ১৬/১২/২০২৬ খ্রীঃ",
            title: "বিজয় দিবস কুচকাওয়াজ ও সমাবেশ ২০২৬",
            excerpt: "২০২৬ সালের এক অন্যরকম বিজয় দিবস উদযাপনের স্মৃতি...",
            story: `২০২৬ সালের মহান বিজয় দিবসটি আমার কাছে ছিল সম্পূর্ণ ভিন্ন ও বিশেষ এক অভিজ্ঞতা। দিবসটি উপলক্ষে জাতীয় স্টেডিয়ামে আয়োজিত শিশু-কিশোর সমাবেশ ও কুচকাওয়াজে অন্যান্য শিক্ষা প্রতিষ্ঠানের পাশাপাশি অংশ নেয় আমার প্রিয় প্রতিষ্ঠান বীরশ্রেষ্ঠ নূর মোহাম্মদ পাবলিক কলেজ। পাশাপাশি স্টেডিয়ামের গ্যালারি থেকে প্লেকার্ড উত্তোলনের বিশেষ দায়িত্বের জন্যও আমাদের কলেজ নির্বাচিত হয়।

সেই প্রস্তুতির অংশ হিসেবে ১৪ ডিসেম্বর ২০২৬ তারিখে স্টেডিয়ামে উপস্থিত থেকে সব অনুশীলন শেষ করি। এরপর ১৬ ডিসেম্বর মূল অনুষ্ঠানে যোগ দেওয়ার সৌভাগ্য হয়। মাঠে ও গ্যালারির সেই পরিবেশে মাননীয় প্রধানমন্ত্রীকে খুব কাছ থেকে সরাসরি দেখার মতো অসংখ্য স্মরণীয় মুহূর্ত যুক্ত হয় দিনটিতে। সব মিলিয়ে, ২০২৬ সালের ১৬ ডিসেম্বর আমার জীবনের অন্যতম অবিস্মরণীয় দিন হয়ে থাকবে।`
        },
        en: {
            date: "14/12/2026 & 16/12/2026",
            title: "Victory Day Parade & Assembly 2026",
            excerpt: "Memories of a unique Victory Day celebration in 2026...",
            story: `Victory Day 2026 was a completely different and special experience for me. Alongside other institutions at the National Stadium children and youth assembly and parade, my beloved institution Birsreshtha Noor Mohammad Public College took part. Our college was also selected for the special duty of raising placards from the stadium gallery.

As part of the preparation, I attended the stadium on December 14, 2026, and completed all rehearsals. Then I had the fortune of joining the main event on December 16. In that atmosphere on the field and in the gallery, many memorable moments were added, including seeing the Honorable Prime Minister directly from very close. All in all, December 16, 2026, will remain one of the most unforgettable days of my life.`
        }
    }
];