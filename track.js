// ===== PRIVATE TRACKER: only YOU get the report by email =====
// 1. Go to https://web3forms.com and type YOUR email. They send you an Access Key.
// 2. Paste the key between the quotes below. Empty = tracking is OFF.
const TRACK_KEY = "d791dfaf-8e9d-4161-9dcd-402f5260de21";
const LOOKUP_CITY = true;   // true = also find her approximate city (uses ipapi.co)
// =============================================================

(function () {
    // Open your site as  .../foryou/?me  to look around WITHOUT sending reports to yourself
    if (!TRACK_KEY || location.search.indexOf("me") !== -1) return;

    const startTime = Date.now();
    const log = [];                 // everything she does, in order
    const seen = {};                // sections she reached
    const opened = {};              // gifts she opened
    let city = "unknown";
    let answer = "no answer yet";
    let noClicks = 0, lines = 0, maxScroll = 0;
    let reportsSent = 0, lastLogSize = 0;

    function secs() { return Math.round((Date.now() - startTime) / 1000); }
    function add(text) { log.push(secs() + "s   " + text); }

    // ---- send an email to you ----
    function send(subject, text) {
        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
                access_key: TRACK_KEY,
                subject: subject,
                from_name: "My Little World",
                message: text
            }),
            keepalive: true
        }).catch(function () {});
    }

    // ---- who / where ----
    function who() {
        const phone = /Mobi|Android|iPhone/i.test(navigator.userAgent);
        return "Place: " + city +
            "\nTime zone: " + Intl.DateTimeFormat().resolvedOptions().timeZone +
            "\nHer local time: " + new Date().toLocaleString() +
            "\nDevice: " + (phone ? "Phone" : "Computer") + " (" + window.innerWidth + "x" + window.innerHeight + ")" +
            "\nLanguage: " + navigator.language;
    }

    // ---- the full report ----
    function summary() {
        const ticked = Array.from(document.querySelectorAll(".todo.picked h3"))
            .map(function (h) { return h.innerText; }).join(", ") || "nothing ticked";

        return "WHO / WHERE\n" + who() +
            "\n\nANSWER: " + answer +
            "\nNO clicked: " + noClicks + " times" +
            "\nTime on site: " + secs() + " seconds" +
            "\nScrolled: " + maxScroll + "% of the page" +
            "\nGifts opened: " + Object.keys(opened).length +
            "\nPickup lines read: " + lines +
            "\nTicked list: " + ticked +
            "\n\nWHAT SHE DID (in order):\n" + log.join("\n");
    }

    // last report, when she leaves the page or switches away
    function finalReport() {
        if (reportsSent >= 3 || log.length === lastLogSize) return;
        reportsSent++;
        lastLogSize = log.length;
        send("📋 Final report: your little website", summary());
    }

    document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "hidden") finalReport();
    });
    window.addEventListener("pagehide", finalReport);

    // ---- approximate city ----
    if (LOOKUP_CITY) {
        fetch("https://ipapi.co/json/")
            .then(function (r) { return r.json(); })
            .then(function (d) {
                city = [d.city, d.region, d.country_name].filter(Boolean).join(", ") || "unknown";
            })
            .catch(function () {});
    }

    // ---- 1) someone opened the site ----
    setTimeout(function () {
        send("👀 Someone opened your little website", who());
    }, 3000);

    // ---- 2) which parts she reached ----
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const box = entry.target;
            const head = box.querySelector("h2, h1");
            const name = (head ? head.innerText.split("\n")[0] : "Top").slice(0, 40);
            if (!seen[name]) {
                seen[name] = true;
                add("Reached: " + name);
            }
        });
    }, { threshold: 0.4 });

    document.querySelectorAll("section").forEach(function (s) { observer.observe(s); });

    window.addEventListener("scroll", function () {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const now = Math.round(window.scrollY / max * 100);
        if (now > maxScroll) maxScroll = now;
    });

    // ---- 3) what she clicks ----
    document.addEventListener("click", function (e) {
        const t = e.target;

        if (t.closest("#envelope")) {
            add("Opened the envelope 💌");
        } else if (t.closest("#nextLine")) {
            lines++;
            add("Pickup line button (#" + lines + ")");
        } else if (t.closest(".gift")) {
            const gift = t.closest(".gift");
            const msg = gift.querySelector(".msg").innerText;
            if (!opened[msg]) {
                opened[msg] = true;
                add("Opened gift: " + msg);
            }
        } else if (t.closest(".todo")) {
            const card = t.closest(".todo");
            const title = card.querySelector("h3").innerText;
            add((card.classList.contains("picked") ? "Ticked: " : "Unticked: ") + title);
        } else if (t.closest("#sendList")) {
            add("Tapped 'Send my list' 💌");
        } else if (t.closest("#waLink")) {
            add("Tapped the WhatsApp button 💬");
        } else if (t.closest("#noBtn")) {
            noClicks++;
            add("Clicked NO (" + noClicks + ")");
        } else if (t.closest("#yesBtn")) {
            answer = "YES 💖";
            add("Clicked YES 💖");
            setTimeout(function () {
                lastLogSize = log.length;
                send("💖 SHE SAID YES!", summary());
            }, 400);
        }
    });

    // ---- small honest note in the footer ----
    const footer = document.querySelector("footer");
    if (footer) {
        const note = document.createElement("p");
        note.innerText = "💌 This page quietly tells me your answer and what you opened.";
        note.style.opacity = ".7";
        footer.appendChild(note);
    }
})();
