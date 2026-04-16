const tipTitle = document.querySelector("#tipTitle");
const tipDescription = document.querySelector("#tipDescription");
const checklist = document.querySelector("#checklist");
const checklistCount = document.querySelector("#checklistCount");
const checklistProgress = document.querySelector("#checklistProgress");

const rotatingTips = [
  {
    title: "Find one place that feels like yours.",
    description:
      "Start with a library floor, sunny study nook, or cafe corner you can return to between classes.",
  },
  {
    title: "Let your routine be small before it becomes solid.",
    description:
      "A regular breakfast, a calendar check, and one review block can make a brand-new week feel manageable.",
  },
  {
    title: "Being new is not the same thing as doing it wrong.",
    description:
      "Freshman year gets easier when you trade pressure for curiosity and ask questions sooner.",
  },
];

let tipIndex = 0;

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
}

function rotateTip() {
  tipIndex = (tipIndex + 1) % rotatingTips.length;
  const nextTip = rotatingTips[tipIndex];
  tipTitle.textContent = nextTip.title;
  tipDescription.textContent = nextTip.description;
}

checklist.addEventListener("change", updateChecklistProgress);

updateChecklistProgress();
window.setInterval(rotateTip, 4200);
