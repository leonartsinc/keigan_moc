// Component: AssessmentQuestions（評価画面の目次と設問の HTML を、data/assessment-questions.js の ASSESSMENT_TIERS から作る）
// 評価画面が、includeAssessmentBody の置換文字列として使う（本文の書き出しと同時に作るため、HTML の文字列を返す）
//   renderAssessmentToc()            … 目次（大区分 > 中区分）
//   renderAssessmentQuestions({...}) … 1 人用（102・104・106・112・115）の大区分の見出し〜設問
//     heading  ：先頭の見出し行（年度・対象者）の HTML
//     headerId ：見出し行の id（必要な画面だけ）
//     past     ：true なら、見出しと設問に過去 4 年分の列（past-val）を付ける。値は assessment-common.js が入れる
//   renderAssessmentMultiQuestions(persons) … 複数人用（108・114）。選択肢の文章の列と、対象者ごとの入力欄の列を並べる

const ASSESSMENT_PAST_YEARS = 4;

const escapeAssessmentText = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function renderAssessmentToc() {
  return ASSESSMENT_TIERS.map(tier => `
    <li class="toc-large">
      <a href="#tier-${tier.name}">${tier.name}</a>
      <ul class="toc-sub-list">${tier.sections.map(section => `
        <li class="toc-medium"><a href="#sec-${section.code}">${section.code} ${section.name}</a></li>`).join("")}
      </ul>
    </li>`).join("");
}

// 選択肢 1 行。children があるものは、選ぶと子の選択肢が開く
function renderAssessmentOption(option) {
  const attrs = [`type="${option.type}"`, `name="${option.name}"`, `value="${option.value}"`];
  if (option.status !== undefined) attrs.push(`data-status="${option.status}"`);
  if (option.children) attrs.push('class="parent-ctrl"', `data-controls="${option.childId}"`);
  const score = option.score ? `<span class="c-score-badge">${option.score}</span>` : "";
  const label = `<label><input ${attrs.join(" ")} />${escapeAssessmentText(option.label)}${score}</label>`;
  if (!option.children) return `<li>${label}</li>`;
  return `<li class="has-children">${label}
    <ul class="child-group" id="${option.childId}">${option.children.map(renderAssessmentOption).join("")}</ul>
  </li>`;
}

// 説明文だけの行（視野・ミッション）
function renderAssessmentNotes(notes) {
  return `<dl><dt><ul>${notes.map(note => `<li><label>${escapeAssessmentText(note)}</label></li>`).join("")}</ul></dt></dl>`;
}

function renderAssessmentQuestion(question, past) {
  if (question.notes) return renderAssessmentNotes(question.notes);
  const pastRows = '<li data-past=""></li>'.repeat(question.options.length);
  const pastColumns = past ? `<dd class="past-val"><ul>${pastRows}</ul></dd>`.repeat(ASSESSMENT_PAST_YEARS) : "";
  return `
    <dl>
      <dt>${escapeAssessmentText(question.title)}</dt>
      <dd>
        <ul>${question.options.map(renderAssessmentOption).join("")}</ul>
        <textarea id="${question.commentName}" name="${question.commentName}" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
      </dd>
      ${pastColumns}
    </dl>`;
}

// 先頭の見出し行。過去の年度の列は、1 年前から順に並べる
function renderAssessmentHeader({ heading, headerId, past }) {
  const pastHeads = past
    ? Array.from({ length: ASSESSMENT_PAST_YEARS }, (_, i) => {
        const tag = i === 0 ? "h3" : "h4"; // 1 年前だけ h3（CSS の列の指定に合わせる）
        return `<${tag}><span id="${i + 1}ymago">?</span></${tag}>`;
      }).join("")
    : "";
  return `<div class="c-tier__header"${headerId ? ` id="${headerId}"` : ""}><h2>${heading}</h2>${pastHeads}</div>`;
}

// 大区分 > 中区分 > 見出し > 設問。renderQuestion：設問 1 件の HTML、firstHeader：最初の大区分の中に置く見出し行
function renderAssessmentTiers(renderQuestion, firstHeader = "") {
  const renderGroups = groups => groups.map(group =>
    `<h1>${escapeAssessmentText(group.title)}</h1>${group.questions.map(renderQuestion).join("")}`).join("");

  return ASSESSMENT_TIERS.map((tier, index) => `
    <div class="c-tier" id="tier-${tier.name}">
      ${index === 0 ? firstHeader : ""}
      <div class="c-tier__header"><h1>${tier.name}</h1></div>
    </div>
    <div class="c-tier__body">${renderGroups(tier.groups)}</div>
    ${tier.sections.map(section => `
      <div class="c-section" id="sec-${section.code}"><h1>${section.code} ${section.name}</h1></div>
      <div class="c-subsection">${renderGroups(section.groups)}</div>`).join("")}`).join("");
}

function renderAssessmentQuestions({ heading, headerId, past = false }) {
  return renderAssessmentTiers(question => renderAssessmentQuestion(question, past), renderAssessmentHeader({ heading, headerId, past }));
}

// ---------- 複数人用（108・114） ----------
// 子の選択肢も 1 行ずつに並べ、文章の列と対象者の列で行をそろえる
const flattenAssessmentOptions = options =>
  options.flatMap(option => [{ option, isChild: false }, ...(option.children ?? []).map(child => ({ option: child, isChild: true }))]);

// 入力欄の name に対象者の id を付ける（A11_1_r1 → A11_1_r1_tanaka、A11_1_i[] → A11_1_i_tanaka[]）
const assessmentPersonName = (name, person) => name.replace(/(\[\])?$/, `_${person.id}$1`);

function renderAssessmentMultiLabel({ option, isChild }) {
  const className = option.children ? ' class="b13-parent-label"' : isChild ? ' class="b13-child-label"' : "";
  const score = option.score ? `<span class="c-score-badge">${option.score}</span>` : "";
  return `<li data-input-type="${option.type}"${className}>${escapeAssessmentText(option.label)}${score}</li>`;
}

function renderAssessmentMultiInput({ option, isChild }, person) {
  const attrs = [`type="${option.type}"`, `name="${assessmentPersonName(option.name, person)}"`, `value="${option.value}"`];
  if (option.status !== undefined) attrs.push(`data-status="${option.status}"`);
  if (option.children) attrs.push('class="parent-ctrl b13-parent-cb"');
  return `<li${isChild ? ' class="b13-child-row"' : ""}><input ${attrs.join(" ")} /></li>`;
}

function renderAssessmentMultiQuestion(question, persons) {
  if (question.notes) return renderAssessmentNotes(question.notes);
  const rows = flattenAssessmentOptions(question.options);
  const personColumns = persons.map(person => `
      <dd class="person-eval" data-person="${person.key}">
        <ul>${rows.map(row => renderAssessmentMultiInput(row, person)).join("")}</ul>
        <div class="a13-comment-trigger"></div>
        <textarea name="${assessmentPersonName(question.commentName, person)}" class="is-hidden"></textarea>
      </dd>`).join("");
  return `
    <dl>
      <dt>${escapeAssessmentText(question.title)}</dt>
      <dd class="label-only"><ul>${rows.map(renderAssessmentMultiLabel).join("")}</ul></dd>${personColumns}
    </dl>`;
}

function renderAssessmentMultiQuestions(persons) {
  return `
    <div class="c-tier__header admin-col-header">
      <h3 class="admin-criteria-header">評価項目</h3>
      <span class="admin-options-header">選択肢</span>
      ${persons.map(person => `<h2>${person.name}</h2>`).join("")}
    </div>
    ${renderAssessmentTiers(question => renderAssessmentMultiQuestion(question, persons))}`;
}
