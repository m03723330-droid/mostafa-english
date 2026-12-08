/* إنجليزي من الصفر — نسخة تتثبت (PWA) */
(function () {
    'use strict';

    var D = window.DATA;
    var allDays = D.days, steps = D.steps, blocks = D.blocks, stages = D.stages, sources = D.sources;

    /* ---------- أدوات ---------- */
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    var LATIN = /([A-Za-z][A-Za-z0-9 ,.:;'’!?()\/&-]*)/g;
    function mix(text) {
        return String(text).split(LATIN).map(function (p) {
            if (!/[A-Za-z]/.test(p)) return esc(p);
            var lead = (p.match(/^\s*/) || [''])[0];
            var trail = (p.match(/\s*$/) || [''])[0];
            return esc(lead) + '<bdi dir="ltr">' + esc(p.trim()) + '</bdi>' + esc(trail);
        }).join('');
    }
    function pad(n) { return String(n).padStart(2, '0'); }
    function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
    function todayStr() { return iso(new Date()); }
    function dayOffset(n) { var d = new Date(); d.setDate(d.getDate() + n); return iso(d); }
    var VOICES = [];
    function loadVoices() {
        try { VOICES = window.speechSynthesis ? (window.speechSynthesis.getVoices() || []) : []; } catch (e) { VOICES = []; }
    }
    if (window.speechSynthesis) {
        loadVoices();
        try { window.speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
    }
    function usVoice() {
        if (!VOICES.length) loadVoices();
        var pref = ['Google US English', 'Samantha', 'Microsoft Aria', 'Microsoft Jenny', 'Microsoft Michelle', 'Alex', 'Ava'];
        var i, j;
        for (i = 0; i < pref.length; i++) {
            for (j = 0; j < VOICES.length; j++) {
                if (VOICES[j].name && VOICES[j].name.indexOf(pref[i]) > -1 && /^en/i.test(VOICES[j].lang || '')) return VOICES[j];
            }
        }
        for (j = 0; j < VOICES.length; j++) {
            if (/en[-_]US/i.test(VOICES[j].lang || '')) return VOICES[j];
        }
        for (j = 0; j < VOICES.length; j++) {
            if (/^en/i.test(VOICES[j].lang || '')) return VOICES[j];
        }
        return null;
    }
    function speak(text, rate) {
        try {
            var synth = window.speechSynthesis;
            if (!synth) return;
            synth.cancel();
            var u = new SpeechSynthesisUtterance(text);
            u.lang = 'en-US';
            u.rate = rate || 1;
            var v = usVoice();
            if (v) u.voice = v;
            synth.speak(u);
        } catch (e) { /* مفيش صوت: النطق العربي مكتوب تحت الكلمة */ }
    }
    /* يقرأ الجمل بالترتيب، جملة جملة، بنفس النص المكتوب بالحرف */
    function speakSeq(lines, rate) {
        try {
            var synth = window.speechSynthesis;
            if (!synth) return;
            synth.cancel();
            var v = usVoice();
            lines.forEach(function (t) {
                var u = new SpeechSynthesisUtterance(String(t));
                u.lang = 'en-US';
                u.rate = rate || 1;
                if (v) u.voice = v;
                synth.speak(u);
            });
        } catch (e) {}
    }

    /* يقرا الكلمات واحدة ورا التانية بفاصل صغير */
    function speakList(lines, rate, gapMs) {
        try {
            var synth = window.speechSynthesis;
            if (!synth) return;
            synth.cancel();
            var v = usVoice(), i = 0;
            function next() {
                if (i >= lines.length) return;
                var u = new SpeechSynthesisUtterance(String(lines[i]));
                u.lang = 'en-US';
                u.rate = rate || 1;
                if (v) u.voice = v;
                u.onend = function () { i++; setTimeout(next, gapMs || 550); };
                synth.speak(u);
            }
            next();
        } catch (e) {}
    }

    /* ---------- وضع السماع: تسجيل اليوم كله بالإنجليزي بس ---------- */
    var LISTEN_K = 'en.listen.v1';
    var P = { on: false, paused: false, dayN: 0, qi: 0, rate: 1, loop: true, tok: 0, fails: 0, msg: '', qz: null };
    var U2 = { lw: '' };
    (function () {
        try {
            var s = JSON.parse(localStorage.getItem(LISTEN_K) || '{}');
            if (s && s.rate) P.rate = Number(s.rate) || 1;
            if (s && typeof s.loop === 'boolean') P.loop = s.loop;
        } catch (e) {}
    })();
    function saveListen() { try { localStorage.setItem(LISTEN_K, JSON.stringify({ rate: P.rate, loop: P.loop })); } catch (e) {} }

    /* التسجيل تراكمي: أيام 1 لحد اليوم الحالي، الكلمات متبادلة يوم ورا يوم، وبعدها الحوارات */
    function listenQueue(n) {
        var ds = [], d, k, i, dd;
        for (d = 1; d <= n; d++) { dd = dayByN(d); if (dd) ds.push(dd); }
        var q = [], maxI = 0, maxD = 0;
        for (k = 0; k < ds.length; k++) {
            if (ds[k].items.length > maxI) maxI = ds[k].items.length;
            if (ds[k].dialog.length > maxD) maxD = ds[k].dialog.length;
        }
        for (i = 0; i < maxI; i++) {
            for (k = 0; k < ds.length; k++) {
                var it = ds[k].items[i];
                if (!it) continue;
                q.push({ t: it.w, g: 620 });
                q.push({ t: it.ex, g: 950 });
            }
        }
        q.push({ t: '', g: 1700 });
        for (i = 0; i < maxD; i++) {
            for (k = 0; k < ds.length; k++) {
                var l = ds[k].dialog[i];
                if (!l) continue;
                q.push({ t: l.q, g: 560 });
                q.push({ t: l.a, g: 920 });
            }
        }
        return q;
    }

    var WL = null;
    function pWake(on) {
        try {
            if (!on) { if (WL) { WL.release(); WL = null; } return; }
            if (WL || !navigator.wakeLock) return;
            navigator.wakeLock.request('screen').then(function (s) {
                WL = s;
                s.addEventListener('release', function () { WL = null; });
            }).catch(function () {});
        } catch (e) {}
    }
    function pMedia(n) {
        if (!('mediaSession' in navigator)) return;
        try {
            if (window.MediaMetadata) {
                navigator.mediaSession.metadata = new MediaMetadata({ title: 'تسجيل اليوم ' + n, artist: 'إنجليزي من الصفر', album: 'اسمع وانت نايم' });
            }
            navigator.mediaSession.setActionHandler('play', function () { pResume(); });
            navigator.mediaSession.setActionHandler('pause', function () { pPause(); });
            navigator.mediaSession.setActionHandler('stop', function () { pStop(); });
        } catch (e) {}
    }

    function pStart(n) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
        P.on = true; P.paused = false; P.dayN = Number(n) || S.current || 1; P.qi = 0; P.fails = 0; P.msg = ''; P.qz = null;
        pWake(true); pMedia(P.dayN);
        pNext();
    }
    function pPause() {
        if (!P.on) return;
        P.paused = true; P.tok++;
        try { window.speechSynthesis.cancel(); } catch (e) {}
        pWake(false); pPaint();
    }
    function pResume() {
        if (!P.on) { pStart(S.current); return; }
        P.paused = false; P.fails = 0; P.msg = '';
        pWake(true);
        pNext();
    }
    function pStop() {
        P.on = false; P.paused = false; P.tok++; P.qz = null;
        try { window.speechSynthesis.cancel(); } catch (e) {}
        pWake(false); pPaint();
    }
    /* 3 أسئلة سريعة بعد ما التسجيل يخلص اللفة */
    function pQuiz() {
        P.paused = true; P.tok++;
        try { window.speechSynthesis.cancel(); } catch (e) {}
        P.qz = { qs: quizFromListen(P.dayN), ans: [] };
        pPaint();
    }
    function pQuizEnd() {
        if (!P.qz) return;
        P.qz = null;
        P.paused = false; P.fails = 0; P.msg = '';
        P.qi = 0;
        pPaint();
        pNext();
    }
    function quizFromListen(n) {
        var items = [], d;
        for (d = 1; d <= n; d++) { var dd = dayByN(d); if (dd) items = items.concat(dd.items); }
        var pool = items.slice(), qs = [];
        for (var i = 0; i < 3 && pool.length > 1; i++) {
            var pick = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
            var opts = [pick.ar], guard = 0;
            while (opts.length < 3 && guard++ < 300) {
                var o = items[Math.floor(Math.random() * items.length)];
                if (o && o.ar !== pick.ar && opts.indexOf(o.ar) < 0) opts.push(o.ar);
            }
            var pos = Math.floor(Math.random() * opts.length);
            var right = opts.splice(0, 1)[0];
            opts.splice(pos, 0, right);
            qs.push({ w: pick.w, opts: opts, ans: pos });
        }
        return qs;
    }
    function quizHtml() {
        if (!P.qz) return '';
        var qs = P.qz.qs, ans = P.qz.ans;
        var answered = qs.filter(function (q, i) { return ans[i] != null; }).length;
        var h = '<div class="lqhead">خلصت اللفة · 3 أسئلة سريعة من كلمات ' + (P.dayN === 1 ? 'اليوم' : 'الأيام 1 لـ ' + P.dayN) + '</div>';
        qs.forEach(function (q, i) {
            h += '<div class="lq"><p class="lqq">إيه معنى <bdi dir="ltr">' + esc(q.w) + '</bdi>؟</p><div class="lqopts">';
            q.opts.forEach(function (o, oi) {
                var cls = 'small';
                if (ans[i] != null) {
                    if (oi === q.ans) cls += ' sel';
                    else if (ans[i] === oi) cls += ' wrong';
                }
                h += '<button class="' + cls + '" data-act="lq" data-i="' + i + '" data-o="' + oi + '">' + esc(o) + '</button>';
            });
            h += '</div></div>';
        });
        if (answered === qs.length && qs.length) {
            var right = qs.filter(function (q, i) { return ans[i] === q.ans; }).length;
            h += '<p class="lstat">جبت ' + right + ' من ' + qs.length + ' — التسجيل هيكمل لوحده كمان شوية.</p>';
        }
        h += '<div class="bar"><button class="primary small" data-act="lq-done">كمّل التسجيل</button></div>';
        return h;
    }
    function pNext() {
        if (!P.on || P.paused) return;
        var q = listenQueue(P.dayN);
        if (!q.length) { pStop(); return; }
        if (P.qi >= q.length) {
            if (!P.loop) { P.msg = 'خلص التسجيل. دوس اسمع لو عايزه تاني.'; pStop(); return; }
            if (!P.qz) { pQuiz(); return; }
            P.qi = 0;
        }
        var item = q[P.qi++];
        pPaint();
        if (!item.t) {
            setTimeout(function () { if (P.on && !P.paused) pNext(); }, item.g / (P.rate || 1));
            return;
        }
        var tok = ++P.tok;
        pSay(item.t, tok, function (ok) {
            P.fails = ok ? 0 : P.fails + 1;
            if (P.fails >= 4) { P.msg = 'الصوت وقف. دوس اسمع تاني.'; pStop(); return; }
            setTimeout(function () { if (P.on && !P.paused) pNext(); }, (item.g || 800) / (P.rate || 1));
        });
    }
    function pSay(text, tok, done) {
        var synth = window.speechSynthesis;
        if (!synth) { done(false); return; }
        var finished = false;
        var str = String(text);
        var u = new SpeechSynthesisUtterance(str);
        u.lang = 'en-US';
        u.rate = P.rate;
        var v = usVoice();
        if (v) u.voice = v;
        var words = str.split(/\s+/).length;
        var est = Math.max(3000, (words * 520 + str.length * 45) / (P.rate || 1));
        var wd = setTimeout(function () {
            if (finished) return;
            finished = true;
            try { synth.cancel(); } catch (e) {}
            if (tok === P.tok) done(false);
        }, est + 6000);
        function fin(ok) {
            if (finished) return;
            finished = true;
            clearTimeout(wd);
            if (tok === P.tok) done(ok);
        }
        u.onend = function () { fin(true); };
        u.onerror = function () { fin(false); };
        try { synth.speak(u); } catch (e) { fin(false); }
    }

    /* معاني الكلمات: كلمة كلمة، وكمان كلمات القواعد الصغيرة */
    var GRAM = {
        i: 'أنا', am: 'أكون (مع أنا)', is: 'يكون (هو/هي)', are: 'تكون (أنت/هم)', you: 'انت',
        your: 'بتاعك', my: 'بتاعي', me: 'ـي / أنا', it: 'هو/هي (لغير العاقل)', we: 'احنا', he: 'هو', she: 'هي',
        they: 'هم', the: 'الـ (أداة تعريف)', a: 'أداة تنكير (واحد)', an: 'أداة تنكير (قبل حرف متحرك)',
        and: 'و', or: 'أو', not: 'مش / لا', to: 'لـ / إن', in: 'في', on: 'على', at: 'عند / في',
        of: 'بتاع / من', for: 'عشان', with: 'مع', from: 'من', do: 'بيعمل (فعل مساعد)', does: 'بيعمل (مع هو/هي)',
        can: 'يقدر', have: 'عنده / يملك', has: 'عنده', what: 'إيه', where: 'فين', when: 'امتى', who: 'مين',
        why: 'ليه', how: 'إزاي', which: 'أنهي', this: 'ده / دي', that: 'ده / دا', these: 'دول', those: 'دول',
        there: 'هناك / في', here: 'هنا', very: 'جداً', too: 'كمان / جداً', much: 'كتير', many: 'كتير',
        some: 'شوية', all: 'كل', more: 'أكتر', now: 'دلوقتي', today: 'النهاردة', tomorrow: 'بكرة',
        is: 'يكون (هو/هي)', ok: 'تمام', okay: 'تمام', please: 'لو سمحت'
    };
    var NAMES = { sara: 'اسم بنت', ali: 'اسم ولد', mostafa: 'اسم ولد' };
    function wkey(s) {
        return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
    }
    var WORDMAP = null;
    function wordMap() {
        if (WORDMAP) return WORDMAP;
        WORDMAP = {};
        allDays.forEach(function (d) {
            d.items.forEach(function (it) {
                var k = wkey(it.w);
                if (k && !WORDMAP[k]) WORDMAP[k] = { ar: it.ar, day: d.n, full: it.w };
            });
        });
        return WORDMAP;
    }
    function wordMeaning(w, line) {
        var key = wkey(w);
        if (!key) return '';
        var m = wordMap();
        if (m[key]) return '<b>' + esc(w) + '</b> = ' + esc(m[key].ar) + ' <span class="lmeta">(يوم ' + m[key].day + ')</span>';
        if (GRAM[key]) return '<b>' + esc(w) + '</b> = ' + esc(GRAM[key]) + ' <span class="lmeta">(كلمة أساسية)</span>';
        if (NAMES[key]) return '<b>' + esc(w) + '</b> = ' + esc(NAMES[key]) + ' <span class="lmeta">(اسم في الدروس)</span>';
        var hit = null, hitDay = 0;
        /* الجملة اللي بيتكلمها دلوقتي: معناها هو معنى العبارة المتعلمة */
        var ln = wkey(line || '');
        if (ln) {
            allDays.forEach(function (d) {
                d.items.forEach(function (it) {
                    if (hit) return;
                    if (wkey(it.w) === ln || wkey(it.ex) === ln) { hit = it; hitDay = d.n; }
                });
            });
            if (hit) return '<b>' + esc(w) + '</b> في: <bdi dir="ltr">' + esc(hit.w) + '</bdi> = ' + esc(hit.ar) + ' <span class="lmeta">(يوم ' + hitDay + ')</span>';
        }
        /* الكلمة ممكن تكون أول كلمة في عبارة متعلمة: thank -> Thank you */
        allDays.forEach(function (d) {
            d.items.forEach(function (it) {
                if (hit) return;
                var first = wkey(it.w).split(' ')[0];
                if (first && first === key) { hit = it; hitDay = d.n; }
            });
        });
        if (hit) return '<b>' + esc(w) + '</b> في: <bdi dir="ltr">' + esc(hit.w) + '</bdi> = ' + esc(hit.ar) + ' <span class="lmeta">(يوم ' + hitDay + ')</span>';
        allDays.forEach(function (d) {
            d.items.forEach(function (it) {
                if (hit) return;
                var ex = ' ' + wkey(it.ex) + ' ';
                var wo = ' ' + wkey(it.w) + ' ';
                if (ex.indexOf(' ' + key + ' ') > -1 || wo.indexOf(' ' + key + ' ') > -1) { hit = it; hitDay = d.n; }
            });
        });
        if (hit) return '<b>' + esc(w) + '</b> جزء من: <bdi dir="ltr">' + esc(hit.w) + '</bdi> = ' + esc(hit.ar) + ' <span class="lmeta">(يوم ' + hitDay + ')</span>';
        return '<b>' + esc(w) + '</b> — مش من كلمات الدروس.';
    }
    function wordSpans(text) {
        var line = String(text || '');
        return line.split(/\s+/).filter(Boolean).map(function (w) {
            var clean = w.replace(/[^A-Za-z']/g, '');
            return '<button class="lw" data-act="lword" data-w="' + esc(clean) + '" data-l="' + esc(line) + '">' + esc(w) + '</button>';
        }).join(' ');
    }
    function pPaint() {
        var btn = document.getElementById('listen-toggle');
        var stat = document.getElementById('listen-stat');
        var lines = document.getElementById('listen-lines');
        var card = document.getElementById('listen-card');
        if (!card) return;
        if (btn) {
            btn.textContent = P.qz ? '▶ كمّل التسجيل' : (!P.on ? '▶ اسمع' : (P.paused ? '▶ كمّل' : '⏸ وقف مؤقت'));
            if (P.on) btn.setAttribute('data-d', String(P.dayN));
        }
        var rs = card.querySelectorAll('[data-act="listen-rate"]');
        for (var i = 0; i < rs.length; i++) {
            var on = Math.abs(Number(rs[i].getAttribute('data-r')) - P.rate) < 0.02;
            rs[i].className = 'small' + (on ? ' sel' : '');
        }
        var lb = document.getElementById('listen-loop');
        if (lb) {
            lb.className = 'small' + (P.loop ? ' sel' : '');
            lb.textContent = P.loop ? 'تكرار لوحده ✓' : 'تكرار لوحده';
        }
        if (stat) {
            if (P.qz) stat.textContent = 'واقف عند الأسئلة — جاوبهم أو دوس كمّل التسجيل';
            else if (!P.on) stat.textContent = P.msg || 'مش شغال';
            else if (P.paused) stat.textContent = 'واقف مؤقت — دوس كمّل';
            else stat.textContent = 'شغال · كلمات وحوارات ' + (P.dayN === 1 ? 'اليوم' : 'أيام 1 لـ ' + P.dayN) + ' · بيكرر لوحده';
        }
        var qz = document.getElementById('listen-quiz');
        if (qz) {
            if (P.qz) { qz.hidden = false; qz.innerHTML = quizHtml(); }
            else { qz.hidden = true; qz.innerHTML = ''; }
        }
        if (!lines) return;
        var q = listenQueue(P.dayN || S.current);
        var idx = P.qi - 1;
        var cur = idx >= 0 && q[idx] ? q[idx] : null;
        var prev = idx > 0 && q[idx - 1] ? q[idx - 1] : null;
        var next = q[idx + 1] || null;
        var html = '';
        if (prev && prev.t) html += '<div class="lline prev">' + wordSpans(prev.t) + '</div>';
        if (cur && cur.t) html += '<div class="lline on">' + wordSpans(cur.t) + '</div>';
        if (next && next.t) html += '<div class="lline next">' + wordSpans(next.t) + '</div>';
        if (!html) html = '<div class="lline next">دوس اسمع، والتسجيل هيمشي لوحده.</div>';
        lines.innerHTML = html;
    }
    function listenCard(day) {
        var n = day.n;
        return '<div class="group listen" id="listen-card">' +
            '<div class="step-head"><span class="step-num">🎧</span><h2>اسمع اليوم كله</h2><span class="chip">إنجليزي بس</span></div>' +
            '<p class="hint">تسجيل واحد فيه كل اللي اتعلمته: كلمات ' + (n === 1 ? 'النهاردة' : 'كل يوم من 1 لـ ' + n) + ' وجملها، وبعدها الحوارات، كله بالإنجليزي بس من غير عربي. بيكرر لوحده — سيب السماعة وانت نايم. وفي آخر كل لفة 3 أسئلة سريعة. دوس على أي كلمة تحت لو نسيت معناها.</p>' +
            '<div class="lplay"><button class="primary big" id="listen-toggle" data-act="listen-toggle" data-d="' + n + '">▶ اسمع</button>' +
            '<button class="small" data-act="listen-stop">إيقاف</button>' +
            '<button class="small" id="listen-loop" data-act="listen-loop">تكرار لوحده</button></div>' +
            '<div class="lrates">' +
            '<button class="small" data-act="listen-rate" data-r="1.25">سريع</button>' +
            '<button class="small" data-act="listen-rate" data-r="1">عادي</button>' +
            '<button class="small" data-act="listen-rate" data-r="0.72">بطيء</button>' +
            '<button class="small" data-act="listen-rate" data-r="0.5">بطيء جداً</button>' +
            '</div>' +
            '<p class="hint">"عادي" كلام واضح. "سريع" دي سرعة الإنجليزي الحقيقي زي الأفلام والشغل — اسمعه كده لما تحس إن العادي بقى سهل عليك.</p>' +
            '<p class="lstat" id="listen-stat">مش شغال</p>' +
            '<div class="llines" id="listen-lines"></div>' +
            '<div class="lquiz" id="listen-quiz" hidden></div>' +
            '<div class="lmean" id="listen-mean" hidden></div>' +
            '</div>';
    }

    /* أغنية اليوم: لينك يوتيوب بيتفتح بره التطبيق */
    function songOf(n) {
        var s = (window.SONG_LINKS || {})[n];
        if (!s || !s.u) return null;
        return s;
    }
    function reviewSongOf(k) {
        var s = (window.SONG_REVIEW || {})[k];
        if (!s || !s.u) return null;
        return s;
    }
    /* كارت الأغنية: سطر يدور على إيه، اسم الأغنية، زرار يوتيوب، وسطر تنبيه تحته */
    function songCard(title, sg, note) {
        if (!sg || !sg.u) return '';
        return '<div class="group"><h2>' + esc(title) + '</h2>' +
            (sg.h ? '<p class="hint">' + esc(sg.h) + '</p>' : '') +
            '<div class="callout"><b><bdi dir="ltr">' + esc(sg.t || 'أغنية') + '</bdi></b>' +
            '<div class="bar"><a class="link" href="' + esc(sg.u) + '" target="_blank" rel="noopener noreferrer">' +
            '<button class="primary">شغّل الأغنية على يوتيوب</button></a></div></div>' +
            '<p class="hint">' + esc(note) + '</p></div>';
    }

    /* زرين لكل جملة: عادي (سرعة أمريكية طبيعية) وبطيء (واضح حرف حرف) */
    function addSpeedButtons() {
        var btns = document.querySelectorAll('#app button[data-act="say"]');
        for (var i = 0; i < btns.length; i++) {
            var b = btns[i];
            if (b.getAttribute('data-split')) continue;
            b.setAttribute('data-split', '1');
            b.setAttribute('data-r', '1');
            var label = b.textContent.trim();
            var all = label.indexOf('كلهم') > -1;
            b.textContent = all ? 'الكل عادي' : 'عادي';
            var slow = document.createElement('button');
            slow.className = 'say slow';
            slow.setAttribute('data-act', 'say');
            slow.setAttribute('data-t', b.getAttribute('data-t'));
            slow.setAttribute('data-r', '0.55');
            slow.setAttribute('data-split', '1');
            slow.textContent = all ? 'الكل بطيء' : 'بطيء';
            var wrap = document.createElement('span');
            wrap.className = 'saygrp';
            b.parentNode.insertBefore(wrap, b);
            wrap.appendChild(b);
            wrap.appendChild(slow);
        }
    }

    /* ---------- تخزين ---------- */
    var K = {
        done: 'en.done.v1', current: 'en.current.v1', notes: 'en.notes.v1', quiz: 'en.quiz.v2',
        review: 'en.review.v2', video: 'en.video.v1', streak: 'en.streak.v1',
        recall: 'en.oldrecall.v1', mix: 'en.mix.v1', started: 'en.started.v1',
        drill: 'en.drill.v1', recap: 'en.recap.v1', speak: 'en.speak.v1', write: 'en.write.v1',
        mile: 'en.mile.v1', mileq: 'en.mileq.v1', chat: 'en.chat.v1',
        alltext: 'en.alltext.v1', outbox: 'en.outbox.v1', mistakes: 'en.mistakes.v1',
        daywrong: 'en.daywrong.v1', read: 'en.read.v1'
    };
    function read(k, def) {
        try { var v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; }
    }
    function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    var S = {
        done: read(K.done, {}), current: read(K.current, 1), notes: read(K.notes, {}),
        quiz: read(K.quiz, {}), review: read(K.review, {}), video: read(K.video, {}),
        streak: read(K.streak, { count: 0, last: '' }), recall: read(K.recall, {}),
        mix: read(K.mix, {}), started: read(K.started, {}),
        drill: read(K.drill, null), recap: read(K.recap, {}),
        speak: read(K.speak, {}), write: read(K.write, {}),
        mile: read(K.mile, {}), mileq: read(K.mileq, {}), chat: read(K.chat, {}),
        alltext: read(K.alltext, {}), outbox: read(K.outbox, []), mistakes: read(K.mistakes, {}),
        daywrong: read(K.daywrong, {}), read: read(K.read, {})
    };
    function save(name) { write(K[name], S[name]); }

    var U = { dlg: {}, oldReveal: false, mixReveal: {}, revReveal: false, msg: '', msg4: '', drillPeek: -1, justDone: -1, sr: null };

    /* ---------- قواعد المراجعة ---------- */
    var INTERVALS = [1, 2, 4, 7, 10];
    var OLD_GAP = 5;
    var DRILL_LIMIT = 12;
    var DRILL_STEP = 5;
    var MARKS = [
        { value: 'good', label: 'فاكر كويس' },
        { value: 'some', label: 'فاكر شوية' },
        { value: 'none', label: 'مش فاكر' }
    ];
    function oldTarget(n) { return n - OLD_GAP >= 1 ? n - OLD_GAP : 0; }
    function mixDaysFor(n) { return [n - 3, n - 5, n - 7].filter(function (d) { return d >= 1; }).slice(0, 3); }
    function markLabel(m) {
        return m === 'good' ? 'كويس' : m === 'some' ? 'شوية' : m === 'none' ? 'مش فاكر' : 'لسه مقاسش';
    }
    function stepKey(n, b) { return 'd' + n + '-b' + b; }
    function dayByN(n) { for (var i = 0; i < allDays.length; i++) if (allDays[i].n === n) return allDays[i]; return null; }

    /* ---------- المستويات والأجزاء ---------- */
    function partsList() { return window.PARTS || []; }
    function partFor(n) {
        var ps = partsList();
        for (var i = 0; i < ps.length; i++) if (ps[i].built && n >= ps[i].from && n <= ps[i].to) return ps[i];
        return null;
    }
    function dayDone(dn) {
        return [1, 2, 3, 4].every(function (b) { return S.done[stepKey(dn, b)]; });
    }
    function partOpen(p) {
        if (!p || !p.built) return false;
        if (p.from <= 1) return true;
        for (var d = 1; d < p.from; d++) if (!dayDone(d)) return false;
        return true;
    }
    function dayOpen(n) { var p = partFor(n); return p ? partOpen(p) : false; }
    function dayInPart(n) { var p = partFor(n); return p ? (n - p.from + 1) : n; }
    function partDayCount(p) { return p ? (p.to - p.from + 1) : 14; }
    function partLabel(n) {
        var p = partFor(n);
        if (!p) return '';
        return p.name + ' · الجزء ' + p.part + ' · ' + p.title;
    }
    function lockedPanel(day) {
        var p = partFor(day.n);
        var ps = partsList(), prev = null, i;
        for (i = 0; i < ps.length; i++) if (ps[i].to === (p ? p.from - 1 : 0)) prev = ps[i];
        var left = 0;
        if (prev) { for (var d = prev.from; d <= prev.to; d++) if (!dayDone(d)) left++; }
        return '<div class="group"><p class="panel-label">' + esc(partLabel(day.n)) + '</p>' +
            '<h2>الجزء ده لسه مقفول</h2>' +
            '<p class="hint">الجزء ' + (p ? p.part : '') + ' بيفتح لوحده لما تخلص كل أيام الجزء اللي قبله' +
            (prev ? ' (فاضلك ' + left + ' يوم في ' + prev.name + ' · الجزء ' + prev.part + ')' : '') + '.</p>' +
            '<p class="hint">خلص اللي إنت فيه الأول، والجزء ده هيفتح لوحده. محتاج تبدأ من غير ما تستنى؟ ابدأ أي يوم لسه مخلصتوش.</p>' +
            '<div class="bar"><a class="link" href="#/plan"><button class="primary">شوف خطتك</button></a></div></div>';
    }

    /* ---------- جمل النطق والكتابة ---------- */
    function pairItems(day) {
        var pr = (window.SAYPR || {})[day.n] || [];
        return day.dialog.map(function (l, i) {
            var pp = pr[i] || ['', ''];
            return { q: l.q, qAr: l.qAr, qPr: pp[0] || '', a: l.a, aAr: l.aAr, aPr: pp[1] || '', i: i };
        });
    }
    function normEn(s) {
        return String(s || '').toLowerCase()
            .replace(/[’‘`]/g, "'")
            .replace(/[.,!?;:"“”()\[\]\/]/g, ' ')
            .replace(/\s+/g, ' ').trim();
    }
    function normAr(s) {
        return String(s || '')
            .replace(/[\u064B-\u065F\u0670]/g, '')
            .replace(/[أإآ]/g, 'ا')
            .replace(/ى/g, 'ي')
            .replace(/ة/g, 'ه')
            .replace(/[.،!?؟:;"'()\[\]]/g, ' ')
            .replace(/\s+/g, ' ').trim();
    }
    function enOk(input, target) {
        var a = normEn(input), b = normEn(target);
        if (!a) return false;
        if (a === b) return true;
        if (a.replace(/'/g, '') === b.replace(/'/g, '')) return true;
        if (a.replace(/\bi am\b/g, "i'm") === b) return true;
        return false;
    }
    /* ---------- النطق: مقارنة اللي اتسمع بالجملة ---------- */
    function srSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
    function sayScore(heard, target) {
        if (enOk(heard, target)) return { ok: true, ratio: 1, miss: [] };
        var hw = normEn(heard).split(' ').filter(Boolean);
        var tw = normEn(target).split(' ').filter(Boolean);
        if (!tw.length) return { ok: false, ratio: 0, miss: [] };
        var pool = hw.slice(), miss = [];
        tw.forEach(function (w) {
            var i = pool.indexOf(w);
            if (i > -1) pool.splice(i, 1); else miss.push(w);
        });
        var ratio = (tw.length - miss.length) / tw.length;
        return { ok: ratio >= 0.7 && miss.length <= 1, ratio: ratio, miss: miss };
    }
    function srErrText(e) {
        if (e === 'not-allowed' || e === 'service-not-allowed') return 'الميكروفون مقفول من المتصفح. افتح الصلاحية من إعدادات الموقع وجرب تاني.';
        if (e === 'no-speech') return 'مسعتش حاجة. قرّب الميكروفون وقولها تاني.';
        if (e === 'audio-capture') return 'مفيش ميكروفون شغال.';
        if (e === 'network') return 'المتصفح مش قادر يوصل لخدمة الكلام. جرب على نت أحسن.';
        return 'مش عارف أسمعك دلوقتي. جرب تاني.';
    }
    var SR = null;
    function srListen(k, target) {
        var Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!Ctor) return;
        try { if (SR) { SR.onresult = null; SR.onerror = null; SR.onend = null; SR.abort(); } } catch (e) {}
        try { window.speechSynthesis.cancel(); } catch (e) {}
        if (P.on) pStop();
        var r = new Ctor();
        r.lang = 'en-US'; r.interimResults = false; r.continuous = false; r.maxAlternatives = 5;
        var done = false;
        function finish(o) {
            done = true;
            o.k = k; o.listening = false;
            U.sr = o;
            if (o.ok) {
                var stx = isSpeakMode() ? S.speak : S.write;
                var cur = stx[k] || { text: '', ok: false, tried: false };
                cur.said = true; stx[k] = cur;
                save(isSpeakMode() ? 'speak' : 'write');
            }
            rerender();
        }
        r.onresult = function (ev) {
            var res = ev.results[0], best = null;
            for (var i = 0; i < res.length; i++) {
                var t = res[i].transcript || '';
                var sc = sayScore(t, target);
                if (!best || sc.ratio > best.ratio) { best = sc; best.heard = t; }
            }
            finish({ heard: (best && best.heard) || '', ok: !!(best && best.ok), miss: (best && best.miss) || [] });
        };
        r.onerror = function (e) { finish({ heard: '', ok: false, miss: [], err: (e && e.error) || 'error' }); };
        r.onend = function () { SR = null; if (!done) finish({ heard: '', ok: false, miss: [], err: 'no-speech' }); };
        SR = r;
        U.sr = { k: k, listening: true };
        try { r.start(); } catch (e) { SR = null; U.sr = { k: k, heard: '', ok: false, miss: [], err: 'error', listening: false }; }
        rerender();
    }

    function arOk(input, target) {
        var a = normAr(input), b = normAr(target);
        if (!a) return false;
        if (a === b) return true;
        var wa = a.split(' ').filter(Boolean), wb = b.split(' ').filter(Boolean);
        if (!wb.length) return false;
        var hit = wa.filter(function (w) { return wb.indexOf(w) > -1; }).length;
        var allIn = wa.every(function (w) { return wb.indexOf(w) > -1; });
        return allIn && hit / wb.length >= 0.6;
    }
    function practiceRows(day) {
        var pairs = pairItems(day);
        var rows = [];
        pairs.forEach(function (p) {
            rows.push({ dir: 'ar2en', part: 'q', ar: p.qAr, en: p.q, pr: p.qPr, i: p.i });
            rows.push({ dir: 'ar2en', part: 'a', ar: p.aAr, en: p.a, pr: p.aPr, i: p.i });
        });
        pairs.forEach(function (p) {
            rows.push({ dir: 'en2ar', part: 'q', en: p.q, ar: p.qAr, pr: p.qPr, i: p.i });
            rows.push({ dir: 'en2ar', part: 'a', en: p.a, ar: p.aAr, pr: p.aPr, i: p.i });
        });
        return rows;
    }
    function rowKey(r) { return r.dir + '|' + r.i + '|' + r.part; }

    /* ---------- الاختبار ---------- */
    /* كلمات غلط فيها: بترجع أول المراجعة، وبتنزل بعد مرتين صح */
    function markWrong(w, dayN) {
        if (!w) return;
        var m = S.mistakes[w] || { right: 0, wrong: 0, day: dayN };
        m.wrong = (m.wrong || 0) + 1; m.right = 0; m.day = dayN || m.day;
        S.mistakes[w] = m; save('mistakes');
        if (dayN) {
            var dw = S.daywrong[dayN] || {};
            dw[w] = (dw[w] || 0) + 1;
            S.daywrong[dayN] = dw; save('daywrong');
        }
    }
    function markRight(w) {
        if (!w || !S.mistakes[w]) return;
        var m = S.mistakes[w];
        m.right = (m.right || 0) + 1;
        if (m.right >= 2) delete S.mistakes[w];
        save('mistakes');
    }
    function mistakeWords() {
        return Object.keys(S.mistakes || {}).map(function (w) {
            var m = S.mistakes[w] || {};
            return { w: w, right: m.right || 0, wrong: m.wrong || 0, day: m.day || 0 };
        }).filter(function (m) { return m.wrong > 0; })
            .sort(function (a, b) { return (b.wrong - a.wrong) || (a.right - b.right); });
    }
    function wordItem(w) {
        for (var i = 0; i < allDays.length; i++) {
            var items = allDays[i].items;
            for (var j = 0; j < items.length; j++) if (items[j].w === w) return { day: allDays[i].n, it: items[j] };
        }
        return null;
    }

    function quizFor(day) {
        var items = day.items, out = [];
        [0, 2, 4].forEach(function (idx, n) {
            var it = items[idx % items.length];
            var others = [items[(idx + 1) % items.length], items[(idx + 3) % items.length]].map(function (o) { return o.ar; });
            var pos = n % 3;
            var options = others.slice();
            options.splice(pos, 0, it.ar);
            out.push({ text: 'إيه معنى ' + it.w + '؟', options: options, answer: pos, why: it.w + ' = ' + it.ar, w: it.w });
        });
        var cloze = items.filter(function (it) {
            return it.ex.indexOf(it.w) >= 0 && it.w.indexOf('…') < 0 && it.w.split(' ').length < 4;
        })[0];
        if (cloze) {
            var wrong = items.filter(function (it) { return it.w !== cloze.w; }).slice(0, 2).map(function (it) { return it.w; });
            out.push({
                text: 'كمّل: ' + cloze.ex.split(cloze.w).join('____'),
                options: [cloze.w].concat(wrong), answer: 0, why: 'الجملة الصح: ' + cloze.ex, w: cloze.w
            });
        }
        return out;
    }

    /* ---------- الكلمات اللي خدها ---------- */
    function learnedPool() {
        var pool = [];
        allDays.forEach(function (d) {
            var any = [1, 2, 3, 4].some(function (b) { return S.done[stepKey(d.n, b)]; });
            if (any) d.items.forEach(function (it) { pool.push({ day: d.n, it: it }); });
        });
        return pool;
    }
    function wordState(dayN, w) {
        var r = S.review[dayN + ':' + w];
        if (!r || !r.seen) return { label: 'جديدة', cls: 'new' };
        if (r.box >= 2) return { label: 'ثابتة', cls: 'solid' };
        if (r.box === 1) return { label: 'بتثبت', cls: 'mid' };
        return { label: 'محتاجة مراجعة', cls: 'weak' };
    }
    function hashStr(s) {
        var h = 2166136261;
        for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
        return h >>> 0;
    }
    function seededShuffle(arr, seed) {
        var a = arr.slice(), h = seed;
        for (var i = a.length - 1; i > 0; i--) {
            h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
            var j = h % (i + 1), tmp = a[i];
            a[i] = a[j]; a[j] = tmp;
        }
        return a;
    }
    function weakness(dayN, w) {
        var r = S.review[dayN + ':' + w];
        if (!r || !r.seen) return 1;      // لسه جديدة
        if (r.box === 0) return 0;        // نسيتها: بتيجي الأول
        return 1 + r.box;                 // 2، 3، 4... كل ما ثبتت بتتأخر
    }
    function drillOrder() {
        var t = todayStr();
        var byDay = {};
        learnedPool().forEach(function (x) {
            if (!byDay[x.day]) byDay[x.day] = [];
            byDay[x.day].push({ key: x.day + '|' + x.it.w, score: weakness(x.day, x.it.w) });
        });
        var dayNums = Object.keys(byDay).map(Number).sort(function (a, b) { return a - b; });
        dayNums.forEach(function (dn) {
            byDay[dn].sort(function (a, b) {
                if (a.score !== b.score) return a.score - b.score;
                return (hashStr(a.key + t) % 10000) - (hashStr(b.key + t) % 10000);
            });
        });
        // بالدور: كل يوم قديم بياخد كلمة في أول اللفة، والأضعف بتتقدم
        var out = [], idx = {}, total = learnedPool().length;
        dayNums.forEach(function (dn) { idx[dn] = 0; });
        var guard = 0;
        while (out.length < total && guard++ < 400) {
            var added = false;
            dayNums.forEach(function (dn) {
                if (idx[dn] < byDay[dn].length) { out.push(byDay[dn][idx[dn]].key); idx[dn]++; added = true; }
            });
            if (!added) break;
        }
        return out;
    }
    function drillToday() {
        var t = todayStr();
        if (!S.drill || S.drill.date !== t) {
            S.drill = { date: t, marks: {}, limit: DRILL_LIMIT };
            save('drill');
        }
        var d = S.drill;
        if (!d.limit) d.limit = DRILL_LIMIT;
        if (!d.marks) d.marks = {};
        d.queue = drillOrder().filter(function (k) { return !d.marks[k]; });
        return d;
    }

    /* ---------- حساب اليوم ---------- */
    function todayState(day) {
        var qs = quizFor(day);
        var qRight = qs.filter(function (q, i) { return S.quiz[day.n + '-' + i] === q.answer; }).length;
        var known = [], forgot = [];
        day.items.forEach(function (it) {
            var r = S.review[day.n + ':' + it.w];
            if (r && r.seen > 0) { if (r.box > 0) known.push(it.w); else forgot.push(it.w); }
        });
        var flags = [1, 2, 3, 4].map(function (b) { return !!S.done[stepKey(day.n, b)]; });
        var nDone = flags.filter(Boolean).length;
        var oldNum = oldTarget(day.n);
        var oldRec = oldNum ? S.recall[todayStr() + '|' + oldNum] : null;
        var mixToday = Object.keys(S.mix).filter(function (k) { return k.indexOf(todayStr() + '|') === 0; }).map(function (k) {
            var parts = k.split('|');
            return { day: Number(parts[1]), word: parts[2], written: S.mix[k].written, mark: S.mix[k].mark || '' };
        });
        return {
            qs: qs, qRight: qRight, known: known, forgot: forgot, flags: flags, nDone: nDone,
            oldNum: oldNum, oldRec: oldRec, mixToday: mixToday
        };
    }

    function nowStr() {
        var d = new Date(), h = d.getHours(), m = d.getMinutes();
        var ap = h < 12 ? 'ص' : 'م', hh = h % 12;
        if (hh === 0) hh = 12;
        return hh + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
    }
    function dayReport(n) {
        var d = dayByN(n) || allDays[0];
        var L = [];
        L.push('خلصت اليوم ' + dayInPart(n) + ' من ' + partDayCount(partFor(n)) + ' (يوم ' + n + ' في البرنامج) — ' + d.title);
        var bad = S.daywrong[n] || {};
        var words = Object.keys(bad).map(function (w) { return w + (bad[w] > 1 ? ' (' + bad[w] + ' مرات)' : ''); });
        L.push('كلمات غلطت فيها: ' + (words.length ? words.join(' / ') : 'مفيش'));
        var txt = (S.alltext[n] || '').trim();
        L.push('كتبت في "اكتب كل حاجة":');
        L.push(txt || '(مكتبش حاجة)');
        var dt = new Date();
        L.push('خلصت الساعة ' + nowStr() + ' — ' + dt.getDate() + '/' + (dt.getMonth() + 1));
        return L.join('\n');
    }

    function reportText(day) {
        var t = todayState(day);
        var names = ['اسمع', 'اتكلم', 'اكتب', 'اتفرج'];
        var stepsLine = names.map(function (n, i) { return n + (t.flags[i] ? ' ✓' : ' ✗'); }).join(' / ');
        var L = [];
        L.push('تقدمي في إنجليزي من الصفر');
        L.push('التاريخ: ' + todayStr());
        L.push('اليوم ' + day.n + ': ' + day.title);
        L.push('الخطوات: ' + stepsLine + ' (' + t.nDone + ' من 4)');
        L.push('الاختبار: ' + t.qRight + ' من ' + t.qs.length);
        L.push('مراجعة الكلمات: عرفتها (' + t.known.length + '): ' + (t.known.join(', ') || '—'));
        L.push('مش فاكرها (' + t.forgot.length + '): ' + (t.forgot.join(', ') || '—'));
        if (t.oldNum) {
            L.push('مراجعة القديم: يوم ' + t.oldNum + ' — تقييمي: ' + markLabel(t.oldRec && t.oldRec.mark));
            if (t.oldRec && t.oldRec.written) L.push('اللي كتبته: ' + t.oldRec.written);
        } else {
            L.push('مراجعة القديم: لسه مفيش (بتيجي بعد يوم 5)');
        }
        if (t.mixToday.length) {
            L.push('الخلطة:');
            t.mixToday.forEach(function (m) {
                L.push('  يوم ' + m.day + ' — ' + m.word + ' — كتبت: ' + (m.written || '—') + ' — ' + (m.mark === 'ok' ? 'عرفتها' : m.mark === 'no' ? 'مش فاكرها' : 'لسه مقاسش'));
            });
        }
        L.push('الجمل اللي كتبتها: ' + (S.notes[day.n] || '—'));
        L.push('شوفت فيديو النهاردة؟ ' + (S.video[day.n] === 'yes' ? 'شوفته' : S.video[day.n] === 'no' ? 'لسه' : 'مقلش'));
        return L.join('\n');
    }

    /* ---------- صفحات ---------- */
    function day_goal_safe(d) { return d.goal; }
    function finishedDays() {
        return allDays.filter(function (d) {
            return [1, 2, 3, 4].every(function (b) { return S.done[stepKey(d.n, b)]; });
        });
    }
    function prevDayOf(day) { return day.n > 1 ? dayByN(day.n - 1) : null; }

    function videoCard(day) {
        var v = (window.VIDEOS || {})[day.n];
        if (!v) return '';
        var out = '<div class="group" id="video-card"><div class="step-head"><h2>فيديو اليوم</h2><span class="chip">اتفرج</span></div>' +
            '<p class="hint">ده أقرب فيديو لقيتـه لموضوع النهاردة، مش درس كامل ومش مطلوب منك تفهم كل كلمة فيه. اتفرج عليه وانت مرتاح، ولو حسيت إنه صعب سيبك منه.</p>' +
            '<div class="callout"><b>فيديو موضوع النهاردة</b><p class="hint">' + esc(v.title) + '</p>' +
            '<div class="bar"><a class="link" href="https://www.youtube.com/watch?v=' + esc(v.id) + '" target="_blank" rel="noopener noreferrer">' +
            '<button class="primary">شغّله على يوتيوب</button></a></div></div>';
        out += '<div class="callout"><b>مراجعة كل اللي فات</b><p class="hint">مفيش فيديو واحد بيعمل مراجعة لكلماتك انت. المراجعة الحقيقية هي تسجيل السماع اللي فوق: بيمر على كلمات وحوارات كل يوم من 1 لـ ' + day.n + '، بالإنجليزي بس، ومش محتاج نت.</p>' +
            '<div class="bar"><button class="small" data-act="goto-listen">روح لتسجيل السماع</button></div></div>';
        return out + '</div>';
    }

    function readCard(day) {
        var r = (window.READS || {})[day.n];
        if (!r) return '';
        var st = S.read[day.n] || {};
        var out = '<div class="group" id="read-card"><div class="step-head"><h2>اقرا حكاية صغيرة</h2><span class="chip">قراية قصيرة</span></div>' +
            '<p class="hint">نص قصير كله كلمات اتعلمتها قبل كده. اقراه بصوتك الأول، وبعدين اسمعه أو شوف الترجمة، وجاوب سؤال واحد.</p>' +
            '<p class="rtext" dir="ltr">' + esc(r.en) + '</p>' +
            '<div class="bar"><button class="say" data-act="say" data-t="' + esc(r.en) + '">اسمعها</button>' +
            '<button class="small' + (st.ar ? ' sel' : '') + '" data-act="read-ar">' + (st.ar ? 'اخفي الترجمة' : 'وريني الترجمة') + '</button></div>' +
            (st.ar ? '<p class="rar" dir="rtl">' + esc(r.ar) + '</p>' : '') +
            '<div class="quiz"><p class="quiz-q" dir="ltr">' + esc(r.q) + '</p><div class="opts">';
        r.opts.forEach(function (o, i) {
            var cls = 'opt';
            if (st.ans != null) cls += (i === r.ans ? ' ok' : (i === st.ans ? ' no' : ''));
            out += '<button class="' + cls + '" data-act="read-opt" data-n="' + day.n + '" data-o="' + i + '">' + esc(o) + '</button>';
        });
        out += '</div>';
        if (st.ans != null) out += (st.ans === r.ans ? '<p class="ok-txt">صح</p>' : '<p class="no-txt">لأ. الإجابة الصح: ' + esc(r.opts[r.ans]) + '</p>');
        return out + '</div></div>';
    }

    function lessonPage() {
        var day = dayByN(S.current) || allDays[0];
        var t = todayState(day);
        if (!dayOpen(day.n)) return lockedPanel(day);
        if (!S.started[day.n]) {
            return '<div class="group"><p class="panel-label">' + esc(partLabel(day.n)) + '</p>' +
                '<p class="panel-label">اليوم ' + dayInPart(day.n) + ' من ' + partDayCount(partFor(day.n)) + '</p>' +
                '<h2>' + esc(day.title) + '</h2><p class="hint">' + esc(day.goal) + '</p>' +
                '<p class="hint">كل يوم جزء واحد بس: كلمات جديدة، مراجعة كلمات اليوم اللي قبله، وتمرين قصير.</p>' +
                '<button class="primary" data-act="start" data-d="' + day.n + '">ابدأ</button></div>' + listenCard(day);
        }

        var prev = prevDayOf(day);
        var done = t.flags.every(function (x) { return x; });
        var allWords = day.items.map(function (i) { return i.w; }).join('. ');
        var out = '';

        /* هو فين: هيدر واضح */
        var doneDays = finishedDays().length;
        var pct = Math.round(doneDays / allDays.length * 100);
        out += '<div class="group hero"><div class="hero-top"><div class="avatar" title="مصطفى" aria-label="مصطفى">م</div><div class="hero-txt">' +
            '<p class="day-of">' + esc(partLabel(day.n)) + ' · اليوم ' + dayInPart(day.n) + ' من ' + partDayCount(partFor(day.n)) + '</p>' +
            '<h2>' + esc(day.title) + '</h2>' +
            '<p class="hint">' + esc(day.goal) + '</p></div></div>' +
            '<div class="pbar"><span style="width:' + pct + '%"></span></div>' +
            '<p class="hero-note">خلصت ' + doneDays + ' يوم من ' + allDays.length + (prev ? ' · النهاردة: كلمات جديدة + مراجعة يوم ' + prev.n + ' + تمرين + كتابة' : ' · النهاردة: كلمات جديدة + تمرين + كتابة') +
            (mistakeWords().length ? ' · غلطات بتتراجع: ' + mistakeWords().length : '') + '</p></div>';

        if (U.justDone > 0 && U.justDone === day.n - 1) {
            out += '<div class="group"><div class="callout ok"><b>خلصت اليوم ' + (day.n - 1) + ' ✓</b>' +
                '<p>فتحتلك اليوم ' + day.n + ' على طول. ابدأ من الكلمات.</p></div></div>';
        }

        /* وضع السماع: تسجيل اليوم كله */
        out += listenCard(day);

        /* 1 - كلمات النهاردة */
        out += '<div class="group blk b1"><div class="step-head"><span class="step-num">1</span><h2>كلمات النهاردة</h2><span class="chip">كلمات جديدة</span></div>' +
            '<div class="bar"><button class="say" data-act="sayall" data-split="1" data-n="' + day.n + '">اسمع كل الكلمات</button></div>' +
            '<ol class="vlist">';
        day.items.forEach(function (it, i) {
            out += '<li class="vrow"><span class="vn">' + (i + 1) + '</span><div class="vbody">' +
                '<div class="vtop"><bdi class="ven">' + esc(it.w) + '</bdi>' +
                '<span class="vbtns">' +
                '<button class="say mini" data-act="say" data-split="1" data-r="1" data-t="' + esc(it.w) + '">عادي</button>' +
                '<button class="say mini slow" data-act="say" data-split="1" data-r="0.55" data-t="' + esc(it.w) + '">بطيء</button>' +
                '</span></div>' +
                '<div class="var">' + esc(it.ar) + '</div>' +
                '<div class="vpr">' + esc(it.pr) + '</div>' +
                '<div class="vex" dir="ltr">' + esc(it.ex) + '</div>' +
                '<div class="vexar">' + esc(it.exAr) + '</div>' +
                '</div></li>';
        });
        out += '</ol><div class="bar"><button class="small' + (t.flags[0] ? ' sel' : '') + '" data-act="words-done" data-d="' + day.n + '">' +
            (t.flags[0] ? 'خلصت الكلمات ✓' : 'خلصت الكلمات') + '</button></div></div>';

        /* 2 - مراجعة: غلطات الأول، وبعدين كلمات اليوم اللي قبله */
        var revRows = [];
        mistakeWords().forEach(function (m) {
            var wi = wordItem(m.w);
            if (wi) revRows.push({ day: wi.day, it: wi.it, mist: m });
        });
        if (prev) prev.items.forEach(function (it) {
            var dup = false;
            revRows.forEach(function (r) { if (r.it.w === it.w) dup = true; });
            if (!dup) revRows.push({ day: prev.n, it: it, mist: null });
        });

        out += '<div class="group blk b2"><div class="step-head"><span class="step-num">2</span><h2>مراجعة</h2><span class="chip">مراجعة</span></div>';
        if (!revRows.length) {
            out += '<div class="callout"><b>ده أول يوم</b><p>مفيش يوم قبله، فمفيش مراجعة النهاردة. من بكره هتلاقي هنا كلمات اليوم اللي قبله، وتحت كل كلمة الجملة اللي تقولها.</p></div></div>';
        } else {
            out += '<p class="hint">' + (mistakeWords().length ? 'الكلمات اللي غلطت فيها الأول، وبعدين كلمات اليوم اللي قبله. ' : '') +
                'تحت كل كلمة جملة مكتوبة: قولها بصوت عالي، وبعدين اسمعها واتأكد إنك قلت زيها.</p><ol class="vlist">';
            revRows.forEach(function (r) {
                out += '<li class="vrow"><span class="vn">' + r.day + '</span><div class="vbody">' +
                    '<div class="vtop"><span class="vword"><bdi class="ven">' + esc(r.it.w) + '</bdi>' +
                    (r.mist ? '<span class="chip warn">غلطت فيها قبل كده</span>' : '') + '</span>' +
                    '<span class="vbtns">' +
                    '<button class="say mini" data-act="say" data-split="1" data-r="1" data-t="' + esc(r.it.ex) + '">عادي</button>' +
                    '<button class="say mini slow" data-act="say" data-split="1" data-r="0.55" data-t="' + esc(r.it.ex) + '">بطيء</button>' +
                    '</span></div>' +
                    '<div class="var">' + esc(r.it.ar) + '</div>' +
                    '<div class="vex" dir="ltr">' + esc(r.it.ex) + '</div>' +
                    '<div class="vexar">' + esc(r.it.exAr) + '</div>' +
                    (r.mist ? '<div class="bar"><button class="mini" data-act="mist-ok" data-w="' + esc(r.it.w) + '" data-d="' + r.day + '">عرفتها</button>' +
                        '<button class="mini" data-act="mist-no" data-w="' + esc(r.it.w) + '" data-d="' + r.day + '">مش فاكرها</button></div>' : '') +
                    '</div></li>';
            });
            out += '</ol><div class="bar"><button class="small' + (t.flags[1] ? ' sel' : '') + '" data-act="rev-done" data-d="' + day.n + '">' +
                (t.flags[1] ? 'خلصت المراجعة ✓' : 'خلصت المراجعة') + '</button></div></div>';
        }

        /* 3 - تمرين النهاردة */
        out += '<div class="group blk b3"><div class="step-head"><span class="step-num">3</span><h2>تمرين النهاردة</h2><span class="chip">تمرين</span></div>' +
            '<p class="hint">' + t.qs.length + ' أسئلة صغيرة على كلمات النهاردة. اضغط على الاختيار وهتعرف صح ولا غلط.</p>';
        t.qs.forEach(function (q, i) {
            var k = day.n + '-' + i;
            var picked = S.quiz[k];
            out += '<div class="quiz"><p class="quiz-q">' + esc(q.text) + '</p><div class="opts">';
            q.options.forEach(function (opt, oi) {
                var cls = 'opt';
                if (picked === oi) cls += (oi === q.answer ? ' ok' : ' no');
                out += '<button class="' + cls + '" data-act="qopt" data-k="' + k + '" data-o="' + oi + '">' + esc(opt) + '</button>';
            });
            out += '</div>';
            if (picked !== undefined) {
                out += picked === q.answer ? '<p class="ok-txt">صح</p>' : '<p class="no-txt">' + mix('لأ. ' + q.why) + '</p>';
            }
            out += '</div>';
        });
        out += '<p class="score">صح ' + t.qRight + ' من ' + t.qs.length + '.</p>' +
            '<p class="panel-label">واكتب جملة واحدة</p><p class="hint">' + mix(day.write) + '</p>' +
            '<textarea data-w="notes" data-d="' + day.n + '" placeholder="Write here...">' + esc(S.notes[day.n] || '') + '</textarea></div>';

        /* 4 - اكتب كل حاجة */
        var allTxt = S.alltext[day.n] || '';
        var pend = (S.outbox || []).filter(function (o) { return o.status === 'pending'; });
        out += '<div class="group blk b4"><div class="step-head"><span class="step-num">4</span><h2>اكتب كل حاجة</h2><span class="chip">كتابة</span></div>' +
            '<p class="hint">اكتب كل اللي اتعلمته في اليوم ده، جملة ورا جملة، زي ما بتحكي لحد. مش لازم تكون صح 100%، انا اللي هصححهالك.</p>' +
            '<textarea class="big" data-w="alltext" data-d="' + day.n + '" placeholder="مرحبا اسمي مصطفى انا من مصر عندي اخ واحد ...">' + esc(allTxt) + '</textarea>' +
            '<div class="bar"><button class="primary" data-act="sendall" data-d="' + day.n + '">ابعت اللي كتبته</button></div>' +
            '<p class="hint">' + (day.n < allDays.length ? 'لما تخلص النهاردة، انزل لآخر الصفحة ودوس "خلصت اليوم — ابعت".' : 'ده آخر يوم في الجزء ده.') + '</p>' +
            (pend.length ? '<div class="callout"><b>عندك كلام محفوظ لسه ما اتبعتش</b><p>محفوظ على الموبايل، مش هيضيع. دوس الزرار وهيتحط في الواتساب.</p>' +
                '<div class="bar"><button class="primary" data-act="resend">ابعت المحفوظ</button></div></div>' : '') +
            '<p class="sent">' + esc(U.msg4) + '</p></div>';

        /* مراجعة البلوك */
        var endMile = null;
        milestones().forEach(function (m) { if (m.end === day.n) endMile = m; });
        if (endMile) {
            var mDone = !!S.mile[endMile.k], mOpen = mileOpen(endMile);
            out += '<div class="group"><div class="callout"><b>مراجعة الأيام ' + endMile.start + ' - ' + endMile.end + (mDone ? ' — خلصتها ✓' : (mOpen ? ' — جاهزة' : '')) + '</b>' +
                '<p>' + (mOpen ? 'ده آخر يوم في البلوك. خلّص جزء النهاردة، وبعدين اعمل المراجعة: كلمات وجمل الأيام ' + endMile.start + ' لـ ' + endMile.end + '، مفيش أي حاجة جديدة.' :
                    'ده آخر يوم في البلوك. خلّص جزء النهاردة وهتفتح مراجعة الأيام ' + endMile.start + ' - ' + endMile.end + '.') + '</p>' +
                '<div class="bar"><a class="link" href="#/milestone/' + endMile.k + '"><button class="primary">افتح المراجعة</button></a></div></div></div>';
        }

        /* الأغنية */
        out += songCard('أغنية اليوم', songOf(day.n), 'الأغنية دي فيها بعض كلمات النهاردة، مش كلها.');

        /* القراية */
        out += readCard(day);

        /* فيديو اليوم */
        out += videoCard(day);

        /* حاجات زيادة، اختياري */
        out += '<div class="group"><p class="panel-label">حاجات زيادة (اختياري)</p>' +
            '<p class="hint">مش جزء من اليوم. افتحها لو عايز تسمع أو تتكلم أكتر.</p><div class="bar">' +
            '<a class="link" href="#/dialog"><button class="small">حوار النهاردة</button></a>' +
            '<a class="link" href="#/chat"><button class="small">دردشة النهاردة</button></a>' +
            '</div></div>';

        /* التقرير */
        out += '<div class="agent"><p class="agent-title">خلصت النهاردة؟</p>' +
            '<p class="hint">دوس الزرار ده، هيبعت للمدرس: اليوم واسمه، الكلمات اللي غلطت فيها، اللي كتبته، والساعة. ' +
            'خطوات ' + t.nDone + ' من 4 · اختبار ' + t.qRight + ' من ' + t.qs.length + '</p>' +
            '<div class="bar"><button class="primary dayfinish" data-act="day-send" data-d="' + day.n + '">خلصت اليوم — ابعت</button></div>' +
            '<div class="bar"><button class="small" data-act="copy" data-d="' + day.n + '">انسخ التقرير</button></div>' +
            '<p class="sent">' + esc(U.msg) + '</p></div>';

        return out;
    }

    function dialogPage() {
        var day = dayByN(S.current) || allDays[0];
        var out = '<div class="group"><p class="panel-label">' + esc(partLabel(day.n)) + ' · اليوم ' + dayInPart(day.n) + ' من ' + partDayCount(partFor(day.n)) + '</p><h2>حوار النهاردة</h2>' +
            '<p class="hint">جمل قصيرة من كلمات النهاردة. قول ردك بصوتك الأول، وبعدين اسمع الرد.</p>' +
            '<div class="bar"><button class="say" data-act="dlgall" data-r="1.2" data-n="' + day.n + '">سريع</button>' +
            '<button class="say" data-act="dlgall" data-r="1" data-n="' + day.n + '">عادي</button>' +
            '<button class="say slow" data-act="dlgall" data-r="0.55" data-n="' + day.n + '">بطيء</button>' +
            '<button class="small" data-act="say-stop">إيقاف</button></div>';
        day.dialog.forEach(function (l, i) {
            var open = !!U.dlg[day.n + '-' + i];
            out += '<div class="line"><p class="q">' + esc(l.q) + '</p><p class="qar">' + esc(l.qAr) + '</p>' +
                '<div class="line-foot"><button class="small" data-act="dlg" data-i="' + day.n + '-' + i + '">' + (open ? 'اخفي' : 'شوف الرد') + '</button>' +
                '<button class="say" data-act="say" data-t="' + esc(l.q) + '">اسمع</button></div>' +
                (open ? '<div class="answer"><p>' + esc(l.a) + '</p><p class="qar">' + esc(l.aAr) + '</p>' +
                    '<div class="bar"><button class="say" data-act="say" data-t="' + esc(l.a) + '">اسمع الرد</button></div></div>' : '') + '</div>';
        });
        out += '</div><div class="group"><a class="link" href="#/"><button class="small">ارجع لليوم</button></a></div>';
        return out;
    }

    function reviewPage() {
        var t = todayStr();
        var pool = [];
        allDays.forEach(function (d) {
            var any = [1, 2, 3, 4].some(function (b) { return S.done[stepKey(d.n, b)]; });
            if (any) d.items.forEach(function (it) { pool.push({ day: d.n, it: it }); });
        });
        var due = pool.filter(function (x) {
            var r = S.review[x.day + ':' + x.it.w];
            return !r || r.due <= t;
        });
        var card = due[0];
        var out = '<div class="group"><h2>مراجعة</h2><p class="hint">شوف المعنى، قول الكلمة بصوتك، وبعدين اكشفها. بنلف على كل الكلمات اللي خدتها، واللي بتنساها بترجعلك أسرع.</p>';
        if (!pool.length) {
            out += '<div class="callout"><b>لسه مفيش كلام تراجعه</b><p>خلّص أول خطوة في يوم 1، والكلمات هتيجي هنا لوحدها.</p></div>';
        } else if (!card) {
            out += '<div class="callout"><b>خلصت مراجعة النهاردة</b><p>كل حاجة اتراجعت. هرجعلك اللي محتاج مراجعة بكره.</p></div>';
        } else {
            out += '<div class="panel"><p class="panel-label">من يوم ' + card.day + '</p>' +
                '<p class="panel-title">' + esc(card.it.ar) + '</p>' +
                '<p class="panel-pr">' + esc(card.it.pr) + '</p>';
            if (!U.revReveal) {
                out += '<button class="primary" data-act="rev-reveal">شوف الكلمة</button>';
            } else {
                out += '<p class="en">' + esc(card.it.w) + '</p><p class="ex">' + esc(card.it.ex) + '</p>' +
                    '<div class="actions"><button class="say" data-act="say" data-t="' + esc(card.it.w) + '">اسمعها</button>' +
                    '<button class="primary" data-act="rev-grade" data-ok="1">عرفتها</button>' +
                    '<button data-act="rev-grade" data-ok="0">مش فاكرها</button></div>';
            }
            out += '<p class="hint">فاضل ' + due.length + '.</p></div>';
        }
        return out + '</div>';
    }

    function oldPage() {
        var current = S.current;
        var target = oldTarget(current);
        var t = todayStr();
        var out = '<div class="group"><h2>مراجعة القديم</h2>' +
            '<p class="hint">كل كام يوم بترجع لدرس قديم. اكتب اللي فاكره الأول من غير ما تبص، وبعدين شوف الإجابة وقيس نفسك.</p>' +
            '<div class="facts"><div class="fact"><span>انت في</span><span>يوم ' + current + '</span></div>' +
            '<div class="fact"><span>بترجع</span><span>' + (target ? 'ليوم ' + target : 'لسه مفيش') + '</span></div></div>';
        if (!target) {
            out += '<div class="callout"><b>لسه بدري</b><p>أول مراجعة قديمة بتيجي بعد يوم 5: يوم 6 بترجع ليوم 1، ويوم 7 ليوم 2، وهكذا كل يوم بترجع 5 أيام لورا.</p></div>';
        }
        out += '</div>';

        if (target) {
            var day = dayByN(target);
            var k = t + '|' + target;
            var rec = S.recall[k] || { written: '', mark: '' };
            out += '<div class="group"><h2>النهاردة القديم</h2><div class="panel">' +
                '<p class="panel-label">ارجع ليوم ' + target + '</p>' +
                '<p class="panel-title">' + esc(day.title) + '</p>' +
                '<p class="hint">اكتب اللي فاكره من غير ما تبص: الكلمات، والجملة، والحوار. وبعد كده شوف الإجابة.</p>' +
                '<textarea data-w="recall" data-k="' + esc(k) + '" placeholder="Write what you remember...">' + esc(rec.written) + '</textarea>';
            if (!U.oldReveal) {
                out += '<button class="primary" data-act="old-reveal"' + (rec.written.trim() ? '' : ' disabled') + '>وريني الإجابة</button>';
            } else {
                out += '<p class="hint">كلمات يوم ' + target + ':</p><div class="words">';
                day.items.forEach(function (it) {
                    out += '<div class="word"><div class="word-top"><bdi class="en">' + esc(it.w) + '</bdi>' +
                        '<button class="say" data-act="say" data-t="' + esc(it.w) + '">اسمعها</button></div>' +
                        '<div class="pr">' + esc(it.pr) + '</div><div class="ar">' + esc(it.ar) + '</div>' +
                        '<div class="ex">' + esc(it.ex) + '</div><div class="exar">' + esc(it.exAr) + '</div></div>';
                });
                out += '</div><p class="hint">الحوار:</p>';
                day.dialog.forEach(function (l) {
                    out += '<div class="line"><p class="q">' + esc(l.q) + '</p><p class="qar">' + esc(l.qAr) + '</p>' +
                        '<p class="ex">' + esc(l.a) + '</p><p class="exar">' + esc(l.aAr) + '</p></div>';
                });
                out += '<p class="hint">قيس نفسك بصراحة:</p><div class="bar">';
                MARKS.forEach(function (m) {
                    out += '<button class="small' + (rec.mark === m.value ? ' sel' : '') + '" data-act="old-mark" data-k="' + esc(k) + '" data-m="' + m.value + '">' + m.label + '</button>';
                });
                out += '</div>';
            }
            out += '</div></div>';
        }

        var days = mixDaysFor(current);
        if (days.length) {
            out += '<div class="group"><h2>خلطة من أيام قديمة</h2><p class="hint">كلمات من أيام مختلفة، عشان القديم ميفلتش.</p>';
            days.forEach(function (dn) {
                var d = dayByN(dn);
                var it = d.items[(current + dn) % d.items.length];
                var mk = t + '|' + dn + '|' + it.w;
                var row = S.mix[mk] || { written: '', mark: '' };
                var open = !!U.mixReveal[dn];
                out += '<div class="panel mix"><p class="panel-label">من يوم ' + dn + '</p>' +
                    '<p class="panel-title">' + esc(it.ar) + '</p>' +
                    '<p class="hint">اكتبها بالإنجليزي من غير ما تبص.</p>' +
                    '<textarea class="sm" data-w="mix" data-k="' + esc(mk) + '" placeholder="English word...">' + esc(row.written) + '</textarea>';
                if (!open) {
                    out += '<button class="small" data-act="mix-reveal" data-i="' + dn + '"' + (row.written.trim() ? '' : ' disabled') + '>شوف الإجابة</button>';
                } else {
                    out += '<p class="en">' + esc(it.w) + '</p><p class="pr">' + esc(it.pr) + '</p><p class="ex">' + esc(it.ex) + '</p>' +
                        '<div class="actions"><button class="say" data-act="say" data-t="' + esc(it.w) + '">اسمعها</button>' +
                        '<button class="small' + (row.mark === 'ok' ? ' sel' : '') + '" data-act="mix-mark" data-k="' + esc(mk) + '" data-m="ok">عرفتها</button>' +
                        '<button class="small' + (row.mark === 'no' ? ' sel' : '') + '" data-act="mix-mark" data-k="' + esc(mk) + '" data-m="no">مش فاكرها</button></div>';
                }
                out += '</div>';
            });
            out += '</div>';
        }

        out += '<div class="group"><h2>إزاي بتمشي</h2><div class="rows">';
        [6, 7, 8, 9, 10, 11, 12, 13, 14].forEach(function (n) {
            out += '<div class="row"><span class="num">' + n + '</span><span class="name">يوم ' + n + '</span>' +
                '<span class="detail">بتراجع يوم ' + (n - OLD_GAP) + '</span></div>';
        });
        return out + '</div></div>';
    }

    function progressPage() {
        var finished = finishedDays();
        var words = finished.reduce(function (n, d) { return n + d.items.length; }, 0);
        var right = Object.keys(S.quiz).filter(function (k) {
            var parts = k.split('-');
            var d = dayByN(Number(parts[0]));
            if (!d) return false;
            var q = quizFor(d)[Number(parts[1])];
            return q && S.quiz[k] === q.answer;
        }).length;
        var out = '<div class="group"><h2>تقدمي</h2><div class="facts">' +
            '<div class="fact"><span>أيام خلصتها</span><span>' + finished.length + ' من ' + allDays.length + '</span></div>' +
            '<div class="fact"><span>كلمات عدت عليك</span><span>' + words + '</span></div>' +
            '<div class="fact"><span>إجابات صح</span><span>' + right + '</span></div>' +
            '<div class="fact"><span>أيام متتالية</span><span>' + S.streak.count + '</span></div>' +
            '</div></div><div class="group"><h2>يوم بيوم</h2><div class="rows">';
        allDays.forEach(function (d) {
            var c = [1, 2, 3, 4].filter(function (b) { return S.done[stepKey(d.n, b)]; }).length;
            out += '<div class="row"><span class="num">' + d.n + '</span><span class="name">' + esc(d.title) + '</span>' +
                '<span class="detail">' + c + ' من 4</span></div>';
        });
        out += '</div></div>';
        var ms = milestones();
        out += '<div class="group"><h2>مراجعات كل 5 أيام</h2><p class="hint">بعد كل 5 أيام مراجعة على الأيام اللي فاتت. نفس الكلمات والجمل، مفيش حاجة جديدة.</p><div class="rows">';
        ms.forEach(function (m) {
            var mo = mileOpen(m), md = !!S.mile[m.k], sc = mileScore(m);
            out += '<div class="row"><span class="num">' + m.k + '</span><span class="name"><a class="link" href="#/milestone/' + m.k + '">الأيام ' + m.start + ' - ' + m.end + '</a></span>' +
                '<span class="detail">' + (md ? 'خلصتها ✓' : (mo ? 'جاهزة' : 'مقفولة')) + ' · ' + sc.right + ' من ' + sc.total + '</span></div>';
        });
        if (!ms.length) out += '<div class="row"><span class="name">لسه</span><span class="detail">أول مراجعة بعد اليوم 5</span></div>';
        out += '</div></div>';
        return out;
    }

    /* ---------- دردشة اليوم ---------- */
    function chatPairs(day) {
        var out = [];
        day.dialog.forEach(function (p) { out.push({ q: p.q, a: p.a }); });
        ((window.CHAT || {})[day.n] || []).forEach(function (p) { out.push({ q: p[0], a: p[1] }); });
        return out;
    }
    function chatPage() {
        var day = dayByN(S.current) || allDays[0];
        var pairs = chatPairs(day);
        var shown = Number(S.chat[day.n] || 0);
        if (shown > pairs.length) shown = pairs.length;
        var out = '<div class="group"><h2>دردشة يوم ' + day.n + '</h2>' +
            '<p class="hint">زي دردشة حقيقية: التطبيق يسأل، وانت تجاوب بصوت عالي، وبعدين تسمع الرد وتشوفه. ' + pairs.length + ' تبادل، وكل كلمة منهم من كلمات النهاردة.</p>' +
            '<div class="facts"><div class="fact"><span>وصلت</span><span>' + shown + ' من ' + pairs.length + '</span></div>' +
            '<div class="fact"><span>الحالة</span><span>' + (shown >= pairs.length ? 'خلصتها ✓' : 'شغالة') + '</span></div></div>' +
            '<div class="bar"><button class="say" data-act="chatall" data-r="1.2" data-n="' + day.n + '">الدردشة سريع</button>' +
            '<button class="say" data-act="chatall" data-r="1" data-n="' + day.n + '">الدردشة عادي</button>' +
            '<button class="say slow" data-act="chatall" data-r="0.55" data-n="' + day.n + '">الدردشة بطيء</button>' +
            '<button class="small" data-act="say-stop">إيقاف</button></div></div>';
        out += '<div class="group chat">';
        pairs.forEach(function (p, i) {
            out += '<div class="ex"><div class="bubble app"><p>' + esc(p.q) + '</p><div class="bar">' +
                '<button class="say" data-act="say" data-t="' + esc(p.q) + '">اسمع السؤال</button></div></div>';
            if (i < shown) {
                out += '<div class="bubble me"><p>' + esc(p.a) + '</p><div class="bar">' +
                    '<button class="say" data-act="say" data-t="' + esc(p.a) + '">اسمع الرد</button></div></div>';
            } else if (i === shown) {
                out += '<div class="bubble ghost"><p>قول ردك بصوت عالي الأول، وبعدين اسمع الرد.</p><div class="bar">' +
                    '<button class="primary" data-act="chat-reveal" data-n="' + day.n + '">شوف الرد واسمعها</button></div></div>';
            } else {
                out += '<div class="bubble ghost"><p>···</p></div>';
            }
            out += '</div>';
        });
        out += '</div>';
        if (shown >= pairs.length) {
            out += '<div class="group"><div class="callout"><b>خلصت دردشة يوم ' + day.n + ' ✓</b><p>عيدها بكره بصوت عالي، واستخدم نفس الجمل مع حد حقيقي.</p></div>' +
                '<div class="bar"><button class="small" data-act="chat-reset" data-n="' + day.n + '">اعيدها من الأول</button>' +
                '<a class="link" href="#/"><button class="small">رجوع للدرس</button></a></div></div>';
        } else {
            out += '<div class="group"><div class="bar"><a class="link" href="#/"><button class="small">رجوع للدرس</button></a></div></div>';
        }
        return out;
    }

    /* ---------- مراجعة كل 5 أيام ---------- */
    var MILE = 5;
    function milestones() {
        var list = [];
        for (var end = MILE; end <= allDays.length; end += MILE) {
            list.push({ k: end / MILE, start: Math.max(1, end - MILE + 1), end: end });
        }
        /* آخر بلوك لو الأيام مش من مضاعفات 5 (مثلاً 11 - 14) */
        var lastEnd = list.length ? list[list.length - 1].end : 0;
        if (lastEnd < allDays.length) {
            list.push({ k: list.length + 1, start: lastEnd + 1, end: allDays.length });
        }
        return list;
    }
    function mileDays(m) {
        var out = [];
        for (var n = m.start; n <= m.end; n++) { var d = dayByN(n); if (d) out.push(d); }
        return out;
    }
    function mileOpen(m) {
        return [1, 2, 3, 4].every(function (b) { return S.done[stepKey(m.end, b)]; });
    }
    function mileWords(m) {
        var seen = {}, out = [];
        mileDays(m).forEach(function (d) {
            d.items.forEach(function (it) { if (!seen[it.w]) { seen[it.w] = 1; out.push({ day: d.n, it: it }); } });
        });
        return out;
    }
    function milePairs(m) {
        var ds = mileDays(m), picks = [], seen = {};
        [0, Math.floor((ds.length - 1) / 2), ds.length - 1].forEach(function (i) {
            var d = ds[i];
            if (!d || !d.dialog || !d.dialog.length) return;
            var p = d.dialog[0];
            if (seen[p.q]) return;
            seen[p.q] = 1;
            picks.push({ day: d.n, q: p.q, qAr: p.qAr, a: p.a, aAr: p.aAr });
        });
        return picks;
    }
    function mileQuiz(m) {
        var words = mileWords(m), qs = [];
        var step = Math.max(1, Math.floor(words.length / 4));
        for (var i = 0; i < 4 && i * step < words.length; i++) {
            var t = words[i * step].it, opts = [t.ar];
            for (var j = 1; j < words.length && opts.length < 3; j++) {
                var c = words[(i * step + j) % words.length].it;
                if (c.ar !== t.ar && opts.indexOf(c.ar) === -1) opts.push(c.ar);
            }
            qs.push({ text: 'إيه معنى الكلمة دي؟', en: t.w, options: opts, answer: opts.indexOf(t.ar) });
        }
        var pairs = milePairs(m);
        pairs.slice(0, 2).forEach(function (p) {
            var others = pairs.filter(function (x) { return x.q !== p.q; }).map(function (x) { return x.a; });
            var opts = [p.a].concat(others);
            qs.push({ text: 'الرد المناسب على الجملة دي؟', en: p.q, options: opts, answer: 0 });
        });
        return qs;
    }
    function mileKey(m, i) { return 'm' + m.k + '-' + i; }
    function mileScore(m) {
        var qs = mileQuiz(m), right = 0;
        qs.forEach(function (q, i) { if (S.mileq[mileKey(m, i)] === q.answer) right++; });
        return { right: right, total: qs.length };
    }

    function milestonePage(k) {
        var m = null;
        milestones().forEach(function (x) { if (x.k === k) m = x; });
        if (!m) {
            return '<div class="group"><h2>مراجعة</h2><div class="callout"><b>لسه بدري</b><p>مراجعة الأيام دي هتفتح لما توصل لليوم ' + (k * MILE) + '.</p></div></div>';
        }
        var open = mileOpen(m), done = !!S.mile[m.k], words = mileWords(m), pairs = milePairs(m), qs = mileQuiz(m), sc = mileScore(m);
        var out = '<div class="group"><h2>مراجعة الأيام ' + m.start + ' - ' + m.end + '</h2>' +
            '<p class="hint">مراجعة كل 5 أيام: نفس الكلمات والجمل والحوار اللي خدتهم في الأيام ' + m.start + ' لـ ' + m.end + '. مفيش أي حاجة جديدة هنا.</p>' +
            '<div class="facts"><div class="fact"><span>كلمات المراجعة</span><span>' + words.length + '</span></div>' +
            '<div class="fact"><span>جمل الحوار</span><span>' + (pairs.length * 2) + '</span></div>' +
            '<div class="fact"><span>إجابات صح</span><span>' + sc.right + ' من ' + sc.total + '</span></div>' +
            '<div class="fact"><span>الحالة</span><span>' + (done ? 'خلصتها' : (open ? 'جاهزة' : 'مقفولة')) + '</span></div></div>' +
            '<div class="bar"><a class="link" href="#/plan"><button class="small">الخطة</button></a><a class="link" href="#/progress"><button class="small">تقدمي</button></a></div>';
        if (!open) {
            out += '<div class="callout"><b>هتفتح لما تخلص اليوم ' + m.end + '</b><p>خلّص الخطوات الأربعة في اليوم ' + m.end + '، والمراجعة دي هتفتح لوحدها.</p></div></div>';
            return out;
        }
        out += '<div class="group"><h2>حوار المراجعة</h2><p class="hint">' + (pairs.length * 2) + ' جمل من الأيام ' + m.start + ' - ' + m.end + '. اسمعهم عادي وبطيء، وبعدين قولهم بصوتك.</p>' +
            '<div class="bar"><button class="say" data-act="mlgall" data-r="1.2" data-k="' + m.k + '">الحوار سريع</button>' +
            '<button class="say" data-act="mlgall" data-r="1" data-k="' + m.k + '">الحوار عادي</button>' +
            '<button class="say slow" data-act="mlgall" data-r="0.55" data-k="' + m.k + '">الحوار بطيء</button>' +
            '<button class="small" data-act="say-stop">إيقاف</button></div>';
        pairs.forEach(function (p) {
            out += '<div class="line"><p class="q">' + esc(p.q) + '</p><p class="qar">' + esc(p.qAr) + '</p>' +
                '<div class="line-foot"><button class="say" data-act="say" data-t="' + esc(p.q) + '">اسمع</button></div>' +
                '<div class="answer"><p>' + esc(p.a) + '</p><p class="qar">' + esc(p.aAr) + '</p>' +
                '<div class="bar"><button class="say" data-act="say" data-t="' + esc(p.a) + '">اسمع الرد</button></div></div></div>';
        });
        out += '</div>';
        out += '<div class="group"><h2>اختبار المراجعة</h2><p class="hint">6 أسئلة من نفس الأيام. اضغط على الاختيار وهتعرف صح ولا غلط.</p>';
        qs.forEach(function (q, i) {
            var kk = mileKey(m, i), picked = S.mileq[kk];
            out += '<div class="quiz"><p class="quiz-q">' + esc(q.text) + '</p>' +
                (q.en ? '<p class="q-prompt ltr">' + esc(q.en) + '</p>' : '') + '<div class="opts">';
            q.options.forEach(function (opt, oi) {
                var cls = 'opt';
                if (picked === oi) cls += (oi === q.answer ? ' ok' : ' no');
                out += '<button class="' + cls + '" data-act="mopt" data-k="' + kk + '" data-o="' + oi + '">' + mix(opt) + '</button>';
            });
            out += '</div></div>';
        });
        out += '</div>';
        out += '<div class="group"><h2>كلمات المراجعة</h2><p class="hint">كل كلمة خدتها في الأيام دي (' + words.length + '). اسمعها عادي وبطيء.</p><div class="words">';
        words.forEach(function (w) {
            out += '<div class="word"><div class="word-top"><bdi class="en">' + esc(w.it.w) + '</bdi>' +
                '<button class="say" data-act="say" data-t="' + esc(w.it.w) + '">اسمعها</button></div>' +
                '<div class="pr">' + esc(w.it.pr) + '</div><div class="ar">' + esc(w.it.ar) + '</div>' +
                '<div class="ex">' + esc(w.it.ex) + '</div><div class="exar">' + esc(w.it.exAr) + '</div>' +
                '<p class="panel-label">من يوم ' + w.day + '</p></div>';
        });
        out += '</div></div>';
        out += songCard('أغنية المراجعة', reviewSongOf(m.k), 'الأغنية دي فيها بعض كلمات الأيام دي، مش كلها.');
        out += '<div class="group"><h2>فيديو المراجعة</h2><div class="callout"><b>لسه مش جاهز</b><p>فيديو قصير لاتنين بيتكلموا بكلمات الأيام ' + m.start + ' - ' + m.end + ' بس. هيتحط هنا أول ما يطلع.</p>' +
            '<div class="bar"><button class="small" disabled>افتح الفيديو</button></div></div></div>';
        out += '<div class="group"><div class="bar"><button class="primary' + (done ? ' sel' : '') + '" data-act="mile-done" data-k="' + m.k + '">' + (done ? 'خلصت المراجعة ✓' : 'خلصت المراجعة') + '</button></div>' +
            '<p class="hint">لو غلطت في سؤال، الكلمة بترجعلك في مراجعة النهاردة وفي تمرين النهاردة.</p></div>';
        return out;
    }

    function drillBlock() {
        if (!learnedPool().length) return '';
        var d = drillToday();
        var answered = Object.keys(d.marks).length;
        var total = Math.min(d.limit, answered + d.queue.length);
        if (!total) return '';
        var okCount = Object.keys(d.marks).filter(function (k) { return d.marks[k] === 'ok'; }).length;
        if (answered >= total || !d.queue.length) {
            var left = d.queue.length;
            return '<div class="group"><h2>تمرين سريع</h2><div class="callout"><b>خلصت تمرين النهاردة</b>' +
                '<p>افتكرت ' + okCount + ' من ' + answered + '. الكلمات اللي مش فاكرها بترجعلك أول حاجة بكره.</p>' +
                (left > 0 ? '<p>فاضل ' + left + ' كلمة من اللي خدتهم.</p>' : '') + '</div>' +
                '<div class="bar">' + (left > 0 ? '<button class="primary" data-act="drill-more">' + Math.min(DRILL_STEP, left) + ' كلمات كمان</button>' : '') +
                '<button class="small" data-act="drill-reset">اعمله من الأول</button></div></div>';
        }
        var parts = d.queue[0].split('|');
        var day = dayByN(Number(parts[0]));
        var it = null;
        if (day) day.items.forEach(function (x) { if (x.w === parts[1]) it = x; });
        if (!it) return '';
        var peek = U.drillPeek === d.i;
        return '<div class="group"><h2>تمرين سريع (دقيقتين)</h2><div class="panel drill">' +
            '<p class="panel-label">كلمة ' + (answered + 1) + ' من ' + total + ' · من يوم ' + parts[0] + '</p>' +
            '<p class="panel-title en">' + esc(it.w) + '</p>' +
            '<p class="hint">اسمعها، قولها 3 مرات بصوت عالي، وبعدين قول فاكرها ولا لأ.</p>' +
            '<div class="bar"><button class="primary" data-act="say" data-t="' + esc(it.w) + '">اسمعها</button>' +
            '<button class="small" data-act="drill-peek" data-i="' + d.i + '">' + (peek ? 'اخفي المعنى' : 'شوف المعنى') + '</button></div>' +
            (peek ? '<p class="panel-pr">' + esc(it.pr) + '</p><p class="ar">' + esc(it.ar) + '</p><p class="ex">' + esc(it.ex) + '</p>' : '') +
            '<div class="bar"><button class="small" data-act="drill-mark" data-m="ok">فاكرها</button>' +
            '<button class="small" data-act="drill-mark" data-m="no">مش فاكرها</button></div>' +
            '</div></div>';
    }

    function practicePage(mode) {
        var day = dayByN(S.current) || allDays[0];
        var st = mode === 'speak' ? S.speak : S.write;
        var rows = practiceRows(day);
        var okCount = rows.filter(function (r) { var x = st[rowKey(r)]; return x && x.ok; }).length;
        var isSpeak = mode === 'speak';
        var title = isSpeak ? 'اتكلم' : 'اكتب';
        var intro = isSpeak
            ? 'قول الجملة بصوت عالي الأول' + (srSupported() ? ' (دوس «قولها بصوتك» وهنقولك سمعنا إيه)' : '') + '، وبعدين اكتبها في الخانة واضغط صحّح. لو مش عارف، شوف الإجابة واسمعها وكررها.'
            : 'اكتب الإجابة في الخانة واضغط صحّح. لو غلطت هنوريك الإجابة الصح.';
        var out = '<div class="group"><h2>' + title + ' · يوم ' + day.n + '</h2>' +
            '<p class="panel-label">' + esc(day.title) + '</p>' +
            '<p class="hint">' + intro + '</p>' +
            '<p class="hint">خلصت ' + okCount + ' من ' + rows.length + '.</p>' +
            '<div class="bar"><a class="link" href="#/"><button class="small">رجوع للدرس</button></a></div></div>';

        function rowHtml(r) {
            var k = rowKey(r);
            var cur = st[k] || {};
            var isAr2En = r.dir === 'ar2en';
            var sr = (U.sr && U.sr.k === k) ? U.sr : null;
            var prompt = isAr2En ? (isSpeak ? 'قول له: ' : 'اكتب: ') + r.ar : r.en;
            var target = isAr2En ? r.en : r.ar;
            var h = '<div class="q-item' + (cur.ok ? ' done' : '') + '">' +
                '<p class="q-prompt' + (isAr2En ? '' : ' ltr') + '">' + esc(prompt) + '</p>';
            if (!isAr2En) h += '<p class="pr">' + esc(r.pr) + '</p>' +
                '<div class="bar"><button class="say" data-act="say" data-t="' + esc(r.en) + '">اسمعها</button></div>';
            if (isSpeak && isAr2En && srSupported()) {
                h += '<div class="bar"><button class="small mic' + (sr && sr.listening ? ' sel' : '') + '" data-act="mic" data-k="' + esc(k) + '" data-t="' + esc(r.en) + '">' +
                    (sr && sr.listening ? 'بسمعك… اتكلم' : 'قولها بصوتك') + '</button></div>';
            }
            if (sr && !sr.listening) {
                if (sr.err) h += '<p class="no-txt">' + esc(srErrText(sr.err)) + '</p>';
                else if (sr.ok) h += '<p class="ok-txt">سمعتها صح: <span class="ltr">"' + esc(sr.heard) + '"</span></p>';
                else {
                    h += '<p class="no-txt">سمعت: <span class="ltr">"' + esc(sr.heard) + '"</span></p>';
                    if (sr.miss && sr.miss.length) h += '<p class="hint">ركز على: <span class="ltr">' + esc(sr.miss.join(' · ')) + '</span></p>';
                    h += '<p class="hint">اسمع الجملة وكررها تاني، وبعدين جرب الميكروفون تاني.</p>' +
                        '<div class="bar"><button class="say" data-act="say" data-t="' + esc(r.en) + '">اسمعها</button></div>';
                }
            }
            h += '<div class="ans-row">' +
                '<input class="ans" data-k="' + esc(k) + '" dir="' + (isAr2En ? 'ltr' : 'rtl') + '" ' +
                'placeholder="' + (isAr2En ? 'اكتبها بالإنجليزي' : 'اكتب معناها بالعربي') + '" value="' + esc(cur.text || '') + '">' +
                '<button class="small" data-act="check" data-k="' + esc(k) + '">صحّح</button></div>';
            if (cur.tried) {
                h += cur.ok ? '<p class="ok-txt">صح</p>' : '<p class="no-txt">لأ. الإجابة الصح:</p>';
                h += '<p class="q-answer' + (isAr2En ? ' ltr' : '') + '">' + esc(target) + '</p>';
                if (isAr2En) {
                    h += '<p class="pr">' + esc(r.pr) + '</p>' +
                        '<div class="bar"><button class="say" data-act="say" data-t="' + esc(r.en) + '">اسمعها</button>' +
                        (isSpeak ? '<button class="small' + (cur.said ? ' sel' : '') + '" data-act="said" data-k="' + esc(k) + '">' + (cur.said ? 'قلتها ✓' : 'قلتها بصوت عالي') + '</button>' : '') +
                        '</div>';
                }
            }
            return h + '</div>';
        }

        out += '<div class="group"><h2>عربي ← إنجليزي</h2><p class="hint">الجملة بالعربي، وانت تكتبها بالإنجليزي.</p>';
        rows.filter(function (r) { return r.dir === 'ar2en'; }).forEach(function (r) { out += rowHtml(r); });
        out += '</div><div class="group"><h2>إنجليزي ← عربي</h2><p class="hint">الجملة بالإنجليزي، وانت تكتب معناها بالعربي.</p>';
        rows.filter(function (r) { return r.dir === 'en2ar'; }).forEach(function (r) { out += rowHtml(r); });
        return out + '</div>';
    }

    function wordsPage() {
        var pool = learnedPool();
        var out = '<div class="group"><h2>كلماتي</h2>';
        if (!pool.length) {
            out += '<div class="callout"><b>لسه مفيش كلمات</b><p>أول ما تخلّص خطوة في يوم 1، كل كلمة خدتها هتتجمع هنا بمعناها.</p></div></div>';
            return out;
        }
        out += '<p class="hint">كل الكلمات اللي خدتها (' + pool.length + ' كلمة). دوس "اسمعها" وقولها بصوتك. التمرين والمراجعة بيلفوا على الكل، والأضعف بتيجي الأول.</p>';
        var byState = { solid: 0, mid: 0, weak: 0, 'new': 0 };
        allDays.forEach(function (d) {
            var any = [1, 2, 3, 4].some(function (b) { return S.done[stepKey(d.n, b)]; });
            if (!any) return;
            d.items.forEach(function (it) { byState[wordState(d.n, it.w).cls]++; });
        });
        out += '<div class="facts"><div class="fact"><span>ثابتة</span><span>' + byState.solid + '</span></div>' +
            '<div class="fact"><span>بتثبت</span><span>' + byState.mid + '</span></div>' +
            '<div class="fact"><span>محتاجة مراجعة</span><span>' + byState.weak + '</span></div>' +
            '<div class="fact"><span>لسه جديدة</span><span>' + byState['new'] + '</span></div></div></div>' + drillBlock();
        allDays.forEach(function (d) {
            var any = [1, 2, 3, 4].some(function (b) { return S.done[stepKey(d.n, b)]; });
            if (!any) return;
            out += '<div class="group"><h2>يوم ' + d.n + ': ' + esc(d.title) + '</h2><div class="words">';
            d.items.forEach(function (it) {
                var st = wordState(d.n, it.w);
                out += '<div class="word"><div class="word-top">' +
                    '<bdi class="en">' + esc(it.w) + '</bdi>' +
                    '<span class="badge ' + st.cls + '">' + st.label + '</span></div>' +
                    '<div class="pr">' + esc(it.pr) + '</div><div class="ar">' + esc(it.ar) + '</div>' +
                    '<div class="ex">' + esc(it.ex) + '</div><div class="exar">' + esc(it.exAr) + '</div>' +
                    '<div class="bar" style="margin-top:8px"><button class="say" data-act="say" data-t="' + esc(it.w) + '">اسمعها</button></div>' +
                    '</div>';
            });
            out += '</div></div>';
        });
        return out;
    }

    function planPage() {
        var out = '<div class="group"><h2>خطتك</h2><p class="hint">كل جزء 14 يوم، وكل يوم 4 خطوات. خلّص يوم وافتح اللي بعده، وخلّص الجزء كله ويفتح اللي بعده لوحده.</p><div class="rows">';
        var mileByEnd = {};
        milestones().forEach(function (m) { mileByEnd[m.end] = m; });
        var lastPart = null;
        allDays.forEach(function (d) {
            var pp = partFor(d.n);
            if (pp && pp !== lastPart) {
                lastPart = pp;
                out += '<div class="row"><span class="num">🎧</span><span class="name"><b>' + esc(pp.name) + ' · الجزء ' + pp.part + ' · ' + esc(pp.title) + '</b></span>' +
                    '<span class="detail">' + (partOpen(pp) ? 'مفتوح' : 'مقفول') + '</span></div>';
            }
            var dDone = [1, 2, 3, 4].every(function (b) { return S.done[stepKey(d.n, b)]; });
            var now = d.n === S.current;
            var open = dayOpen(d.n);
            out += '<div class="row row-day' + (dDone ? ' done' : '') + (now ? ' now' : '') + (open ? '' : ' locked') + '"' + (open ? ' data-act="day" data-d="' + d.n + '"' : '') + '>' +
                '<span class="num">' + (open ? (dDone ? '✓' : dayInPart(d.n)) : '🔒') + '</span><span class="name">' + esc(d.title) + (now ? ' <span class="chip">دلوقتي</span>' : '') + '</span>' +
                '<span class="detail">' + esc(open ? day_goal_safe(d) : 'يفتح بعد الجزء اللي قبله') + '</span></div>';
            var mm2 = mileByEnd[d.n];
            if (mm2) {
                var mo = mileOpen(mm2), md = !!S.mile[mm2.k];
                out += '<div class="row"><span class="num">★</span><span class="name"><a class="link" href="#/milestone/' + mm2.k + '">مراجعة الأيام ' + mm2.start + ' - ' + mm2.end + '</a></span>' +
                    '<span class="detail">' + (md ? 'خلصتها ✓' : (mo ? 'جاهزة' : 'بتفتح بعد اليوم ' + mm2.end)) + '</span></div>';
            }
        });
        out += '</div><div class="callout"><b>الأيام الجديدة</b><p>بعد اليوم 14 بتضاف أيام على نفس التطبيق، وتقدمك بيفضل زي ما هو.</p></div></div>';
        out += '<div class="group"><h2>الوقت</h2><p class="hint">ساعة تقريبًا في اليوم. لو يومك زحمة اعمل نص كل خطوة.</p><div class="rows">';
        stages.forEach(function (s) {
            out += '<div class="row"><span class="name">' + esc(s.level) + '</span><span class="detail">' + esc(s.can) + '</span>' +
                '<span class="detail">' + esc(s.when) + '</span></div>';
        });
        out += '</div><div class="callout"><b>الحسبة بصراحة</b><p>' +
            esc('الساعات من جدول Cambridge، محسوبة على ساعة ونص في اليوم مع أيام الغياب. لو التزمت: محادثة حقيقية في 9 لـ 11 شهر، وإتقان في سنتين لسنتين ونص.') +
            '</p></div></div>';
        out += '<div class="group"><h2>المصادر</h2><p class="hint">اتعلم زي ما بتتعلم أي لغة: اسمع وافهم الأول (Krashen)، وكرر على فترات (Kim 2022).</p>';
        sources.forEach(function (s) {
            out += '<p><a class="link" href="' + esc(s.href) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a> — ' + esc(s.what) + '</p>';
        });
        return out + '</div>';
    }

    /* ---------- الرسم ---------- */
    var TABS = [
        { href: '#/', label: '📖 الدرس' },
        { href: '#/review', label: '🔁 مراجعة' },
        { href: '#/old', label: '🧠 القديم' },
        { href: '#/progress', label: '📊 تقدمي' },
        { href: '#/words', label: '📚 كلماتي' },
        { href: '#/plan', label: '🗓 الخطة' }
    ];

    function render() {
        var hash = (location.hash || '#/').replace(/^#/, '');
        if (hash === '') hash = '/';
        var body, tab = hash;
        if (hash === '/review') body = reviewPage();
        else if (hash === '/old') body = oldPage();
        else if (hash === '/progress') body = progressPage();
        else if (hash === '/words') body = wordsPage();
        else if (hash === '/speak') body = practicePage('speak');
        else if (hash === '/write') body = practicePage('write');
        else if (hash === '/plan') body = planPage();
        else if (hash === '/chat') body = chatPage();
        else if (hash === '/dialog') body = dialogPage();
        else if (hash.indexOf('/milestone') === 0) body = milestonePage(Number(hash.split('/')[2]) || 0);
        else { body = lessonPage(); tab = '/'; }
        var nav = TABS.map(function (t) {
            return '<a href="' + t.href + '" class="' + (t.href === '#' + tab ? 'on' : '') + '">' + t.label + '</a>';
        }).join('');
        document.getElementById('app').innerHTML =
            '<div class="card"><div class="wrap">' +
            '<h1>إنجليزي من الصفر</h1>' +
            '<p class="intro">كل يوم جزء واحد: كلمات جديدة، مراجعة كلمات اليوم اللي قبله، وتمرين قصير.</p>' +
            '<nav class="tabs">' + nav + '</nav>' +
            body +
            '<footer>التطبيق مش بديل عن الكلام مع ناس حقيقية.</footer>' +
            '</div></div>';
        addSpeedButtons();
        pPaint();
    }

    /* ---------- الأحداث ---------- */
    function isSpeakMode() { return (location.hash || '').indexOf('#/speak') === 0; }

    function rerender() { render(); }

    document.addEventListener('click', function (e) {
        var el = e.target.closest('[data-act]');
        if (!el) return;
        var act = el.getAttribute('data-act');
        var day = dayByN(S.current) || allDays[0];
        U.msg = '';

        /* أي زرار نطق تاني بيوقف وضع السماع */
        if (P.on && (act === 'say' || act === 'sayall' || act === 'dlgall' || act === 'chatall' || act === 'mlgall' || act === 'say-stop')) pStop();

        if (act === 'listen-toggle') {
            if (P.qz) { pQuizEnd(); return; }
            if (!P.on) pStart(Number(el.getAttribute('data-d')) || day.n);
            else if (P.paused) pResume();
            else pPause();
            return;
        }
        if (act === 'listen-stop') { pStop(); return; }
        if (act === 'listen-rate') {
            var nr = Number(el.getAttribute('data-r')) || 1;
            P.rate = nr; saveListen();
            if (P.on && !P.paused && !P.qz) {
                P.tok++;
                try { window.speechSynthesis.cancel(); } catch (e) {}
                if (P.qi > 0) P.qi--;
                pNext();
            } else pPaint();
            return;
        }
        if (act === 'listen-loop') { P.loop = !P.loop; saveListen(); pPaint(); return; }
        if (act === 'lword') {
            U2.lw = el.getAttribute('data-w');
            var mb = document.getElementById('listen-mean');
            if (mb) { mb.hidden = false; mb.innerHTML = wordMeaning(U2.lw, el.getAttribute('data-l')); }
            return;
        }
        if (act === 'lq') {
            if (!P.qz) return;
            var lqi = Number(el.getAttribute('data-i')), lqo = Number(el.getAttribute('data-o'));
            if (P.qz.ans[lqi] != null) return;
            P.qz.ans[lqi] = lqo;
            pPaint();
            var lqAll = P.qz.qs.every(function (q, i) { return P.qz.ans[i] != null; });
            if (lqAll) setTimeout(function () { if (P.qz) pQuizEnd(); }, 4000);
            return;
        }
        if (act === 'lq-done') { pQuizEnd(); return; }

        if (act === 'start') {
            S.started[el.getAttribute('data-d')] = true; save('started'); rerender(); return;
        }
        if (act === 'step') {
            var k = el.getAttribute('data-k');
            S.done[k] = !S.done[k]; save('done');
            if (S.done[k]) {
                var t = todayStr();
                if (S.streak.last !== t) {
                    S.streak = { count: S.streak.last === dayOffset(-1) ? S.streak.count + 1 : 1, last: t };
                    save('streak');
                }
            }
            rerender(); return;
        }
        if (act === 'say') {
            var rr = el.getAttribute('data-r');
            speak(el.getAttribute('data-t'), rr ? Number(rr) : 0);
            return;
        }
        if (act === 'dlgall') {
            var dline = dayByN(Number(el.getAttribute('data-n'))) || day;
            var lines = [];
            dline.dialog.forEach(function (l) { lines.push(l.q); lines.push(l.a); });
            speakSeq(lines, Number(el.getAttribute('data-r') || 1));
            return;
        }
        if (act === 'sayall') {
            var ad = dayByN(Number(el.getAttribute('data-n'))) || day;
            speakList(ad.items.map(function (x) { return x.w; }), 1, 550);
            return;
        }
        if (act === 'say-stop') {
            try { window.speechSynthesis.cancel(); } catch (e) {}
            return;
        }
        if (act === 'words-done') { S.done[stepKey(Number(el.getAttribute('data-d')), 1)] = true; save('done'); rerender(); return; }
        if (act === 'rev-done') { S.done[stepKey(Number(el.getAttribute('data-d')), 2)] = true; save('done'); rerender(); return; }
        if (act === 'day-done') {
            var dn = Number(el.getAttribute('data-d'));
            [1, 2, 3, 4].forEach(function (b) { S.done[stepKey(dn, b)] = true; });
            save('done');
            U.justDone = dn;
            if (dn < allDays.length) {
                S.current = dn + 1; save('current');
                S.started[dn + 1] = true; save('started');
                if (P.on) pStart(dn + 1);
            }
            rerender(); return;
        }
        if (act === 'sendall') {
            var d4 = Number(el.getAttribute('data-d'));
            var txt4 = (S.alltext[d4] || '').trim();
            if (!txt4) { U.msg4 = 'اكتب حاجة الأول.'; rerender(); return; }
            S.outbox = (S.outbox || []).filter(function (o) { return !(o.day === d4 && o.text === txt4); });
            S.outbox.push({ day: d4, text: txt4, ts: Date.now(), status: 'pending' });
            save('outbox');
            sendAllText(d4, txt4);
            return;
        }
        if (act === 'resend') {
            var pd = (S.outbox || []).filter(function (o) { return o.status === 'pending'; })[0];
            if (!pd) { U.msg4 = 'مفيش حاجة مستنية.'; rerender(); return; }
            if (pd.kind === 'report') { sendDayReport(pd.day, pd.text); return; }
            sendAllText(pd.day, pd.text);
            return;
        }
        if (act === 'chat-reveal') {
            var cn = Number(el.getAttribute('data-n'));
            S.chat[cn] = Number(S.chat[cn] || 0) + 1;
            save('chat'); rerender(); return;
        }
        if (act === 'chat-reset') {
            var cn2 = Number(el.getAttribute('data-n'));
            S.chat[cn2] = 0; save('chat'); rerender(); return;
        }
        if (act === 'chatall') {
            var cn3 = Number(el.getAttribute('data-n')), cd = dayByN(cn3) || day;
            var clines = [];
            chatPairs(cd).forEach(function (p) { clines.push(p.q); clines.push(p.a); });
            speakSeq(clines, Number(el.getAttribute('data-r') || 1));
            return;
        }
        if (act === 'mile-done') {
            var mk2 = Number(el.getAttribute('data-k'));
            S.mile[mk2] = !S.mile[mk2]; save('mile'); rerender(); return;
        }
        if (act === 'mopt') {
            S.mileq[el.getAttribute('data-k')] = Number(el.getAttribute('data-o'));
            save('mileq'); rerender(); return;
        }
        if (act === 'mlgall') {
            var mk3 = Number(el.getAttribute('data-k')), mm = null;
            milestones().forEach(function (x) { if (x.k === mk3) mm = x; });
            if (mm) {
                var mlines = [];
                milePairs(mm).forEach(function (p) { mlines.push(p.q); mlines.push(p.a); });
                speakSeq(mlines, Number(el.getAttribute('data-r') || 1));
            }
            return;
        }
        if (act === 'dlg') {
            var i = el.getAttribute('data-i');
            U.dlg[i] = !U.dlg[i]; rerender(); return;
        }
        if (act === 'qopt') {
            var qk = el.getAttribute('data-k');
            var qo = Number(el.getAttribute('data-o'));
            S.quiz[qk] = qo;
            save('quiz');
            var qi = Number(String(qk).split('-')[1]);
            var qq = quizFor(day)[qi];
            if (qq && qq.w) { if (qo === qq.answer) markRight(qq.w); else markWrong(qq.w, day.n); }
            rerender(); return;
        }
        if (act === 'mist-ok' || act === 'mist-no') {
            var mw = el.getAttribute('data-w');
            if (act === 'mist-ok') markRight(mw); else markWrong(mw, Number(el.getAttribute('data-d')) || day.n);
            rerender(); return;
        }
        if (act === 'vid') {
            S.video[el.getAttribute('data-d')] = el.getAttribute('data-v');
            save('video'); rerender(); return;
        }
        if (act === 'day') {
            var dTarget = Number(el.getAttribute('data-d'));
            if (!dayOpen(dTarget)) { U.msg = 'الجزء ده لسه مقفول. خلص أيام الجزء اللي قبله الأول.'; rerender(); return; }
            S.current = dTarget; save('current');
            U.dlg = {}; U.oldReveal = false; U.mixReveal = {};
            if (P.on) pStart(S.current);
            if (location.hash && location.hash !== '#/' && location.hash !== '') location.hash = '#/';
            rerender(); return;
        }
        if (act === 'rev-reveal') { U.revReveal = true; rerender(); return; }
        if (act === 'rev-grade') {
            var pool = [];
            allDays.forEach(function (d) {
                var any = [1, 2, 3, 4].some(function (b) { return S.done[stepKey(d.n, b)]; });
                if (any) d.items.forEach(function (it) { pool.push({ day: d.n, it: it }); });
            });
            var t2 = todayStr();
            var due = pool.filter(function (x) {
                var r = S.review[x.day + ':' + x.it.w];
                return !r || r.due <= t2;
            });
            var card = due[0];
            if (card) {
                var key = card.day + ':' + card.it.w;
                var cur = S.review[key] ? S.review[key].box : 0;
                var ok = el.getAttribute('data-ok') === '1';
                var box = ok ? Math.min(cur + 1, INTERVALS.length - 1) : 0;
                S.review[key] = { box: box, due: dayOffset(INTERVALS[box]), seen: (S.review[key] ? S.review[key].seen : 0) + 1 };
                save('review');
            }
            U.revReveal = false; rerender(); return;
        }
        if (act === 'old-reveal') { U.oldReveal = true; rerender(); return; }
        if (act === 'old-mark') {
            var k2 = el.getAttribute('data-k');
            var r2 = S.recall[k2] || { written: '', mark: '' };
            r2.mark = el.getAttribute('data-m');
            S.recall[k2] = r2; save('recall'); rerender(); return;
        }
        if (act === 'mix-reveal') { U.mixReveal[el.getAttribute('data-i')] = true; rerender(); return; }
        if (act === 'mix-mark') {
            var k3 = el.getAttribute('data-k');
            var r3 = S.mix[k3] || { written: '', mark: '' };
            r3.mark = el.getAttribute('data-m');
            S.mix[k3] = r3; save('mix'); rerender(); return;
        }
        if (act === 'open') {
            location.hash = el.getAttribute('data-to');
            return;
        }
        if (act === 'check') {
            var ck = el.getAttribute('data-k');
            var inp = document.querySelector('input.ans[data-k="' + ck + '"]');
            var val = inp ? inp.value : '';
            var parts = ck.split('|');
            var dir = parts[0], idx = Number(parts[1]), part = parts[2];
            var d0 = dayByN(S.current) || allDays[0];
            var pairs0 = pairItems(d0);
            var pair = pairs0[idx] || pairs0[0];
            var target = part === 'q' ? pair.q : pair.a;
            var arTarget = part === 'q' ? pair.qAr : pair.aAr;
            var good = dir === 'ar2en' ? enOk(val, target) : arOk(val, arTarget);
            var store = isSpeakMode() ? S.speak : S.write;
            store[ck] = { text: val, ok: good, tried: true, said: (store[ck] || {}).said || false };
            save(isSpeakMode() ? 'speak' : 'write');
            var allRows = practiceRows(d0);
            var allOk = allRows.every(function (r) { var x = store[rowKey(r)]; return x && x.ok; });
            if (allOk) {
                var stepNo = isSpeakMode() ? 2 : 3;
                if (!S.done[stepKey(d0.n, stepNo)]) { S.done[stepKey(d0.n, stepNo)] = true; save('done'); }
            }
            rerender();
            return;
        }
        if (act === 'goto-listen') {
            var lc = document.getElementById('listen-card');
            if (lc && lc.scrollIntoView) lc.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
        }
        if (act === 'read-ar') {
            var rn = (dayByN(S.current) || allDays[0]).n;
            S.read[rn] = S.read[rn] || {};
            S.read[rn].ar = !S.read[rn].ar;
            save('read'); rerender(); return;
        }
        if (act === 'read-opt') {
            var rn2 = Number(el.getAttribute('data-n')), ro = Number(el.getAttribute('data-o'));
            S.read[rn2] = S.read[rn2] || {};
            if (S.read[rn2].ans == null) { S.read[rn2].ans = ro; save('read'); }
            rerender(); return;
        }
        if (act === 'mic') {
            srListen(el.getAttribute('data-k'), el.getAttribute('data-t'));
            return;
        }
        if (act === 'said') {
            var sk = el.getAttribute('data-k');
            var st2 = isSpeakMode() ? S.speak : S.write;
            var cur2 = st2[sk] || { text: '', ok: false, tried: true };
            cur2.said = !cur2.said;
            st2[sk] = cur2;
            save(isSpeakMode() ? 'speak' : 'write');
            rerender();
            return;
        }
        if (act === 'drill-peek') {
            var di = Number(el.getAttribute('data-i'));
            U.drillPeek = U.drillPeek === di ? -1 : di;
            rerender(); return;
        }
        if (act === 'drill-mark') {
            var dr = drillToday();
            if (!dr.queue.length) return;
            var mk = dr.queue[0];
            var mp = mk.split('|');
            dr.marks[mk] = el.getAttribute('data-m');
            var rk = mp[0] + ':' + mp[1];
            var prev = S.review[rk] ? S.review[rk].box : 0;
            var nbox = dr.marks[mk] === 'ok' ? Math.min(prev + 1, INTERVALS.length - 1) : 0;
            S.review[rk] = { box: nbox, due: dayOffset(INTERVALS[nbox]), seen: (S.review[rk] ? S.review[rk].seen : 0) + 1 };
            save('review'); save('drill');
            U.drillPeek = -1;
            rerender();
            var nd = drillToday();
            if (nd.queue.length) speak(nd.queue[0].split('|')[1]);
            return;
        }
        if (act === 'drill-more') {
            var dm = drillToday();
            dm.limit = dm.limit + DRILL_STEP;
            save('drill');
            rerender();
            if (dm.queue.length) speak(dm.queue[0].split('|')[1]);
            return;
        }
        if (act === 'drill-reset') {
            S.drill = { date: todayStr(), marks: {}, limit: DRILL_LIMIT };
            save('drill'); U.drillPeek = -1; rerender(); return;
        }
        if (act === 'recap-done') {
            S.recap[el.getAttribute('data-d')] = true; save('recap'); rerender(); return;
        }
        if (act === 'day-send') {
            var sn = Number(el.getAttribute('data-d')) || day.n;
            var rpt = dayReport(sn);
            var already = [1, 2, 3, 4].every(function (b) { return S.done[stepKey(sn, b)]; });
            if (!already) {
                [1, 2, 3, 4].forEach(function (b) { S.done[stepKey(sn, b)] = true; });
                save('done');
                U.justDone = sn;
                if (sn === S.current && sn < allDays.length) {
                    S.current = sn + 1; save('current');
                    S.started[sn + 1] = true; save('started');
                }
            }
            sendDayReport(sn, rpt);
            return;
        }
        if (act === 'copy') {
            var cn = Number(el.getAttribute('data-d')) || day.n;
            var text = dayReport(cn);
            copyText(text).then(function () { U.msg = 'اتنسخ. الصقه في الواتساب.'; rerender(); },
                function () { U.msg = 'مش عارف أنسخ لوحده. اضغط مطوّل على التقرير وانسخه.'; rerender(); });
            return;
        }
        if (act === 'send') {
            var text2 = reportText(day);
            if (navigator.share) {
                navigator.share({ title: 'تقدمي في إنجليزي', text: text2 }).then(function () {
                    U.msg = 'اتبعت.'; rerender();
                }, function () { U.msg = ''; rerender(); });
            } else {
                copyText(text2).then(function () { U.msg = 'اتنسخ. الصقه في الواتساب.'; rerender(); },
                    function () { U.msg = 'مش عارف أنسخ لوحده. اضغط مطوّل على التقرير وانسخه.'; rerender(); });
            }
            return;
        }
    });

    /* ابعت اللي كتبه: بيتحفظ الأول على الموبايل، وبعدين بيتبعت */
    function allTextMsg(n, txt) { return 'اليوم ' + n + ' — كل اللي كتبته:\n' + txt; }
    function sendAllText(n, txt) {
        var payload = allTextMsg(n, txt);
        function markSent() {
            (S.outbox || []).forEach(function (o) { if (o.day === n && o.text === txt) o.status = 'sent'; });
            save('outbox');
            U.msg4 = 'اتبعت، هتلاقي التصحيح على واتساب.';
            rerender();
        }
        function keepIt() {
            U.msg4 = 'الكلام محفوظ على الموبايل. دوس "ابعت المحفوظ" أول ما النت يرجع.';
            rerender();
        }
        if (navigator.onLine === false) { keepIt(); return; }
        if (navigator.share) {
            navigator.share({ title: 'اليوم ' + n, text: payload }).then(markSent, keepIt);
        } else {
            copyText(payload).then(markSent, keepIt);
        }
    }

    function sendDayReport(n, payload) {
        S.outbox = (S.outbox || []).filter(function (o) { return !(o.kind === 'report' && o.day === n); });
        S.outbox.push({ day: n, text: payload, kind: 'report', ts: Date.now(), status: 'pending' });
        save('outbox');
        function done() {
            (S.outbox || []).forEach(function (o) { if (o.kind === 'report' && o.day === n) o.status = 'sent'; });
            save('outbox');
            U.msg = 'اتبعت. هتلاقيه في واتساب، والتصحيح هيجيلك هناك.';
            rerender();
        }
        function keep() {
            U.msg = 'التقرير محفوظ على الموبايل. دوس "ابعت المحفوظ" أول ما تقدر.';
            rerender();
        }
        if (navigator.onLine === false) { keep(); return; }
        if (navigator.share) {
            navigator.share({ title: 'اليوم ' + n, text: payload }).then(done, keep);
        } else {
            copyText(payload).then(done, keep);
        }
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
        return new Promise(function (res, rej) {
            try {
                var ta = document.createElement('textarea');
                ta.value = text; document.body.appendChild(ta); ta.select();
                document.execCommand('copy'); document.body.removeChild(ta); res();
            } catch (e) { rej(e); }
        });
    }

    document.addEventListener('input', function (e) {
        var el = e.target;
        if (!el || !el.getAttribute) return;
        if (el.classList && el.classList.contains('ans')) {
            var ak = el.getAttribute('data-k');
            var stx = isSpeakMode() ? S.speak : S.write;
            var curx = stx[ak] || { ok: false, tried: false };
            curx.text = el.value;
            stx[ak] = curx;
            save(isSpeakMode() ? 'speak' : 'write');
            return;
        }
        var w = el.getAttribute('data-w');
        if (!w) return;
        if (w === 'notes') { S.notes[el.getAttribute('data-d')] = el.value; save('notes'); }
        else if (w === 'alltext') { S.alltext[el.getAttribute('data-d')] = el.value; save('alltext'); }
        else if (w === 'recall') {
            var k = el.getAttribute('data-k');
            S.recall[k] = { written: el.value, mark: (S.recall[k] || {}).mark || '' };
            save('recall');
            var btn = document.querySelector('[data-act="old-reveal"]');
            if (btn) btn.disabled = !el.value.trim();
        } else if (w === 'mix') {
            var k2 = el.getAttribute('data-k');
            S.mix[k2] = { written: el.value, mark: (S.mix[k2] || {}).mark || '' };
            save('mix');
        }
    });

    window.addEventListener('pagehide', function () { pWake(false); });
    document.addEventListener('visibilitychange', function () {
        if (!document.hidden && P.on && !P.paused) {
            pWake(true);
            try { window.speechSynthesis.resume(); } catch (e) {}
        }
    });
    window.addEventListener('hashchange', function () { if (!P.on) { try { window.speechSynthesis.cancel(); } catch (e) {} } U.msg = ''; U.msg4 = ''; U.justDone = -1; render(); });
    window.addEventListener('online', function () { rerender(); });

    /* تثبيت */
    var deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault(); deferredPrompt = e;
        var b = document.getElementById('install');
        if (b) { b.hidden = false; b.onclick = function () { deferredPrompt.prompt(); deferredPrompt = null; b.hidden = true; }; }
    });

    if ('serviceWorker' in navigator) {
        /* لو فيه نسخة جديدة من السيرفس وركر، بنعمل ريلود مرة واحدة عشان يبقى على أحدث نسخة */
        var hadSW = !!navigator.serviceWorker.controller;
        navigator.serviceWorker.addEventListener('controllerchange', function () {
            if (hadSW && !window.__swReloaded) { window.__swReloaded = 1; location.reload(); }
        });
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {});
        });
    }

    render();
})();
