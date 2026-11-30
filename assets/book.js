// math-arena 공통 스크립트: 카탈로그 읽기, 본문 서식, 수식 렌더링
const MA = (() => {
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // 본문 서식: 줄바꿈 → 줄, **굵게**, 수식($...$, $$...$$)은 KaTeX가 처리
  function fmt(text) {
    return esc(text).split("\n").map(line =>
      line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")).join("<br>");
  }

  function math(root) {
    if (!window.renderMathInElement) return;
    renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }

  async function catalog() {
    const r = await fetch("content/catalog.json", { cache: "no-cache" });
    return r.json();
  }

  function findCourse(cat, id) {
    for (const g of cat.groups) for (const c of g.courses) if (c.id === id) return { group: g, course: c };
    return null;
  }

  function chapters(course) {
    const out = [];
    course.parts.forEach(p => p.chapters.forEach(ch => out.push({ ...ch, part: p.title })));
    return out;
  }

  const store = {
    get(k, d) { try { const v = localStorage.getItem("ma:" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("ma:" + k, JSON.stringify(v)); } catch {} }
  };

  const q = new URLSearchParams(location.search);
  return { esc, fmt, math, catalog, findCourse, chapters, store, q };
})();
