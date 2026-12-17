    (function () {
        'use strict';

        // ============================================================
        // 1. BIRD CHIRP NOTIFICATION SOUND + ANDROID BRIDGE
        // ============================================================
        let birdAudio = null;
        try {
            birdAudio = new Audio('./bird_notification.wav');
            birdAudio.preload = 'auto';
        } catch (e) {}

        function playBirdSynthFallback() {
            try {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                const ctx = new AC();
                const now = ctx.currentTime;
                const chirp = (t0, dur, f0, f1, f2, gainVal) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(f0, t0);
                    osc.frequency.exponentialRampToValueAtTime(f1, t0 + dur * 0.45);
                    osc.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
                    g.gain.setValueAtTime(0.0001, t0);
                    g.gain.exponentialRampToValueAtTime(gainVal, t0 + dur * 0.15);
                    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
                    osc.connect(g);
                    g.connect(ctx.destination);
                    osc.start(t0);
                    osc.stop(t0 + dur + 0.02);
                };
                chirp(now + 0.02, 0.17, 2350, 3950, 3150, 0.18);
                chirp(now + 0.25, 0.14, 2650, 4400, 3600, 0.16);
                chirp(now + 0.42, 0.22, 3050, 4750, 3850, 0.18);
            } catch (e) {}
        }

        function playBirdSound() {
            if (birdAudio) {
                try {
                    birdAudio.currentTime = 0;
                    const p = birdAudio.play();
                    if (p && typeof p.catch === 'function') {
                        p.catch(() => playBirdSynthFallback());
                    }
                    return;
                } catch (e) {}
            }
            playBirdSynthFallback();
        }
        window.playBirdSound = playBirdSound;

        function notifyWithBird(title, body) {
            playBirdSound();
            if (window.AndroidApp && typeof window.AndroidApp.showNotification === 'function') {
                try { window.AndroidApp.showNotification(String(title || 'বৈঠকখানা'), String(body || 'নতুন নোটিফিকেশন')); } catch (e) {}
            } else if ('Notification' in window && Notification.permission === 'granted') {
                try { new Notification(String(title || 'বৈঠকখানা'), { body: String(body || ''), icon: './icon-192.png' }); } catch (e) {}
            }
        }
        window.BoithokNotify = notifyWithBird;

        // Play bird chirp on positive notification toasts
        setTimeout(() => {
            if (typeof window.showToast === 'function' && !window.showToast.__birdWrapped) {
                const origToast = window.showToast;
                const wrapped = function (msg, isError) {
                    const res = origToast.apply(this, arguments);
                    const s = String(msg || '');
                    if (!isError && /নোটিফিকেশন|বিজ্ঞপ্তি|নতুন|আপডেট|মেসেজ|বার্তা|পাঠানো|notification|alert/i.test(s)) {
                        playBirdSound();
                    }
                    return res;
                };
                wrapped.__birdWrapped = true;
                window.showToast = wrapped;
            }
        }, 1200);

        // ============================================================
        // 2. BACKGROUND MEDIA PLAYBACK + LOCK-SCREEN NOTIFICATION BAR
        // ============================================================
        let currentMediaEl = null;

        function reportMediaState(title, artist, isPlaying, el) {
            if (el) currentMediaEl = el;
            const safeTitle = String(title || 'বৈঠকখানা অডিও');
            const safeArtist = String(artist || 'বৈঠকখানা');
            if ('mediaSession' in navigator) {
                try {
                    navigator.mediaSession.metadata = new MediaMetadata({
                        title: safeTitle,
                        artist: safeArtist,
                        album: 'বৈঠকখানা',
                        artwork: [
                            { src: './icon-192.png', sizes: '192x192', type: 'image/png' },
                            { src: './icon-512.png', sizes: '512x512', type: 'image/png' }
                        ]
                    });
                    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
                    navigator.mediaSession.setActionHandler('play', () => {
                        if (currentMediaEl) currentMediaEl.play().catch(() => {});
                    });
                    navigator.mediaSession.setActionHandler('pause', () => {
                        if (currentMediaEl) currentMediaEl.pause();
                    });
                    navigator.mediaSession.setActionHandler('stop', () => {
                        if (currentMediaEl) { currentMediaEl.pause(); currentMediaEl.currentTime = 0; }
                    });
                } catch (e) {}
            }
            if (window.AndroidApp && typeof window.AndroidApp.updateMediaState === 'function') {
                try { window.AndroidApp.updateMediaState(safeTitle, safeArtist, !!isPlaying); } catch (e) {}
            }
        }

        function attachMediaHooks(el, fallbackTitle) {
            if (!el || el.__bkMediaHooked) return;
            el.__bkMediaHooked = true;
            const getTitle = () => el.getAttribute('data-title') || el.title || fallbackTitle || 'বৈঠকখানা মিডিয়া';
            el.addEventListener('play', () => reportMediaState(getTitle(), 'বৈঠকখানা', true, el));
            el.addEventListener('pause', () => reportMediaState(getTitle(), 'বৈঠকখানা', false, el));
            el.addEventListener('ended', () => reportMediaState(getTitle(), 'বৈঠকখানা', false, el));
        }

        // Capture ALL <audio>/<video> events anywhere in the document
        document.addEventListener('play', (e) => {
            const t = e.target;
            if (t && (t.tagName === 'AUDIO' || t.tagName === 'VIDEO')) {
                attachMediaHooks(t);
                reportMediaState(t.getAttribute('data-title') || t.title || 'বৈঠকখানা মিডিয়া', 'বৈঠকখানা', true, t);
            }
        }, true);
        document.addEventListener('pause', (e) => {
            const t = e.target;
            if (t && (t.tagName === 'AUDIO' || t.tagName === 'VIDEO')) {
                reportMediaState(t.getAttribute('data-title') || t.title || 'বৈঠকখানা মিডিয়া', 'বৈঠকখানা', false, t);
            }
        }, true);
        document.addEventListener('ended', (e) => {
            const t = e.target;
            if (t && (t.tagName === 'AUDIO' || t.tagName === 'VIDEO')) {
                reportMediaState(t.getAttribute('data-title') || t.title || 'বৈঠকখানা মিডিয়া', 'বৈঠকখানা', false, t);
            }
        }, true);

        // Hook new Audio(...) constructors (e.g. Quran recitation, Flashcard voice)
        const OrigAudio = window.Audio;
        if (typeof OrigAudio === 'function' && !OrigAudio.__bkWrapped) {
            const WrappedAudio = function (src) {
                const a = src !== undefined ? new OrigAudio(src) : new OrigAudio();
                // Ignore the tiny notification bird sound for lock-screen media controls
                if (!/bird_notification/i.test(String(src || ''))) {
                    const label = /quran|alafasy/i.test(String(src || ''))
                        ? 'কুরআন তিলাওয়াত'
                        : /translate_tts/i.test(String(src || ''))
                            ? 'ফ্ল্যাশকার্ড ভয়েস'
                            : 'বৈঠকখানা অডিও';
                    attachMediaHooks(a, label);
                }
                return a;
            };
            WrappedAudio.prototype = OrigAudio.prototype;
            WrappedAudio.__bkWrapped = true;
            window.Audio = WrappedAudio;
        }

        // Allow Android media notification buttons to control playback
        window.onAndroidMediaCommand = function (cmd) {
            if (!currentMediaEl) return;
            if (cmd === 'play') currentMediaEl.play().catch(() => {});
            else if (cmd === 'pause') currentMediaEl.pause();
            else if (cmd === 'toggle') {
                if (currentMediaEl.paused) currentMediaEl.play().catch(() => {});
                else currentMediaEl.pause();
            } else if (cmd === 'stop') {
                currentMediaEl.pause();
                try { currentMediaEl.currentTime = 0; } catch (e) {}
            }
        };

        // ============================================================
        // 3. CUSTOM PDF READER + AUTO-DOWNLOAD TO INDEXEDDB + LAST PAGE
        // ============================================================
        const PDF_DB = 'boithokkhana_pdf_db';
        const PDF_STORE = 'pdfs';

        function openPdfDB() {
            return new Promise((resolve, reject) => {
                const req = indexedDB.open(PDF_DB, 1);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(PDF_STORE)) db.createObjectStore(PDF_STORE);
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            });
        }

        async function pdfCacheGet(key) {
            try {
                const db = await openPdfDB();
                return await new Promise((res) => {
                    const r = db.transaction(PDF_STORE, 'readonly').objectStore(PDF_STORE).get(key);
                    r.onsuccess = () => res(r.result || null);
                    r.onerror = () => res(null);
                });
            } catch (e) { return null; }
        }

        async function pdfCachePut(key, arrayBuf) {
            try {
                const db = await openPdfDB();
                await new Promise((res) => {
                    const tx = db.transaction(PDF_STORE, 'readwrite');
                    tx.objectStore(PDF_STORE).put(arrayBuf, key);
                    tx.oncomplete = () => res(true);
                    tx.onerror = () => res(false);
                });
            } catch (e) {}
        }

        function setPdfStatus(msg, show) {
            const el = document.getElementById('bkPdfStatus');
            if (!el) return;
            el.textContent = msg || '';
            el.classList.toggle('hidden', !show);
        }

        function loadPdfJs() {
            return new Promise((resolve) => {
                if (window.pdfjsLib) {
                    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
                    resolve(true);
                    return;
                }
                const src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
                let s = document.querySelector(`script[src="${src}"]`);
                if (s) {
                    s.addEventListener('load', () => {
                        if (window.pdfjsLib) window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
                        resolve(!!window.pdfjsLib);
                    });
                    s.addEventListener('error', () => resolve(false));
                    return;
                }
                s = document.createElement('script');
                s.src = src;
                s.onload = () => {
                    if (window.pdfjsLib) window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
                    resolve(!!window.pdfjsLib);
                };
                s.onerror = () => resolve(false);
                document.head.appendChild(s);
            });
        }

        window.__bkPdfState = { bookId: '', pdfDoc: null, page: 1, totalPages: 0, scale: 1.0, rendering: false };

        async function renderBkPdfPage(pageNum) {
            const st = window.__bkPdfState;
            if (!st.pdfDoc || st.rendering) return;
            const total = st.pdfDoc.numPages;
            const clamped = Math.max(1, Math.min(total, parseInt(pageNum, 10) || 1));
            st.page = clamped;
            st.totalPages = total;
            st.rendering = true;

            try {
                const page = await st.pdfDoc.getPage(clamped);
                const canvas = document.getElementById('bkPdfCanvas');
                if (!canvas) { st.rendering = false; return; }
                const wrap = document.getElementById('bkPdfCanvasWrap');
                const containerW = wrap ? Math.max(280, wrap.clientWidth - 24) : 600;
                const baseVp = page.getViewport({ scale: 1.0 });
                const fitScale = (containerW / baseVp.width) * st.scale;
                const vp = page.getViewport({ scale: Math.max(0.4, Math.min(3.0, fitScale)) });
                canvas.width = Math.floor(vp.width);
                canvas.height = Math.floor(vp.height);
                canvas.classList.remove('hidden');
                const iframe = document.getElementById('pdfBookIframe');
                if (iframe) iframe.classList.add('hidden');
                await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;

                // Update UI controls & save LAST PAGE for next open
                const inp = document.getElementById('bkPdfPageInput');
                if (inp) { inp.value = clamped; inp.max = total; }
                const totEl = document.getElementById('bkPdfTotalLabel');
                if (totEl) totEl.textContent = '/ ' + total;
                const zl = document.getElementById('bkPdfZoomLabel');
                if (zl) zl.textContent = Math.round(st.scale * 100) + '%';

                if (typeof saveBookProgress === 'function' && st.bookId) {
                    saveBookProgress(st.bookId, { page: clamped, totalPages: total });
                } else if (st.bookId) {
                    try { localStorage.setItem('bookProgress_' + st.bookId, JSON.stringify({ page: clamped, totalPages: total, updatedAt: Date.now() })); } catch (e) {}
                }
                if (typeof state !== 'undefined' && state.activeBookViewer && state.activeBookViewer.id === st.bookId) {
                    state.activeBookViewer.page = clamped;
                    state.activeBookViewer.totalPages = total;
                }
            } catch (e) {}
            st.rendering = false;
        }

        window.bkPdfChangePage = function (delta) {
            renderBkPdfPage((window.__bkPdfState.page || 1) + delta);
        };
        window.bkPdfGoToPage = function (num) {
            renderBkPdfPage(parseInt(num, 10) || 1);
        };
        window.bkPdfZoom = function (delta) {
            window.__bkPdfState.scale = Math.max(0.6, Math.min(2.4, (window.__bkPdfState.scale || 1.0) + delta));
            renderBkPdfPage(window.__bkPdfState.page || 1);
        };

        async function openCustomOfflinePdf(bv) {
            if (!bv) return;
            const url = bv.downloadUrl || bv.rawUrl || '';
            if (!url) return;
            const cacheKey = 'pdf_' + bv.id;
            const prog = (typeof getBookProgress === 'function')
                ? getBookProgress(bv.id)
                : (() => { try { return JSON.parse(localStorage.getItem('bookProgress_' + bv.id) || '{}'); } catch (e) { return {}; } })();
            const savedPage = Math.max(1, parseInt(prog.page, 10) || 1);

            window.__bkPdfState = { bookId: bv.id, pdfDoc: null, page: savedPage, totalPages: 0, scale: 1.0, rendering: false };
            setPdfStatus('PDF লোড হচ্ছে...', true);

            let bytes = await pdfCacheGet(cacheKey);
            let fromCache = !!bytes;

            if (!bytes) {
                try {
                    setPdfStatus('PDF অটো-ডাউনলোড হয়ে অফলাইনে সেভ হচ্ছে...', true);
                    if (/^data:/i.test(url)) {
                        const base64 = url.split(',')[1] || '';
                        const bin = atob(base64);
                        const arr = new Uint8Array(bin.length);
                        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
                        bytes = arr.buffer;
                    } else {
                        const resp = await fetch(url);
                        if (!resp.ok) throw new Error('HTTP ' + resp.status);
                        bytes = await resp.arrayBuffer();
                    }
                    await pdfCachePut(cacheKey, bytes);
                    fromCache = true;
                } catch (e) {
                    // Fallback to iframe with #page=<savedPage>
                    setPdfStatus('কাস্টম রিডার অফলাইনে প্রস্তুত হয়নি — ব্রাউজার ভিউয়ারে খোলা হচ্ছে...', true);
                    const canvas = document.getElementById('bkPdfCanvas');
                    const iframe = document.getElementById('pdfBookIframe');
                    if (canvas) canvas.classList.add('hidden');
                    if (iframe) {
                        iframe.classList.remove('hidden');
                        iframe.src = (url.split('#')[0]) + '#page=' + savedPage;
                    }
                    setTimeout(() => setPdfStatus('', false), 2500);
                    return;
                }
            }

            if (fromCache && typeof state !== 'undefined' && state.activeBookViewer && state.activeBookViewer.id === bv.id) {
                state.activeBookViewer.cachedOffline = true;
            }

            const okPdfJs = await loadPdfJs();
            if (okPdfJs && window.pdfjsLib) {
                try {
                    const pdfDoc = await window.pdfjsLib.getDocument({ data: bytes.slice(0) }).promise;
                    window.__bkPdfState.pdfDoc = pdfDoc;
                    setPdfStatus('', false);
                    await renderBkPdfPage(savedPage);
                    return;
                } catch (e) {}
            }

            // Blob iframe fallback with last page hash
            try {
                const blob = new Blob([bytes], { type: 'application/pdf' });
                if (window.__pdfReaderBlobUrl) {
                    try { URL.revokeObjectURL(window.__pdfReaderBlobUrl); } catch (e) {}
                }
                const blobUrl = URL.createObjectURL(blob);
                window.__pdfReaderBlobUrl = blobUrl;
                const canvas = document.getElementById('bkPdfCanvas');
                const iframe = document.getElementById('pdfBookIframe');
                if (canvas) canvas.classList.add('hidden');
                if (iframe) {
                    iframe.classList.remove('hidden');
                    iframe.src = blobUrl + '#page=' + savedPage;
                }
                setPdfStatus('', false);
            } catch (e) {
                setPdfStatus('PDF ওপেন করা যায়নি।', true);
            }
        }

        // Wrap openDriveBookBelow so every PDF click triggers auto-download + custom reader at last page
        setTimeout(() => {
            if (typeof window.openDriveBookBelow === 'function' && !window.openDriveBookBelow.__bkPdfWrapped) {
                const origOpen = window.openDriveBookBelow;
                const wrappedOpen = function (bookId) {
                    const res = origOpen.apply(this, arguments);
                    try {
                        const bv = typeof state !== 'undefined' ? state.activeBookViewer : null;
                        if (bv && (bv.kind === 'pdf' || /\.pdf(\?|#|$)/i.test(String(bv.rawUrl || '')))) {
                            setTimeout(() => openCustomOfflinePdf(bv), 120);
                        }
                    } catch (e) {}
                    return res;
                };
                wrappedOpen.__bkPdfWrapped = true;
                window.openDriveBookBelow = wrappedOpen;
            }
        }, 800);
    })();
