/* 共通の定数・関数（スライダー設定・アコーディオン・目次・トースト等）は assessment-common.js にある */

// 360°他者評価（複数）：評価者列に表示する人物名
const PERSON_NAMES = ['田中 太郎', '佐藤 花子', '山田 一郎', '鈴木 美咲'];

// ========== 表示モード（URLパラメータ c ）==========
// c=1（既定・不正値も1扱い）: 360°のみ（評価者列のみ）
// c=2: 360°＋自己評価（評価者列の左に「上長評価（前年）」「自己評価」列を追加）
function getPageModeParam() {
    const c = new URLSearchParams(window.location.search).get('c');
    return c === '2' ? '2' : '1';
}

function isSelfEvalMode() {
    return getPageModeParam() === '2';
}

// 参照列（c=2 のみ）：key は JSON 項目の取得元。評価者列より左に表示する
const REF_COLUMNS = [
    { key: 'lastYearManager', label: '上長評価（前年）', getValues: item => (item.pastValues || [])[0] },
    { key: 'self',            label: '自己評価',         getValues: item => item.mainYearValue },
];

/* ================================================================== */
/* Angular 等の API から返却された JSON を取得する（モック）            */
/* 実運用時はここを fetch('/api/assessment') 等に置き換える             */
/* ================================================================== */
async function fetchAssessmentData() {
    const res = await fetch('data/assessment_approval_data.json');
    if (!res.ok) throw new Error('assessment_approval_data.json の読み込みに失敗しました');
    return res.json();
}

/* JSON データを DOM に適用する */
function applyAssessmentData(data) {
    const { meta, items } = data;

    // --- ヘッダー年月 ---
    const fixedmonth     = new Date(meta.fixedmonth);
    const payrisemonth   = meta.payrisemonth;
    const fiscalyear     = getFiscalYear(fixedmonth, payrisemonth);
    const diagnosismonth = getDiagnosisMonth(fixedmonth, payrisemonth);

    if (document.getElementById('nendo')) {
        const baseYear  = diagnosismonth.getFullYear();
        const baseMonth = diagnosismonth.getMonth() + 1;
        document.getElementById('nendo').textContent     = fiscalyear;
        document.getElementById('kakuteiym').textContent = baseYear + '/' + baseMonth;
    }

    // --- 各小分類 dl に値をセット ---
    document.querySelectorAll('div.c-subsection dl').forEach(dl => {
        const dt = dl.querySelector(':scope > dt');
        if (!dt) return;
        const match = dt.textContent.trim().match(/^([A-Z][0-9]+)/);
        if (!match) return;
        const code = match[1];
        const itemData = items[code];
        if (!itemData) return;

        // selections: checked 状態とスライダー初期値を data 属性として保持
        itemData.selections.forEach(sel => {
            let inp;
            if (sel.type === 'checkbox') {
                inp = dl.querySelector(`input[type="checkbox"][name="${sel.name}"][value="${sel.value}"]`);
            } else {
                inp = dl.querySelector(`input[type="radio"][name="${sel.name}"][value="${sel.value}"]`);
            }
            if (!inp) return;
            inp.checked = sel.checked;
            inp.dataset.sliderInit = sel.sliderValue;
        });

        // コメント
        const ta = dl.querySelector('textarea');
        if (ta && itemData.comment !== undefined) ta.value = itemData.comment;

        // 参照列（c=2 のみ）：上長評価（前年）／自己評価の値（data-past）
        REF_COLUMNS.forEach(col => {
            const refDd = dl.querySelector(`:scope > dd.ref-eval-val[data-ref="${col.key}"]`);
            const values = col.getValues(itemData);
            if (!refDd || !values) return;
            const lis = refDd.querySelectorAll(':scope > ul > li[data-past]');
            values.forEach((v, i) => {
                if (lis[i]) lis[i].dataset.past = v;
            });
        });
    });
}

// 評価者列：1つの dl の main-eval-val li の高さを対応する選択項目 li に合わせる
function syncDlHeights(dl) {
    const mainDd = dl.querySelector(':scope > dd:not(.main-eval-val)');
    const evalDds = dl.querySelectorAll(':scope > dd.main-eval-val');
    if (!mainDd || evalDds.length === 0) return;
    const mainLis = Array.from(mainDd.querySelectorAll(':scope > ul > li'));
    if (mainLis.length === 0) return;
    evalDds.forEach(evalDd => {
        const evalLis = Array.from(evalDd.querySelectorAll(':scope > ul > li'));
        mainLis.forEach((li, i) => {
            if (evalLis[i]) evalLis[i].style.height = li.offsetHeight + 'px';
        });
    });
}

// 評価者列: data-past 値 → 割合（%）表示
function initPastYearValues() {
    const slMin = SLIDER_SCALE[0].value;
    const slMax = SLIDER_SCALE[SLIDER_SCALE.length - 1].value;
    document.querySelectorAll('dd.main-eval-val li[data-past]').forEach(li => {
        const raw = li.dataset.past;
        if (raw === undefined || raw === '') return;
        const val = Math.round(parseFloat(raw));
        if (isNaN(val)) { li.textContent = ''; return; }
        li.textContent = ((val - slMin + 1) / (slMax - slMin + 1) * 100) + '%';
    });
}

// 評価者列：ヘッダー挿入（#person-eval-header に評価者人数分の見出しを追加）
// c=2 では評価者列の左に参照列（上長評価（前年）／自己評価）の見出しを追加する
function insertMainEvalHeaders() {
    const hdr = document.getElementById('person-eval-header');
    if (!hdr) return;
    if (isSelfEvalMode()) {
        REF_COLUMNS.forEach(col => {
            const h3 = document.createElement('h3');
            h3.className = 'main-eval-hd ref-eval-hd';
            h3.textContent = col.label;
            hdr.appendChild(h3);
        });
    }
    PERSON_NAMES.forEach(name => {
        const h3 = document.createElement('h3');
        h3.className = 'main-eval-hd';
        h3.textContent = name + 'さんの評価';
        hdr.appendChild(h3);
    });
}

// 評価者列：各 dl に評価者人数分の dd（main-eval-val）を追加
// past-val は廃止したため、本文 dd の選択肢数（li 数）に合わせて空の列を新規生成する
function insertMainEvalColumns() {
    document.querySelectorAll('div.c-subsection dl').forEach(dl => {
        const mainDd = dl.querySelector(':scope > dd');
        if (!mainDd) return;
        const liCount = mainDd.querySelectorAll(':scope > ul > li').length;
        if (liCount === 0) return;

        const createEvalDd = (className) => {
            const dd = document.createElement('dd');
            dd.className = className;
            const ul = document.createElement('ul');
            for (let i = 0; i < liCount; i++) {
                const li = document.createElement('li');
                li.dataset.past = '';
                ul.appendChild(li);
            }
            dd.appendChild(ul);
            return dd;
        };

        // c=2：評価者列の左に参照列を追加（値は applyAssessmentData で JSON から設定）
        if (isSelfEvalMode()) {
            REF_COLUMNS.forEach(col => {
                const dd = createEvalDd('main-eval-val ref-eval-val');
                dd.dataset.ref = col.key;
                dl.appendChild(dd);
            });
        }
        PERSON_NAMES.forEach(() => dl.appendChild(createEvalDd('main-eval-val')));
    });
}

// 評価者列：今年度の選択ラジオ値を data-past にセット（評価者列全てに同値を反映するモック表示）
function populateMainEvalValues() {
    document.querySelectorAll('div.c-subsection dl').forEach(dl => {
        const mainDd = dl.querySelector(':scope > dd:not(.main-eval-val)');
        // 参照列（ref-eval-val）は JSON の値を表示するため対象外
        const evalDds = dl.querySelectorAll(':scope > dd.main-eval-val:not(.ref-eval-val)');
        if (!mainDd || evalDds.length === 0) return;
        const mainLis = Array.from(mainDd.querySelectorAll(':scope > ul > li'));
        evalDds.forEach(evalDd => {
            const evalLis = Array.from(evalDd.querySelectorAll(':scope > ul > li[data-past]'));
            mainLis.forEach((li, i) => {
                if (!evalLis[i]) return;
                const radio = li.querySelector('input[type="radio"]:checked');
                if (radio) evalLis[i].dataset.past = radio.value;
            });
        });
    });
}

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', async () => {
    // 表示モード（c=2：参照列あり）をクラスに反映（列数に応じたグリッド幅の切り替え）
    document.body.classList.toggle('is-self-eval-mode', isSelfEvalMode());

    // 評価者列（人物ヘッダー・列）を DOM に挿入
    insertMainEvalHeaders();
    insertMainEvalColumns();

    // JSON データ取得・DOM 反映（Angular 等から返却される想定）
    try {
        const data = await fetchAssessmentData();
        applyAssessmentData(data);
    } catch (e) {
        console.warn('assessment_approval_data.json の適用をスキップ:', e.message);
    } finally {
        hideLoadingModal();
    }

    // 評価者列：本人の選択状態から値を補完（モック表示）
    populateMainEvalValues();

    // 評価者列の value → ラベル変換
    initPastYearValues();

    // 全チェックボックス・ラジオボタンにスライダーを追加（parent-ctrl は除外）
    initAllSliders();

    // parent-ctrl：表示は常時、チェック時のみ子項目を選択可能にする
    document.querySelectorAll('.parent-ctrl[data-controls]').forEach(ctrl => {
        const childGroup = document.getElementById(ctrl.dataset.controls);
        if (!childGroup) return;
        const parentDl = ctrl.closest('dl');

        const syncChild = () => {
            const on = ctrl.checked;
            childGroup.classList.toggle('cg-disabled', !on);
            childGroup.querySelectorAll('input').forEach(inp => {
                inp.disabled = !on;
                if (!on) {
                    inp.checked = false;
                    if (inp._sliderWrap) inp._sliderWrap.style.display = 'none';
                }
            });
            if (parentDl) syncDlHeights(parentDl);
        };

        ctrl.addEventListener('change', syncChild);

        // ラジオグループ内の他ボタン変化時にも子グループを再評価
        if (ctrl.type === 'radio' && ctrl.name) {
            document.querySelectorAll(`input[type="radio"][name="${ctrl.name}"]`).forEach(r => {
                if (r !== ctrl) r.addEventListener('change', syncChild);
            });
        }

        syncChild(); // 初期状態を適用
    });

    // 評価者列の高さを選択項目に合わせる
    syncAllDlHeights();

    // コンテンツ側アコーディオン
    initContentAccordion();

    // 目次大分類アコーディオン
    initTocAccordion();

    // 目次サイドバー開閉
    initTocToggle();

    // コンテンツ大分類アコーディオン
    initTierAccordion();

    // ページヘッダー／メイン評価列見出し行を縦スクロール時も上部に固定
    initStickyPageHeader();

    // 目次（中分類）リンクをコンテナ内スクロールに差し替え
    initTocLinkScroll();

    // 最上部ジャンプ
    document.getElementById('scroll-to-top').addEventListener('click', () => {
        document.querySelector('.page-wrapper .l-content-wrapper').scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 最下部ジャンプ
    document.getElementById('scroll-to-bottom').addEventListener('click', () => {
        const scrollEl = document.querySelector('.page-wrapper .l-content-wrapper');
        scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: 'smooth' });
    });

    // サンプル：キャンセル → 警告
    ['cancel'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', () =>
            Toast.show('操作をキャンセルしました。入力内容は保存されていません。', 'warning'));
    });

    // サンプル：診断する → エラー
    ['send', 'toc-send'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', () =>
            Toast.show('入力内容にエラーがあります。必須項目を確認してください。', 'error'));
    });

    // サンプル：一時保存 → 結果
    ['temporary', 'toc-temporary'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', () =>
            Toast.show('一時保存が完了しました。', 'result'));
    });
});