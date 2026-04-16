const rotatingTips = [
  {
    title: "Find one place that feels like yours.",
    description:
      "Start with a library floor, sunny study nook, or cafe corner you can return to between classes.",
    tags: ["Study spots", "Good energy", "Low pressure"],
  },
  {
    title: "Let your routine be small before it becomes solid.",
    description:
      "A regular breakfast, a calendar check, and one review block can make a brand-new week feel manageable.",
    tags: ["Tiny routines", "Momentum", "Less chaos"],
  },
  {
    title: "Being new is not the same thing as doing it wrong.",
    description:
      "Freshman year gets easier when you trade pressure for curiosity and ask questions sooner.",
    tags: ["Perspective", "Support", "Fresh start"],
  },
];

const routinePlans = {
  steady: {
    title: "Steady day",
    description:
      "Keep it balanced with a clear class plan, one meal break, and a short review session before dinner.",
    steps: [
      "Preview one lecture before class.",
      "Pick one quiet place to return to.",
      "Review notes for 30 minutes before the evening ends.",
    ],
  },
  social: {
    title: "Social day",
    description:
      "Keep the schedule light enough that you have energy left to actually meet people.",
    steps: [
      "Sit beside someone new in one class.",
      "Go to one club, floor event, or campus activity.",
      "Send one follow-up message before the night ends.",
    ],
  },
  reset: {
    title: "Reset day",
    description:
      "Use this when campus starts feeling loud and you need a softer day that still counts as progress.",
    steps: [
      "Choose your top two academic tasks only.",
      "Take a real meal and water break between classes.",
      "Do one small admin task so tomorrow feels lighter.",
    ],
  },
};

function setupPageReady() {
  document.body.classList.add("is-ready");
}

function setupMobileNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector(".site-nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupReveal() {
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!revealItems.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setupTiltCards() {
  const cards = document.querySelectorAll(".tilt-card");
  cards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
      const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateX(${offsetY * -5}deg) rotateY(${offsetX * 7}deg) translateY(-3px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function setupTipCarousel() {
  const card = document.querySelector("[data-tip-carousel]");
  const title = document.querySelector("#tipTitle");
  const description = document.querySelector("#tipDescription");
  const tags = [
    document.querySelector("#tipTagOne"),
    document.querySelector("#tipTagTwo"),
    document.querySelector("#tipTagThree"),
  ];

  if (!card || !title || !description || tags.some((tag) => !tag)) return;

  let tipIndex = 0;
  let intervalId;

  function renderTip() {
    const tip = rotatingTips[tipIndex];
    title.textContent = tip.title;
    description.textContent = tip.description;
    tip.tags.forEach((tag, index) => {
      tags[index].textContent = tag;
    });
  }

  function moveTip(direction) {
    tipIndex = (tipIndex + direction + rotatingTips.length) % rotatingTips.length;
    renderTip();
  }

  card.querySelectorAll("[data-tip-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.tipAction === "next" ? 1 : -1;
      moveTip(direction);
      window.clearInterval(intervalId);
      intervalId = window.setInterval(() => moveTip(1), 4200);
    });
  });

  renderTip();
  intervalId = window.setInterval(() => moveTip(1), 4200);
}

function setupChecklist() {
  const checklist = document.querySelector("#checklist");
  const checklistCount = document.querySelector("#checklistCount");
  const checklistProgress = document.querySelector("#checklistProgress");

  if (!checklist || !checklistCount || !checklistProgress) return;

  const inputs = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const storageKey = checklist.dataset.storageKey;

  if (storageKey) {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        inputs.forEach((input, index) => {
          input.checked = Boolean(parsed[index]);
        });
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }

  function updateChecklistProgress() {
    const items = [...checklist.querySelectorAll(".check-item")];
    const checked = items.filter((item) => item.querySelector("input").checked).length;
    const total = items.length;
    const progress = total ? Math.round((checked / total) * 100) : 0;

    items.forEach((item) => {
      item.classList.toggle("is-done", item.querySelector("input").checked);
    });

    checklistCount.textContent = String(checked);
    checklistProgress.style.width = `${progress}%`;

    if (storageKey) {
      const values = inputs.map((input) => input.checked);
      window.localStorage.setItem(storageKey, JSON.stringify(values));
    }
  }

  checklist.addEventListener("change", updateChecklistProgress);
  updateChecklistProgress();
}

function setupRoutinePicker() {
  const picker = document.querySelector("[data-routine-picker]");
  const title = document.querySelector("#routineTitle");
  const description = document.querySelector("#routineDescription");
  const steps = document.querySelector("#routineSteps");

  if (!picker || !title || !description || !steps) return;

  picker.querySelectorAll("[data-routine]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.routine;
      const plan = routinePlans[key];

      picker.querySelectorAll("[data-routine]").forEach((item) => {
        item.classList.remove("is-selected");
      });
      button.classList.add("is-selected");

      title.textContent = plan.title;
      description.textContent = plan.description;
      steps.innerHTML = plan.steps.map((step) => `<li>${step}</li>`).join("");
    });
  });
}

function setupCommunityFilter() {
  const filterGroup = document.querySelector("[data-community-filter]");
  const cards = document.querySelectorAll(".community-option");

  if (!filterGroup || !cards.length) return;

  filterGroup.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterGroup.querySelectorAll("[data-filter]").forEach((item) => {
        item.classList.remove("is-selected");
      });
      button.classList.add("is-selected");

      cards.forEach((card) => {
        const vibe = card.dataset.vibe || "";
        const matches = filter === "all" || vibe.includes(filter);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

function setupFaq() {
  const faqList = document.querySelector("[data-faq-list]");
  if (!faqList) return;

  faqList.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const isOpen = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

setupPageReady();
setupMobileNav();
setupReveal();
setupTiltCards();
setupTipCarousel();
setupChecklist();
setupRoutinePicker();
setupCommunityFilter();
setupFaq();
