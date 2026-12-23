// ── Mobile Menu Toggle ────────────────────────────────────
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.querySelector('.main-nav');

if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('open');
    });

    document.addEventListener('click', e => {
        if (!menuBtn.contains(e.target) && !mainNav.contains(e.target)) {
            mainNav.classList.remove('open');
        }
    });
}

// ── Secondary Nav Active Link ─────────────────────────────
const secLinks = document.querySelectorAll('.sec-link');

secLinks.forEach(link => {
    link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (!href || href === '#') {
            e.preventDefault();
        }
        secLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ── Smooth Scroll ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerEl = document.querySelector('.main-header');
                const secNavEl = document.querySelector('.secondary-nav');
                const headerHeight = (headerEl ? headerEl.offsetHeight : 0) +
                                     (secNavEl ? secNavEl.offsetHeight : 0);
                window.scrollTo({
                    top: target.offsetTop - headerHeight - 20,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ── Scroll Reveal ────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });

document.querySelectorAll('.news-card, .info-box, .match-app-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    observer.observe(el);
});

// ── Active Secondary Nav on Scroll ───────────────────────
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
        if (pageYOffset >= section.offsetTop - 200) {
            current = section.getAttribute('id');
        }
    });
    secLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}, { passive: true });

// ── Season Tabs ───────────────────────────────────────────
document.querySelectorAll('.season-tab').forEach(tab => {
    tab.addEventListener('click', function () {
        const season = this.getAttribute('data-season');

        document.querySelectorAll('.season-tab').forEach(t => {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
        });
        document.querySelectorAll('.season-panel').forEach(p => p.classList.remove('active'));

        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');
        const panel = document.getElementById('season-' + season);
        if (panel) panel.classList.add('active');
    });
});

// ── Match Detail Modal ────────────────────────────────────
const matchData = {
    'dumankaya-2026': {
        compLabel: 'DUMANKAYA CUP — FINAL', compName: 'Dumankaya Cup', round: 'Final',
        homeTeam: 'ALMAIL SC', homeImg: 'AlmailScLogo-256.png', homeCrest: 'A',
        awayTeam: 'PALESTINE GUARDS', awayImg: 'Guards-256.png', awayCrest: 'PG',
        score: '9 – 7', status: 'FT', winner: 'Almail SC WIN',
        date: 'Sunday, 15 August 2026', kickoff: '7:00 PM',
        venue: 'Dumankaya Street Stadium',
        goals: [
            { time: "1'",    side: 'home', scorer: 'Tayem',  score: '1 — 0' },
            { time: "2'",    side: 'home', scorer: 'Tayem', assist: 'M. Abulhasan', score: '2 — 0' },
            { time: "5'",    side: 'away', scorer: 'M. D. Cila', score: '2 — 1' },
            { time: "8'",    side: 'home', scorer: 'M. Abulhasan', score: '3 — 1' },
            { time: "14'",   side: 'away', scorer: 'M. D. Cila', score: '3 — 2' },
            { time: "16'",   side: 'away', scorer: 'A. Bayazi', score: '3 — 3' },
            { time: "17'",   side: 'home', scorer: 'Tayem',  score: '4 — 3' },
            { time: "18'",   side: 'home', scorer: 'Adnan Bayazi', isOwnGoal: true, score: '5 — 3' },
            { time: "20'",   side: 'home', scorer: 'Jasem',  score: '6 — 3' },
            { time: "21'",   side: 'home', scorer: 'Jasem',  score: '7 — 3' },
            { time: "26'",   side: 'home', scorer: 'Tayem',  score: '8 — 3' },
            { time: "27'",   side: 'away', scorer: 'M. D. Cila', score: '8 — 4' },
            { time: "28'",   side: 'away', scorer: 'M. D. Cila', score: '8 — 5' },
            { time: "29'",   side: 'away', scorer: 'M. D. Cila', score: '8 — 6' },
            { time: "30'",   side: 'away', scorer: 'A. Bayazi', score: '8 — 7' },
            { time: "32'",   side: 'away', scorer: 'M. D. Cila', score: '9 — 7' },
            { time: "34'",   side: 'home', scorer: 'Tayem',  score: '9 — 7' }
        ],
        lineup: ['tayem', 'jasem', 'abulhasan']
    },
    'dumankaya': {
        compLabel: 'DUMANKAYA CUP — FINAL', compName: 'Dumankaya Cup', round: 'Final',
        homeTeam: 'ALMAIL SC', homeImg: 'AlmailScLogo-256.png', homeCrest: 'A',
        awayTeam: 'SHABAB AL HURA', awayImg: 'AlShababLogo-256.png', awayCrest: 'S',
        score: '7 – 4', status: 'FT', winner: 'Almail SC WIN',
        date: 'Friday, 8 August 2025', kickoff: '7:55 PM',
        venue: 'Dumankaya Street Stadium',
        goals: [
            { time: "1'",    side: 'away', scorer: 'Giyath', score: '0 — 1' },
            { time: "2'",    side: 'home', scorer: 'Tayem',  score: '1 — 1' },
            { time: "3'",    side: 'home', scorer: 'Tayem',  score: '2 — 1' },
            { time: "12'",   side: 'away', scorer: 'Samo',   score: '2 — 2' },
            { time: "13'",   side: 'home', scorer: 'Jasem',  score: '3 — 2' },
            { time: "14'",   side: 'home', scorer: 'Tayem',  score: '4 — 2' },
            { time: "15'",   side: 'away', scorer: 'Samo',   score: '4 — 3' },
            { time: "15'",   side: 'home', scorer: 'Jasem',  score: '5 — 3' },
            { time: "16'",   side: 'away', scorer: 'Samo',   score: '5 — 4' },
            { time: "17'",   side: 'home', scorer: 'Jasem',  score: '6 — 4' },
            { time: "20'+1", side: 'home', scorer: 'Tayem',  score: '7 — 4' }
        ],
        lineup: ['tayem', 'jasem']
    },
    'dumankaya-2024': {
        compLabel: 'DUMANKAYA CUP — FINAL', compName: 'Dumankaya Cup', round: 'Final',
        homeTeam: 'ALMAIL SC', homeImg: 'AlmailScLogo-256.png', homeCrest: 'A',
        awayTeam: 'PALESTINE GUARDS', awayImg: 'Guards-256.png', awayCrest: 'PG',
        score: '6 – 4', status: 'FT', winner: 'Almail SC WIN',
        date: 'Thursday, 25 July 2024', kickoff: '7:00 PM',
        venue: 'Dumankaya Street Stadium',
        goals: [],
        lineup: ['tayem', 'jasem', 'bassam', 'faisal', 'fawaz']
    },
    'dumankaya-2023-r1': {
        compLabel: 'DUMANKAYA CUP — GROUP STAGE — ROUND 1', compName: 'Dumankaya Cup', round: 'Group Stage — Round 1',
        homeTeam: 'RIYADH UNITED', homeImg: '', homeCrest: 'RU',
        awayTeam: 'PALESTINE GUARDS', awayImg: 'Guards-256.png', awayCrest: 'PG',
        score: '5 – 0', status: 'FT', winner: 'Riyadh United WIN',
        date: 'Sunday, 13 July 2023', kickoff: '7:40 PM',
        venue: 'Dumankaya Street Stadium',
        goals: [], noLineup: true, lineup: []
    },
    'dumankaya-2023-r2': {
        compLabel: 'DUMANKAYA CUP — GROUP STAGE — ROUND 2', compName: 'Dumankaya Cup', round: 'Group Stage — Round 2',
        homeTeam: 'ALMAIL SC', homeImg: 'AlmailScLogo-256.png', homeCrest: 'A',
        awayTeam: 'PALESTINE GUARDS', awayImg: 'Guards-256.png', awayCrest: 'PG',
        score: '8 – 1', status: 'FT', winner: 'Almail SC WIN',
        date: 'Sunday, 16 July 2023', kickoff: '6:30 PM',
        venue: 'Dumankaya Street Stadium',
        goals: [],
        lineup: ['jasem', 'hamad', 'abulhasan']
    },
    'dumankaya-2023-r3': {
        compLabel: 'DUMANKAYA CUP — GROUP STAGE — ROUND 3', compName: 'Dumankaya Cup', round: 'Group Stage — Round 3',
        homeTeam: 'ALMAIL SC', homeImg: 'AlmailScLogo-256.png', homeCrest: 'A',
        awayTeam: 'RIYADH UNITED', awayImg: '', awayCrest: 'RU',
        score: '5 – 2', status: 'FT', winner: 'Almail SC WIN',
        date: 'Tuesday, 18 July 2023', kickoff: '7:40 PM',
        venue: 'Dumankaya Street Stadium',
        goals: [],
        lineup: ['jasem', 'hamad', 'abulhasan', 'aalmail']
    },
    'friendly-2023': {
        compLabel: 'FRIENDLY MATCH', compName: 'Friendly', round: 'Friendly Match',
        homeTeam: 'ALMAIL SC', homeImg: 'AlmailScLogo-256.png', homeCrest: 'A',
        awayTeam: 'TURKISH BULDOGLER', awayImg: '', awayCrest: 'TB',
        score: '7 – 6', status: 'FT', winner: 'Almail SC WIN',
        date: 'Wednesday, 16 August 2023', kickoff: '5:30 PM',
        venue: 'Dumankaya Street Stadium',
        mvp: 'Faisal Al Mansour', mvpPosition: 'Goalkeeper',
        goals: [
            { time: "1'",    side: 'home', scorer: 'Jasem Almail', score: '1 — 0' },
            { time: "6'",    side: 'home', scorer: 'Jasem Almail', score: '2 — 0' },
            { time: "7'",    side: 'away', scorer: 'Kartal Efe', score: '2 — 1' },
            { time: "8'",    side: 'away', scorer: 'Kartal Efe', score: '2 — 2' },
            { time: "9'",    side: 'home', scorer: 'Faisal Al Mansour', score: '3 — 2' },
            { time: "10'",   side: 'away', scorer: 'Jasem Almail', score: '3 — 3', isOwnGoal: true },
            { time: "10'+4", side: 'away', scorer: 'Mohammed Doruk', score: '3 — 4' },
            { time: "11'",   side: 'home', scorer: 'Faisal Al Mansour', score: '4 — 4' },
            { time: "14'",   side: 'home', scorer: 'Faisal Al Mansour', score: '5 — 4' },
            { time: "17'",   side: 'away', scorer: 'Mohammed Doruk', score: '5 — 4', isCard: true },
            { time: "18'",   side: 'home', scorer: 'Jasem Almail', score: '6 — 4' },
            { time: "19'",   side: 'home', scorer: 'Faisal Al Mansour', score: '7 — 4' },
            { time: "20'",   side: 'away', scorer: 'Mohammed Doruk', score: '7 — 5' },
            { time: "20'+2", side: 'away', scorer: 'Mohammed Doruk', score: '7 — 6' }
        ],
        lineup: ['jasem', 'faisal']
    }
};

function openMatchDetail(matchId) {
    const modal = document.getElementById('matchModal');
    const match = matchData[matchId];
    if (modal && match) {
        updateModalContent(match);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Reset to first tab
        document.querySelectorAll('.modal-tab').forEach((t, i) => {
            t.classList.toggle('active', i === 0);
            t.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        });
        document.querySelectorAll('.modal-tab-panel').forEach((p, i) => {
            p.classList.toggle('active', i === 0);
        });

        // Always reset line-up to list view (not a player profile)
        hidePlayerProfile();
    }
}

function updateModalContent(match) {
    // Header
    document.querySelector('.modal-competition').textContent = match.compLabel;
    document.querySelector('.modal-score-block .modal-score').textContent = match.score;
    document.querySelector('.modal-score-block .modal-status').textContent = match.status;

    // Home crest — rebuild innerHTML so image sizing is always correct
    const homeTeam = document.querySelector('.modal-team:first-of-type');
    const awayTeam = document.querySelector('.modal-team:last-of-type');

    const homeCrestEl = homeTeam.querySelector('.modal-crest');
    if (match.homeImg) {
        homeCrestEl.innerHTML = `<img src="${match.homeImg}" alt="${match.homeTeam}" style="width:100%;height:100%;object-fit:contain;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"><span class="crest-placeholder" style="display:none;">${match.homeCrest}</span>`;
    } else {
        homeCrestEl.innerHTML = `<span class="crest-placeholder">${match.homeCrest}</span>`;
    }
    homeTeam.querySelector('.modal-team-name').textContent = match.homeTeam;

    const awayCrestEl = awayTeam.querySelector('.modal-crest');
    if (match.awayImg) {
        awayCrestEl.innerHTML = `<img src="${match.awayImg}" alt="${match.awayTeam}" style="width:100%;height:100%;object-fit:contain;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"><span class="crest-placeholder" style="display:none;">${match.awayCrest}</span>`;
    } else {
        awayCrestEl.innerHTML = `<span class="crest-placeholder">${match.awayCrest}</span>`;
    }
    awayTeam.querySelector('.modal-team-name').textContent = match.awayTeam;

    // Meta row
    document.querySelector('.modal-meta-row').innerHTML =
        `<span><i class="fas fa-calendar"></i> <bdi>${match.date}</bdi></span>
         <span><i class="fas fa-clock"></i> <bdi>${match.kickoff}</bdi></span>
         <span><i class="fas fa-map-marker-alt"></i> <bdi>${match.venue}</bdi></span>`;

    // Details tab
    document.getElementById('tab-details').innerHTML = `
        <div class="detail-row"><span class="detail-label">Competition</span><span class="detail-value">${match.compName}</span></div>
        <div class="detail-row"><span class="detail-label">Round</span><span class="detail-value">${match.round}</span></div>
        <div class="detail-row"><span class="detail-label">Date</span><span class="detail-value"><bdi>${match.date}</bdi></span></div>
        <div class="detail-row"><span class="detail-label">Kick-off</span><span class="detail-value"><bdi>${match.kickoff}</bdi></span></div>
        <div class="detail-row"><span class="detail-label">Venue</span><span class="detail-value"><bdi>${match.venue}</bdi></span></div>
        <div class="detail-row"><span class="detail-label">Result</span><span class="detail-value winner">${match.winner}</span></div>`;

    // Goals tab
    const goalsPanel = document.getElementById('tab-goals');
    if (match.goals && match.goals.length) {
        const rows = match.goals.map(g => {
            const icon = g.isCard ? '<i class="fas fa-square" style="color:#FFD700;"></i>' : g.isOwnGoal ? '<i class="fas fa-futbol" style="color:#FF4444;"></i>' : '<i class="fas fa-futbol goal-ball"></i>';
            const cell = `${icon}
                          <span class="goal-score-pill">${g.score}</span>
                          <span class="goal-scorer">${g.scorer}</span>`;
            return `<div class="goal-row">
                        <div class="goal-home-col">${g.side === 'home' ? cell : ''}</div>
                        <div class="goal-time-col">${g.time}</div>
                        <div class="goal-away-col">${g.side === 'away' ? cell : ''}</div>
                    </div>`;
        }).join('');
        const mvpHtml = match.mvp ? `
            <div style="margin-top:1.5rem;padding:1rem 1.2rem;background:rgba(255,215,0,0.1);border-left:3px solid gold;border-radius:4px;">
                <div style="font-size:0.7rem;letter-spacing:0.1em;color:gold;margin-bottom:0.3rem;">MVP OF THE MATCH</div>
                <div style="font-size:1rem;font-weight:700;color:#fff;">${match.mvp}</div>
                <div style="font-size:0.8rem;color:rgba(255,255,255,0.6);">${match.mvpPosition}</div>
            </div>` : '';
        goalsPanel.innerHTML = `
            <div class="goals-timeline">
                <div class="goals-header-row">
                    <span class="goals-team-lbl">${match.homeTeam}</span>
                    <span></span>
                    <span class="goals-team-lbl align-right">${match.awayTeam}</span>
                </div>
                ${rows}
            </div>${mvpHtml}`;
    } else {
        goalsPanel.innerHTML = `<div class="coming-soon-matches" style="padding:2rem 1rem;">
            <i class="fas fa-futbol"></i>
            <h3>Goal-by-goal timeline coming soon.</h3>
        </div>`;
    }

    // Line-up tab — hide entire tab if noLineup is set
    const lineupTab = document.querySelector('.modal-tab[data-tab="lineup"]');
    const lineupPanel = document.getElementById('tab-lineup');
    if (match.noLineup) {
        if (lineupTab) lineupTab.style.display = 'none';
        if (lineupPanel) lineupPanel.style.display = 'none';
    } else {
        if (lineupTab) lineupTab.style.display = '';
        if (lineupPanel) lineupPanel.style.display = '';
        if (match.lineup && match.lineup.length > 0) {
            document.querySelector('#tab-lineup #lineup-list-view .lineup-list').innerHTML =
                match.lineup.map(id => {
                    const player = playerData[id];
                    return `<li class="lineup-player">
                                <button class="lineup-player-btn" onclick="showPlayerProfile('${id}')">
                                    <span class="lineup-player-name">${player.name}</span>
                                    <i class="fas fa-chevron-right lineup-chevron-right"></i>
                                </button>
                            </li>`;
                }).join('');
        } else {
            document.querySelector('#tab-lineup #lineup-list-view .lineup-list').innerHTML =
                `<div style="padding:2rem 1rem;text-align:center;color:rgba(255,255,255,0.6);">
                    <p>Lineup information not available for this match</p>
                </div>`;
        }
    }
}

function closeMatchDetail() {
    const modal = document.getElementById('matchModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on backdrop click
const matchModal = document.getElementById('matchModal');
if (matchModal) {
    matchModal.addEventListener('click', function (e) {
        if (e.target === this) closeMatchDetail();
    });
}

// Close modal on Escape key
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMatchDetail();
});

// ── Back to Top Button ────────────────────────────────────
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        backToTopBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
}

// ── Floating Main Menu ────────────────────────────────────
const floatMenuBtn = document.getElementById('floatMenuBtn');
const floatMenuPanel = document.getElementById('floatMenuPanel');

function closeFloatMenu() {
    if (floatMenuPanel) floatMenuPanel.classList.remove('open');
}

if (floatMenuBtn && floatMenuPanel) {
    floatMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        floatMenuPanel.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
        const wrap = document.getElementById('floatMenuWrap');
        if (wrap && !wrap.contains(e.target)) {
            closeFloatMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeFloatMenu();
    });
}

// ── Player Profile View ───────────────────────────────────
const playerData = {
    tayem: { name: 'Tayem Eyad', position: 'Forward', nationality: 'Palestinian', dob: 'March 5, 2012' },
    jasem: { name: 'Jasem Almail', position: 'Midfielder', nationality: 'Kuwaiti', dob: 'February 19, 2014' },
    bassam: { name: 'Bassam Al Shaman', position: 'Midfielder', nationality: 'Saudi Arabia', dob: 'April 18, 2009' },
    faisal: { name: 'Faisal Al Mansour', position: 'Goalkeeper', nationality: 'Saudi Arabia', dob: 'September 10, 2008' },
    fawaz: { name: 'Fawaz Al Mansour', position: 'Forward', nationality: 'Saudi Arabia', dob: 'June 7, 2014' },
    hamad: { name: 'Hamad Al Kazemi', position: 'Defender', nationality: 'Kuwaiti', dob: 'July 19, 2013' },
    abulhasan: { name: 'Mohammed Abulhasan', position: 'Midfielder', nationality: 'Kuwaiti', dob: 'December 29, 2008' },
    aalmail: { name: 'A.Almail', position: 'Defender', nationality: 'Kuwaiti', dob: '' },
    kartal: { name: 'Kartal Efe', position: 'Forward', nationality: 'Turkey', dob: '' },
    doruk: { name: 'Mohammed Doruk', position: 'Forward', nationality: 'Turkey', dob: '' }
};

function showPlayerProfile(id) {
    const p = playerData[id];
    document.getElementById('player-profile-card').innerHTML =
        `<div class="profile-name">${p.name}</div>
        <div class="profile-detail-item"><span class="profile-label">Position</span><span class="profile-value">${p.position}</span></div>
        <div class="profile-detail-item"><span class="profile-label">Nationality</span><span class="profile-value">${p.nationality}</span></div>
        <div class="profile-detail-item"><span class="profile-label">Date of Birth</span><span class="profile-value">${p.dob}</span></div>`;
    document.getElementById('lineup-list-view').classList.add('hidden');
    document.getElementById('player-profile-view').classList.remove('hidden');
}

function hidePlayerProfile() {
    document.getElementById('player-profile-view').classList.add('hidden');
    document.getElementById('lineup-list-view').classList.remove('hidden');
}

// ── 2023 Sub-tab Toggles ─────────────────────────────────
function show2023Section(section) {
    document.getElementById('s2023-dumankaya').style.display = section === 'dumankaya' ? '' : 'none';
    document.getElementById('s2023-friendlies').style.display = section === 'friendlies' ? '' : 'none';
    document.querySelectorAll('.comp-subtab').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.toLowerCase().includes(section === 'dumankaya' ? 'dumankaya' : 'friendl'));
    });
}

function show2023View(view) {
    document.getElementById('s2023-matches').style.display = view === 'matches' ? '' : 'none';
    document.getElementById('s2023-standings').style.display = view === 'standings' ? '' : 'none';
    document.querySelectorAll('.view-toggle-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.toLowerCase().includes(view));
    });
}

// ── Modal Tab Switching ───────────────────────────────────
document.querySelectorAll('.modal-tab').forEach(tab => {
    tab.addEventListener('click', function () {
        const tabId = this.getAttribute('data-tab');

        document.querySelectorAll('.modal-tab').forEach(t => {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
        });
        document.querySelectorAll('.modal-tab-panel').forEach(p => p.classList.remove('active'));

        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');
        const panel = document.getElementById('tab-' + tabId);
        if (panel) panel.classList.add('active');
    });
});

// ── Site Search ───────────────────────────────────────────
// Client-side index over matches, players and pages. Built lazily on first
// open so it always reflects the current matchData / playerData.
(function () {
    const btn     = document.getElementById('searchBtn');
    const panel   = document.getElementById('searchPanel');
    const input   = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');
    const closeBtn = document.getElementById('searchClose');
    if (!btn || !panel || !input || !results) return;

    const PAGES = [
        { title: 'Club History',        sub: 'Founding, trophies and milestones', href: 'history.html',              terms: 'history trophies titles dumankaya cup founding 2021 champions honours' },
        { title: "Bizarri's Stadium",   sub: 'Home ground of Almail SC',          href: 'stadium.html',              terms: 'stadium ground venue bizarri facilities' },
        { title: 'Amateur Club Status', sub: 'Club news',                         href: 'news-amateur-status.html',  terms: 'news amateur status 2026 renew article' },
        { title: 'Matches',             sub: 'Results by season',                 href: '#matches',                  terms: 'matches results fixtures seasons scores' },
        { title: 'Squad',               sub: "Men's first team",                  href: '#teams',                    terms: 'squad team players roster' },
        { title: 'Tickets & Membership',sub: 'Coming soon',                       href: '#tickets',                  terms: 'tickets membership' },
        { title: 'Official Shop',       sub: 'Coming soon',                       href: '#shop',                     terms: 'shop store merchandise kit apparel' },
        { title: 'Club Information',    sub: 'Contact, stadium, joining the club',href: '#support',                  terms: 'contact email whatsapp join player form enquiries' }
    ];

    let index = null;

    function yearOf(match) {
        const m = /(\d{4})/.exec(match.date || '');
        return m ? m[1] : '';
    }

    function buildIndex() {
        const items = [];

        if (typeof matchData === 'object' && matchData) {
            Object.keys(matchData).forEach(key => {
                const m = matchData[key];
                const yr = yearOf(m);
                items.push({
                    kind: 'Match',
                    icon: 'fa-futbol',
                    title: `${m.homeTeam} ${m.score} ${m.awayTeam}`,
                    sub: [m.compLabel, m.date].filter(Boolean).join('  ·  '),
                    action: () => {
                        closePanel();
                        // sub-pages have no match modal; send them to the homepage results
                        if (document.getElementById('matchModal')) openMatchDetail(key);
                        else window.location.href = 'index.html#matches';
                    },
                    terms: [m.homeTeam, m.awayTeam, m.compLabel, m.compName, m.round,
                            m.venue, m.date, m.winner, m.score, yr].filter(Boolean).join(' ')
                });
            });
        }

        if (typeof playerData === 'object' && playerData) {
            Object.keys(playerData).forEach(id => {
                const p = playerData[id];
                items.push({
                    kind: 'Player',
                    icon: 'fa-user',
                    title: p.name,
                    sub: [p.position, p.nationality].filter(Boolean).join('  ·  '),
                    terms: [p.name, p.position, p.nationality, p.dob].filter(Boolean).join(' ')
                });
            });
        }

        PAGES.forEach(pg => {
            items.push({
                kind: 'Page',
                icon: 'fa-file-lines',
                title: pg.title,
                sub: pg.sub,
                action: () => {
                    closePanel();
                    // in-page anchors only exist on the homepage
                    if (pg.href.startsWith('#') && !document.getElementById(pg.href.slice(1))) {
                        window.location.href = 'index.html' + pg.href;
                    } else {
                        window.location.href = pg.href;
                    }
                },
                terms: `${pg.title} ${pg.sub} ${pg.terms}`
            });
        });

        items.forEach(it => { it.haystack = `${it.title} ${it.sub} ${it.terms}`.toLowerCase(); });
        return items;
    }

    function score(item, q) {
        if (item.haystack.indexOf(q) === -1) return -1;
        // title matches rank above incidental term matches; earlier matches rank higher
        const inTitle = item.title.toLowerCase().indexOf(q);
        if (inTitle === 0) return 0;
        if (inTitle > 0)   return 1;
        return 2 + Math.min(item.haystack.indexOf(q), 50) / 100;
    }

    function render(q) {
        results.innerHTML = '';
        q = q.trim().toLowerCase();
        if (!q) return;

        const hits = index
            .map(it => ({ it, s: score(it, q) }))
            .filter(x => x.s >= 0)
            .sort((a, b) => a.s - b.s)
            .slice(0, 12);

        if (!hits.length) {
            const li = document.createElement('li');
            li.className = 'search-empty';
            const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
            const label = (typeof translations === 'object' && translations[lang] && translations[lang]['search-empty']) || 'No results for';
            li.textContent = lang === 'ar' ? `${label} «${q}»` : `${label} “${q}”`;
            results.appendChild(li);
            return;
        }

        hits.forEach(({ it }) => {
            const li = document.createElement('li');
            li.className = 'search-result';
            li.setAttribute('role', 'option');
            li.innerHTML =
                `<i class="fas ${it.icon} search-result-icon" aria-hidden="true"></i>` +
                `<span class="search-result-text">` +
                    `<span class="search-result-title"></span>` +
                    `<span class="search-result-sub"></span>` +
                `</span>` +
                `<span class="search-result-kind"></span>`;
            li.querySelector('.search-result-title').textContent = it.title;
            li.querySelector('.search-result-sub').textContent   = it.sub || '';
            li.querySelector('.search-result-kind').textContent  = it.kind;
            if (it.action) {
                li.tabIndex = 0;
                li.classList.add('is-clickable');
                li.addEventListener('click', it.action);
                li.addEventListener('keydown', e => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); it.action(); }
                });
            }
            results.appendChild(li);
        });
    }

    function openPanel() {
        if (!index) index = buildIndex();
        panel.hidden = false;
        document.body.classList.add('search-open');
        btn.setAttribute('aria-expanded', 'true');
        input.focus();
    }

    function closePanel() {
        panel.hidden = true;
        document.body.classList.remove('search-open');
        btn.setAttribute('aria-expanded', 'false');
        input.value = '';
        results.innerHTML = '';
        btn.focus();
    }

    btn.addEventListener('click', () => (panel.hidden ? openPanel() : closePanel()));
    if (closeBtn) closeBtn.addEventListener('click', closePanel);
    input.addEventListener('input', () => render(input.value));
    panel.addEventListener('click', e => { if (e.target === panel) closePanel(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !panel.hidden) closePanel();
    });
})();
