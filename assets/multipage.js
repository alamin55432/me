/* বৈঠকখানা — Multi-page HTML Router */
(function () {
    const VIEW_TO_PAGE = {
        home: 'index.html',
        about: 'index.html',
        blog: 'blog.html',
        feed: 'blog.html',
        television: 'books.html',
        chat: 'chat.html',
        notifications: 'notifications.html',
        profile: 'profile.html',
        all_members: 'members.html',
        editor_panel: 'editor.html',
        login: 'login.html',
        signup: 'signup.html',
        tag: 'tag.html'
    };

    const TAB_TO_PAGE = {
        books: 'books.html',
        flashcard: 'flashcard.html',
        tv: 'tv.html',
        bookmarks: 'bookmarks.html',
        sites: 'bookmarks.html'
    };

    const PROTECTED_VIEWS = new Set(['all_members', 'profile', 'chat', 'notifications', 'editor_panel']);
    const page = window.BK_PAGE || { view: 'home', tab: null };
    const params = new URLSearchParams(window.location.search || '');
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    function targetUrl(file, query) {
        if (!query) return file;
        const qs = new URLSearchParams(query).toString();
        return qs ? (file + '?' + qs) : file;
    }

    function applyInitialRoute() {
        if (typeof state === 'undefined' || !state) return;
        state.currentView = page.view || 'home';
        if (page.tab) {
            state.windowTab = page.tab === 'sites' ? 'bookmarks' : page.tab;
        }
        if (page.view === 'profile') {
            const p = params.get('phone');
            if (p) state.viewingProfilePhone = p;
            else if (state.currentUser && state.currentUser.phone) state.viewingProfilePhone = state.currentUser.phone;
        }
        if (page.view === 'tag') {
            const t = params.get('tag');
            if (t) state.viewTag = t;
        }
    }

    // Apply immediately after app.js initializes state
    applyInitialRoute();
    if (typeof render === 'function') {
        try { render(); } catch (_) {}
    }

    // Navigate to real .html pages on switchView
    const origSwitchView = typeof window.switchView === 'function' ? window.switchView : null;
    window.switchView = function (view) {
        if (view === 'about') view = 'home';
        if (typeof state !== 'undefined' && !state.currentUser && PROTECTED_VIEWS.has(view)) {
            if (typeof showToast === 'function') {
                showToast('সদস্যদের প্রোফাইল দেখতে অনুগ্রহ করে লগইন করুন।', true);
            }
            window.location.href = 'login.html';
            return;
        }
        if (view === 'television') {
            const tabFile = TAB_TO_PAGE[state && state.windowTab] || 'books.html';
            if (currentFile !== tabFile.toLowerCase()) {
                window.location.href = tabFile;
                return;
            }
        }
        const dest = VIEW_TO_PAGE[view] || 'index.html';
        if (currentFile !== dest.toLowerCase()) {
            window.location.href = dest;
            return;
        }
        if (origSwitchView) return origSwitchView(view);
    };

    // Navigate to real .html pages on openKholaJanalaTab
    const origOpenTab = typeof window.openKholaJanalaTab === 'function' ? window.openKholaJanalaTab : null;
    window.openKholaJanalaTab = function (tab) {
        const norm = tab === 'sites' ? 'bookmarks' : tab;
        const dest = TAB_TO_PAGE[norm] || 'books.html';
        if (currentFile !== dest.toLowerCase()) {
            window.location.href = dest;
            return;
        }
        if (origOpenTab) return origOpenTab(tab);
    };

    // Navigate to profile.html with ?phone=...
    window.viewMyProfile = function () {
        if (typeof state === 'undefined' || !state.currentUser) {
            window.location.href = 'login.html';
            return;
        }
        const phone = state.currentUser.phone || '';
        const dest = targetUrl('profile.html', phone ? { phone: phone } : null);
        if (currentFile !== 'profile.html' || params.get('phone') !== phone) {
            window.location.href = dest;
            return;
        }
        state.viewingProfilePhone = phone;
        state.currentView = 'profile';
        if (typeof render === 'function') render();
    };

    window.viewUserProfile = function (phone) {
        if (typeof state === 'undefined' || !state.currentUser) {
            if (typeof showToast === 'function') {
                showToast('সদস্যদের প্রোফাইল দেখতে অনুগ্রহ করে লগইন করুন।', true);
            }
            window.location.href = 'login.html';
            return;
        }
        const dest = targetUrl('profile.html', phone ? { phone: phone } : null);
        if (currentFile !== 'profile.html' || params.get('phone') !== (phone || '')) {
            window.location.href = dest;
            return;
        }
        state.profileQuery = '';
        state.viewingProfilePhone = phone;
        state.currentView = 'profile';
        if (typeof render === 'function') render();
    };

    // Navigate to tag.html with ?tag=...
    window.openTag = function (tag) {
        const dest = targetUrl('tag.html', tag ? { tag: tag } : null);
        if (currentFile !== 'tag.html' || params.get('tag') !== (tag || '')) {
            window.location.href = dest;
            return;
        }
        if (typeof state !== 'undefined') {
            state.viewTag = tag;
            state.currentView = 'tag';
        }
        if (typeof render === 'function') render();
    };

    // Keep explicitly opened page after applyMe() restores auth
    const origApplyMe = typeof window.applyMe === 'function' ? window.applyMe : null;
    if (origApplyMe) {
        window.applyMe = function () {
            const wasOnAuthPage = page.view === 'login' || page.view === 'signup';
            const res = origApplyMe.apply(this, arguments);
            if (res && typeof state !== 'undefined') {
                if (wasOnAuthPage) {
                    window.location.replace('index.html');
                    return res;
                }
                applyInitialRoute();
                if (typeof render === 'function') {
                    try { render(); } catch (_) {}
                }
            }
            return res;
        };
    }

    // Re-sync route once DOM is ready in case auth listener fired early
    document.addEventListener('DOMContentLoaded', function () {
        applyInitialRoute();
        if (typeof render === 'function') {
            try { render(); } catch (_) {}
        }
    });
})();
