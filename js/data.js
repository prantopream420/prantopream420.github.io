/* ==========================================================================
   Structured Portfolio Data & Fallback GitHub Snapshot
   Note: Strictly excludes educational details per user preference.
   ========================================================================== */

window.PORTFOLIO_DATA = {
    profile: {
        name: "Pranto Pream",
        handle: "prantopream420",
        location: "Dhaka, Bangladesh",
        email: "prantopream@gmail.com",
        phone: "+880 1846-562146",
        phoneRaw: "8801846562146",
        github: "https://github.com/prantopream420",
        linkedin: "https://www.linkedin.com/in/pranto-pream-55608a239/",
        youtube: "https://youtube.com/@mdlppream",
        facebookProfile: "https://www.facebook.com/djpranto.pream",
        facebookPage: "https://www.facebook.com/vibevlogs1122",
        roles: [
            "IT & Technical Support Specialist",
            "Junior QA & Software Tester",
            "Linux & Android Systems Builder",
            "Event & Creative Photographer"
        ],
        summary: "IT and technical support professional with 5+ years of hands-on experience supporting laptops, PCs, operating systems, software installation, configuration, and practical troubleshooting. Combines strong customer communication and product consultation with real-world engineering across Linux & Ubuntu, Android/AOSP, device recovery, QA testing, and visual storytelling."
    },

    highlights: [
        {
            id: "highlight-it",
            badge: "01 · Core Expertise",
            title: "IT Support & Troubleshooting",
            short: "5+ years diagnosing laptop/PC hardware and OS faults, configuring systems, and delivering clear, practical resolutions.",
            bullets: [
                "Hands-on diagnostics across Windows, Ubuntu Linux, and macOS environments.",
                "End-to-end hardware evaluation, driver recovery, and OS deployment.",
                "Translating complex technical specs into clear customer & business recommendations.",
                "Fast-paced retail & client support combining technical accuracy with product consultation."
            ],
            tags: ["Hardware Diagnostics", "Windows & Linux", "OS Setup", "Client Consultation"],
            ctaLabel: "Explore Experience",
            ctaHref: "about.html"
        },
        {
            id: "highlight-qa",
            badge: "02 · Quality Engineering",
            title: "QA & Software Testing",
            short: "Structured bug reproduction, root-cause isolation, expected-vs-actual defect reporting, and functional validation.",
            bullets: [
                "Design clear test cases and test scenarios aligned with SDLC and STLC workflows.",
                "Perform functional, regression, and exploratory testing across desktop, mobile, and web apps.",
                "Isolate root causes with logs, ADB/system monitors, and REST/JSON API verification.",
                "Write reproducible defect reports with clear steps, environment specs, and expected vs. actual results."
            ],
            tags: ["Bug Reproduction", "SDLC / STLC", "REST/JSON API", "Regression Testing"],
            ctaLabel: "View Skills Matrix",
            ctaHref: "about.html#skills"
        },
        {
            id: "highlight-code",
            badge: "03 · Open Source Builds",
            title: "Linux, Android & App Dev",
            short: "Shipping real utilities on GitHub — from Ubuntu fingerprint & Face ID modules to Camera2 apps, OrangeFox trees, and POS tools.",
            bullets: [
                "Patched libfprint & PAM authentication for HP ProBook 440 G8 on Ubuntu.",
                "Built HyperCam (Camera2 + NDK C++ + Jetpack Compose) and VoltMatrix Device Monitor.",
                "Maintained OpenCore Hackintosh EFI configs and OrangeFox Android recovery bring-ups.",
                "All public repositories sync live on the dedicated GitHub Projects child page."
            ],
            tags: ["Linux / PAM", "Kotlin / Android", "Python / TypeScript", "Git & GitHub"],
            ctaLabel: "Open GitHub Hub",
            ctaHref: "projects.html"
        },
        {
            id: "highlight-photo",
            badge: "04 · Creative Direction",
            title: "Photography & Leadership",
            short: "Co-Head of Photography at UIU APP Forum — covering concerts, club nights, tech showcases, and weddings.",
            bullets: [
                "Coordinated multi-photographer teams across high-tempo live concerts and university showcases.",
                "Led visual coverage and rapid post-processing workflows in Adobe Lightroom.",
                "Helped grow UIU Photography Club social media reach and engagement by 75%.",
                "Curated 11+ Google Photos and Google Drive event collections."
            ],
            tags: ["Event Coverage", "Adobe Lightroom", "Team Leadership", "Live Concerts"],
            ctaLabel: "Browse Albums",
            ctaHref: "gallery.html"
        }
    ],

    experience: [
        {
            id: "exp-login-gadget",
            period: "Jan 2021 – Present",
            org: "Login Gadget",
            role: "IT & Sales Executive",
            badge: "5+ Years · Full-Time",
            summary: "Frontline technical support, hardware diagnostics, OS configuration, and consultative laptop/PC sales in a fast-paced retail environment.",
            bullets: [
                "Provide day-to-day technical assistance for laptops, PCs, operating systems, software installation, configuration, and common customer issues.",
                "Diagnose hardware and software problems, guide users through practical solutions, and verify complete issue resolution.",
                "Match laptop and accessory configurations to customer requirements and budget; communicate technical specifications, pricing, and commercial terms accurately.",
                "Bridge deep technical troubleshooting with clear customer service, product consultation, and commercial communication."
            ],
            tags: ["IT Support", "Hardware Troubleshooting", "Windows & Linux", "Product Consultation", "Quotations & Specs"]
        },
        {
            id: "exp-app-forum",
            period: "Sep 2024 – Apr 2026",
            org: "UIU APP Forum",
            role: "Co-Head of Photography",
            badge: "Leadership · Visual Media",
            summary: "Directed photography operations and visual content delivery for campus-wide events, tech showcases, and cultural programs.",
            bullets: [
                "Coordinated photography-related activities and assigned coverage roles across university events under tight deadlines.",
                "Supported visual, editorial, and social media content requirements in collaboration with event and marketing teams.",
                "Delivered rapid color-graded photo sets from concerts, project exhibitions, and club nights."
            ],
            tags: ["Team Coordination", "Event Photography", "Lightroom", "Content Strategy", "Live Coverage"]
        },
        {
            id: "exp-photo-club",
            period: "2022 – 2025",
            org: "UIU Photography Club",
            role: "Executive & Event Photographer",
            badge: "Community · Creative",
            summary: "Active event photographer and executive contributor driving campus visual coverage and digital audience growth.",
            bullets: [
                "Covered 100+ university events, stage performances, and project shows.",
                "Drove event engagement and helped grow club social media presence by 75% through consistent visual storytelling.",
                "Mentored junior photographers on camera handling, composition, and event workflow."
            ],
            tags: ["Photography", "Event Coverage", "Social Growth +75%", "Visual Storytelling"]
        }
    ],

    skills: [
        {
            id: "skill-it",
            badge: "Domain 01",
            title: "IT & Technical Support",
            summary: "End-to-end hardware and OS lifecycle support for laptops, desktops, and everyday business workflows.",
            tags: ["Hardware Troubleshooting", "Windows & Linux Setup", "Software Installation", "Driver Recovery", "User Assistance", "Quotations & Specs"],
            details: [
                "Diagnose boot failures, thermal throttling, storage/RAM faults, and peripheral/sensor malfunctions.",
                "Perform clean OS installations, dual-boot setups, BIOS/UEFI tuning, and driver patching.",
                "Advise customers and teams on hardware-to-budget matching and technical specifications."
            ]
        },
        {
            id: "skill-qa",
            badge: "Domain 02",
            title: "QA Foundations & Testing",
            summary: "Methodical quality assurance mindset focused on reproducibility, edge-case discovery, and clear reporting.",
            tags: ["Bug Reproduction", "Root-Cause Isolation", "Defect Documentation", "Test Case Design", "Functional & Regression", "SDLC & STLC", "REST / JSON API Testing"],
            details: [
                "Write clear expected-vs-actual defect reports with logs, environment specs, and reproduction steps.",
                "Verify UI flows, API responses, and hardware/OS edge cases across iterative builds.",
                "Apply SDLC and STLC principles to track defects from discovery through regression verification."
            ]
        },
        {
            id: "skill-linux",
            badge: "Domain 03",
            title: "Linux & Systems",
            summary: "Deep hands-on Ubuntu/Linux troubleshooting, PAM authentication, kernel/driver patching, and automation.",
            tags: ["Ubuntu CLI", "libfprint Patching", "PAM & GDM", "Bash Scripting", "Package Management", "OpenCore EFI", "System Monitoring"],
            details: [
                "Built and packaged self-contained Ubuntu recovery installers with GUI/CLI tooling.",
                "Worked with PAM modules, OpenCV biometrics, and GTK4/libadwaita system utilities.",
                "Configured OpenCore 1.0.9 EFI, ACPI SSDTs, and USB mapping for laptop hardware."
            ]
        },
        {
            id: "skill-android",
            badge: "Domain 04",
            title: "Android & AOSP",
            summary: "Device bring-up, custom recovery engineering, and native Android application development.",
            tags: ["ADB & Fastboot", "OrangeFox Recovery", "Device Trees", "vendor_boot", "Camera2 & NDK C++", "Jetpack Compose"],
            details: [
                "Brought up OrangeFox recovery and device trees for Xiaomi Luming (vendor_boot architecture).",
                "Built native Android apps using Kotlin, Jetpack Compose, Camera2 API, and NDK C++.",
                "Experienced in device debugging via ADB logcat, fastboot flashing, and kernel/boot inspection."
            ]
        },
        {
            id: "skill-dev",
            badge: "Domain 05",
            title: "Programming & Tooling",
            summary: "Practical multi-language development for utilities, monitoring tools, web apps, and scripts.",
            tags: ["Python", "Kotlin", "Java", "TypeScript", "C / C++", "SQL Fundamentals", "Git & GitHub"],
            details: [
                "Develop cross-domain projects ranging from desktop system tools to mobile apps and web interfaces.",
                "Comfortable reading and debugging unfamiliar codebases, Makefiles, and build pipelines.",
                "Daily Git & GitHub workflow for version control, issue tracking, and release management."
            ]
        },
        {
            id: "skill-media",
            badge: "Domain 06",
            title: "Creative & Communication",
            summary: "Visual storytelling and bilingual technical communication in English and Bengali.",
            tags: ["Event Photography", "Adobe Lightroom", "Video Editing", "Technical Documentation", "Bengali & English", "Customer Communication"],
            details: [
                "100+ events photographed across concerts, club nights, project shows, and ceremonies.",
                "Write clean technical documentation, setup guides, and client-facing product briefs.",
                "Fluent communication in both Bengali and English across technical and commercial audiences."
            ]
        }
    ],

    albums: [
        {
            id: "album-club-night",
            category: "Club Events",
            tag: "UIU APP Forum",
            title: "UIU App Forum — Club Night",
            desc: "Photography coverage of UIU APP Forum club activities, portraits, and behind-the-scenes team moments.",
            cover: "images/modern/album-club.svg",
            platform: "Google Photos",
            url: "https://photos.app.goo.gl/SmSs3C7RSkux7MQ36",
            details: "Captured candid moments, stage segments, and leadership highlights during UIU APP Forum's flagship club night."
        },
        {
            id: "album-appf-pics",
            category: "Club Events",
            tag: "Photography Club",
            title: "APPF — Club Pics",
            desc: "Selected frames from UIU Photography Club gatherings, creative walks, and indoor sessions.",
            cover: "images/modern/album-club.svg",
            platform: "Google Photos",
            url: "https://photos.app.goo.gl/SaTYs9ok2nDYBuee8",
            details: "Curated gallery showcasing lighting experiments, group portraits, and campus storytelling with the photography club."
        },
        {
            id: "album-club-drive",
            category: "Club Events",
            tag: "Full-Res Drive",
            title: "Club Events — Drive Collection",
            desc: "Full-resolution archive from university club programs, orientations, and executive sessions.",
            cover: "images/modern/album-club.svg",
            platform: "Google Drive",
            url: "https://drive.google.com/drive/folders/1xD_LiZcGpDwd7VVko9-ec8pN3SBhvTcH?usp=drive_link",
            details: "High-resolution archive maintained for club publications, banners, and social media campaigns."
        },
        {
            id: "album-odyssey",
            category: "Concerts",
            tag: "Odyssey 2025",
            title: "Concert Photography — Odyssey",
            desc: "High-energy stage coverage from Odyssey 2025 capturing dramatic spotlights, performers, and crowd atmosphere.",
            cover: "images/modern/album-concert.svg",
            platform: "Google Photos",
            url: "https://photos.app.goo.gl/K9zE3nZZE1t4VvsMA",
            details: "Low-light concert photography balancing fast shutter speeds, rich stage colors, and raw live energy."
        },
        {
            id: "album-live-show",
            category: "Concerts",
            tag: "Jan 2025",
            title: "Concert Photography — Live Show",
            desc: "Live musical performance shots highlighting stage presence, rim lighting, and emotional peaks.",
            cover: "images/modern/album-concert.svg",
            platform: "Google Photos",
            url: "https://photos.app.goo.gl/b4Z75QmmiuT9jnuN8",
            details: "Editorial live music set photographed from pit and crowd angles with custom Lightroom color grading."
        },
        {
            id: "album-proj-1",
            category: "Project Shows",
            tag: "Exhibition Vol. 1",
            title: "Club Project Show — Vol. 1",
            desc: "Documenting student hardware prototypes, demos, and project exhibition booths.",
            cover: "images/modern/album-showcase.svg",
            platform: "Google Photos",
            url: "https://photos.app.goo.gl/n4g3Ffc6nB6pskm98",
            details: "Focused on capturing presenters demonstrating software and hardware builds to judges and visitors."
        },
        {
            id: "album-proj-2",
            category: "Project Shows",
            tag: "Exhibition Vol. 2",
            title: "Club Project Show — Vol. 2",
            desc: "Extended coverage of university tech demos, judging rounds, and winning teams.",
            cover: "images/modern/album-showcase.svg",
            platform: "Google Photos",
            url: "https://photos.app.goo.gl/ZYDBGTF84MTzqTu88",
            details: "Second volume covering afternoon showcases, award moments, and team celebrations."
        },
        {
            id: "album-proj-drive",
            category: "Project Shows",
            tag: "Full Archive",
            title: "Project Show — Full Drive Collection",
            desc: "Complete uncompressed exhibition photography archive hosted on Google Drive.",
            cover: "images/modern/album-showcase.svg",
            platform: "Google Drive",
            url: "https://drive.google.com/drive/folders/15PFtJ5rEGOpY-2mA8FOjNdFU5ipTFZjm?usp=sharing",
            details: "Complete full-resolution deliverables ready for institutional reports and event recaps."
        },
        {
            id: "album-july",
            category: "Documentary",
            tag: "July 2024",
            title: "July Moments — A Special Album",
            desc: "Documentary street and atmosphere frames from July 2024 — moments worth remembering.",
            cover: "images/modern/album-july.svg",
            platform: "Google Drive",
            url: "https://drive.google.com/drive/folders/1l2_D6Xnj79S8oYjt7_vub2IQluUNWkhq?usp=sharing",
            details: "Personal documentary series preserving the mood, people, and historic energy of July 2024."
        },
        {
            id: "album-wedding-1",
            category: "Weddings",
            tag: "Ceremony",
            title: "Wedding Photography — Album 1",
            desc: "Intimate ceremony storytelling capturing emotion, tradition, and candid joy.",
            cover: "images/modern/album-wedding.svg",
            platform: "Google Drive",
            url: "https://drive.google.com/drive/folders/1Rr30WjvBXMQGk8ZDENWXGTwGzY9Yt8Uw?usp=sharing",
            details: "Warm editorial tones highlighting portraits, family expressions, and traditional ceremony details."
        },
        {
            id: "album-wedding-2",
            category: "Weddings",
            tag: "Full Collection",
            title: "Wedding Photography — Album 2",
            desc: "Full-day wedding coverage spanning preparation, ceremony, and evening celebration.",
            cover: "images/modern/album-wedding.svg",
            platform: "Google Drive",
            url: "https://drive.google.com/drive/folders/1WZnLTlouJ3aCmApml54guPMnjb4pBvS2?usp=drive_link",
            details: "Comprehensive wedding visual archive crafted with balanced natural light and evening flash."
        }
    ],

    photos: [
        { src: "images/gallery-web/gallery-1.jpg", title: "Team Moment", subtitle: "With my team", span: "photo-wide", story: "Coordinating backstage and on-ground coverage alongside the media and photography crew." },
        { src: "images/gallery-web/gallery-2.jpg", title: "On Stage", subtitle: "Live event", span: "", story: "Capturing stage lighting and live audience energy during a university cultural program." },
        { src: "images/gallery-web/gallery-3.jpg", title: "Golden Hour Portrait", subtitle: "Outdoor session", span: "photo-tall", story: "Natural warm rim lighting and shallow depth-of-field portrait work." },
        { src: "images/gallery-web/gallery-4.jpg", title: "With the Crew", subtitle: "After the event", span: "", story: "Post-event wrap-up frame after a full day of multi-camera event documentation." },
        { src: "images/gallery-web/gallery-5.jpg", title: "Behind the Lens", subtitle: "Event coverage", span: "photo-tall", story: "In-the-moment shooting during live campus activities." },
        { src: "images/gallery-web/gallery-6.jpg", title: "Group Shot", subtitle: "Good times", span: "", story: "Memorable frame shared with friends and fellow organizers." },
        { src: "images/gallery-web/gallery-7.jpg", title: "Unscripted Fun", subtitle: "Candid moment", span: "photo-wide", story: "Authentic unscripted laughter captured between event schedules." },
        { src: "images/gallery-web/gallery-8.jpg", title: "Through My Lens", subtitle: "Photography", span: "", story: "Clean compositional study balancing shadow, silhouette, and highlights." }
    ],

    presence: [
        {
            id: "pres-youtube",
            badge: "YouTube",
            title: "M.D.L - Tech",
            handle: "@mdlppream",
            desc: "Technology, hardware unboxings, practical reviews, daily vlogs, and everything tech.",
            url: "https://youtube.com/@mdlppream",
            cta: "Watch on YouTube",
            details: "Sharing real-world tech impressions, laptop/gadget breakdowns, and everyday creator vlogs."
        },
        {
            id: "pres-fb-personal",
            badge: "Facebook Profile",
            title: "Pranto Pream",
            handle: "@djpranto.pream",
            desc: "Personal life, thoughts, tech updates, and daily moments — how I think, build, and live.",
            url: "https://www.facebook.com/djpranto.pream",
            cta: "View Facebook Profile",
            details: "Connect for day-to-day updates, photography drops, and casual tech conversations."
        },
        {
            id: "pres-fb-page",
            badge: "Facebook Page",
            title: "Vibe & Variety",
            handle: "@vibevlogs1122",
            desc: "Curated finds, daily vlogs, tech gadgets, and thoughtful gifts sourced from around the world.",
            url: "https://www.facebook.com/vibevlogs1122",
            cta: "Visit Page",
            details: "A showcase of interesting tech accessories, lifestyle picks, and short-form video content."
        }
    ],

    // Fallback snapshot of live GitHub repos (overridden automatically by live GitHub API)
    fallbackUser: {
        login: "prantopream420",
        name: "Pranto Pream (VENOM)",
        bio: "IT Support · QA · Linux & Android Builder",
        avatar_url: "https://avatars.githubusercontent.com/u/123921000?v=4",
        public_repos: 18,
        followers: 6,
        following: 10
    },

    fallbackRepos: [
        {
            name: "HyperCam",
            description: "Native Android Camera2 + NDK C++ + Jetpack Compose camera app with Leica-inspired color science, Pro controls, and 4K60 HEVC video",
            language: "Kotlin",
            stargazers_count: 2,
            forks_count: 0,
            fork: false,
            updated_at: "2026-12-09T14:47:39Z",
            pushed_at: "2026-12-09T14:47:39Z",
            html_url: "https://github.com/prantopream420/HyperCam",
            topics: ["android", "camera2", "ndk", "jetpack-compose"]
        },
        {
            name: "HP-ProBook-440-G8-Fingerprint-Fix-Module-for-Ubuntu",
            description: "Libfprint patch and self-contained Ubuntu recovery module for the ELAN 04f3:0c5e fingerprint sensor in the HP ProBook 440 G8.",
            language: "Shell",
            stargazers_count: 2,
            forks_count: 0,
            fork: false,
            updated_at: "2026-10-11T13:06:00Z",
            pushed_at: "2026-10-11T13:06:00Z",
            html_url: "https://github.com/prantopream420/HP-ProBook-440-G8-Fingerprint-Fix-Module-for-Ubuntu",
            topics: ["elan", "fingerprint", "fprintd", "hp-probook", "libfprint", "linux", "ubuntu", "ubuntu-2604"]
        },
        {
            name: "Musics",
            description: "A modern welly optimized music player project for any android based device.",
            language: "Kotlin",
            stargazers_count: 1,
            forks_count: 0,
            fork: false,
            updated_at: "2026-12-09T14:48:04Z",
            pushed_at: "2026-12-09T14:48:04Z",
            html_url: "https://github.com/prantopream420/Musics",
            topics: ["android", "kotlin", "music-player"]
        },
        {
            name: "HP-ProBook-440-G8-Hackintosh-Tahoe",
            description: "OpenCore 1.0.9 EFI, ACPI SSDTs, and USB scripts for HP ProBook 440 G8 (i5-1135G7 / Iris Xe) running macOS 26 Tahoe via WhateverXe & AMFIAnchor",
            language: "Shell",
            stargazers_count: 1,
            forks_count: 0,
            fork: false,
            updated_at: "2026-12-06T16:23:14Z",
            pushed_at: "2026-12-06T16:23:14Z",
            html_url: "https://github.com/prantopream420/HP-ProBook-440-G8-Hackintosh-Tahoe",
            topics: ["opencore", "hackintosh", "macos-tahoe", "hp-probook-440-g8"]
        },
        {
            name: "Device-Monitor",
            description: "A modern and smart way to monitor your android device so much welly",
            language: "TypeScript",
            stargazers_count: 1,
            forks_count: 0,
            fork: false,
            updated_at: "2026-08-19T21:04:47Z",
            pushed_at: "2026-08-19T21:04:47Z",
            html_url: "https://github.com/prantopream420/Device-Monitor",
            topics: ["android", "monitoring", "typescript"]
        },
        {
            name: "macos26-glass-ubuntu",
            description: "Reversible macOS 26 Tahoe glass-style desktop installer for Ubuntu GNOME",
            language: "Shell",
            stargazers_count: 1,
            forks_count: 0,
            fork: false,
            updated_at: "2026-08-26T23:40:39Z",
            pushed_at: "2026-08-26T23:40:39Z",
            html_url: "https://github.com/prantopream420/macos26-glass-ubuntu",
            topics: ["gnome", "gtk-theme", "linux-customization", "macos-theme", "ubuntu"]
        },
        {
            name: "Optima",
            description: "New Windows Management",
            language: "TypeScript",
            stargazers_count: 0,
            forks_count: 0,
            fork: false,
            updated_at: "2026-10-27T20:24:36Z",
            pushed_at: "2026-10-27T20:24:36Z",
            html_url: "https://github.com/prantopream420/Optima",
            topics: []
        },
        {
            name: "HP-ProBook-440-G8-Face-ID-Setup-for-Ubuntu",
            description: "Local 2D RGB-webcam face unlock for HP ProBook 440 G8 on Ubuntu GNOME, with motion verification and settings UI.",
            language: "Python",
            stargazers_count: 0,
            forks_count: 0,
            fork: false,
            updated_at: "2026-08-19T16:36:21Z",
            pushed_at: "2026-08-19T16:36:21Z",
            html_url: "https://github.com/prantopream420/HP-ProBook-440-G8-Face-ID-Setup-for-Ubuntu",
            topics: ["biometrics", "face-recognition", "gnome", "gtk4", "opencv", "pam", "ubuntu"]
        },
        {
            name: "Pos-app-maker",
            description: "A modern and smart way to monitor and manage your store specially electronic store",
            language: "Kotlin",
            stargazers_count: 0,
            forks_count: 0,
            fork: false,
            updated_at: "2026-09-15T19:27:50Z",
            pushed_at: "2026-09-15T19:27:50Z",
            html_url: "https://github.com/prantopream420/Pos-app-maker",
            topics: []
        },
        {
            name: "android_device_xiaomi_luming-recovery",
            description: "OrangeFox recovery bring-up for Xiaomi Civi 5 Pro (luming)",
            language: "Makefile",
            stargazers_count: 0,
            forks_count: 0,
            fork: false,
            updated_at: "2026-07-26T17:02:56Z",
            pushed_at: "2026-07-26T17:02:56Z",
            html_url: "https://github.com/prantopream420/android_device_xiaomi_luming-recovery",
            topics: ["android", "orangefox", "xiaomi", "vendor-boot"]
        },
        {
            name: "Biology-interactive",
            description: "for now , its a personal prototype",
            language: "TypeScript",
            stargazers_count: 0,
            forks_count: 0,
            fork: false,
            updated_at: "2026-09-29T07:53:25Z",
            pushed_at: "2026-09-29T07:53:25Z",
            html_url: "https://github.com/prantopream420/Biology-interactive",
            topics: []
        },
        {
            name: "prantopream420.github.io",
            description: "Personal Portfolio Website - Pranto Pream",
            language: "HTML",
            stargazers_count: 1,
            forks_count: 0,
            fork: false,
            updated_at: "2026-12-09T14:48:15Z",
            pushed_at: "2026-12-09T14:48:15Z",
            html_url: "https://github.com/prantopream420/prantopream420.github.io",
            homepage: "https://prantopream420.github.io",
            topics: []
        },
        {
            name: "Download-macOS",
            description: "macOS download & recovery utilities",
            language: null,
            stargazers_count: 0,
            forks_count: 0,
            fork: false,
            updated_at: "2026-11-17T17:57:59Z",
            pushed_at: "2026-11-17T17:57:59Z",
            html_url: "https://github.com/prantopream420/Download-macOS",
            topics: []
        },
        {
            name: "itlwm",
            description: "Intel Wi-Fi Drivers for macOS",
            language: null,
            stargazers_count: 0,
            forks_count: 0,
            fork: true,
            updated_at: "2026-12-06T05:36:58Z",
            pushed_at: "2026-12-06T05:36:58Z",
            html_url: "https://github.com/prantopream420/itlwm",
            homepage: "https://laobamac.github.io/itlwm/",
            topics: []
        },
        {
            name: "Pixel-Camera",
            description: "Unlock newer Google Pixel camera features on older Pixel devices.",
            language: null,
            stargazers_count: 0,
            forks_count: 0,
            fork: true,
            updated_at: "2026-12-04T18:26:12Z",
            pushed_at: "2026-12-04T18:26:12Z",
            html_url: "https://github.com/prantopream420/Pixel-Camera",
            topics: []
        },
        {
            name: "train",
            description: "Java train ticketing prototype",
            language: "Java",
            stargazers_count: 0,
            forks_count: 0,
            fork: false,
            updated_at: "2023-11-19T08:25:13Z",
            pushed_at: "2023-11-19T08:25:13Z",
            html_url: "https://github.com/prantopream420/train",
            topics: []
        },
        {
            name: "module-info.java",
            description: "train ticketing module prototype",
            language: null,
            stargazers_count: 0,
            forks_count: 0,
            fork: false,
            updated_at: "2023-11-20T16:49:32Z",
            pushed_at: "2023-11-20T16:49:32Z",
            html_url: "https://github.com/prantopream420/module-info.java",
            topics: []
        },
        {
            name: "project1",
            description: "train ticket project",
            language: null,
            stargazers_count: 0,
            forks_count: 0,
            fork: false,
            updated_at: "2023-11-18T04:10:14Z",
            pushed_at: "2023-11-18T04:10:14Z",
            html_url: "https://github.com/prantopream420/project1",
            topics: []
        }
    ]
};
