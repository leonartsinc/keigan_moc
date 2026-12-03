/* 共通の定数・関数（スライダー設定・アコーディオン・目次・トースト等）は assessment-common.js にある */

/* ================================================================== */
/* Angular 等の API から返却された JSON を取得する（モック）            */
/* 実運用時はここを fetch('/api/assessment') 等に置き換える             */
/* ================================================================== */
async function fetchAssessmentData() {
    const res = await fetch('data/assessment_data.json');
    if (!res.ok) throw new Error('assessment_data.json の読み込みに失敗しました');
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
        document.querySelectorAll('[id$="ymago"]').forEach(el => {
            const n = parseInt(el.id);
            if (!isNaN(n)) el.textContent = (baseYear - n) + '/' + baseMonth;
        });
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

        // 過去年度値（data-past）
        const pastDds = dl.querySelectorAll(':scope > dd.past-val');
        itemData.pastValues.forEach((yearVals, yearIdx) => {
            const pastDd = pastDds[yearIdx];
            if (!pastDd) return;
            const lis = pastDd.querySelectorAll(':scope > ul > li[data-past]');
            yearVals.forEach((v, i) => {
                if (lis[i]) lis[i].dataset.past = v;
            });
        });

        // 過去年度コメント（initPastComments で参照できるよう dd に保持）
        if (itemData.pastComments && itemData.pastComments.length > 0) {
            const pastDd0 = pastDds[0];
            const pastDd1 = pastDds[1];
            if (pastDd0) pastDd0.dataset.pastComment = itemData.pastComments[0] ?? '';
            if (pastDd1) pastDd1.dataset.pastComment = itemData.pastComments[1] ?? '';
        }
    });
}

// 過去年度列：1つの dl の past-val li の高さを対応する選択項目 li に合わせる
function syncDlHeights(dl) {
    const mainDd = dl.querySelector(':scope > dd:not(.past-val)');
    const pastDds = dl.querySelectorAll(':scope > dd.past-val');
    if (!mainDd || pastDds.length === 0) return;
    const mainLis = Array.from(mainDd.querySelectorAll(':scope > ul > li'));
    if (mainLis.length === 0) return;
    pastDds.forEach(pastDd => {
        const pastLis = Array.from(pastDd.querySelectorAll(':scope > ul > li'));
        mainLis.forEach((li, i) => {
            if (pastLis[i]) pastLis[i].style.height = li.offsetHeight + 'px';
        });
    });
}

// 過去年度列: data-past 値 → 割合（%）表示
function initPastYearValues() {
    const slMin = SLIDER_SCALE[0].value;
    const slMax = SLIDER_SCALE[SLIDER_SCALE.length - 1].value;
    document.querySelectorAll('dd.past-val li[data-past]').forEach(li => {
        const raw = li.dataset.past;
        if (raw === undefined || raw === '') return;
        const val = Math.round(parseFloat(raw));
        if (isNaN(val)) { li.textContent = ''; return; }
        li.textContent = ((val - slMin + 1) / (slMax - slMin + 1) * 100) + '%';
    });
}

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', async () => {
    // JSON データ取得・DOM 反映（Angular 等から返却される想定）
    try {
        const data = await fetchAssessmentData();
        applyAssessmentData(data);
    } catch (e) {
        console.warn('assessment_data.json の適用をスキップ:', e.message);
    } finally {
        hideLoadingModal();
    }

    // 過去年度列の value → ラベル変換
    initPastYearValues();

    // 過去年度列のコメントツールチップ初期化
    initPastComments();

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

    // 過去年度列の高さを選択項目に合わせる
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