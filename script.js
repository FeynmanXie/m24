const posts = [
  {
    date: "2025-07-25",
    title: "ChatGPT 高阶用法复盘：从四大能力到 Agent 增强",
    summary:
      "把 ChatGPT 视作可编排的生产力工作台，复盘对话、搜索、研究、画布与 Agent 的协作价值。",
    tags: ["ChatGPT", "AI生产力", "Agent"],
    url: "https://blog.bruxelles-ai.ac.cn/2025/07/25/2025-07-25-chatgpt-agent-productivity/",
  },
  {
    date: "2025-09-08",
    title: "家庭攻防实录 v2：“爸，我只是想玩个游戏。”",
    summary:
      "把家庭数字安全写成父子对话，重点落在自由、规则、责任与信任。",
    tags: ["家庭教育", "信任边界", "数字安全"],
    url: "https://blog.bruxelles-ai.ac.cn/2025/09/08/2025-09-08-family-redblue-v2/",
  },
];

const timeline = document.querySelector("#timeline");
const countdown = document.querySelector("#countdown");
const countdownTitle = document.querySelector("#countdownTitle");
const heroDateLine = document.querySelector("#heroDateLine");
const ageMoment = document.querySelector("#ageMoment");
const lifeClock = document.querySelector("#lifeClock");
const starfield = document.querySelector("#starfield");
const shuffleMood = document.querySelector("#shuffleMood");
const quotes = [...document.querySelectorAll(".quote-card")];
const birthDate = new Date("1984-05-09T00:00:00+02:00");
const birthdayDate = new Date("2026-05-09T00:00:00+02:00");
const celebrationDates = new Set(["2026-05-08", "2026-05-09"]);

function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function renderTimeline() {
  const sortedPosts = [...posts]
    .filter((post) => isInBirthdayCycle(post.date))
    .sort((a, b) => b.date.localeCompare(a.date));
  timeline.replaceChildren();

  sortedPosts.forEach((post) => {
    const card = document.createElement("article");
    card.className = "timeline-card tilt-card";

    const dateChip = document.createElement("div");
    dateChip.className = "date-chip";
    const dateWrapper = document.createElement("div");
    dateWrapper.append(formatDate(post.date));
    const cycleLabel = document.createElement("span");
    cycleLabel.textContent = "生日周期";
    dateWrapper.append(cycleLabel);
    dateChip.append(dateWrapper);

    const content = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = post.title;
    const summary = document.createElement("p");
    summary.textContent = post.summary;
    const tags = document.createElement("div");
    tags.className = "tag-row";
    post.tags.forEach((tag) => {
      const tagNode = document.createElement("span");
      tagNode.textContent = tag;
      tags.append(tagNode);
    });
    content.append(title, summary, tags);

    const link = document.createElement("a");
    link.className = "read-link";
    link.href = post.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "查看来源";

    card.append(dateChip, content, link);
    timeline.append(card);
  });
}

function isInBirthdayCycle(dateString) {
  return dateString >= "2025-05-09" && dateString <= "2026-05-08";
}

function getWholeMonthsSinceBirth(now) {
  let months =
    (now.getFullYear() - birthDate.getFullYear()) * 12 +
    (now.getMonth() - birthDate.getMonth()) +
    1;

  if (now.getDate() < birthDate.getDate()) {
    months -= 1;
  }

  return Math.max(1, months);
}

function updateLifeClock() {
  const now = new Date();
  const lived = Math.max(0, now.getTime() - birthDate.getTime());
  const values = {
    months: getWholeMonthsSinceBirth(now).toLocaleString("zh-CN"),
    days: (Math.floor(lived / 86_400_000) + 1).toLocaleString("zh-CN"),
    hours: (Math.floor(lived / 3_600_000) + 1).toLocaleString("zh-CN"),
    minutes: (Math.floor(lived / 60_000) + 1).toLocaleString("zh-CN"),
    seconds: (Math.floor(lived / 1000) + 1).toLocaleString("zh-CN"),
  };

  Object.entries(values).forEach(([key, value]) => {
    const node = lifeClock.querySelector(`[data-life-value="${key}"]`);
    node.textContent = value;
  });
}

function updateCountdown() {
  const target = birthdayDate.getTime();
  const now = Date.now();
  const distance = Math.max(0, target - now);
  const days = Math.floor(distance / 86_400_000);
  const hours = Math.floor((distance % 86_400_000) / 3_600_000);
  const minutes = Math.floor((distance % 3_600_000) / 60_000);
  const seconds = Math.floor((distance % 60_000) / 1000);
  const values = [days, hours, minutes, seconds];

  [...countdown.querySelectorAll("strong")].forEach((node, index) => {
    node.textContent = values[index].toString().padStart(index === 0 ? 1 : 2, "0");
  });
}

function updateBirthdayCopy() {
  const todayKey = getLocalDateKey();
  const afterBirthday = Date.now() >= birthdayDate.getTime();

  if (todayKey === "2026-05-08") {
    ageMoment.textContent = "明天";
    countdownTitle.textContent = "距离 2026 年 5 月 9 日还有";
    heroDateLine.textContent =
      "一个艺术实践者、写作者、技术实践者，也是一位把规则、自由和信任写进家庭故事里的父亲。今天是 2026 年 5 月 8 日，生日就在明天，网页先替祝福抵达。";
    return;
  }

  if (todayKey === "2026-05-09") {
    ageMoment.textContent = "今天";
    countdownTitle.textContent = "42 岁生日已经开始";
    heroDateLine.textContent =
      "一个艺术实践者、写作者、技术实践者，也是一位把规则、自由和信任写进家庭故事里的父亲。今天是 2026 年 5 月 9 日，愿这份时间胶囊把祝福正式送达。";
    return;
  }

  ageMoment.textContent = afterBirthday ? "这一年" : "将要";
  countdownTitle.textContent = afterBirthday ? "42 岁生日已经开始" : "距离 2026 年 5 月 9 日还有";
  heroDateLine.textContent =
    "一个艺术实践者、写作者、技术实践者，也是一位把规则、自由和信任写进家庭故事里的父亲。这份时间胶囊为 2026 年 5 月 9 日的 42 岁生日而写。";
}

function setupTilt() {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateX(${y * -7}deg) rotateY(${x * 9}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function setupQuotes() {
  quotes.forEach((quote) => {
    quote.addEventListener("click", () => {
      quotes.forEach((item) => item.classList.remove("active"));
      quote.classList.add("active");
    });
  });
}

function setupMood() {
  shuffleMood.addEventListener("click", () => {
    document.body.classList.toggle("alt-mood");
  });
}

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function setupStarfield() {
  const context = starfield.getContext("2d");
  const celebrateToday = celebrationDates.has(getLocalDateKey());
  const stars = Array.from({ length: 72 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 1.2 + 0.35,
    speed: Math.random() * 0.24 + 0.06,
    hue: Math.random() > 0.5 ? "247, 201, 109" : "108, 228, 255",
  }));
  const fireworks = [];

  function launchFirework() {
    const x = window.innerWidth * (0.14 + Math.random() * 0.72);
    const y = window.innerHeight * (0.16 + Math.random() * 0.38);
    const hue = Math.random() * 360;
    const particleCount = 44 + Math.floor(Math.random() * 28);

    for (let index = 0; index < particleCount; index += 1) {
      const angle = (Math.PI * 2 * index) / particleCount;
      const velocity = 1.6 + Math.random() * 3.8;
      fireworks.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        alpha: 1,
        size: 1.4 + Math.random() * 2.4,
        color: `hsla(${hue + Math.random() * 28}, 96%, 68%, `,
      });
    }
  }

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    starfield.width = window.innerWidth * ratio;
    starfield.height = window.innerHeight * ratio;
    starfield.style.width = `${window.innerWidth}px`;
    starfield.style.height = `${window.innerHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    stars.forEach((star) => {
      star.y += star.speed / window.innerHeight;
      if (star.y > 1) {
        star.y = 0;
        star.x = Math.random();
      }

      const x = star.x * window.innerWidth;
      const y = star.y * window.innerHeight;
      const gradient = context.createRadialGradient(x, y, 0, x, y, star.size * 4);
      gradient.addColorStop(0, `rgba(${star.hue}, 0.58)`);
      gradient.addColorStop(1, `rgba(${star.hue}, 0)`);
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(x, y, star.size * 4, 0, Math.PI * 2);
      context.fill();
    });

    fireworks.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.035;
      particle.vx *= 0.992;
      particle.alpha -= 0.012;

      if (particle.alpha <= 0) {
        fireworks.splice(index, 1);
        return;
      }

      context.fillStyle = `${particle.color}${particle.alpha})`;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  if (celebrateToday) {
    document.body.classList.add("celebration-day");
    launchFirework();
    launchFirework();
    setInterval(launchFirework, 850);
  }
  draw();
}

renderTimeline();
updateLifeClock();
updateBirthdayCopy();
updateCountdown();
setupTilt();
setupQuotes();
setupMood();
setupStarfield();
setInterval(updateLifeClock, 1000);
setInterval(updateCountdown, 1000);
