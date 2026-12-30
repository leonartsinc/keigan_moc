/* 360°一覧（査定。115）：評価者ごとの列を足す（c=2 はその左に参照列も） */
/* 共通の初期化・部品（スライダー・アコーディオン・目次・トースト等）は assessment-common.js にある */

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

initAssessmentPage({
    data: { src: 'data/assessment_approval_data.js', name: 'ASSESSMENT_APPROVAL_DATA' },
    beforeLoad() {
        // 表示モード（c=2：参照列あり）をクラスに反映（列数に応じたグリッド幅の切り替え）
        document.body.classList.toggle('is-self-eval-mode', isSelfEvalMode());
        insertMainEvalHeaders();
        insertMainEvalColumns();
    },
    applyItem(dl, itemData) {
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
    },
    afterLoad() {
        // 評価者列：本人の選択状態から値を補完（モック表示）
        populateMainEvalValues();
    },
});
