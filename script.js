// ===== EDIT THESE 2 LINES =====
const HER_NAME = "Beautiful";      // her name or nickname
const MY_WHATSAPP = "";            // e.g. "9779812345678" (country code + number). Empty = no button
// ==============================

const pickupLines = [
    "Are you a magician? Because whenever I look at you, everyone else disappears. ✨",
    "Do you have a map? I keep getting lost in your smile. 🗺️",
    "Is your name Wi-Fi? Because I'm feeling a strong connection. 📶",
    "Are you a camera? Because every time I look at you, I smile. 📸",
    "You're the only outlier I never want to remove. 📊",
    "Are you a charger? Because I'm lost without you. 🔋",
    "Do you believe in love at first sight, or should I walk past again? 😄",
    "You must be a star, because you light up my whole day. 🌟",
    "Are you a parking ticket? Because you've got FINE written all over you. 😂",
    "If you were a momo, I would never share you. 🥟",
    "Is your name Google? Because you have everything I'm searching for. 🔍",
    "I never say no to you. Except to the NO button. 🙈"
];

const body = document.body;
const hero = document.querySelector(".hero");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const funnyText = document.getElementById("funnyText");
const cryFace = document.getElementById("cryFace");
let noClicks = 0;

// Put her name everywhere
document.querySelectorAll(".herName").forEach(function (el) {
    el.innerText = HER_NAME;
});

// ---------- INTRO ----------
document.getElementById("envelope").addEventListener("click", function () {
    document.getElementById("intro").classList.add("gone");
    body.classList.remove("locked");
    hero.classList.add("go");

    setTimeout(function () {
        typeWriter("typed", "Hey " + HER_NAME + ", I made this little corner of the internet just to put a smile on your face.");
    }, 1500);

    for (let i = 0; i < 25; i++) {
        setTimeout(createHeart, i * 80);
    }
});

function typeWriter(id, text) {
    const el = document.getElementById(id);
    let i = 0;
    const timer = setInterval(function () {
        i++;
        el.textContent = text.slice(0, i);
        if (i >= text.length) clearInterval(timer);
    }, 45);
}

// ---------- SCROLL REVEAL ----------
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("show");
    });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(function (el) {
    observer.observe(el);
});

// Poem: each verse appears one after another
document.querySelectorAll(".pl").forEach(function (p, i) {
    p.style.transitionDelay = (i * 0.8) + "s";
});

// ---------- SCROLL PROGRESS BAR ----------
window.addEventListener("scroll", function () {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById("progress").style.width = (window.scrollY / max * 100) + "%";
});

// ---------- TIME SPENT HERE (no date needed) ----------
let seconds = 0;
let clicks = 0;

setInterval(function () {
    seconds++;
    document.getElementById("mins").innerText = Math.floor(seconds / 60);
    document.getElementById("secs").innerText = seconds % 60;
}, 1000);

// ---------- OUR LIST (she ticks, then sends it to you) ----------
// Add or remove ideas here. Photo for idea number 1 = images/1.jpg, number 2 = images/2.jpg ...
const bucketItems = [
    { emoji: "🥾", title: "Go on a trek together", fallback: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800" },
    { emoji: "🍻", title: "Drinks and long talks till late" },
    { emoji: "🎬", title: "Watch a movie together" },
    { emoji: "🌅", title: "Watch a sunset together", fallback: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800" },
    { emoji: "🥟", title: "Momo and chatpate date" },
    { emoji: "🏍️", title: "A long bike ride" },
    { emoji: "☕", title: "Coffee in a small cafe" },
    { emoji: "🌸", title: "Flowers for you", fallback: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800" },
    { emoji: "📸", title: "Take lots of photos together" },
    { emoji: "🍳", title: "Cook one meal together" },
    { emoji: "🎤", title: "Sing badly together" },
    { emoji: "🌙", title: "Walk under the stars" }
];

const bucketBox = document.getElementById("bucket");
const bucketText = document.getElementById("bucketText");
const sendBtn = document.getElementById("sendList");

// Make one card for each idea
bucketItems.forEach(function (item, i) {
    const card = document.createElement("div");
    card.className = "todo";

    let backup = "";
    if (item.fallback) backup = ' data-fallback="' + item.fallback + '"';

    card.innerHTML =
        '<div class="todo-img">' +
        '<img src="images/' + (i + 1) + '.jpg" alt="' + item.title + '"' + backup + '>' +
        '<span class="ph">' + item.emoji + '</span><span class="tick">✓</span></div>' +
        '<h3>' + item.title + ' ' + item.emoji + '</h3>' +
        '<p>Tap to tick if you want this too</p>';

    bucketBox.appendChild(card);
});

// If a photo is missing, try the backup photo, then show an emoji
function imgFailed(img) {
    if (img.dataset.fallback && !img.dataset.tried) {
        img.dataset.tried = "1";
        img.src = img.dataset.fallback;
    } else {
        img.closest(".todo").classList.add("noimg");
    }
}

document.querySelectorAll(".todo img").forEach(function (img) {
    img.addEventListener("error", function () { imgFailed(img); });
    if (img.complete && img.naturalWidth === 0) imgFailed(img);
});

// Tick / untick a card
document.querySelectorAll(".todo").forEach(function (card) {
    card.addEventListener("click", function () {
        card.classList.toggle("picked");
        const picked = card.classList.contains("picked");

        card.querySelector("p").innerText =
            picked ? "I want this too 💕" : "Tap to tick if you want this too";

        if (picked) {
            for (let i = 0; i < 8; i++) createHeart();
        }
        updateBucket();
    });
});

// Update the message and the WhatsApp button
function updateBucket() {
    const picked = document.querySelectorAll(".todo.picked");
    const n = picked.length;

    if (n === 0) {
        bucketText.innerText = "Tap the ones you'd love to do with me 👆";
        sendBtn.classList.add("hidden");
        return;
    }

    if (n === bucketItems.length) {
        bucketText.innerText = "ALL of them? Then I'm booking everything 😍";
    } else {
        bucketText.innerText = "You picked " + n + " 💕 I'm already planning!";
    }

    let message = "I ticked these on your little website 💕\n";
    picked.forEach(function (card) {
        message += "✅ " + card.querySelector("h3").innerText + "\n";
    });

    sendBtn.href = "https://wa.me/" + MY_WHATSAPP + "?text=" + encodeURIComponent(message);
    sendBtn.classList.remove("hidden");
}

// ---------- PICKUP LINES ----------
let lineNo = -1;
const lineText = document.getElementById("lineText");

document.getElementById("nextLine").addEventListener("click", function () {
    lineNo = (lineNo + 1) % pickupLines.length;
    lineText.style.opacity = 0;
    setTimeout(function () {
        lineText.innerText = pickupLines[lineNo];
        lineText.style.opacity = 1;
    }, 300);
});

// ---------- SURPRISE GIFTS ----------
document.querySelectorAll(".gift").forEach(function (gift) {
    gift.addEventListener("click", function () {
        gift.classList.add("open");
        for (let i = 0; i < 12; i++) createHeart();
    });
});

// ---------- SPARKLE ON EVERY CLICK ----------
document.addEventListener("click", function (e) {
    clicks++;
    document.getElementById("clicks").innerText = clicks;
    const p = document.createElement("div");
    p.className = "pop";
    p.innerText = "💗";
    p.style.left = e.clientX + "px";
    p.style.top = e.clientY + "px";
    body.appendChild(p);
    setTimeout(function () { p.remove(); }, 1000);
});

// ---------- YES BUTTON ----------
yesBtn.addEventListener("click", function () {
    result.classList.remove("hidden");
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    funnyText.style.display = "none";
    cryFace.style.display = "none";

    for (let i = 0; i < 60; i++) {
        setTimeout(createHeart, i * 40);
    }

    if (MY_WHATSAPP) {
        const link = document.getElementById("waLink");
        link.href = "https://wa.me/" + MY_WHATSAPP + "?text=" +
            encodeURIComponent("YES! 💖 I loved your little website 🥹");
        link.classList.remove("hidden");
    }

    result.scrollIntoView({ behavior: "smooth", block: "center" });
});

// ---------- NO BUTTON (clickable, but it makes me cry 😭) ----------
const faces = ["🥺", "😢", "😭", "😭", "😭😭", "😵"];

const noMessages = [
    "Please please 🥺 are you sure?",
    "Look, I'm crying now 😢 you did this!",
    "😭 My heart is broken... and so is my WiFi 📶",
    "I'll buy you momo 🥟 just say YES! Pleaseee",
    "I will tell everyone you made me cry 😭📣",
    "NO button fainted 😵 Only YES is left now 😂"
];

noBtn.addEventListener("click", function () {
    noClicks++;
    const step = Math.min(noClicks, noMessages.length) - 1;

    cryFace.innerText = faces[step];
    funnyText.innerText = noMessages[step];

    // YES gets bigger, NO gets smaller
    yesBtn.style.fontSize = Math.min(42, 16 + noClicks * 5) + "px";
    noBtn.style.transform = "scale(" + Math.max(0.5, 1 - noClicks * 0.1) + ")";

    // shake the buttons and rain tears
    const box = document.querySelector(".proposal-buttons");
    box.classList.remove("shake");
    void box.offsetWidth;
    box.classList.add("shake");
    for (let i = 0; i < 15; i++) {
        setTimeout(createTear, i * 90);
    }

    // after the last message, NO is gone
    if (noClicks >= noMessages.length) {
        noBtn.style.display = "none";
    }
});

// ---------- FLOATING HEARTS ----------
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";

    const symbols = ["❤️", "💕", "💗", "🌸", "💖"];
    heart.innerText = symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(function () { heart.remove(); }, 7000);
}

setInterval(createHeart, 700);

// ---------- FALLING TEARS ----------
function createTear() {
    const tear = document.createElement("div");
    tear.className = "tear";

    const symbols = ["😭", "💧", "😢"];
    tear.innerText = symbols[Math.floor(Math.random() * symbols.length)];

    tear.style.left = Math.random() * 100 + "vw";
    tear.style.fontSize = (18 + Math.random() * 20) + "px";
    tear.style.animationDuration = (2 + Math.random() * 2) + "s";

    document.getElementById("hearts").appendChild(tear);

    setTimeout(function () { tear.remove(); }, 4500);
}
