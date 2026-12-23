const STORAGE_KEY = "penbell-tech-note-review-board";

const form = document.getElementById("review-form");
const list = document.getElementById("review-list");
const resetBtn = document.getElementById("reset-btn");

function loadReviews() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveReviews(reviews) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
}

function render() {
  const reviews = loadReviews();
  if (!reviews.length) {
    list.innerHTML = '<p class="muted">아직 등록된 의견이 없습니다. 왼쪽에서 테스트 의견을 남겨 보세요.</p>';
    return;
  }

  list.innerHTML = reviews
    .map(
      (item) => `
        <article class="review-item">
          <strong>${escapeHtml(item.name)} · ${escapeHtml(item.decision)}</strong>
          <div>${escapeHtml(item.comment)}</div>
          <div class="muted">${escapeHtml(item.next || "다음 액션 없음")} · ${escapeHtml(item.createdAt)}</div>
        </article>
      `
    )
    .join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const reviews = loadReviews();
  reviews.unshift({
    name: form.name.value.trim(),
    decision: form.decision.value,
    comment: form.comment.value.trim(),
    next: form.next.value.trim(),
    createdAt: new Date().toLocaleString("ko-KR"),
  });
  saveReviews(reviews);
  form.reset();
  render();
});

resetBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  render();
});

render();
