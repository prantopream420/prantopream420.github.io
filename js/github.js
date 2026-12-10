/* ==========================================================================
   Live GitHub Synchronization & Repository Explorer
   Auto-syncs all public repositories for prantopream420 via GitHub REST API
   with sessionStorage caching & graceful static fallback.
   ========================================================================== */

(function () {
    const USERNAME = 'prantopream420';
    const CACHE_KEY = 'pp_github_sync_v1';
    const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
    const README_CACHE_PREFIX = 'pp_gh_readme_v1_';

    const LANG_COLORS = {
        Kotlin: '#c42b47',
        TypeScript: '#f5f0ea',
        Shell: '#eab2bc',
        Python: '#d96b7e',
        Java: '#b84258',
        HTML: '#f0d6da',
        Makefile: '#8c1d33',
        C: '#a8223c',
        'C++': '#e07a8c',
        JavaScript: '#f5e6e8',
        Other: '#7d6c6e'
    };

    function formatRelativeDate(isoStr) {
        if (!isoStr) return 'Recently';
        const diffDays = Math.floor((Date.now() - new Date(isoStr).getTime()) / 86400000);
        if (diffDays <= 0) return 'Updated today';
        if (diffDays === 1) return 'Updated yesterday';
        if (diffDays < 30) return `Updated ${diffDays}d ago`;
        const months = Math.floor(diffDays / 30);
        if (months < 12) return `Updated ${months}mo ago`;
        return `Updated ${Math.floor(months / 12)}y ago`;
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    async function fetchGitHubData(forceRefresh = false) {
        const data = window.PORTFOLIO_DATA || {};
        if (!forceRefresh) {
            try {
                const cachedRaw = sessionStorage.getItem(CACHE_KEY);
                if (cachedRaw) {
                    const cached = JSON.parse(cachedRaw);
                    if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.repos)) {
                        return { user: cached.user, repos: cached.repos, source: 'cache' };
                    }
                }
            } catch (_) {}
        }

        try {
            const [userRes, reposRes] = await Promise.all([
                fetch(`https://api.github.com/users/${USERNAME}`),
                fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`)
            ]);
            if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API rate limit or network issue');
            const user = await userRes.json();
            const repos = await reposRes.json();
            if (!Array.isArray(repos)) throw new Error('Unexpected repos payload');

            try {
                sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), user, repos }));
            } catch (_) {}

            return { user, repos, source: 'live' };
        } catch (err) {
            return {
                user: data.fallbackUser || { login: USERNAME, public_repos: 18, followers: 6, following: 10 },
                repos: data.fallbackRepos || [],
                source: 'fallback',
                error: err.message
            };
        }
    }

    async function fetchRepoReadmeAndRelease(repoName) {
        const key = README_CACHE_PREFIX + repoName;
        try {
            const cached = sessionStorage.getItem(key);
            if (cached) return JSON.parse(cached);
        } catch (_) {}

        const result = { readme: null, release: null };
        try {
            const [readmeRes, releaseRes] = await Promise.allSettled([
                fetch(`https://api.github.com/repos/${USERNAME}/${encodeURIComponent(repoName)}/readme`, {
                    headers: { Accept: 'application/vnd.github.raw+json' }
                }),
                fetch(`https://api.github.com/repos/${USERNAME}/${encodeURIComponent(repoName)}/releases/latest`)
            ]);

            if (readmeRes.status === 'fulfilled' && readmeRes.value.ok) {
                const text = await readmeRes.value.text();
                result.readme = text.trim().slice(0, 1400);
            } else {
                // Fallback to raw.githubusercontent.com (does not consume REST API quota)
                for (const branch of ['main', 'master']) {
                    try {
                        const rawRes = await fetch(`https://raw.githubusercontent.com/${USERNAME}/${encodeURIComponent(repoName)}/${branch}/README.md`);
                        if (rawRes.ok) {
                            const text = await rawRes.text();
                            result.readme = text.trim().slice(0, 1400);
                            break;
                        }
                    } catch (_) {}
                }
            }
            if (releaseRes.status === 'fulfilled' && releaseRes.value.ok) {
                const rel = await releaseRes.value.json();
                if (rel && rel.tag_name) {
                    result.release = { tag: rel.tag_name, url: rel.html_url, name: rel.name || rel.tag_name };
                }
            }
            try { sessionStorage.setItem(key, JSON.stringify(result)); } catch (_) {}
        } catch (_) {}
        return result;
    }

    function openRepoPopup(repo) {
        if (!window.PortfolioModal) return;

        const lang = repo.language || 'Config / Docs';
        const topics = Array.isArray(repo.topics) ? repo.topics : [];
        const updatedDate = repo.pushed_at || repo.updated_at;
        const cloneCmd = `git clone https://github.com/${USERNAME}/${repo.name}.git`;

        const tagsHtml = [
            `<span class="tag tag--wine">${escapeHtml(lang)}</span>`,
            repo.fork ? `<span class="tag">Forked Repo</span>` : `<span class="tag">Original Build</span>`,
            ...topics.slice(0, 8).map(t => `<span class="tag">#${escapeHtml(t)}</span>`)
        ].join('');

        const bodyHtml = `
            <p>${escapeHtml(repo.description || 'Public GitHub repository by Pranto Pream. Open on GitHub to inspect source code, commits, and documentation.')}</p>
            <div class="modal-meta-grid">
                <div class="modal-meta-item"><span>Primary Stack</span><strong>${escapeHtml(lang)}</strong></div>
                <div class="modal-meta-item"><span>Stars / Forks</span><strong>★ ${repo.stargazers_count || 0} · ⑂ ${repo.forks_count || 0}</strong></div>
                <div class="modal-meta-item"><span>Activity</span><strong>${escapeHtml(formatRelativeDate(updatedDate))}</strong></div>
            </div>
            <div class="skill-tags">${tagsHtml}</div>
            <div>
                <span class="modal-badge" style="margin-bottom:8px;">Quick Clone</span>
                <div class="modal-code-box">${escapeHtml(cloneCmd)}</div>
            </div>
            <div id="modalReadmeBox">
                <span class="modal-badge" style="margin-bottom:8px;">Live README Preview</span>
                <div class="modal-code-box">Fetching latest README from GitHub...</div>
            </div>
        `;

        const footHtml = `
            <button type="button" class="btn btn-secondary btn-sm" data-copy="${escapeHtml(cloneCmd)}">Copy Clone URL</button>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
                ${repo.homepage ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Live Site ↗</a>` : ''}
                <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open on GitHub ↗</a>
            </div>
        `;

        window.PortfolioModal.open({
            badge: repo.fork ? 'GitHub Fork · Live Sync' : 'GitHub Repository · Live Sync',
            title: repo.name,
            bodyHtml,
            footHtml
        });

        fetchRepoReadmeAndRelease(repo.name).then(({ readme, release }) => {
            const box = document.getElementById('modalReadmeBox');
            if (!box) return;
            const releaseBadge = release
                ? `<div style="margin-bottom:10px;"><a href="${escapeHtml(release.url)}" target="_blank" rel="noopener" class="tag tag--wine">Latest Release: ${escapeHtml(release.tag)} ↗</a></div>`
                : '';
            const cleanReadme = readme
                ? escapeHtml(readme) + (readme.length >= 1400 ? '\n\n... (view full README on GitHub)' : '')
                : 'No README.md found in root — click "Open on GitHub" to browse repository files.';
            box.innerHTML = `${releaseBadge}<span class="modal-badge" style="margin-bottom:8px;">Live README Preview</span><div class="modal-code-box">${cleanReadme}</div>`;
        });
    }

    function createRepoCard(repo) {
        const card = document.createElement('article');
        card.className = 'glass-card repo-card clickable-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Inspect ${repo.name} details`);

        const lang = repo.language || 'Project';
        const dotColor = LANG_COLORS[lang] || LANG_COLORS.Other;
        const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [];

        card.innerHTML = `
            <div class="repo-card-top">
                <span class="repo-type-badge">${repo.fork ? 'Fork' : 'Source'} · ${escapeHtml(lang)}</span>
                <div class="repo-metrics">
                    <span title="Stars">★ ${repo.stargazers_count || 0}</span>
                    <span title="Forks">⑂ ${repo.forks_count || 0}</span>
                </div>
            </div>
            <h3 class="repo-title">${escapeHtml(repo.name)}</h3>
            <p class="repo-desc">${escapeHtml(repo.description || 'Open-source repository maintained by Pranto Pream on GitHub.')}</p>
            ${topics.length ? `<div class="skill-tags">${topics.map(t => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}</div>` : ''}
            <div class="repo-footer">
                <span class="repo-updated"><span class="lang-dot" style="display:inline-block;background:${dotColor};margin-right:6px;"></span>${escapeHtml(formatRelativeDate(repo.pushed_at || repo.updated_at))}</span>
                <span class="card-action-hint" style="margin:0;padding:0;">Details ↗</span>
            </div>
        `;

        const trigger = () => openRepoPopup(repo);
        card.addEventListener('click', trigger);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                trigger();
            }
        });
        return card;
    }

    async function initFeaturedHomeRepos() {
        const grid = document.getElementById('featuredReposGrid');
        const countEl = document.getElementById('liveRepoCount');
        const statReposEl = document.getElementById('heroRepoCount');
        if (!grid) return;

        const { user, repos } = await fetchGitHubData();
        const totalPublic = user?.public_repos || repos.length;
        if (countEl) countEl.textContent = `${totalPublic} Public Repos`;
        if (statReposEl) statReposEl.textContent = `${totalPublic}`;

        // Pick top 6 original (non-fork) repositories prioritizing stars & recent pushes
        const curated = repos
            .filter(r => !r.fork && r.name !== `${USERNAME}.github.io`)
            .sort((a, b) => {
                const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
                if (starDiff !== 0) return starDiff;
                return new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at);
            })
            .slice(0, 6);

        grid.innerHTML = '';
        curated.forEach(repo => grid.appendChild(createRepoCard(repo)));
        if (window.bindInteractiveCards) window.bindInteractiveCards(grid);
    }

    async function initProjectsHub() {
        const grid = document.getElementById('allReposGrid');
        if (!grid) return;

        const searchInput = document.getElementById('repoSearch');
        const sortSelect = document.getElementById('repoSort');
        const filterContainer = document.getElementById('repoFilterPills');
        const syncBadge = document.getElementById('ghSyncStatus');
        const avatarEl = document.getElementById('ghAvatar');
        const totalEl = document.getElementById('ghTotalRepos');
        const origEl = document.getElementById('ghOriginalRepos');
        const starsEl = document.getElementById('ghTotalStars');
        const langBarEl = document.getElementById('langBreakdownBar');
        const langLegendEl = document.getElementById('langBreakdownLegend');
        const refreshBtn = document.getElementById('refreshReposBtn');

        let allRepos = [];
        let activeFilter = 'all';

        function renderLanguageBreakdown(repos) {
            if (!langBarEl || !langLegendEl) return;
            const counts = {};
            let total = 0;
            repos.forEach(r => {
                const l = r.language || 'Other';
                counts[l] = (counts[l] || 0) + 1;
                total++;
            });
            const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
            langBarEl.innerHTML = entries.map(([lang, count]) => {
                const pct = ((count / Math.max(total, 1)) * 100).toFixed(1);
                const color = LANG_COLORS[lang] || LANG_COLORS.Other;
                return `<div title="${escapeHtml(lang)}: ${count}" style="width:${pct}%;background:${color};"></div>`;
            }).join('');
            langLegendEl.innerHTML = entries.map(([lang, count]) => {
                const color = LANG_COLORS[lang] || LANG_COLORS.Other;
                return `<span class="lang-legend-item"><span class="lang-dot" style="background:${color}"></span>${escapeHtml(lang)} (${count})</span>`;
            }).join('');
        }

        function buildFilterPills(repos) {
            if (!filterContainer) return;
            const langs = [...new Set(repos.map(r => r.language).filter(Boolean))];
            const pills = [
                { key: 'all', label: `All (${repos.length})` },
                { key: 'original', label: `Original (${repos.filter(r => !r.fork).length})` },
                { key: 'fork', label: `Forked (${repos.filter(r => r.fork).length})` },
                ...langs.slice(0, 6).map(l => ({ key: `lang:${l}`, label: l }))
            ];
            filterContainer.innerHTML = pills.map(p =>
                `<button type="button" class="filter-pill ${p.key === activeFilter ? 'active' : ''}" data-filter="${escapeHtml(p.key)}">${escapeHtml(p.label)}</button>`
            ).join('');

            filterContainer.querySelectorAll('.filter-pill').forEach(btn => {
                btn.addEventListener('click', () => {
                    activeFilter = btn.dataset.filter;
                    filterContainer.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    renderFiltered();
                });
            });
        }

        function renderFiltered() {
            const q = (searchInput?.value || '').trim().toLowerCase();
            const sortBy = sortSelect?.value || 'updated';

            let list = allRepos.filter(r => {
                if (activeFilter === 'original' && r.fork) return false;
                if (activeFilter === 'fork' && !r.fork) return false;
                if (activeFilter.startsWith('lang:') && r.language !== activeFilter.slice(5)) return false;
                if (q) {
                    const haystack = `${r.name} ${r.description || ''} ${r.language || ''} ${(r.topics || []).join(' ')}`.toLowerCase();
                    if (!haystack.includes(q)) return false;
                }
                return true;
            });

            list.sort((a, b) => {
                if (sortBy === 'stars') return (b.stargazers_count || 0) - (a.stargazers_count || 0);
                if (sortBy === 'name') return a.name.localeCompare(b.name);
                return new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at);
            });

            grid.innerHTML = '';
            if (!list.length) {
                grid.innerHTML = `<div class="glass-card" style="grid-column:1/-1;padding:36px;text-align:center;"><p style="color:var(--fg-muted);">No matching repositories found. Try clearing your filter or search query.</p></div>`;
                return;
            }
            list.forEach(repo => grid.appendChild(createRepoCard(repo)));
            if (window.bindInteractiveCards) window.bindInteractiveCards(grid);
        }

        async function load(force = false) {
            grid.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
            if (syncBadge) syncBadge.textContent = 'Syncing live with GitHub API...';

            const { user, repos, source } = await fetchGitHubData(force);
            allRepos = repos;

            if (avatarEl && user?.avatar_url) avatarEl.src = user.avatar_url;
            if (totalEl) totalEl.textContent = user?.public_repos || repos.length;
            if (origEl) origEl.textContent = repos.filter(r => !r.fork).length;
            if (starsEl) starsEl.textContent = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
            if (syncBadge) {
                syncBadge.textContent = source === 'fallback'
                    ? `Synced Snapshot · @${USERNAME}`
                    : `Live Synced · @${USERNAME}`;
            }

            renderLanguageBreakdown(allRepos);
            buildFilterPills(allRepos);
            renderFiltered();
        }

        searchInput?.addEventListener('input', renderFiltered);
        sortSelect?.addEventListener('change', renderFiltered);
        refreshBtn?.addEventListener('click', () => load(true));

        load(false);
    }

    document.addEventListener('DOMContentLoaded', () => {
        initFeaturedHomeRepos();
        initProjectsHub();
    });
})();
