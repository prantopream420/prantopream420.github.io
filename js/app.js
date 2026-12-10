/* ==========================================================================
   Dynamic Interactive Engine
   - Mouse & Scroll-Reactive Coding Canvas
   - Custom Magnetic Cursor & Card Radial Spotlight + 3D Tilt
   - Hero Role Typewriter & Interactive Code Terminal
   - Universal Dedicated Popup Modal System
   ========================================================================== */

(function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       1. Universal Dedicated Popup Modal
       ---------------------------------------------------------------------- */
    const modalBackdrop = document.getElementById('detailModal');
    const modalBadge = document.getElementById('modalBadge');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modalFoot = document.getElementById('modalFoot');
    const modalCloseBtn = document.getElementById('modalClose');

    function closeModal() {
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove('open');
        modalBackdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function openModal({ badge = 'Details', title = '', bodyHtml = '', footHtml = '' }) {
        if (!modalBackdrop) return;
        modalBadge.textContent = badge;
        modalTitle.textContent = title;
        modalBody.innerHTML = bodyHtml;
        modalFoot.innerHTML = footHtml || '<button type="button" class="btn btn-secondary btn-sm" data-modal-close>Close</button>';
        modalBackdrop.classList.add('open');
        modalBackdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        modalFoot.querySelectorAll('[data-modal-close]').forEach(btn => {
            btn.addEventListener('click', closeModal);
        });

        modalBackdrop.querySelectorAll('[data-copy]').forEach(btn => {
            btn.addEventListener('click', async () => {
                const value = btn.getAttribute('data-copy');
                try {
                    await navigator.clipboard.writeText(value);
                    const original = btn.textContent;
                    btn.textContent = 'Copied ✓';
                    setTimeout(() => { btn.textContent = original; }, 1600);
                } catch (_) {}
            });
        });
    }

    if (modalBackdrop) {
        modalCloseBtn?.addEventListener('click', closeModal);
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) closeModal();
        });
    }

    window.PortfolioModal = { open: openModal, close: closeModal };

    /* ----------------------------------------------------------------------
       2. Navigation & Scroll Progress
       ---------------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const scrollProgress = document.getElementById('scrollProgress');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    function onScroll() {
        const y = window.scrollY;
        scrollVelocity = Math.min(Math.max(y - lastScrollY, -60), 60);
        lastScrollY = y;

        if (navbar) {
            navbar.classList.toggle('scrolled', y > 36);
        }
        if (scrollProgress) {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const pct = max > 0 ? (y / max) * 100 : 0;
            scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        }

        // Scroll-driven ambient parallax
        const orb1 = document.querySelector('.ambient-orb--one');
        const orb2 = document.querySelector('.ambient-orb--two');
        if (orb1) orb1.style.transform = `translate3d(${y * 0.03}px, ${y * 0.08}px, 0)`;
        if (orb2) orb2.style.transform = `translate3d(${-y * 0.03}px, ${-y * 0.06}px, 0)`;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ----------------------------------------------------------------------
       3. Interactive Cursor, Card Spotlight & 3D Perspective Tilt
       ---------------------------------------------------------------------- */
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion && cursorDot && cursorRing) {
        let ringX = pointer.x;
        let ringY = pointer.y;

        window.addEventListener('mousemove', (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            if (!pointer.active) {
                pointer.active = true;
                document.body.classList.add('has-custom-cursor');
            }
            cursorDot.style.left = `${pointer.x}px`;
            cursorDot.style.top = `${pointer.y}px`;
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            pointer.active = false;
            document.body.classList.remove('has-custom-cursor');
        });

        function animateRing() {
            ringX += (pointer.x - ringX) * 0.18;
            ringY += (pointer.y - ringY) * 0.18;
            cursorRing.style.left = `${ringX}px`;
            cursorRing.style.top = `${ringY}px`;
            requestAnimationFrame(animateRing);
        }
        requestAnimationFrame(animateRing);

        document.addEventListener('mouseover', (e) => {
            const interactive = e.target.closest('a, button, .clickable-card, input, select, .photo-item');
            cursorDot.classList.toggle('is-active', Boolean(interactive));
            cursorRing.classList.toggle('is-active', Boolean(interactive));
        });
    }

    function bindInteractiveCards(root = document) {
        if (!window.matchMedia('(hover: hover)').matches || prefersReducedMotion) return;

        root.querySelectorAll('.glass-card, .photo-item').forEach(card => {
            if (card.dataset.interactiveBound) return;
            card.dataset.interactiveBound = '1';

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mx', `${x}px`);
                card.style.setProperty('--my', `${y}px`);

                const rx = ((y / rect.height) - 0.5) * -5.5;
                const ry = ((x / rect.width) - 0.5) * 5.5;
                card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });

        // Subtle magnetic pull on primary buttons
        root.querySelectorAll('.btn-primary, .btn-offwhite, .nav-pill').forEach(btn => {
            if (btn.dataset.magneticBound) return;
            btn.dataset.magneticBound = '1';
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
                const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
                btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }
    window.bindInteractiveCards = bindInteractiveCards;

    /* ----------------------------------------------------------------------
       4. Dynamic Coding Animation Canvas (Mouse + Scroll + Click Reactive)
       ---------------------------------------------------------------------- */
    function initCodeCanvas() {
        const canvas = document.getElementById('codeCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const tokens = [
            '0x04f3', 'adb shell', 'libfprint', 'git push', '=>', '{ }',
            '</>', 'sudo', 'STLC', 'vendor_boot', 'Kotlin', 'PAM', 'API:200',
            'chmod +x', 'grep -rn', 'Linux', 'Fastboot', 'QA::Pass'
        ];

        let width = 0;
        let height = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let nodes = [];
        let ripples = [];

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const targetCount = Math.min(54, Math.max(24, Math.floor((width * height) / 26000)));
            nodes = Array.from({ length: targetCount }, (_, i) => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.55,
                vy: (Math.random() - 0.5) * 0.55,
                size: Math.random() * 2.2 + 1.2,
                depth: Math.random() * 0.8 + 0.4,
                isCode: i % 3 === 0,
                token: tokens[i % tokens.length],
                tone: i % 4 === 0 ? 'offwhite' : 'wine'
            }));
        }

        window.addEventListener('resize', resize);
        resize();

        window.addEventListener('click', (e) => {
            if (prefersReducedMotion) return;
            ripples.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.6 });
        });

        function render() {
            ctx.clearRect(0, 0, width, height);

            // Decay scroll momentum smoothly
            scrollVelocity *= 0.9;

            // Mouse spotlight halo on canvas
            if (pointer.active) {
                const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 240);
                grad.addColorStop(0, 'rgba(196, 43, 71, 0.14)');
                grad.addColorStop(0.55, 'rgba(140, 29, 51, 0.05)');
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, width, height);
            }

            // Click shockwave ripples
            for (let i = ripples.length - 1; i >= 0; i--) {
                const rp = ripples[i];
                rp.r += 5.5;
                rp.alpha *= 0.94;
                ctx.beginPath();
                ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(196, 43, 71, ${rp.alpha.toFixed(3)})`;
                ctx.lineWidth = 1.5;
                ctx.stroke();
                if (rp.alpha < 0.03) ripples.splice(i, 1);
            }

            // Update & draw nodes + code tokens
            ctx.font = '500 11px "JetBrains Mono", monospace';
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                if (!prefersReducedMotion) {
                    n.x += n.vx;
                    n.y += n.vy - scrollVelocity * 0.16 * n.depth;

                    // Mouse attraction / gentle swirl
                    if (pointer.active) {
                        const dx = pointer.x - n.x;
                        const dy = pointer.y - n.y;
                        const dist = Math.hypot(dx, dy);
                        if (dist < 190 && dist > 1) {
                            const force = (190 - dist) / 190;
                            if (dist < 62) {
                                n.x -= (dx / dist) * force * 1.4;
                                n.y -= (dy / dist) * force * 1.4;
                            } else {
                                n.x += (dx / dist) * force * 0.45;
                                n.y += (dy / dist) * force * 0.45;
                            }
                        }
                    }

                    if (n.x < -40) n.x = width + 40;
                    if (n.x > width + 40) n.x = -40;
                    if (n.y < -40) n.y = height + 40;
                    if (n.y > height + 40) n.y = -40;
                }

                // Draw synaptic lines between close nodes
                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dx = n.x - m.x;
                    const dy = n.y - m.y;
                    const d = Math.hypot(dx, dy);
                    if (d < 135) {
                        const alpha = (1 - d / 135) * 0.22;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.strokeStyle = `rgba(196, 43, 71, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }

                // Connect nearby nodes to mouse pointer
                if (pointer.active) {
                    const pd = Math.hypot(pointer.x - n.x, pointer.y - n.y);
                    if (pd < 170) {
                        const alpha = (1 - pd / 170) * 0.45;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.strokeStyle = `rgba(245, 240, 234, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }

                if (n.isCode) {
                    ctx.fillStyle = n.tone === 'offwhite'
                        ? 'rgba(245, 240, 234, 0.28)'
                        : 'rgba(234, 178, 188, 0.34)';
                    ctx.fillText(n.token, n.x + 6, n.y + 4);
                }

                ctx.beginPath();
                ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
                ctx.fillStyle = n.tone === 'offwhite'
                    ? 'rgba(245, 240, 234, 0.65)'
                    : 'rgba(196, 43, 71, 0.85)';
                ctx.fill();
            }

            if (!prefersReducedMotion) requestAnimationFrame(render);
        }

        render();
    }

    /* ----------------------------------------------------------------------
       5. Scroll Reveal Choreography
       ---------------------------------------------------------------------- */
    function initScrollReveal() {
        const els = document.querySelectorAll('[data-reveal]');
        if (!els.length) return;

        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

        els.forEach((el, idx) => {
            el.style.transitionDelay = `${Math.min((idx % 6) * 60, 260)}ms`;
            obs.observe(el);
        });
    }

    /* ----------------------------------------------------------------------
       6. Hero Role Rotator & Interactive Code Terminal
       ---------------------------------------------------------------------- */
    function initHeroInteractions() {
        const rotator = document.getElementById('roleRotator');
        const roles = window.PORTFOLIO_DATA?.profile?.roles || [];
        if (rotator && roles.length && !prefersReducedMotion) {
            let roleIdx = 0;
            let charIdx = 0;
            let deleting = false;

            function tick() {
                const current = roles[roleIdx];
                if (!deleting) {
                    charIdx++;
                    rotator.textContent = current.slice(0, charIdx);
                    if (charIdx === current.length) {
                        deleting = true;
                        setTimeout(tick, 1800);
                        return;
                    }
                    setTimeout(tick, 45);
                } else {
                    charIdx--;
                    rotator.textContent = current.slice(0, charIdx);
                    if (charIdx === 0) {
                        deleting = false;
                        roleIdx = (roleIdx + 1) % roles.length;
                        setTimeout(tick, 280);
                        return;
                    }
                    setTimeout(tick, 24);
                }
            }
            tick();
        } else if (rotator && roles.length) {
            rotator.textContent = roles[0];
        }

        const termBody = document.getElementById('terminalBody');
        const termTabs = document.querySelectorAll('.terminal-tab');
        const snippets = {
            linux: `<span class="t-wine">$ uname -a && fprintd-verify</span>\n<span class="t-cmd">Ubuntu 26.04 LTS · HP ProBook 440 G8</span>\n<span class="t-dim">libfprint ELAN 04f3:0c5e -></span> <span class="t-wine">PATCHED [OK]</span>\n<span class="t-dim">PAM + GNOME FaceID -></span> <span class="t-cmd">ACTIVE</span>`,
            android: `<span class="t-wine">$ adb devices && fastboot getvar product</span>\n<span class="t-cmd">Xiaomi Civi 5 Pro (luming) · vendor_boot</span>\n<span class="t-dim">OrangeFox Recovery -></span> <span class="t-wine">BRING-UP READY</span>\n<span class="t-dim">HyperCam Camera2 NDK -></span> <span class="t-cmd">4K60 HEVC</span>`,
            qa: `<span class="t-wine">$ pytest --suite=regression --env=prod</span>\n<span class="t-cmd">SDLC / STLC · Bug Repro · Root-Cause</span>\n<span class="t-dim">REST/JSON API Checks -></span> <span class="t-wine">200 OK</span>\n<span class="t-dim">Expected vs Actual -></span> <span class="t-cmd">VERIFIED</span>`,
            github: `<span class="t-wine">$ gh repo list prantopream420 --limit 100</span>\n<span class="t-cmd">Auto-Sync Enabled · Live GitHub Feed</span>\n<span class="t-dim">HyperCam · Musics · Optima · Hackintosh</span>\n<span class="t-dim">Status -></span> <span class="t-wine">ALWAYS UP TO DATE</span>`
        };

        if (termBody && termTabs.length) {
            termTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    termTabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                    termBody.innerHTML = snippets[tab.dataset.tab] || snippets.linux;
                });
            });
        }
    }

    /* ----------------------------------------------------------------------
       7. Page-Specific Interactive Popups (Highlights, Experience, Skills, Gallery, Contact)
       ---------------------------------------------------------------------- */
    function initPagePopups() {
        const data = window.PORTFOLIO_DATA;
        if (!data) return;

        // Quick Professional Profile Popup Trigger (Nav pill or Resume summary button)
        document.querySelectorAll('[data-open-profile]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const p = data.profile;
                openModal({
                    badge: 'Professional Summary · No Education Data',
                    title: `${p.name} — IT Support, QA & Systems`,
                    bodyHtml: `
                        <p>${p.summary}</p>
                        <div class="modal-meta-grid">
                            <div class="modal-meta-item"><span>Location</span><strong>${p.location}</strong></div>
                            <div class="modal-meta-item"><span>Experience</span><strong>5+ Years (2021–Present)</strong></div>
                            <div class="modal-meta-item"><span>Languages</span><strong>English & Bengali</strong></div>
                        </div>
                        <div>
                            <span class="modal-badge" style="margin-bottom:8px;">Core Experience</span>
                            <ul class="modal-list">
                                ${data.experience.map(ex => `<li><strong>${ex.role}</strong> at ${ex.org} (${ex.period}) — ${ex.summary}</li>`).join('')}
                            </ul>
                        </div>
                    `,
                    footHtml: `
                        <a href="about.html" class="btn btn-secondary btn-sm">Full Experience Page</a>
                        <a href="contact.html" class="btn btn-primary btn-sm">Contact Pranto →</a>
                    `
                });
            });
        });

        // Home Highlight Cards
        const highlightsGrid = document.getElementById('highlightsGrid');
        if (highlightsGrid) {
            highlightsGrid.innerHTML = data.highlights.map((item, idx) => `
                <article class="glass-card bento-card clickable-card ${idx === 0 || idx === 3 ? 'bento-card--wide' : ''}" tabindex="0" role="button" data-highlight-id="${item.id}" data-reveal>
                    <span class="section-badge" style="margin-bottom:4px;">${item.badge}</span>
                    <h3>${item.title}</h3>
                    <p>${item.short}</p>
                    <div class="skill-tags">${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
                    <span class="card-action-hint">Open Full Details ↗</span>
                </article>
            `).join('');

            highlightsGrid.querySelectorAll('[data-highlight-id]').forEach(card => {
                const item = data.highlights.find(h => h.id === card.dataset.highlightId);
                const trigger = () => openModal({
                    badge: item.badge,
                    title: item.title,
                    bodyHtml: `
                        <p>${item.short}</p>
                        <ul class="modal-list">${item.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
                        <div class="skill-tags">${item.tags.map(t => `<span class="tag tag--wine">${t}</span>`).join('')}</div>
                    `,
                    footHtml: `
                        <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Close</button>
                        <a href="${item.ctaHref}" class="btn btn-primary btn-sm">${item.ctaLabel} →</a>
                    `
                });
                card.addEventListener('click', trigger);
                card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
            });
        }

        // About Page: Experience Timeline
        const expContainer = document.getElementById('experienceTimeline');
        if (expContainer) {
            expContainer.innerHTML = data.experience.map(ex => `
                <article class="glass-card timeline-card clickable-card" tabindex="0" role="button" data-exp-id="${ex.id}" data-reveal>
                    <div>
                        <span class="timeline-period">${ex.period}</span>
                        <div class="timeline-org">${ex.org}</div>
                    </div>
                    <div>
                        <h3 class="timeline-role">${ex.role}</h3>
                        <p style="color:var(--fg-soft);">${ex.summary}</p>
                        <ul class="timeline-bullets">
                            ${ex.bullets.slice(0, 2).map(b => `<li>${b}</li>`).join('')}
                        </ul>
                        <span class="card-action-hint">Inspect Role & Responsibilities ↗</span>
                    </div>
                </article>
            `).join('');

            expContainer.querySelectorAll('[data-exp-id]').forEach(card => {
                const ex = data.experience.find(item => item.id === card.dataset.expId);
                const trigger = () => openModal({
                    badge: `${ex.org} · ${ex.period}`,
                    title: ex.role,
                    bodyHtml: `
                        <p>${ex.summary}</p>
                        <ul class="modal-list">${ex.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
                        <div class="skill-tags">${ex.tags.map(t => `<span class="tag tag--wine">${t}</span>`).join('')}</div>
                    `,
                    footHtml: `
                        <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Close</button>
                        <a href="contact.html" class="btn btn-primary btn-sm">Work With Me →</a>
                    `
                });
                card.addEventListener('click', trigger);
                card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
            });
        }

        // About Page: Skills Matrix
        const skillsContainer = document.getElementById('skillsMatrix');
        if (skillsContainer) {
            skillsContainer.innerHTML = data.skills.map(sk => `
                <article class="glass-card skill-card clickable-card" tabindex="0" role="button" data-skill-id="${sk.id}" data-reveal>
                    <span class="section-badge" style="margin:0;">${sk.badge}</span>
                    <h3>${sk.title}</h3>
                    <p style="color:var(--fg-muted);font-size:0.92rem;">${sk.summary}</p>
                    <div class="skill-tags">${sk.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
                    <span class="card-action-hint">View Technical Depth ↗</span>
                </article>
            `).join('');

            skillsContainer.querySelectorAll('[data-skill-id]').forEach(card => {
                const sk = data.skills.find(item => item.id === card.dataset.skillId);
                const trigger = () => openModal({
                    badge: sk.badge,
                    title: sk.title,
                    bodyHtml: `
                        <p>${sk.summary}</p>
                        <ul class="modal-list">${sk.details.map(d => `<li>${d}</li>`).join('')}</ul>
                        <div class="skill-tags">${sk.tags.map(t => `<span class="tag tag--wine">${t}</span>`).join('')}</div>
                    `,
                    footHtml: `
                        <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Close</button>
                        <a href="projects.html" class="btn btn-primary btn-sm">See Related Repos →</a>
                    `
                });
                card.addEventListener('click', trigger);
                card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
            });
        }

        // Gallery Page & Home Preview: Albums
        const albumsGrid = document.getElementById('albumsGrid');
        if (albumsGrid) {
            const albumFilter = document.getElementById('albumFilters');
            const limit = Number(albumsGrid.dataset.limit || 0);

            function renderAlbums(cat = 'All') {
                let items = cat === 'All' ? data.albums : data.albums.filter(a => a.category === cat);
                if (limit > 0) items = items.slice(0, limit);

                albumsGrid.innerHTML = items.map(al => `
                    <article class="glass-card album-card clickable-card" tabindex="0" role="button" data-album-id="${al.id}">
                        <div class="album-art">
                            <img src="${al.cover}" alt="${al.title}" loading="lazy">
                            <span class="album-art-badge">${al.category} · ${al.tag}</span>
                        </div>
                        <div class="album-body">
                            <h3>${al.title}</h3>
                            <p>${al.desc}</p>
                            <span class="card-action-hint">Open Album Preview ↗</span>
                        </div>
                    </article>
                `).join('');

                albumsGrid.querySelectorAll('[data-album-id]').forEach(card => {
                    const al = data.albums.find(x => x.id === card.dataset.albumId);
                    const trigger = () => openModal({
                        badge: `${al.category} · ${al.platform}`,
                        title: al.title,
                        bodyHtml: `
                            <img src="${al.cover}" alt="${al.title}" class="modal-media">
                            <p>${al.desc}</p>
                            <div class="modal-meta-grid">
                                <div class="modal-meta-item"><span>Category</span><strong>${al.category}</strong></div>
                                <div class="modal-meta-item"><span>Event / Tag</span><strong>${al.tag}</strong></div>
                                <div class="modal-meta-item"><span>Hosted On</span><strong>${al.platform}</strong></div>
                            </div>
                            <p style="color:var(--fg-muted);">${al.details}</p>
                        `,
                        footHtml: `
                            <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Close</button>
                            <a href="${al.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open on ${al.platform} ↗</a>
                        `
                    });
                    card.addEventListener('click', trigger);
                    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
                });

                bindInteractiveCards(albumsGrid);
            }

            if (albumFilter) {
                const cats = ['All', ...new Set(data.albums.map(a => a.category))];
                albumFilter.innerHTML = cats.map((c, i) =>
                    `<button type="button" class="filter-pill ${i === 0 ? 'active' : ''}" data-cat="${c}">${c}</button>`
                ).join('');
                albumFilter.querySelectorAll('.filter-pill').forEach(btn => {
                    btn.addEventListener('click', () => {
                        albumFilter.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        renderAlbums(btn.dataset.cat);
                    });
                });
            }

            renderAlbums('All');
        }

        // Gallery Page: Photo Grid with Dedicated Popup Lightbox & Prev/Next
        const photoGrid = document.getElementById('photoGrid');
        if (photoGrid) {
            photoGrid.innerHTML = data.photos.map((ph, idx) => `
                <figure class="photo-item ${ph.span}" tabindex="0" role="button" data-photo-idx="${idx}">
                    <img src="${ph.src}" alt="${ph.title}" loading="lazy">
                    <figcaption><span>${ph.title}</span><small>${ph.subtitle}</small></figcaption>
                </figure>
            `).join('');

            function openPhotoAt(idx) {
                const safeIdx = (idx + data.photos.length) % data.photos.length;
                const ph = data.photos[safeIdx];
                openModal({
                    badge: `Frame ${safeIdx + 1} of ${data.photos.length} · ${ph.subtitle}`,
                    title: ph.title,
                    bodyHtml: `
                        <img src="${ph.src}" alt="${ph.title}" class="modal-media" style="max-height:56vh;object-fit:contain;background:#050304;">
                        <p>${ph.story}</p>
                    `,
                    footHtml: `
                        <div style="display:flex;gap:10px;">
                            <button type="button" class="btn btn-secondary btn-sm" id="prevPhotoBtn">← Previous</button>
                            <button type="button" class="btn btn-secondary btn-sm" id="nextPhotoBtn">Next →</button>
                        </div>
                        <button type="button" class="btn btn-primary btn-sm" data-modal-close>Done</button>
                    `
                });
                document.getElementById('prevPhotoBtn')?.addEventListener('click', () => openPhotoAt(safeIdx - 1));
                document.getElementById('nextPhotoBtn')?.addEventListener('click', () => openPhotoAt(safeIdx + 1));
            }

            photoGrid.querySelectorAll('[data-photo-idx]').forEach(fig => {
                const idx = Number(fig.dataset.photoIdx);
                fig.addEventListener('click', () => openPhotoAt(idx));
                fig.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPhotoAt(idx); } });
            });
        }

        // Contact Page: Direct Reach & Online Presence Popups
        document.querySelectorAll('[data-contact-popup]').forEach(card => {
            const trigger = (e) => {
                e.preventDefault();
                const title = card.dataset.title;
                const value = card.dataset.value;
                const href = card.dataset.href;
                const desc = card.dataset.desc;
                openModal({
                    badge: 'Direct Channel',
                    title,
                    bodyHtml: `
                        <p>${desc}</p>
                        <div class="modal-code-box">${value}</div>
                    `,
                    footHtml: `
                        <button type="button" class="btn btn-secondary btn-sm" data-copy="${value}">Copy Contact Info</button>
                        <a href="${href}" target="${href.startsWith('http') ? '_blank' : '_self'}" rel="noopener" class="btn btn-primary btn-sm">Open ${title} ↗</a>
                    `
                });
            };
            card.addEventListener('click', trigger);
        });

        const presenceGrid = document.getElementById('presenceGrid');
        if (presenceGrid) {
            presenceGrid.innerHTML = data.presence.map(pr => `
                <article class="glass-card presence-card clickable-card" tabindex="0" role="button" data-presence-id="${pr.id}" data-reveal>
                    <span class="section-badge" style="margin:0;">${pr.badge}</span>
                    <h3>${pr.title}</h3>
                    <p style="font-family:var(--font-mono);font-size:0.8rem;color:var(--wine-rose);">${pr.handle}</p>
                    <p style="color:var(--fg-muted);font-size:0.92rem;">${pr.desc}</p>
                    <span class="card-action-hint">${pr.cta} ↗</span>
                </article>
            `).join('');

            presenceGrid.querySelectorAll('[data-presence-id]').forEach(card => {
                const pr = data.presence.find(item => item.id === card.dataset.presenceId);
                const trigger = () => openModal({
                    badge: `${pr.badge} · ${pr.handle}`,
                    title: pr.title,
                    bodyHtml: `
                        <p>${pr.desc}</p>
                        <p style="color:var(--fg-muted);">${pr.details}</p>
                        <div class="modal-code-box">${pr.url}</div>
                    `,
                    footHtml: `
                        <button type="button" class="btn btn-secondary btn-sm" data-copy="${pr.url}">Copy Channel Link</button>
                        <a href="${pr.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${pr.cta} ↗</a>
                    `
                });
                card.addEventListener('click', trigger);
                card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
            });
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        initCodeCanvas();
        initHeroInteractions();
        initPagePopups();
        bindInteractiveCards(document);
        initScrollReveal();
    });
})();
