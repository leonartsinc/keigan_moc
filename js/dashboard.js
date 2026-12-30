// ダッシュボード（index.html）の処理。データは data/dashboard_data.js

const escapeDashboardText = text => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ========== Component: DashboardList（ToDo・お知らせ。4 行を超える分は「もっと見る」で開く） ==========
const DASHBOARD_LIST_LIMIT = 4;
const dashboardListExpanded = {}; // 状態：開いている一覧（キーは一覧の id）

function renderDashboardList(id) {
  document.querySelector(`#${id} tbody`).innerHTML = DASHBOARD_LISTS[id].map(cells => `
    <tr class="dsh-list__row">${cells.map(cell => `<td>${escapeDashboardText(cell)}</td>`).join("")}</tr>`).join("");
  applyDashboardListCollapse(id);
}

function applyDashboardListCollapse(id) {
  const list = document.getElementById(id);
  const expanded = !!dashboardListExpanded[id];
  const rows = list.querySelectorAll(".dsh-list__row");
  const hasMore = rows.length > DASHBOARD_LIST_LIMIT;
  rows.forEach((row, index) => row.classList.toggle("is-hidden", !expanded && index >= DASHBOARD_LIST_LIMIT));
  list.querySelector(".dsh-list__fade").classList.toggle("is-hidden", !hasMore || expanded);
  const button = list.querySelector(".dsh-list__more button");
  button.classList.toggle("is-hidden", !hasMore);
  button.textContent = expanded ? "閉じる" : "もっと見る";
}

function toggleDashboardList(id) {
  dashboardListExpanded[id] = !dashboardListExpanded[id];
  applyDashboardListCollapse(id);
}

Object.keys(DASHBOARD_LISTS).forEach(renderDashboardList);

// ========== Component: DashboardTip（下線付きの文字。カーソルを合わせると一覧を出す） ==========
// value は文字か { text, items }
function dashboardValueHtml(value) {
  if (typeof value === "string") return escapeDashboardText(value);
  return `<span class="dsh-tip">
      <span class="dsh-tip__label">${escapeDashboardText(value.text)}</span>
      <span class="dsh-tip__list">${value.items.map(item => `<span>${escapeDashboardText(item)}</span>`).join("")}</span>
    </span>`;
}

function dashboardIconHtml(item) {
  return `<div class="dsh-icon"><img src="${item.icon}" alt="${item.alt}"></div>`;
}

// ========== Component: DashboardFacts（項目と値の表） ==========
Object.keys(DASHBOARD_FACTS).forEach(id => {
  document.querySelector(`#${id} tbody`).innerHTML = DASHBOARD_FACTS[id].map(row => `
    <tr>
      ${row.icon ? `<td>${dashboardIconHtml(row)}</td>` : ""}
      <td class="dsh-facts__name">${escapeDashboardText(row.label)}</td>
      ${row.values.map(value => `<td>${dashboardValueHtml(value)}</td>`).join("")}
    </tr>`).join("");
});

// ========== Component: ScoreGauge（総合スコア） ==========
function renderScoreGauge() {
  const circumference = 2 * Math.PI * 65;
  const circle = document.getElementById("scoreCircle");
  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference - (DASHBOARD_SCORE.score / 100) * circumference;
  document.getElementById("scoreValue").textContent = DASHBOARD_SCORE.score;
  document.getElementById("scorePositions").innerHTML = DASHBOARD_SCORE.positions.map(position => `
    <div>
      <p class="dsh-gauge__position-name">${escapeDashboardText(position.label)}</p>
      <p>${escapeDashboardText(position.value)}</p>
    </div>`).join("");
}
renderScoreGauge();

// ========== グラフ（Chart.js）の共通 ==========
const DASHBOARD_WHITE = "#FFFFFF";
const sumDashboardValues = items => items.reduce((sum, item) => sum + item.value, 0);
const pickDashboardValues = (items, key) => items.map(item => item[key]);

// ========== Component: CareerDonut（個人のドーナツグラフ。中央に合計年数、下に凡例） ==========
function renderCareerDonut(id) {
  const { legend, center, items } = DASHBOARD_CAREER_CHARTS[id];
  const skills = items.flatMap(item => item.skills || []);
  // 内側の輪があるときは、外側の年数を内側の合計にする
  const outer = items.map(item => ({ ...item, value: item.skills ? sumDashboardValues(item.skills) : item.value }));
  const total = sumDashboardValues(outer);
  const rings = skills.length ? [outer, skills] : [outer];

  document.getElementById(legend).innerHTML = outer.map(item => `
    <div class="dsh-chart__legend-item">
      <span class="dsh-chart__dot" style="background-color:${item.color}"></span>
      <span>${escapeDashboardText(item.label)} (${item.value}年)</span>
    </div>`).join("");

  const centerText = {
    id: "centerText",
    beforeDraw(chart) {
      const { ctx } = chart;
      const arc = chart.getDatasetMeta(0).data[0];
      if (!arc) return;
      ctx.save();
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.font = "35px Inter";
      ctx.fillText(total, arc.x - 2, arc.y + 5);
      ctx.font = "14px sans-serif";
      ctx.fillText("年", arc.x + 28, arc.y + 5);
      ctx.font = "12px sans-serif";
      ctx.fillStyle = "#a1a1aa";
      ctx.fillText(center, arc.x, arc.y + 30);
      ctx.restore();
    }
  };

  new Chart(document.getElementById(id), {
    type: "doughnut",
    data: {
      labels: pickDashboardValues(rings[rings.length - 1], "label"),
      datasets: rings.map(ring => ({
        data: pickDashboardValues(ring, "value"),
        backgroundColor: pickDashboardValues(ring, "color"),
        ...(skills.length ? { weight: 0.5 } : {}),
        borderWidth: 1,
        borderColor: OLD_DESIGN ? "#262626" : "#737373"
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: skills.length ? "60%" : "75%",
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: ([context]) => rings[context.datasetIndex][context.dataIndex].label,
            label: ({ raw, datasetIndex, dataIndex }) => [
              ...(skills.length && datasetIndex === 0 ? [`職種：${outer[dataIndex].label}`] : []),
              `経験年数：${raw}年`,
              `構成比：${(raw / total * 100).toFixed(1)}%`
            ]
          }
        }
      }
    },
    plugins: [centerText]
  });
}

Object.keys(DASHBOARD_CAREER_CHARTS).forEach(renderCareerDonut);

// ========== Component: LanguageChart（経験したプログラム言語） ==========
new Chart(document.getElementById("languageChart"), {
  type: "bar",
  data: {
    labels: pickDashboardValues(DASHBOARD_LANGUAGES, "label"),
    datasets: [{
      data: pickDashboardValues(DASHBOARD_LANGUAGES, "value"),
      backgroundColor: "#fbbf24",
      borderRadius: 1,
      barThickness: 16
    }]
  },
  options: {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        beginAtZero: true,
        max: 20,
        ticks: { stepSize: 5, color: DASHBOARD_WHITE },
        grid: { color: DASHBOARD_WHITE },
        border: { display: false },
        title: { display: true, text: "年数（年）", color: DASHBOARD_WHITE }
      },
      y: {
        grid: { display: false },
        ticks: { color: DASHBOARD_WHITE }
      }
    }
  }
});

// ========== Component: PeopleDonut（管理者のドーナツグラフ。中央に合計人数） ==========
const DASHBOARD_DARK_TOOLTIP = { backgroundColor: "#18181B", padding: 12, cornerRadius: 10 };

// 新デザイン：凡例をグラフから少し離す。離した分は凡例の高さに足し、下の行が領域からはみ出さないようにする
const LEGEND_SPACING = 10;
const legendSpacingPlugin = {
  id: "legendSpacing",
  beforeInit({ legend }) {
    const fit = legend.fit;
    legend.fit = function () {
      fit.call(this);
      this.height += LEGEND_SPACING;
    };
  },
  afterUpdate({ legend }) {
    legend.top += LEGEND_SPACING;
  }
};

function renderPeopleDonut(id) {
  const items = DASHBOARD_PEOPLE_CHARTS[id];
  const canvas = document.getElementById(id);
  const total = sumDashboardValues(items);
  canvas.parentElement.querySelector(".dsh-people__total").textContent = total;

  new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: pickDashboardValues(items, "label"),
      datasets: [{
        data: pickDashboardValues(items, "value"),
        backgroundColor: pickDashboardValues(items, "color"),
        borderColor: OLD_DESIGN ? "#000000" : "#737373",
        borderWidth: 1,
        borderRadius: 0,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "75%",
      plugins: {
        legend: {
          position: "bottom",
          labels: { usePointStyle: true, padding: OLD_DESIGN ? 12 : 10, font: { size: 11 }, color: DASHBOARD_WHITE }
        },
        tooltip: {
          ...DASHBOARD_DARK_TOOLTIP,
          callbacks: { label: ({ raw }) => ` ${raw}人  ${(raw / total * 100).toFixed(1)}%` }
        }
      },
      animation: { duration: 900, easing: "easeOutQuart" }
    },
    plugins: OLD_DESIGN ? [] : [legendSpacingPlugin]
  });
}

Object.keys(DASHBOARD_PEOPLE_CHARTS).forEach(renderPeopleDonut);

// ========== Component: SkillBars（スキル構成） ==========
document.getElementById("dshSkills").innerHTML = DASHBOARD_SKILLS.map(skill => `
  <div>
    <div class="dsh-skills__head">
      <span>${escapeDashboardText(skill.label)}</span>
      <span>${skill.value}%</span>
    </div>
    <div class="dsh-skills__track${skill.plainTrack ? " dsh-skills__track--plain" : ""}">
      <div class="dsh-skills__bar" style="width:${skill.value}%; background-color:${skill.color}"></div>
    </div>
  </div>`).join("");

// ========== Component: TalentMatrix（人材マトリクス。横＝経験、縦＝能力） ==========
new Chart(document.getElementById("talentMatrixChart"), {
  type: "scatter",
  data: {
    datasets: [{
      label: "社員",
      data: DASHBOARD_TALENT_MATRIX,
      backgroundColor: "#fbbf24",
      pointRadius: 4,
      pointHoverRadius: 11
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        min: 0,
        max: 16,
        ticks: { color: DASHBOARD_WHITE },
        title: { display: true, text: "経験年数", color: DASHBOARD_WHITE },
        ...(OLD_DESIGN ? {} : { grid: { color: "#F3F4F6" } })
      },
      y: {
        min: 0,
        max: 100,
        ticks: { stepSize: 10, color: DASHBOARD_WHITE },
        title: { display: true, text: "能力スコア", color: DASHBOARD_WHITE },
        grid: { color: "#F3F4F6" }
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        ...DASHBOARD_DARK_TOOLTIP,
        callbacks: { label: ({ parsed }) => [`経験：${parsed.x}年`, `能力：${parsed.y}`] }
      }
    }
  }
});

// ========== Component: DashboardAlerts（要確認） ==========
document.getElementById("dshAlertCount").textContent = `${DASHBOARD_ALERTS.length}件`;
document.getElementById("dshAlerts").innerHTML = DASHBOARD_ALERTS.map(alert => `
  <div class="dsh-alerts__item dsh-alerts__item--${alert.level}">
    <div class="dsh-alerts__row">
      <div class="dsh-alerts__title">${escapeDashboardText(alert.title)}</div>
      <button type="button" class="dsh-alerts__link">詳細を見る →</button>
    </div>
    <div class="dsh-alerts__text">${escapeDashboardText(alert.text)}</div>
  </div>`).join("");

// ========== Component: KpiCard（数値のカード） ==========
Object.keys(DASHBOARD_KPIS).forEach(id => {
  document.getElementById(id).innerHTML = DASHBOARD_KPIS[id].map(kpi => `
    <div class="dsh-card dsh-kpi">
      <div class="dsh-kpi__inner">
        ${dashboardIconHtml({ icon: kpi.icon, alt: kpi.label })}
        <div class="dsh-kpi__text">
          <p>${escapeDashboardText(kpi.label)}</p>
          <h1>${dashboardValueHtml(kpi.value)}</h1>
          <div class="dsh-kpi__note${kpi.tone ? ` dsh-kpi__note--${kpi.tone}` : ""}">${escapeDashboardText(kpi.note || "")}</div>
        </div>
      </div>
    </div>`).join("");
});

// ========== Component: BenchmarkTable（ベンチマークの比較表。大分類 → 中分類 → 小分類） ==========
function benchmarkAverage(items, index) {
  if (!items.length) return 0;
  return items.reduce((sum, item) => sum + item[index], 0) / items.length;
}

function benchmarkBarHtml(score, benchmark) {
  const clamp = value => Math.max(0, Math.min(100, value));
  const own = clamp(score);
  const base = clamp(benchmark);
  return `
    <div class="benchmark-diff-track">
      <div class="benchmark-diff-bar ${own >= base ? "benchmark-diff-positive" : "benchmark-diff-negative"}" style="width:${own}%"></div>
      <div class="benchmark-diff-center" style="left:${base}%"></div>
    </div>`;
}

// row：{ level, id, parentId, code, name, score, benchmark }。小分類は開閉しないので id がない
function benchmarkRowHtml(row) {
  const diff = row.score - row.benchmark;
  const sign = diff > 0 ? "positive" : diff < 0 ? "negative" : "zero";
  const code = row.code ? `<span class="benchmark-code">${row.code}</span>` : "";
  const name = `<span>${escapeDashboardText(row.name)}</span>`;
  const title = row.id
    ? `<button type="button" class="benchmark-toggle" onclick="toggleBenchmark('${row.id}')">
         <span class="benchmark-arrow${row.level === "big" ? " is-open" : ""}" id="arrow-${row.id}">▶</span>${code}${name}
       </button>`
    : `<div class="benchmark-item">${code}${name}</div>`;
  return `
    <tr class="benchmark-row benchmark-${row.level}-row${row.level === "small" ? " is-hidden" : ""}"${row.parentId ? ` data-parent="${row.parentId}"` : ""}>
      <td class="benchmark-row__name">${title}</td>
      <td><span class="benchmark-score">${row.score.toFixed(1)}</span></td>
      <td><span class="benchmark-base">${row.benchmark.toFixed(1)}</span></td>
      <td class="benchmark-row__bar">${benchmarkBarHtml(row.score, row.benchmark)}</td>
      <td><span class="benchmark-gap benchmark-gap-${sign}">${diff > 0 ? "+" : ""}${diff.toFixed(1)}</span></td>
    </tr>`;
}

// 最初は、大分類を開いて中分類まで見せる
function renderBenchmarkTable() {
  const rows = [];
  DASHBOARD_BENCHMARK.forEach((big, bigIndex) => {
    const bigId = `big-${bigIndex}`;
    const allItems = big.categories.flatMap(category => category.items);
    rows.push({
      level: "big", id: bigId, name: big.name + (big.role ? `（${big.role}）` : ""),
      score: benchmarkAverage(allItems, 2), benchmark: benchmarkAverage(allItems, 3)
    });
    big.categories.forEach((middle, middleIndex) => {
      const middleId = `${bigId}-middle-${middleIndex}`;
      rows.push({
        level: "middle", id: middleId, parentId: bigId, code: middle.code, name: middle.name,
        score: benchmarkAverage(middle.items, 2), benchmark: benchmarkAverage(middle.items, 3)
      });
      middle.items.forEach(([code, name, score, benchmark]) => {
        rows.push({ level: "small", parentId: middleId, code, name, score, benchmark });
      });
    });
  });
  document.getElementById("benchmarkTableBody").innerHTML = rows.map(benchmarkRowHtml).join("");
}

const benchmarkElements = selector => document.querySelectorAll(`#benchmarkTableBody ${selector}`);

// 開くときは 1 つ下の階層だけを出す。大分類を閉じるときは、中の中分類も閉じて小分類まで隠す
function toggleBenchmark(id) {
  const arrow = document.getElementById(`arrow-${id}`);
  const open = !arrow.classList.contains("is-open");
  arrow.classList.toggle("is-open", open);
  if (open) {
    benchmarkElements(`tr[data-parent="${id}"]`).forEach(row => row.classList.remove("is-hidden"));
    return;
  }
  benchmarkElements(`tr[data-parent="${id}"], tr[data-parent^="${id}-"]`).forEach(row => {
    row.classList.add("is-hidden");
    row.querySelector(".benchmark-arrow")?.classList.remove("is-open");
  });
}

function setAllBenchmark(open) {
  benchmarkElements("tr[data-parent]").forEach(row => row.classList.toggle("is-hidden", !open));
  benchmarkElements(".benchmark-arrow").forEach(arrow => arrow.classList.toggle("is-open", open));
}
const expandAllBenchmark = () => setAllBenchmark(true);
const collapseAllBenchmark = () => setAllBenchmark(false);

renderBenchmarkTable();

// ========== Component: DashboardInfo（アカウント情報・会社情報） ==========
Object.keys(DASHBOARD_INFO).forEach(id => {
  document.getElementById(id).innerHTML = DASHBOARD_INFO[id].map(row => {
    const value = escapeDashboardText(row.value);
    return `
    <tr>
      <td class="dsh-info__name">${escapeDashboardText(row.label)}</td>
      <td>${row.badge ? `<span class="dsh-info__badge">${value}</span>` : value}</td>
    </tr>`;
  }).join("");
});

// ========== Component: DesignSwitch（ヘッダー右側の white / dark の切り替え。ダッシュボードだけにある） ==========
// 選んだデザインは index.html の先頭（setIndexDesign）で保存・反映する
const DESIGN_SWITCH_HTML = `
  <div class="design-switch" role="group" aria-label="デザイン切り替え">
    ${[["new", "white", "新デザイン"], ["old", "dark", "旧デザイン"]].map(([design, name, note]) => `
    <button type="button" class="design-switch__button${(design === "old") === OLD_DESIGN ? " is-active" : ""}"
            onclick="setIndexDesign('${design}')" title="${name}（${note}）で表示">${name}</button>`).join("")}
  </div>`;

// ========== メニューごとの本文 ==========
// ここにない部分は常に表示する
const DASHBOARD_SECTIONS = {
  personal: ["todoSection", "assessmentSection", "chartSection", "newsSection"],
  individual: ["todoSection", "assessmentSection", "chartSection", "newsSection"],
  supervisor: ["todoSection2", "managerDashboard"],
  administrator: ["todoSection3", "systemDashboard"]
};

function showDashboardSections(menu) {
  const visible = DASHBOARD_SECTIONS[menu];
  new Set(Object.values(DASHBOARD_SECTIONS).flat()).forEach(id => {
    const section = document.getElementById(id);
    if (section) section.classList.toggle("is-hidden", !visible.includes(id));
  });
}

mountHeader("ダッシュボード", {
  headerExtra: DESIGN_SWITCH_HTML,
  openMenu: "personal",
  onMenuOpen: showDashboardSections,
  mobileHeader: false
});
mountFooter();

// グラフは表示中の状態で作るため、本文の切り替えは読み込みが終わってから行う
window.addEventListener("DOMContentLoaded", () => showDashboardSections("personal"));
