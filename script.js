/* ==========================================================================
   SINH NHẬT BÉ NẤM — JAVASCRIPT (Vanilla JS, không cần framework)
   Mọi thông tin cá nhân, lời chúc, bức thư và kỷ niệm đều gom ở ngay đầu file!
   ========================================================================== */

/**
 * --------------------------------------------------------------------------
 * 1. CẤU HÌNH DỄ CHỈNH SỬA (CONFIG)
 *    Chỉ cần sửa nội dung trong object này là toàn bộ trang web tự cập nhật.
 * --------------------------------------------------------------------------
 */
const CONFIG = {
  // Biệt danh của người yêu
  recipientNickname: "Bé Nấm",

  // Ngày sinh nhật: 19/12/2004
  birthDate: {
    day: 19,
    month: 12,
    year: 2004
  },

  // Ngày bắt đầu yêu nhau: 01/05/2024 (giờ địa phương)
  loveStartDate: "2024-05-01T00:00:00",

  // Tên người gửi ở cuối bức thư
  senderName: "Người thương của Bé Nấm",

  // Lời chúc mở đầu ở Hero
  heroGreeting:
    "Cảm ơn em đã xuất hiện như một cây nấm nhỏ đáng yêu nhất, làm khu vườn bình dị của tụi mình lúc nào cũng ngập tràn tiếng cười và sắc màu ấm áp.",

  // Lời chúc khi đúng ngày sinh nhật 19/12
  birthdayTodayMessage:
    "Chúc mừng sinh nhật Bé Nấm! Hôm nay là ngày thật đặc biệt của cô gái nhỏ — chúc em tuổi mới luôn bình an, rạng rỡ, được yêu thương trọn vẹn và mọi ước mơ dịu dàng đều thành hiện thực!",

  // Lời chúc điều ước hiện ra sau khi thổi tắt hết 3 cây nến
  wishMessage:
    "Tất cả ánh nến đã mang điều ước của Bé Nấm bay cao rồi! Mong rằng dù ở tuổi nào, em vẫn luôn giữ nụ cười trong trẻo ấy, luôn khỏe mạnh, hạnh phúc và để anh tiếp tục đồng hành bên em thật lâu nhé.",

  // Nội dung bức thư bí mật
  letter: {
    dateLabel: "Ngày 19 tháng 12",
    salutation: "Gửi Bé Nấm thương yêu,",
    body: [
      "Chúc mừng sinh nhật cô gái đáng yêu nhất của anh! Mới đó mà từ ngày 01/05/2024 tới giờ, tụi mình đã đi qua cùng nhau biết bao nhiêu ngày nắng mưa, bao nhiêu câu chuyện nhỏ xíu mà chỉ cần nhớ lại thôi cũng thấy tim ấm áp lạ thường.",
      "Cảm ơn Bé Nấm vì đã luôn dịu dàng, kiên nhẫn và mang đến cho anh cảm giác bình yên đến thế. Có những ngày mệt nhoài, chỉ cần nhìn thấy tin nhắn hay nụ cười của em thôi là mọi muộn phiền đều nhẹ đi rất nhiều.",
      "Bước sang tuổi mới, anh không mong gì hơn ngoài việc em luôn thật khỏe mạnh, ngủ ngon mỗi tối, ăn thật ngon mỗi bữa và gặp thật nhiều điều tử tế trên con đường phía trước. Nếu có lúc nào em thấy yếu lòng hay bối rối, nhớ là luôn có một người ở ngay đây sẵn sàng ôm em thật chặt nhé.",
      "Còn bây giờ, hãy tiếp tục cuộn xuống xem lại những mốc kỷ niệm nho nhỏ của tụi mình nha. Thương Bé Nấm nhiều thật nhiều! 🍄💛"
    ].join("\n\n"),
    closing: "Thương em thật nhiều,",
    typeSpeedMs: 24 // Tốc độ gõ chữ (ms mỗi ký tự)
  },

  // Lời chúc cuối trang
  closing: {
    title: "Mãi luôn hạnh phúc bên nhau nhé",
    message:
      "Chúc cô gái nhỏ sinh ngày 19/12 luôn rạng rỡ như ánh nắng mai, bình an trong từng khoảnh khắc và có một tuổi mới ngập tràn niềm vui!"
  },

  // Các mốc kỷ niệm số ngày yêu nhau (tự chọn mốc lớn hơn hiện tại)
  milestones: [100, 200, 300, 365, 500, 730, 1000, 1095, 1461, 1500, 1826, 2000, 2500, 3000],

  // CẤU HÌNH NHẠC NỀN:
  // Mặc định dùng hộp nhạc (Music Box) "Happy Birthday" tạo bằng Web Audio API.
  // Nếu muốn dùng file nhạc riêng:
  //   1. Copy file mp3 vào thư mục: assets/music.mp3
  //   2. Đổi useCustomMp3 thành true ở dòng dưới đây.
  music: {
    useCustomMp3: false,
    customUrl: "assets/music.mp3",
    volume: 0.42
  }
};

/**
 * --------------------------------------------------------------------------
 * 2. DANH SÁCH KỶ NIỆM (MEMORIES) — Hiển thị ở Timeline Polaroid
 *    Hướng dẫn chỉnh sửa:
 *    - Thay `image` bằng đường dẫn ảnh thật, ví dụ: "assets/images/ky-niem-1.jpg"
 *    - Nếu là ảnh chụp thật, đặt `isWatercolor: false` để ảnh giữ nguyên màu tươi đẹp.
 *    - Nếu là tranh màu nước nền kem, đặt `isWatercolor: true` để hòa mượt vào nền.
 *    - Nếu chưa có ảnh, để `image: ""` và dùng `placeholderIcon` + `placeholderTheme`.
 * --------------------------------------------------------------------------
 */
const MEMORIES = [
  {
    date: "01/05/2024",
    tag: "Ngày bắt đầu",
    title: "Ngày hai cây nấm về chung một vườn",
    note: "Ngày tụi mình chính thức nắm tay nhau bắt đầu một hành trình thật đẹp. Từ hôm đó, những ngày bình thường nhất cũng bỗng hóa dịu dàng và đáng mong chờ hơn rất nhiều.",
    image: "assets/images/memory-start.jpg",
    isWatercolor: true,
    icon: "🍄",
    tapeColor: "pink",
    tilt: "-2deg"
  },
  {
    date: "Mùa hè 2024",
    tag: "Những buổi hẹn",
    title: "Trà sữa, tiếng cười và những câu chuyện không hồi kết",
    note: "Những buổi chiều lang thang cùng nhau, vừa nhâm nhi ly trà sữa vừa kể đủ thứ chuyện trên đời. Chẳng cần đi đâu xa hay làm gì lớn lao, chỉ cần có Bé Nấm bên cạnh là thời gian trôi thật nhẹ nhàng.",
    image: "",
    isWatercolor: false,
    placeholderIcon: "🧋",
    placeholderCaption: "Những buổi chiều thật chậm bên nhau",
    placeholderTheme: "peach",
    icon: "♡",
    tapeColor: "gold",
    tilt: "1.8deg"
  },
  {
    date: "19/12/2024",
    tag: "Sinh nhật đầu tiên bên nhau",
    title: "Chiếc bánh dâu và lời chúc tuổi 20",
    note: "Sinh nhật đầu tiên mình được gửi lời chúc thật gần đến Bé Nấm. Mong rằng mỗi năm cứ đến tháng 12 se lạnh, tụi mình lại cùng nhau thổi nến và lưu thêm một kỷ niệm mới.",
    image: "assets/images/hero-mushroom.jpg",
    isWatercolor: true,
    icon: "✨",
    tapeColor: "sage",
    tilt: "-1.6deg"
  },
  {
    date: "01/05/2025",
    tag: "Kỷ niệm 1 năm",
    title: "365 ngày đầu tiên thật ấm áp",
    note: "Tròn một năm kể từ ngày bắt đầu! Đi qua bốn mùa với biết bao kỷ niệm đáng nhớ, cảm ơn em vì lúc nào cũng tin tưởng và đồng hành cùng anh.",
    image: "",
    isWatercolor: false,
    placeholderIcon: "🌷",
    placeholderCaption: "365 ngày dịu dàng đầu tiên",
    placeholderTheme: "sage",
    icon: "✿",
    tapeColor: "terracotta",
    tilt: "2deg"
  },
  {
    date: "Năm 2026",
    tag: "Những ngày bình yên",
    title: "Góp nhặt thêm thật nhiều khoảnh khắc cùng nhau",
    note: "Đi qua thêm bao ngày nắng mưa, từng khoảnh khắc giản dị đều hóa thật đáng trân quý — một bữa ăn ngon, một cái nắm tay ấm, hay tiếng cười giòn tan mỗi khi nhắc về chuyện cũ.",
    image: "",
    isWatercolor: false,
    placeholderIcon: "📸",
    placeholderCaption: "Từng khoảnh khắc nhỏ đều hóa quý giá",
    placeholderTheme: "gold",
    icon: "☀",
    tapeColor: "pink",
    tilt: "-2.2deg"
  },
  {
    date: "19/12",
    tag: "Hôm nay & tương lai",
    title: "Chúc mừng sinh nhật Bé Nấm!",
    note: "Khép lại một trang nhật ký thật đẹp và mở ra tuổi mới rực rỡ hơn nữa. Chúc Bé Nấm luôn được yêu thương, bình an và thật hạnh phúc trên mọi chặng đường phía trước!",
    image: "assets/images/memory-birthday.jpg",
    isWatercolor: true,
    icon: "🎂",
    tapeColor: "gold",
    tilt: "1.4deg"
  }
];

/* ==========================================================================
   3. TIỆN ÍCH CHUNG & KHỞI TẠO BIẾN
   ========================================================================== */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

let toastTimer = null;

function showToast(message, duration = 2600) {
  const toastEl = $("#toast");
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, duration);
}

function pad2(num) {
  return String(Math.max(0, Math.floor(num))).padStart(2, "0");
}

function formatDateDMY(date) {
  return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Điền nội dung tĩnh từ CONFIG vào HTML */
function hydrateContentFromConfig() {
  const { recipientNickname, birthDate, heroGreeting, closing, letter, senderName } = CONFIG;
  const birthStr = `${pad2(birthDate.day)}/${pad2(birthDate.month)}/${birthDate.year}`;
  const loveStartObj = new Date(CONFIG.loveStartDate);

  document.title = `Chúc Mừng Sinh Nhật ${recipientNickname} 🍄`;
  $("#splash-title").textContent = `${recipientNickname} ơi!`;
  $("#hero-nickname").textContent = recipientNickname;
  $("#hero-greeting").textContent = heroGreeting;
  $("#birthday-status-badge").textContent = `🎂 ${birthStr}`;
  $("#love-start-label").textContent = formatDateDMY(loveStartObj);
  $("#wish-text").textContent = CONFIG.wishMessage;
  $("#letter-date").textContent = letter.dateLabel;
  $("#letter-salutation").textContent = letter.salutation;
  $("#letter-closing").textContent = letter.closing;
  $("#letter-signature").textContent = senderName;
  $("#closing-title").textContent = closing.title;
  $("#closing-message").textContent = closing.message;
  $("#footer-nickname").textContent = recipientNickname;
}

/* ==========================================================================
   4. NHẠC NỀN HỘP GỖ (WEB AUDIO API MUSIC BOX) + HỖ TRỢ FILE MP3 RIÊNG
   ========================================================================== */
const MusicPlayer = (() => {
  let audioCtx = null;
  let masterGain = null;
  let delayNode = null;
  let delayFeedback = null;
  let isPlaying = false;
  let loopTimer = null;
  let customAudio = null;

  // Tần số các nốt nhạc (giọng F trưởng dịu nhẹ kiểu hộp nhạc)
  const NOTES = {
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392.00,
    A4: 440.00,
    Bb4: 466.16,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
    A5: 880.00,
    C6: 1046.50
  };

  // Giai điệu "Happy Birthday to You" (nốt chính, số phách, bè trầm nhẹ)
  const BEAT = 0.44;
  const CLEAN_MELODY = [
    ["C5", 0.72, "F4"], ["C5", 0.28], ["D5", 1.0, "F4"], ["C5", 1.0, "A4"], ["F5", 1.0, "C5"], ["E5", 2.0, "C4"],
    ["C5", 0.72, "G4"], ["C5", 0.28], ["D5", 1.0, "G4"], ["C5", 1.0, "Bb4"], ["G5", 1.0, "C4"], ["F5", 2.0, "F4"],
    ["C5", 0.72, "F4"], ["C5", 0.28], ["C6", 1.0, "F4"], ["A5", 1.0, "A4"], ["F5", 1.0, "Bb4"], ["E5", 1.0, "G4"], ["D5", 1.75, "D4"],
    ["Bb4", 0.72, "Bb4"], ["Bb4", 0.28], ["A5", 1.0, "C5"], ["F5", 1.0, "F4"], ["G5", 1.0, "C4"], ["F5", 2.6, "F4"]
  ];

  function ensureContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtx = new AudioCtx();

      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.24;

      // Hiệu ứng vang hộp gỗ nhẹ nhàng
      delayNode = audioCtx.createDelay();
      delayNode.delayTime.value = 0.22;
      delayFeedback = audioCtx.createGain();
      delayFeedback.gain.value = 0.2;

      const wetGain = audioCtx.createGain();
      wetGain.gain.value = 0.16;

      masterGain.connect(audioCtx.destination);
      masterGain.connect(delayNode);
      delayNode.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayNode.connect(wetGain);
      wetGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playMusicBoxTone(freq, startTime, durationSec, gainPeak = 0.28) {
    if (!audioCtx || !masterGain || !freq) return;

    // Âm chính (sine tròn ấm)
    const osc = audioCtx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    // Bồi âm lấp lánh kiểu lưỡi thép hộp nhạc
    const overtone = audioCtx.createOscillator();
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const env = audioCtx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainPeak, startTime + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.85, durationSec * 1.45));

    const overtoneGain = audioCtx.createGain();
    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.linearRampToValueAtTime(gainPeak * 0.16, startTime + 0.008);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.36);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(masterGain);

    osc.start(startTime);
    overtone.start(startTime);
    const stopAt = startTime + Math.max(1.1, durationSec * 1.6);
    osc.stop(stopAt);
    overtone.stop(stopAt);
  }

  function scheduleLoop() {
    if (!isPlaying) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const startOffset = ctx.currentTime + 0.06;
    let cursor = 0;

    CLEAN_MELODY.forEach(([noteName, beats, bassName]) => {
      const freq = NOTES[noteName];
      const dur = beats * BEAT;
      playMusicBoxTone(freq, startOffset + cursor, dur, 0.25);

      if (bassName && NOTES[bassName]) {
        playMusicBoxTone(NOTES[bassName], startOffset + cursor, dur * 1.6, 0.1);
      }
      cursor += dur;
    });

    const totalMs = (cursor + 1.2) * 1000;
    loopTimer = setTimeout(() => {
      if (isPlaying) scheduleLoop();
    }, totalMs);
  }

  function updateUI() {
    const btn = $("#music-toggle");
    if (!btn) return;
    btn.classList.toggle("is-playing", isPlaying);
    btn.setAttribute("aria-pressed", String(isPlaying));
    btn.querySelector(".music-fab__label").textContent = isPlaying ? "Đang phát" : "Nhạc";
  }

  function start() {
    if (isPlaying) return;
    if (CONFIG.music.useCustomMp3 && CONFIG.music.customUrl) {
      if (!customAudio) {
        customAudio = new Audio(CONFIG.music.customUrl);
        customAudio.loop = true;
        customAudio.volume = CONFIG.music.volume;
      }
      customAudio
        .play()
        .then(() => {
          isPlaying = true;
          updateUI();
        })
        .catch(() => {
          showToast("Không tìm thấy file mp3 riêng, đang phát hộp nhạc mặc định ♪");
          isPlaying = true;
          scheduleLoop();
          updateUI();
        });
      return;
    }

    const ctx = ensureContext();
    if (!ctx) {
      showToast("Trình duyệt này chưa hỗ trợ phát nhạc tự động.");
      return;
    }
    isPlaying = true;
    scheduleLoop();
    updateUI();
  }

  function stop() {
    isPlaying = false;
    clearTimeout(loopTimer);
    if (customAudio) {
      customAudio.pause();
    }
    updateUI();
  }

  function toggle() {
    if (isPlaying) {
      stop();
    } else {
      start();
    }
  }

  // Tiếng "phụt" + chuông nhỏ dịu dàng khi tắt một cây nến
  function playCandleChime(isAllOut = false) {
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    if (isAllOut) {
      [NOTES.F5, NOTES.A5, NOTES.C6].forEach((freq, idx) => {
        playMusicBoxTone(freq, now + idx * 0.09, 0.9, 0.18);
      });
    } else {
      playMusicBoxTone(NOTES.A4 + Math.random() * 140, now, 0.45, 0.12);
    }
  }

  return { start, stop, toggle, playCandleChime, isPlaying: () => isPlaying };
})();

/* ==========================================================================
   5. CANVAS NỀN (CÁNH HOA & ĐỐM SÁNG) + PHÁO GIẤY CONFETTI
   ========================================================================== */
function initAmbientCanvas() {
  const canvas = $("#ambient-canvas");
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const particles = [];
  const palette = ["#F4B6B8", "#E6B86A", "#7EA17B", "#F9D6D6", "#FFFDF9"];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticle(randomY = false) {
    const isPetal = Math.random() > 0.42;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -20,
      size: isPetal ? 4 + Math.random() * 5 : 2 + Math.random() * 2.5,
      vy: isPetal ? 0.35 + Math.random() * 0.55 : 0.18 + Math.random() * 0.3,
      vx: (Math.random() - 0.5) * 0.35,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.015,
      swayOffset: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: isPetal ? 0.38 + Math.random() * 0.32 : 0.35 + Math.random() * 0.4,
      isPetal
    };
  }

  resize();
  const count = w < 640 ? 20 : 32;
  for (let i = 0; i < count; i++) particles.push(createParticle(true));

  window.addEventListener("resize", resize, { passive: true });

  let tick = 0;
  function render() {
    tick += 0.012;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.vy;
      p.x += p.vx + Math.sin(tick + p.swayOffset) * 0.25;
      p.angle += p.spin;

      if (p.y > h + 24 || p.x < -30 || p.x > w + 30) {
        particles[i] = createParticle(false);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (p.isPetal) {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

const ConfettiFX = (() => {
  const canvas = $("#confetti-canvas");
  if (!canvas) return { burst: () => {}, celebrate: () => {} };

  const ctx = canvas.getContext("2d");
  const colors = ["#D95B5B", "#F4B6B8", "#7EA17B", "#E6B86A", "#FFF1DC", "#EA8685"];
  let w = 0;
  let h = 0;
  let pieces = [];
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  function drawPiece(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;

    if (p.shape === "rect") {
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
    } else if (p.shape === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.44, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Hình trái tim nhỏ xinh
      const s = p.size * 0.42;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.6);
      ctx.bezierCurveTo(-s * 1.4, -s * 0.4, -s * 0.8, -s * 1.5, 0, -s * 0.5);
      ctx.bezierCurveTo(s * 0.8, -s * 1.5, s * 1.4, -s * 0.4, 0, s * 0.6);
      ctx.fill();
    }
    ctx.restore();
  }

  function step() {
    ctx.clearRect(0, 0, w, h);

    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.992;
      p.rotation += p.spin;
      p.life -= 1;
      if (p.life < 40) p.alpha = p.life / 40;

      if (p.life <= 0 || p.y > h + 40) {
        pieces.splice(i, 1);
      } else {
        drawPiece(p);
      }
    }

    if (pieces.length > 0) {
      rafId = requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, w, h);
      rafId = null;
    }
  }

  function burst({ x = 0.5, y = 0.4, count = 65, spread = 7.5 } = {}) {
    if (prefersReducedMotion) return;
    const ox = w * x;
    const oy = h * y;
    const shapes = ["rect", "circle", "heart"];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * spread;
      pieces.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed * (0.8 + Math.random() * 0.5),
        vy: Math.sin(angle) * speed - (3.8 + Math.random() * 2.5),
        gravity: 0.14 + Math.random() * 0.08,
        size: 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.18,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        life: 95 + Math.floor(Math.random() * 55),
        alpha: 1
      });
    }

    if (!rafId) rafId = requestAnimationFrame(step);
  }

  function celebrate() {
    burst({ x: 0.5, y: 0.42, count: 72, spread: 8.5 });
    setTimeout(() => burst({ x: 0.22, y: 0.55, count: 42, spread: 7 }), 220);
    setTimeout(() => burst({ x: 0.78, y: 0.55, count: 42, spread: 7 }), 360);
  }

  return { burst, celebrate };
})();

/* ==========================================================================
   6. ĐẾM TUỔI, COUNTDOWN SINH NHẬT & BỘ ĐẾM TÌNH YÊU REAL-TIME
   ========================================================================== */
let hasCelebratedMidnightBirthday = false;

function updateBirthdayAndLoveCounters() {
  const now = new Date();
  const { day, month, year } = CONFIG.birthDate;
  const currentYear = now.getFullYear();

  const isBirthdayToday = now.getDate() === day && now.getMonth() + 1 === month;
  const thisYearBirthday = new Date(currentYear, month - 1, day, 0, 0, 0);

  // Tính tuổi chính xác theo ngày địa phương
  let currentAge = currentYear - year;
  if (now < thisYearBirthday) {
    currentAge -= 1;
  }

  const ageBadge = $("#age-badge");
  const countdownHeading = $("#countdown-heading");
  const countdownGrid = $("#countdown-grid");
  const todayBanner = $("#birthday-today-banner");
  const todayText = $("#birthday-today-text");
  const scriptTitle = $("#hero-script-title");

  if (isBirthdayToday) {
    ageBadge.textContent = `✨ Tròn ${currentAge} tuổi`;
    scriptTitle.textContent = "Hôm nay là sinh nhật";
    countdownHeading.textContent = `🎉 Ngày đặc biệt ${pad2(day)}/${pad2(month)}/${currentYear}!`;
    countdownGrid.hidden = true;
    todayBanner.hidden = false;
    todayText.textContent = CONFIG.birthdayTodayMessage;

    if (!hasCelebratedMidnightBirthday && !document.body.classList.contains("is-splash-open")) {
      hasCelebratedMidnightBirthday = true;
      ConfettiFX.celebrate();
    }
  } else {
    const nextBirthday =
      now < thisYearBirthday
        ? thisYearBirthday
        : new Date(currentYear + 1, month - 1, day, 0, 0, 0);
    const turningAge = nextBirthday.getFullYear() - year;
    const diffMs = Math.max(0, nextBirthday.getTime() - now.getTime());

    const d = Math.floor(diffMs / 86400000);
    const h = Math.floor((diffMs % 86400000) / 3600000);
    const m = Math.floor((diffMs % 3600000) / 60000);
    const s = Math.floor((diffMs % 60000) / 1000);

    ageBadge.textContent =
      d === 0
        ? `✨ Sắp tròn ${turningAge} tuổi`
        : `${currentAge} tuổi • Sắp tròn ${turningAge}`;
    scriptTitle.textContent = "Chúc mừng sinh nhật";
    countdownHeading.textContent = `Đếm ngược tới 00:00 ngày ${pad2(day)}/${pad2(month)}/${nextBirthday.getFullYear()}`;
    countdownGrid.hidden = false;
    todayBanner.hidden = true;

    $("#cd-days").textContent = pad2(d);
    $("#cd-hours").textContent = pad2(h);
    $("#cd-minutes").textContent = pad2(m);
    $("#cd-seconds").textContent = pad2(s);
  }

  // Bộ đếm yêu nhau từ CONFIG.loveStartDate
  const startDate = new Date(CONFIG.loveStartDate);
  const loveMs = Math.max(0, now.getTime() - startDate.getTime());
  const loveDays = Math.floor(loveMs / 86400000);
  const loveHours = Math.floor((loveMs % 86400000) / 3600000);
  const loveMinutes = Math.floor((loveMs % 3600000) / 60000);
  const loveSeconds = Math.floor((loveMs % 60000) / 1000);

  $("#love-days").textContent = loveDays.toLocaleString("vi-VN");
  $("#love-hours").textContent = pad2(loveHours);
  $("#love-minutes").textContent = pad2(loveMinutes);
  $("#love-seconds").textContent = pad2(loveSeconds);

  // Thanh tiến độ tới mốc kỷ niệm tiếp theo (vd: 1000 ngày)
  let nextMilestone = CONFIG.milestones.find((m) => m > loveDays);
  if (!nextMilestone) {
    nextMilestone = Math.ceil((loveDays + 1) / 500) * 500;
  }

  const exactDaysFloat = loveMs / 86400000;
  const percent = Math.min(100, Math.max(2, (exactDaysFloat / nextMilestone) * 100));
  const daysLeft = Math.max(0, nextMilestone - loveDays);

  $("#milestone-label").textContent = `Tiến độ tới mốc ${nextMilestone.toLocaleString("vi-VN")} ngày yêu`;
  $("#milestone-percent").textContent = `${percent.toFixed(1)}%`;
  $("#milestone-progress-fill").style.width = `${percent}%`;
  $("#milestone-progressbar").setAttribute("aria-valuenow", percent.toFixed(1));

  const milestoneDate = new Date(startDate.getTime() + nextMilestone * 86400000);
  $("#milestone-remaining").textContent =
    daysLeft === 0
      ? `Chúc mừng hai đứa đã chạm mốc ${nextMilestone.toLocaleString("vi-VN")} ngày bên nhau! 🥳`
      : `Còn ${daysLeft.toLocaleString("vi-VN")} ngày nữa là tròn ${nextMilestone.toLocaleString("vi-VN")} ngày (${formatDateDMY(milestoneDate)}) ✨`;
}

/* ==========================================================================
   7. CONCEPT 2 — BÁNH SINH NHẬT TƯƠNG TÁC (CHẠM, NÚT, THỔI BẰNG MIC)
   ========================================================================== */
function initBirthdayCake() {
  const candles = $$(".candle");
  const statusEl = $("#candle-status");
  const blowBtn = $("#blow-btn");
  const micBtn = $("#mic-btn");
  const relightBtn = $("#relight-btn");
  const wishCard = $("#wish-card");
  const micMeter = $("#mic-meter");
  const micMeterFill = $("#mic-meter-fill");
  const micFeedback = $("#mic-feedback");

  const litState = candles.map(() => true);
  let micStream = null;
  let micAudioCtx = null;
  let micAnalyser = null;
  let micRafId = null;
  let isListeningMic = false;
  let blowCooldown = 0;

  function remainingLitCount() {
    return litState.filter(Boolean).length;
  }

  function setFeedback(text) {
    if (!text) {
      micFeedback.hidden = true;
      micFeedback.textContent = "";
      return;
    }
    micFeedback.textContent = text;
    micFeedback.hidden = false;
  }

  function updateStatusUI() {
    const left = remainingLitCount();
    if (left === 0) {
      statusEl.innerHTML = "Tuyệt vời quá! <strong>Cả 3 cây nến đã tắt hết rồi</strong> 🎉";
      blowBtn.hidden = true;
      micBtn.hidden = true;
      relightBtn.hidden = false;
      wishCard.hidden = false;
      stopMicListening();
    } else {
      statusEl.innerHTML =
        `Còn <strong>${left}</strong> cây nến đang cháy — nhắm mắt ước một điều thật đẹp rồi thổi nào!`;
      blowBtn.hidden = false;
      micBtn.hidden = false;
      relightBtn.hidden = true;
      wishCard.hidden = true;
    }
  }

  function extinguishCandle(index) {
    if (!litState[index]) return false;
    litState[index] = false;
    const candle = candles[index];
    candle.classList.remove("is-lit");
    candle.classList.remove("is-smoking");
    void candle.offsetWidth; // Kích hoạt lại animation khói
    candle.classList.add("is-smoking");
    candle.setAttribute("aria-label", `Cây nến thứ ${index + 1} đã tắt`);

    const allOut = remainingLitCount() === 0;
    MusicPlayer.playCandleChime(allOut);
    updateStatusUI();

    if (allOut) {
      ConfettiFX.celebrate();
      showToast("Điều ước của Bé Nấm đã được gửi đi! ✨", 3200);
    }
    return true;
  }

  function extinguishAllSequential() {
    const litIndexes = litState
      .map((isLit, idx) => (isLit ? idx : -1))
      .filter((idx) => idx !== -1);
    litIndexes.forEach((idx, order) => {
      setTimeout(() => extinguishCandle(idx), order * 240);
    });
  }

  function relightAll() {
    setFeedback("");
    candles.forEach((candle, idx) => {
      litState[idx] = true;
      candle.classList.remove("is-smoking");
      candle.classList.add("is-lit");
      candle.setAttribute("aria-label", `Cây nến thứ ${idx + 1} đang cháy, chạm để thổi tắt`);
    });
    updateStatusUI();
    showToast("Đã thắp lại 3 cây nến lung linh! 🔥");
  }

  // Hỗ trợ chạm/click hoặc phím Enter/Space lên từng cây nến
  candles.forEach((candle, idx) => {
    candle.addEventListener("click", () => {
      if (litState[idx]) {
        extinguishCandle(idx);
      }
    });
    candle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (litState[idx]) extinguishCandle(idx);
      }
    });
  });

  blowBtn.addEventListener("click", extinguishAllSequential);
  relightBtn.addEventListener("click", relightAll);

  // Chế độ "Thổi bằng mic" dùng Web Audio API
  function stopMicListening() {
    isListeningMic = false;
    cancelAnimationFrame(micRafId);
    micRafId = null;
    if (micStream) {
      micStream.getTracks().forEach((track) => track.stop());
      micStream = null;
    }
    if (micAudioCtx) {
      micAudioCtx.close().catch(() => {});
      micAudioCtx = null;
    }
    micAnalyser = null;
    micMeter.hidden = true;
    micMeterFill.style.width = "0%";
    micBtn.classList.remove("is-active");
    micBtn.innerHTML = '<span aria-hidden="true">🎙️</span><span>Thổi bằng mic</span>';
  }

  async function startMicListening() {
    setFeedback("");
    if (remainingLitCount() === 0) return;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setFeedback(
        "Trình duyệt này chưa hỗ trợ micro (hoặc trang chưa mở qua HTTPS). Em hãy chạm trực tiếp vào từng cây nến hoặc bấm nút “Thổi tắt nến” nhé!"
      );
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      micAudioCtx = new AudioCtx();
      const source = micAudioCtx.createMediaStreamSource(micStream);
      micAnalyser = micAudioCtx.createAnalyser();
      micAnalyser.fftSize = 256;
      micAnalyser.smoothingTimeConstant = 0.6;
      source.connect(micAnalyser);

      const dataArray = new Uint8Array(micAnalyser.frequencyBinCount);
      isListeningMic = true;
      micMeter.hidden = false;
      micBtn.classList.add("is-active");
      micBtn.innerHTML = '<span aria-hidden="true">⏹</span><span>Dừng lắng nghe</span>';
      showToast("Hãy thổi nhẹ vào micro nhé! 💨");

      const monitor = () => {
        if (!isListeningMic || !micAnalyser) return;
        micAnalyser.getByteFrequencyData(dataArray);

        // Tính mức năng lượng âm thanh (ưu tiên dải tần tiếng gió/hơi thở)
        let sum = 0;
        const binCount = Math.min(dataArray.length, 48);
        for (let i = 0; i < binCount; i++) sum += dataArray[i];
        const avg = sum / binCount;
        const levelPct = Math.min(100, (avg / 95) * 100);
        micMeterFill.style.width = `${levelPct}%`;

        const nowMs = performance.now();
        if (avg > 56 && nowMs > blowCooldown) {
          const nextLit = litState.findIndex(Boolean);
          if (nextLit !== -1) {
            extinguishCandle(nextLit);
            blowCooldown = nowMs + 420;
          }
        }

        if (isListeningMic && remainingLitCount() > 0) {
          micRafId = requestAnimationFrame(monitor);
        }
      };

      micRafId = requestAnimationFrame(monitor);
    } catch (err) {
      stopMicListening();
      setFeedback(
        "Chưa thể bật micro (có thể em chưa cấp quyền). Không sao đâu, em chạm từng cây nến hoặc bấm “Thổi tắt nến” là tắt ngay nhé! 🍄"
      );
    }
  }

  micBtn.addEventListener("click", () => {
    if (isListeningMic) {
      stopMicListening();
    } else {
      startMicListening();
    }
  });

  // Dừng micro nếu người dùng ẩn tab
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isListeningMic) stopMicListening();
  });
}

/* ==========================================================================
   8. CONCEPT 2 — PHONG THƯ & BỨC THƯ BÍ MẬT (HIỆU ỨNG GÕ CHỮ)
   ========================================================================== */
function initSecretLetter() {
  const envelope = $("#envelope");
  const sealBtn = $("#wax-seal-btn");
  const paper = $("#letter-paper");
  const bodyEl = $("#letter-body");
  const sigWrap = $("#letter-signature-wrap");
  const controls = $("#letter-controls");
  const revealBtn = $("#reveal-letter-btn");
  const foldBtn = $("#fold-letter-btn");

  const chars = Array.from(CONFIG.letter.body);
  let typingTimer = null;
  let charIndex = 0;
  let isOpen = false;
  let isFinished = false;

  function stopTyping() {
    clearTimeout(typingTimer);
    typingTimer = null;
  }

  function finishTypingImmediately() {
    stopTyping();
    bodyEl.textContent = CONFIG.letter.body;
    sigWrap.classList.add("is-visible");
    revealBtn.hidden = true;
    isFinished = true;
  }

  function typeNextChar() {
    if (!isOpen) return;
    if (charIndex >= chars.length) {
      finishTypingImmediately();
      return;
    }

    const currentSlice = chars.slice(0, charIndex + 1).join("");
    bodyEl.textContent = currentSlice;
    const cursor = document.createElement("span");
    cursor.className = "letter-cursor";
    cursor.setAttribute("aria-hidden", "true");
    bodyEl.appendChild(cursor);

    const ch = chars[charIndex];
    charIndex += 1;

    // Nghỉ nhẹ tự nhiên ở dấu chấm câu và xuống dòng
    let delay = CONFIG.letter.typeSpeedMs;
    if (ch === "\n") delay = 140;
    else if (ch === "." || ch === "!" || ch === "?") delay = 190;
    else if (ch === ",") delay = 85;

    typingTimer = setTimeout(typeNextChar, delay);
  }

  function openEnvelope() {
    if (isOpen) return;
    isOpen = true;
    isFinished = false;
    charIndex = 0;
    bodyEl.textContent = "";
    sigWrap.classList.remove("is-visible");

    envelope.classList.add("is-open");
    paper.setAttribute("aria-hidden", "false");
    sealBtn.setAttribute("aria-expanded", "true");
    controls.hidden = false;
    revealBtn.hidden = false;

    ConfettiFX.burst({ x: 0.5, y: 0.48, count: 28, spread: 5.5 });

    if (prefersReducedMotion) {
      finishTypingImmediately();
    } else {
      setTimeout(typeNextChar, 460);
    }
  }

  function foldEnvelope() {
    stopTyping();
    isOpen = false;
    isFinished = false;
    envelope.classList.remove("is-open");
    paper.setAttribute("aria-hidden", "true");
    sealBtn.setAttribute("aria-expanded", "false");
    controls.hidden = true;
    sigWrap.classList.remove("is-visible");
    bodyEl.textContent = "";
  }

  sealBtn.addEventListener("click", openEnvelope);
  revealBtn.addEventListener("click", () => {
    if (!isFinished) finishTypingImmediately();
  });
  foldBtn.addEventListener("click", foldEnvelope);
}

/* ==========================================================================
   9. CONCEPT 1 — TIMELINE POLAROID & LIGHTBOX KỶ NIỆM
   ========================================================================== */
function buildMemoryMediaMarkup(memory, forLightbox = false) {
  if (memory.image) {
    const cls = forLightbox
      ? memory.isWatercolor ? "is-watercolor" : ""
      : memory.isWatercolor ? "polaroid__img polaroid__img--watercolor" : "polaroid__img polaroid__img--photo";
    return `<img src="${escapeHtml(memory.image)}" alt="${escapeHtml(memory.title)}" class="${cls}" decoding="async">`;
  }

  const theme = escapeHtml(memory.placeholderTheme || "peach");
  const icon = escapeHtml(memory.placeholderIcon || "🍄");
  const caption = escapeHtml(memory.placeholderCaption || "Kỷ niệm ngọt ngào của tụi mình");
  return `
    <div class="memory-placeholder memory-placeholder--${theme}">
      <span class="memory-placeholder__icon" aria-hidden="true">${icon}</span>
      <span class="memory-placeholder__caption">${caption}</span>
    </div>
  `;
}

function initMemoryTimelineAndLightbox() {
  const timelineEl = $("#memory-timeline");
  const lightbox = $("#lightbox");
  const backdrop = $("#lightbox-backdrop");
  const closeBtn = $("#lightbox-close");
  const mediaEl = $("#lightbox-media");
  const dateEl = $("#lightbox-date");
  const tagEl = $("#lightbox-tag");
  const titleEl = $("#lightbox-title");
  const noteEl = $("#lightbox-note");
  const counterEl = $("#lightbox-counter");
  const prevBtn = $("#lightbox-prev");
  const nextBtn = $("#lightbox-next");

  let activeIndex = 0;

  // Render động từng mốc Polaroid từ mảng MEMORIES
  timelineEl.innerHTML = MEMORIES.map((m, idx) => `
    <article class="timeline-item reveal" role="listitem">
      <div class="timeline-item__dot" aria-hidden="true">${escapeHtml(m.icon || "🍄")}</div>
      <button
        type="button"
        class="polaroid"
        data-memory-index="${idx}"
        style="--tilt: ${escapeHtml(m.tilt || "-1.5deg")}; --tape-tilt: ${idx % 2 === 0 ? "-3deg" : "3deg"};"
        aria-label="Xem kỷ niệm ngày ${escapeHtml(m.date)}: ${escapeHtml(m.title)}"
      >
        <span class="polaroid__tape polaroid__tape--${escapeHtml(m.tapeColor || "pink")}" aria-hidden="true"></span>
        <div class="polaroid__frame">
          ${buildMemoryMediaMarkup(m, false)}
        </div>
        <div class="polaroid__meta">
          <span class="polaroid__date">${escapeHtml(m.date)}</span>
          <span class="polaroid__tap">Chạm để xem ↗</span>
        </div>
        <h3 class="polaroid__title">${escapeHtml(m.title)}</h3>
        <p class="polaroid__excerpt">${escapeHtml(m.note)}</p>
      </button>
    </article>
  `).join("");

  // Fallback nhẹ nhàng nếu người dùng điền sai đường dẫn ảnh
  $$(".polaroid__img").forEach((img) => {
    img.addEventListener("error", () => {
      const card = img.closest(".polaroid");
      const idx = Number(card?.dataset.memoryIndex || 0);
      const mem = MEMORIES[idx];
      if (!mem) return;
      img.parentElement.innerHTML = buildMemoryMediaMarkup({ ...mem, image: "" }, false);
    });
  });

  function renderLightboxItem(index) {
    activeIndex = (index + MEMORIES.length) % MEMORIES.length;
    const mem = MEMORIES[activeIndex];
    mediaEl.innerHTML = buildMemoryMediaMarkup(mem, true);

    const lbImg = mediaEl.querySelector("img");
    if (lbImg) {
      lbImg.addEventListener("error", () => {
        mediaEl.innerHTML = buildMemoryMediaMarkup({ ...mem, image: "" }, true);
      });
    }

    dateEl.textContent = mem.date;
    tagEl.textContent = mem.tag || "Kỷ niệm";
    titleEl.textContent = mem.title;
    noteEl.textContent = mem.note;
    counterEl.textContent = `${activeIndex + 1} / ${MEMORIES.length}`;
  }

  function openLightbox(index) {
    renderLightboxItem(index);
    lightbox.hidden = false;
    document.body.classList.add("is-modal-open");
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("is-modal-open");
  }

  timelineEl.addEventListener("click", (e) => {
    const card = e.target.closest(".polaroid");
    if (!card) return;
    openLightbox(Number(card.dataset.memoryIndex));
  });

  closeBtn.addEventListener("click", closeLightbox);
  backdrop.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => renderLightboxItem(activeIndex - 1));
  nextBtn.addEventListener("click", () => renderLightboxItem(activeIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") renderLightboxItem(activeIndex - 1);
    else if (e.key === "ArrowRight") renderLightboxItem(activeIndex + 1);
  });
}

/* ==========================================================================
   10. HIỆU ỨNG CUỘN, TIẾN ĐỘ ĐỌC & SPLASH MỞ QUÀ
   ========================================================================== */
function initScrollEffects() {
  const progressBar = $("#reading-progress-bar");
  const updateProgress = () => {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const revealEls = $$(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initSplashAndActions() {
  const splash = $("#intro-splash");
  const openGiftBtn = $("#open-gift-btn");
  const musicToggleBtn = $("#music-toggle");
  const replayBtn = $("#replay-confetti-btn");
  const topBtn = $("#back-to-top-btn");

  openGiftBtn.addEventListener("click", () => {
    splash.classList.add("is-hidden");
    document.body.classList.remove("is-splash-open");
    ConfettiFX.celebrate();
    MusicPlayer.start();
    // Dọn splash khỏi tab focus sau khi animation hoàn tất
    setTimeout(() => {
      splash.hidden = true;
    }, 700);
  });

  musicToggleBtn.addEventListener("click", () => MusicPlayer.toggle());

  replayBtn.addEventListener("click", () => {
    ConfettiFX.celebrate();
    showToast("Chúc Bé Nấm một ngày sinh nhật thật vui! 🎉");
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==========================================================================
   11. KHỞI ĐỘNG ỨNG DỤNG
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContentFromConfig();
  initAmbientCanvas();
  updateBirthdayAndLoveCounters();
  setInterval(updateBirthdayAndLoveCounters, 1000);
  initBirthdayCake();
  initSecretLetter();
  initMemoryTimelineAndLightbox();
  initScrollEffects();
  initSplashAndActions();
});
