    (function () {
        const DB_NAME = 'boithokkhana_offline_db';
        const DB_VERSION = 1;
        const STORE_CACHE = 'cache_store';
        const STORE_QUEUE = 'sync_queue';

        let idbPromise = null;
        let syncing = false;
        let hideBarTimer = null;
        let androidOnline = navigator.onLine;

        function isOnlineNow() {
            return androidOnline !== false && navigator.onLine !== false;
        }

        function openDB() {
            if (idbPromise) return idbPromise;
            idbPromise = new Promise((resolve, reject) => {
                if (!window.indexedDB) { reject(new Error('IndexedDB not supported')); return; }
                const req = indexedDB.open(DB_NAME, DB_VERSION);
                req.onupgradeneeded = (e) => {
                    const d = e.target.result;
                    if (!d.objectStoreNames.contains(STORE_CACHE)) {
                        d.createObjectStore(STORE_CACHE, { keyPath: 'key' });
                    }
                    if (!d.objectStoreNames.contains(STORE_QUEUE)) {
                        d.createObjectStore(STORE_QUEUE, { keyPath: 'id' });
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            });
            return idbPromise;
        }

        async function cacheSet(key, value) {
            try {
                const d = await openDB();
                return await new Promise((res, rej) => {
                    const tx = d.transaction(STORE_CACHE, 'readwrite');
                    tx.objectStore(STORE_CACHE).put({ key, value, updatedAt: Date.now() });
                    tx.oncomplete = () => res(true);
                    tx.onerror = () => rej(tx.error);
                });
            } catch (e) { return false; }
        }

        async function cacheGet(key) {
            try {
                const d = await openDB();
                return await new Promise((res, rej) => {
                    const tx = d.transaction(STORE_CACHE, 'readonly');
                    const req = tx.objectStore(STORE_CACHE).get(key);
                    req.onsuccess = () => res(req.result ? req.result.value : null);
                    req.onerror = () => rej(req.error);
                });
            } catch (e) { return null; }
        }

        async function queueAdd(item) {
            try {
                const d = await openDB();
                const rec = {
                    id: item.id || ('q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)),
                    col: item.col,
                    docId: item.docId,
                    op: item.op || 'set', // 'set' | 'delete'
                    data: item.data || null,
                    createdAt: Date.now(),
                    retries: 0
                };
                await new Promise((res, rej) => {
                    const tx = d.transaction(STORE_QUEUE, 'readwrite');
                    tx.objectStore(STORE_QUEUE).put(rec);
                    tx.oncomplete = () => res(true);
                    tx.onerror = () => rej(tx.error);
                });
                updateStatusBar();
                return rec;
            } catch (e) { return null; }
        }

        async function queueAll() {
            try {
                const d = await openDB();
                return await new Promise((res, rej) => {
                    const tx = d.transaction(STORE_QUEUE, 'readonly');
                    const req = tx.objectStore(STORE_QUEUE).getAll();
                    req.onsuccess = () => {
                        const list = req.result || [];
                        list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
                        res(list);
                    };
                    req.onerror = () => rej(req.error);
                });
            } catch (e) { return []; }
        }

        async function queueDelete(id) {
            try {
                const d = await openDB();
                return await new Promise((res, rej) => {
                    const tx = d.transaction(STORE_QUEUE, 'readwrite');
                    tx.objectStore(STORE_QUEUE).delete(id);
                    tx.oncomplete = () => res(true);
                    tx.onerror = () => rej(tx.error);
                });
            } catch (e) { return false; }
        }

        async function updateStatusBar(flashText) {
            const bar = document.getElementById('bk-offline-bar');
            const dot = document.getElementById('bk-offline-dot');
            const txt = document.getElementById('bk-offline-text');
            const badge = document.getElementById('bk-pending-badge');
            const btn = document.getElementById('bk-sync-now-btn');
            if (!bar || !dot || !txt || !badge || !btn) return;

            if (hideBarTimer) { clearTimeout(hideBarTimer); hideBarTimer = null; }

            const pending = await queueAll();
            const count = pending.length;
            const online = isOnlineNow();

            if (count > 0) {
                badge.style.display = 'inline-block';
                badge.textContent = (typeof bnNum === 'function' ? bnNum(count) : count) + 'টি অপেক্ষমাণ';
            } else {
                badge.style.display = 'none';
            }

            if (flashText) {
                dot.className = 'bk-dot online';
                txt.textContent = flashText;
                btn.style.display = 'none';
                bar.classList.add('show');
                hideBarTimer = setTimeout(() => { bar.classList.remove('show'); }, 3200);
                return;
            }

            if (!online) {
                dot.className = 'bk-dot offline';
                txt.textContent = 'অফলাইন · ক্যাশ থেকে দেখানো হচ্ছে';
                btn.style.display = 'none';
                bar.classList.add('show');
            } else if (syncing) {
                dot.className = 'bk-dot syncing';
                txt.textContent = 'অফলাইন ডাটা সার্ভারে পাঠানো হচ্ছে...';
                btn.style.display = 'none';
                bar.classList.add('show');
            } else if (count > 0) {
                dot.className = 'bk-dot offline';
                txt.textContent = 'সিঙ্কের অপেক্ষায় আছে';
                btn.style.display = 'inline-block';
                bar.classList.add('show');
            } else {
                bar.classList.remove('show');
            }
        }

        async function saveSnapshotToIDB() {
            if (typeof state === 'undefined') return;
            try {
                const snap = {
                    posts: Array.isArray(state.posts) ? state.posts.slice(0, 60) : [],
                    users: Array.isArray(state.users) ? state.users : [],
                    notifications: Array.isArray(state.notifications) ? state.notifications.slice(0, 40) : [],
                    chats: Array.isArray(state.chats) ? state.chats.slice(0, 20) : [],
                    tvChannels: Array.isArray(state.tvChannels) ? state.tvChannels : [],
                    essentialSites: Array.isArray(state.essentialSites) ? state.essentialSites : [],
                    driveBooks: Array.isArray(state.driveBooks) ? state.driveBooks : [],
                    customFlashcards: Array.isArray(state.customFlashcards) ? state.customFlashcards : [],
                    stories: typeof fixedStories !== 'undefined' ? fixedStories : null,
                    currentUser: state.currentUser || null
                };
                await cacheSet('app_snapshot_v1', snap);
            } catch (e) {}
        }

        async function hydrateFromIDB() {
            if (typeof state === 'undefined') return false;
            const snap = await cacheGet('app_snapshot_v1');
            if (!snap) return false;
            let changed = false;
            if ((!state.posts || !state.posts.length) && Array.isArray(snap.posts) && snap.posts.length) {
                state.posts = snap.posts; changed = true;
            }
            if ((!state.users || !state.users.length) && Array.isArray(snap.users) && snap.users.length) {
                state.users = snap.users; changed = true;
            }
            if ((!state.notifications || !state.notifications.length) && Array.isArray(snap.notifications) && snap.notifications.length) {
                state.notifications = snap.notifications; changed = true;
            }
            if ((!state.chats || !state.chats.length) && Array.isArray(snap.chats) && snap.chats.length) {
                state.chats = snap.chats; changed = true;
            }
            if ((!state.tvChannels || !state.tvChannels.length) && Array.isArray(snap.tvChannels) && snap.tvChannels.length) {
                state.tvChannels = snap.tvChannels; changed = true;
            }
            if ((!state.essentialSites || !state.essentialSites.length) && Array.isArray(snap.essentialSites) && snap.essentialSites.length) {
                state.essentialSites = snap.essentialSites; changed = true;
            }
            if ((!state.driveBooks || !state.driveBooks.length) && Array.isArray(snap.driveBooks) && snap.driveBooks.length) {
                state.driveBooks = snap.driveBooks; changed = true;
            }
            if ((!state.customFlashcards || !state.customFlashcards.length) && Array.isArray(snap.customFlashcards) && snap.customFlashcards.length) {
                state.customFlashcards = snap.customFlashcards; changed = true;
            }
            if (Array.isArray(snap.stories) && typeof fixedStories !== 'undefined') {
                snap.stories.forEach((item, idx) => {
                    if (item && fixedStories[idx] && (!fixedStories[idx].text || !isOnlineNow())) {
                        fixedStories[idx] = { ...fixedStories[idx], ...item };
                    }
                });
            }
            if (!state.authReady && snap.currentUser && !isOnlineNow()) {
                state.currentUser = snap.currentUser;
                state.authReady = true;
                changed = true;
            }
            if (changed && typeof render === 'function') {
                try { render(); } catch (e) {}
            }
            return changed;
        }

        async function flushQueue() {
            if (syncing || !isOnlineNow()) return;
            if (typeof db === 'undefined' || !db) return;
            const items = await queueAll();
            if (!items.length) { updateStatusBar(); return; }

            syncing = true;
            updateStatusBar();
            let sent = 0;

            for (const item of items) {
                try {
                    const ref = db.collection(item.col).doc(item.docId);
                    if (item.op === 'delete') {
                        await ref.delete();
                    } else if (item.col === 'config' && item.docId === 'stories') {
                        await ref.set({
                            ...(item.data || {}),
                            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                        }, { merge: true });
                    } else {
                        await ref.set(item.data, { merge: true });
                    }
                    await queueDelete(item.id);
                    sent++;
                } catch (err) {
                    console.warn('Sync retry later:', item.id, err);
                    // Stop on network failure; retry automatically when online
                    if (!isOnlineNow()) break;
                }
            }

            syncing = false;
            if (sent > 0) {
                await saveSnapshotToIDB();
                const msg = (typeof bnNum === 'function' ? bnNum(sent) : sent) + 'টি অফলাইন ডাটা সার্ভারে পাঠানো হয়েছে!';
                if (typeof showToast === 'function') showToast(msg);
                updateStatusBar(msg);
            } else {
                updateStatusBar();
            }
        }

        // Wrap existing saveDataToCloud so offline writes go to IndexedDB queue & auto-sync later
        function wrapSaveDataToCloud() {
            if (typeof window.saveDataToCloud !== 'function' || window.__bkWrappedSave) return;
            window.__bkWrappedSave = true;
            const origSave = window.saveDataToCloud;

            window.saveDataToCloud = async function () {
                await saveSnapshotToIDB();

                const queueCurrentDiff = async () => {
                    if (typeof state === 'undefined' || typeof synced === 'undefined') return 0;
                    let queued = 0;
                    for (const col of ['users', 'posts', 'notifications']) {
                        const list = Array.isArray(state[col]) ? state[col] : [];
                        const cur = {};
                        list.forEach(o => {
                            const id = typeof idOf === 'function' ? idOf(col, o) : o.id;
                            const clean = typeof strip === 'function' ? strip(col, o) : o;
                            if (id) cur[id] = clean;
                        });
                        for (const id in cur) {
                            const j = JSON.stringify(cur[id]);
                            if (synced[col] && synced[col][id] !== j) {
                                await queueAdd({ col, docId: id, op: 'set', data: cur[id] });
                                synced[col][id] = j;
                                queued++;
                            }
                        }
                        if (synced[col]) {
                            for (const id in synced[col]) {
                                if (!(id in cur)) {
                                    await queueAdd({ col, docId: id, op: 'delete' });
                                    delete synced[col][id];
                                    queued++;
                                }
                            }
                        }
                    }
                    if (typeof fixedStories !== 'undefined' && state.currentUser && state.currentUser.isEditor) {
                        const st = JSON.stringify(fixedStories);
                        if (st !== synced.stories) {
                            await queueAdd({ col: 'config', docId: 'stories', op: 'set', data: { items: fixedStories } });
                            synced.stories = st;
                            queued++;
                        }
                    }
                    return queued;
                };

                if (!isOnlineNow()) {
                    const qCount = await queueCurrentDiff();
                    if (qCount > 0 && typeof showToast === 'function') {
                        showToast('অফলাইনে সেভ করা হয়েছে — ইন্টারনেট এলেই অটোমেটিক সার্ভারে যাবে।');
                    }
                    updateStatusBar();
                    return;
                }

                try {
                    await origSave.apply(this, arguments);
                } catch (e) {
                    const qCount = await queueCurrentDiff();
                    if (qCount > 0 && typeof showToast === 'function') {
                        showToast('নেটওয়ার্ক সমস্যার কারণে অফলাইনে সেভ করা হয়েছে — পরে অটোমেটিক যাবে।');
                    }
                    updateStatusBar();
                }
            };
        }

        // Hook Android WebView native network callback
        window.onAndroidNetworkChange = function (online) {
            androidOnline = !!online;
            if (androidOnline) {
                updateStatusBar();
                flushQueue();
            } else {
                updateStatusBar();
            }
        };

        window.addEventListener('online', () => {
            androidOnline = true;
            updateStatusBar();
            flushQueue();
        });

        window.addEventListener('offline', () => {
            androidOnline = false;
            updateStatusBar();
        });

        // Periodic cache snapshot & queue retry
        setInterval(() => {
            saveSnapshotToIDB();
            if (isOnlineNow()) flushQueue();
        }, 20000);

        // Boot sequence
        window.BoithokOffline = {
            cacheSet,
            cacheGet,
            queueAdd,
            queueAll,
            saveSnapshotToIDB,
            hydrateFromIDB,
            flushQueue,
            updateStatusBar
        };

        document.addEventListener('DOMContentLoaded', () => {
            wrapSaveDataToCloud();
            hydrateFromIDB().finally(() => {
                updateStatusBar();
                if (isOnlineNow()) flushQueue();
            });
            // Keep polling briefly in case scripts initialize asynchronously
            setTimeout(() => { wrapSaveDataToCloud(); saveSnapshotToIDB(); }, 2500);
        });

        // Register Service Worker for offline shell caching (only on http/https)
        if ('serviceWorker' in navigator && /^https?:$/i.test(location.protocol)) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('./sw.js').catch(() => {});
            });
        }
    })();
