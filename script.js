const posts = [
  {
    date: "2025-01-07",
    title: "Welcome to My Blog",
    summary:
      "博客开场白：介绍网络安全、系统动力学、旅行、生活感悟与时事洞察等创作方向。",
    tags: ["博客介绍", "个人成长", "系统动力学"],
    url: "https://blog.bruxelles-ai.ac.cn/",
    inBirthdayCycle: false,
  },
  {
    date: "2025-01-07",
    title: "使用 Cursor 进行项目开发的个人心得分享",
    summary:
      "记录 AI 辅助编程工具 Cursor 的实战体验，呈现他对新工具、新工作流的持续探索。",
    tags: ["AI Application", "技术实践"],
    url: "https://blog.bruxelles-ai.ac.cn/",
    inBirthdayCycle: false,
  },
  {
    date: "2025-07-25",
    title: "ChatGPT 高阶用法复盘：从四大能力到 Agent 增强",
    summary:
      "把 ChatGPT 视作可编排的生产力工作台，复盘对话、搜索、研究、画布与 Agent 的协作价值。",
    tags: ["ChatGPT", "AI生产力", "Agent"],
    url: "https://blog.bruxelles-ai.ac.cn/2025/07/25/2025-07-25-chatgpt-agent-productivity/",
    inBirthdayCycle: false,
  },
  {
    date: "2025-09-08",
    title: "家庭攻防实录 v2：“爸，我只是想玩个游戏。”",
    summary:
      "生日周期内可确认命中的最新公开文章。它把家庭数字安全写成父子对话，重点落在自由、规则、责任与信任。",
    tags: ["家庭教育", "信任边界", "数字安全"],
    url: "https://blog.bruxelles-ai.ac.cn/2025/09/08/2025-09-08-family-redblue-v2/",
    inBirthdayCycle: true,
  },
];

const timeline = document.querySelector("#timeline");
const countdown = document.querySelector("#countdown");
const starfield = document.querySelector("#starfield");
const shuffleMood = document.querySelector("#shuffleMood");
const quotes = [...document.querySelectorAll(".quote-card")];

function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function renderTimeline() {
  const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  timeline.replaceChildren();

  sortedPosts.forEach((post) => {
    const card = document.createElement("article");
    card.className = "timeline-card tilt-card";

    const dateChip = document.createElement("div");
    dateChip.className = "date-chip";
    const dateWrapper = document.createElement("div");
    dateWrapper.append(formatDate(post.date));
    const cycleLabel = document.createElement("span");
    cycleLabel.textContent = post.inBirthdayCycle ? "birthday cycle" : "context";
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

function updateCountdown() {
  const target = new Date("2026-05-09T00:00:00+02:00").getTime();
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

function setupStarfield() {
  const context = starfield.getContext("2d");
  const stars = Array.from({ length: 120 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 1.8 + 0.4,
    speed: Math.random() * 0.35 + 0.08,
    hue: Math.random() > 0.5 ? "247, 201, 109" : "108, 228, 255",
  }));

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
      const gradient = context.createRadialGradient(x, y, 0, x, y, star.size * 5);
      gradient.addColorStop(0, `rgba(${star.hue}, 0.9)`);
      gradient.addColorStop(1, `rgba(${star.hue}, 0)`);
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(x, y, star.size * 5, 0, Math.PI * 2);
      context.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

renderTimeline();
updateCountdown();
setupTilt();
setupQuotes();
setupMood();
setupStarfield();
setInterval(updateCountdown, 1000);
