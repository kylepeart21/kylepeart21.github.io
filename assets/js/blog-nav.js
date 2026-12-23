(function () {
  const root = document.body.getAttribute("data-root") || "./";
  const catalog = window.TECH_NOTE_CATALOG || [];
  const searchInput = document.getElementById("blog-search");
  const resultBox = document.getElementById("search-results");
  const treeBox = document.getElementById("page-tree");
  const listBox = document.getElementById("blog-list");
  const currentPath = location.pathname.replace(/\\/g, "/");

  function resolve(href) {
    return root + href;
  }

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/#/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function haystack(item) {
    return normalize(
      [item.title, item.excerpt, item.category, item.type, item.tags.join(" "), item.keywords.join(" "), item.body].join(" ")
    );
  }

  function matches(item, query) {
    const raw = query.trim();
    if (!raw) return true;
    const q = normalize(raw);
    const text = haystack(item);
    const tagQuery = raw.startsWith("#");

    if (tagQuery) {
      return item.tags.some((tag) => normalize(tag).includes(q) || normalize("#" + tag).includes(normalize(raw)));
    }

    if (text.includes(q)) return true;

    return q.split(" ").every((token) => {
      if (!token) return true;
      if (token.startsWith("#") || raw.includes("#")) {
        return item.tags.some((tag) => normalize(tag).includes(token));
      }
      return text.includes(token);
    });
  }

  function pagePath(path) {
    return path.replace(/\\/g, "/").replace(/\/index\.html$/, "/");
  }

  function isCurrent(href) {
    const target = new URL(resolve(href), location.href);
    return pagePath(currentPath) === pagePath(target.pathname);
  }

  function itemLink(item) {
    const tags = item.tags.map((tag) => `<span class="tag">#${tag}</span>`).join("");
    return `
      <a class="search-hit" href="${resolve(item.href)}">
        <strong>${item.title}</strong>
        <span class="muted">${item.type} · ${item.category}</span>
        <span class="hit-tags">${tags}</span>
      </a>
    `;
  }

  function renderResults(query) {
    if (!resultBox) return;
    const q = query.trim();
    if (!q) {
      resultBox.hidden = true;
      resultBox.innerHTML = "";
      return;
    }

    const hits = catalog.filter((item) => matches(item, q));
    resultBox.hidden = false;
    resultBox.innerHTML = hits.length
      ? hits.map(itemLink).join("")
      : `<p class="muted search-empty">일치하는 글이나 POC가 없습니다.</p>`;
  }

  function grouped(type) {
    return catalog
      .filter((item) => !type || item.type === type)
      .reduce((acc, item) => {
        acc[item.category] = acc[item.category] || [];
        acc[item.category].push(item);
        return acc;
      }, {});
  }

  function pageLink(href, title, extraClass) {
    const current = isCurrent(href) ? "is-active" : "";
    return `<a class="tree-link ${extraClass || ""} ${current}" href="${resolve(href)}">${title}</a>`;
  }

  function renderTree() {
    if (!treeBox) return;
    const posts = grouped("글");
    const pocs = catalog.filter((item) => item.type === "POC");

    treeBox.innerHTML = `
      ${pageLink("index.html", "홈", "tree-top")}
      <div class="tree-section">
        <div class="tree-label">블로그</div>
        ${pageLink("blog/index.html", "전체 글", "tree-top")}
        ${Object.keys(posts)
          .map(
            (category) => `
              <details class="tree-group" open>
                <summary>${category}</summary>
                <ul>
                  ${posts[category]
                    .map((item) => `<li>${pageLink(item.href, item.title)}</li>`)
                    .join("")}
                </ul>
              </details>
            `
          )
          .join("")}
      </div>
      <div class="tree-section">
        <div class="tree-label">POC</div>
        ${pageLink("poc/index.html", "POC 목록", "tree-top")}
        <ul class="tree-plain">
          ${pocs.map((item) => `<li>${pageLink(item.href, item.title)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function renderList() {
    if (!listBox) return;
    const params = new URLSearchParams(location.search);
    const category = params.get("category");
    const items = catalog.filter((item) => !category || item.category === category);

    listBox.innerHTML = items
      .map(
        (item) => `
          <article class="card">
            <span class="badge ${item.type === "글" ? "test" : ""}">${item.type}</span>
            <div class="meta">${item.date} · ${item.category}</div>
            <h2><a href="${resolve(item.href)}">${item.title}</a></h2>
            <p>${item.excerpt}</p>
            <div class="hit-tags">${item.tags.map((tag) => `<a class="tag" href="${resolve("blog/index.html")}?q=${encodeURIComponent("#" + tag)}">#${tag}</a>`).join("")}</div>
            <a href="${resolve(item.href)}">${item.type === "POC" ? "POC 열기" : "읽어보기"}</a>
          </article>
        `
      )
      .join("");
  }

  renderTree();
  renderList();

  if (searchInput) {
    const initial = new URLSearchParams(location.search).get("q") || "";
    if (initial) searchInput.value = initial;
    renderResults(searchInput.value);
    searchInput.addEventListener("input", () => renderResults(searchInput.value));
  }
})();
