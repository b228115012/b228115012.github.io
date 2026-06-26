const translations = {
  zh: {
    brand: "張閔媛",
    navAbout: "關於",
    navLife: "生活",
    navContact: "聯絡",
    eyebrow: "個人電子名片 / Virtual Profile",
    heroTitleA: "你好，我是",
    name: "張閔媛",
    heroText: "台北醫學大學口腔衛生學系學生，喜歡在音樂、遊戲與小說之間收集靈感，也正在探索健康教育與數位內容的交會點。",
    contactMe: "聯絡我",
    readMore: "看更多",
    statAge: "歲 / 虛構年齡",
    statInterests: "主要興趣",
    statPlaylist: "首歌單收藏",
    tagMusic: "聽音樂",
    tagGames: "打遊戲",
    tagNovels: "讀小說",
    aboutEyebrow: "ABOUT",
    aboutTitle: "關於我",
    aboutIntro: "這是一份以假資料建立的電子名片範例，呈現一位活潑、細心且對口腔健康推廣有興趣的學生形象。",
    schoolLabel: "學歷",
    schoolTitle: "台北醫學大學 口腔衛生學系",
    schoolText: "對預防醫學、衛教溝通與臨床照護流程特別感興趣，喜歡把複雜資訊整理成容易理解的小圖卡與短文。",
    personalityLabel: "個性",
    personalityTitle: "安靜觀察，快速行動",
    personalityText: "朋友眼中的她擅長傾聽，也很會在團隊報告的最後一晚把版面救回來。",
    timeA: "加入系學會活動組，協助設計校園衛教小活動。",
    timeB: "完成「青少年口腔保健」迷你專題，負責問卷與視覺整理。",
    timeC: "規劃以遊戲化方式介紹潔牙習慣的互動內容。",
    lifeEyebrow: "LIFE SIGNALS",
    lifeTitle: "興趣與日常靈感",
    musicTitle: "聽音樂",
    musicText: "偏好城市流行、Lo-fi 與節奏鮮明的遊戲原聲帶，通勤時會整理心情歌單。",
    gameTitle: "打遊戲",
    gameText: "喜歡解謎、RPG 與合作型遊戲，覺得好的遊戲介面和衛教設計一樣需要清楚回饋。",
    novelTitle: "讀小說",
    novelText: "常讀奇幻、推理與校園故事，最喜歡角色在壓力中慢慢變勇敢的情節。",
    contactEyebrow: "CONTACT",
    contactTitle: "聯絡我",
    contactText: "以下皆為展示用假資料，可替換成真實社群與信箱。",
    footerText: "© 2026 張閔媛。此網站內容為虛構展示資料。"
  },
  en: {
    brand: "Min-Yuan Chang",
    navAbout: "About",
    navLife: "Life",
    navContact: "Contact",
    eyebrow: "Digital Name Card / Virtual Profile",
    heroTitleA: "Hi, I am",
    name: "Min-Yuan Chang",
    heroText: "A fictional Oral Hygiene student at Taipei Medical University who gathers inspiration from music, games, and novels while exploring the overlap between health education and digital content.",
    contactMe: "Contact Me",
    readMore: "Explore",
    statAge: "fictional age",
    statInterests: "core interests",
    statPlaylist: "playlist saves",
    tagMusic: "Music",
    tagGames: "Gaming",
    tagNovels: "Novels",
    aboutEyebrow: "ABOUT",
    aboutTitle: "About Me",
    aboutIntro: "This sample digital card uses fictional data to present a careful, curious student interested in oral health promotion.",
    schoolLabel: "Education",
    schoolTitle: "Taipei Medical University, Oral Hygiene",
    schoolText: "She is especially interested in preventive medicine, health communication, and clinical care workflows, and enjoys turning complex ideas into clear visual notes.",
    personalityLabel: "Personality",
    personalityTitle: "Quiet Observer, Fast Mover",
    personalityText: "Friends say she listens well and somehow rescues presentation layouts on the final night before a group report.",
    timeA: "Joined the department activity team and helped design small campus health education events.",
    timeB: "Completed a mini project on teen oral care, handling surveys and visual organization.",
    timeC: "Planned interactive content that introduces toothbrushing habits through game-like feedback.",
    lifeEyebrow: "LIFE SIGNALS",
    lifeTitle: "Interests and Daily Sparks",
    musicTitle: "Music",
    musicText: "She likes city pop, lo-fi, and punchy game soundtracks, and builds mood playlists during commutes.",
    gameTitle: "Gaming",
    gameText: "She enjoys puzzle, RPG, and co-op games, and believes great game UI and health education both need clear feedback.",
    novelTitle: "Novels",
    novelText: "She often reads fantasy, mystery, and campus stories, especially plots where characters slowly become braver under pressure.",
    contactEyebrow: "CONTACT",
    contactTitle: "Contact",
    contactText: "All information below is fictional demo content and can be replaced with real links.",
    footerText: "© 2026 Min-Yuan Chang. This website uses fictional demo content."
  }
};

let currentLang = "zh";
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
  document.body.classList.add("dark");
  document.getElementById("themeIcon").textContent = "☼";
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[lang][key];
  });
  document.getElementById("langLabel").textContent = lang === "zh" ? "EN" : "中";

  if (window.gsap) {
    gsap.fromTo("[data-i18n]", { y: 8, opacity: 0.55 }, {
      y: 0,
      opacity: 1,
      duration: 0.35,
      stagger: 0.008,
      ease: "power2.out"
    });
  }
}

document.getElementById("langToggle").addEventListener("click", () => {
  applyLanguage(currentLang === "zh" ? "en" : "zh");
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  document.getElementById("themeIcon").textContent = isDark ? "☼" : "☾";

  if (window.gsap) {
    gsap.fromTo("body", { scale: 0.996 }, { scale: 1, duration: 0.35, ease: "power2.out" });
  }
});

function initGsapAnimations() {
  if (!window.gsap) {
    document.querySelectorAll(".reveal").forEach((element) => {
      element.style.opacity = "1";
    });
    return;
  }

  gsap.fromTo(".reveal", {
    y: 38,
    opacity: 0,
    filter: "blur(12px)"
  }, {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    duration: 0.9,
    stagger: 0.08,
    ease: "power3.out"
  });

  gsap.to(".avatar-card", {
    y: -16,
    rotate: 1.4,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".music-note", {
    y: -18,
    x: 8,
    rotate: 8,
    duration: 1.6,
    stagger: 0.25,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".interest-card", {
    y: -10,
    duration: 2.2,
    stagger: 0.18,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  document.querySelectorAll(".counter").forEach((counter) => {
    const target = Number(counter.dataset.target);
    gsap.to(counter, {
      textContent: target,
      duration: 1.6,
      ease: "power2.out",
      snap: { textContent: 1 },
      delay: 0.35
    });
  });
}

document.querySelectorAll(".tilt-card, .interest-card").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".magnetic").forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
    item.style.transform = `translate(${x}px, ${y}px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

window.addEventListener("pointermove", (event) => {
  document.documentElement.style.setProperty("--x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--y", `${event.clientY}px`);
});

const canvas = document.getElementById("sparkCanvas");
const context = canvas.getContext("2d");
let sparks = [];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  sparks = Array.from({ length: Math.min(90, Math.floor(window.innerWidth / 16)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    size: Math.random() * 2.4 + 0.8,
    hue: [176, 355, 42][Math.floor(Math.random() * 3)]
  }));
}

function drawSparks() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  sparks.forEach((spark, index) => {
    spark.x += spark.vx;
    spark.y += spark.vy;

    if (spark.x < -20) spark.x = window.innerWidth + 20;
    if (spark.x > window.innerWidth + 20) spark.x = -20;
    if (spark.y < -20) spark.y = window.innerHeight + 20;
    if (spark.y > window.innerHeight + 20) spark.y = -20;

    context.beginPath();
    context.fillStyle = `hsla(${spark.hue}, 78%, 58%, 0.48)`;
    context.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
    context.fill();

    for (let j = index + 1; j < sparks.length; j += 1) {
      const other = sparks[j];
      const distance = Math.hypot(spark.x - other.x, spark.y - other.y);
      if (distance < 118) {
        context.beginPath();
        context.strokeStyle = `rgba(120, 130, 150, ${0.16 * (1 - distance / 118)})`;
        context.lineWidth = 1;
        context.moveTo(spark.x, spark.y);
        context.lineTo(other.x, other.y);
        context.stroke();
      }
    }
  });

  requestAnimationFrame(drawSparks);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("load", () => {
  initGsapAnimations();
  resizeCanvas();
  drawSparks();
});
