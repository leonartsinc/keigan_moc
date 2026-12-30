/* 上長評価の個別画面（104・106）：過去年度列の左に「本人評価」列（106 は「上長評価」列も）を足す */
/* 共通の初期化・部品（スライダー・アコーディオン・目次・トースト等）は assessment-common.js にある */

// 人物のメイン年度評価列：ヘッダー挿入（各 c-tier__header の h3 の前）
// manager2-page（106_assessment_manager2.html）では、本人評価の左に上長評価列も追加する
function insertMainEvalHeaders() {
    const isManagerEvalPage = document.body.classList.contains('manager2-page');
    document.querySelectorAll('div.c-tier__header').forEach(hdr => {
        const h3 = hdr.querySelector(':scope > h3');
        if (!h3) return;
        if (isManagerEvalPage) {
            const managerH = document.createElement('h3');
            managerH.className = 'manager-eval-hd';
            managerH.textContent = '上長評価';
            hdr.insertBefore(managerH, h3);
        }
        const newH = document.createElement('h3');
        newH.className = 'main-eval-hd';
        newH.textContent = '本人評価';
        hdr.insertBefore(newH, h3);
    });
}

// 人物のメイン年度評価列：dd を最初の past-val の前に挿入
// manager2-page では、本人評価（main-eval-val）と同じ形の上長評価列（manager-eval-val）をさらに左に追加する
function insertMainEvalColumns() {
    const isManagerEvalPage = document.body.classList.contains('manager2-page');
    document.querySelectorAll('div.c-subsection dl').forEach(dl => {
        const firstPastDd = dl.querySelector(':scope > dd.past-val');
        if (!firstPastDd) return;

        const cloneEmptyValDd = (className) => {
            const dd = firstPastDd.cloneNode(true);
            dd.classList.remove('past-val', 'past-has-comment', 'past-no-comment');
            dd.classList.add(className);
            dd.removeAttribute('data-past-comment');
            dd.removeAttribute('data-tooltip');
            dd.querySelectorAll('li[data-past]').forEach(li => {
                li.dataset.past = '';
                li.textContent = '';
            });
            return dd;
        };

        if (isManagerEvalPage) {
            dl.insertBefore(cloneEmptyValDd('manager-eval-val'), firstPastDd);
        }
        dl.insertBefore(cloneEmptyValDd('main-eval-val'), firstPastDd);
    });
}

initAssessmentPage({
    data: { src: 'data/assessment_approval_data.js', name: 'ASSESSMENT_APPROVAL_DATA' },
    beforeLoad() {
        insertMainEvalHeaders();
        insertMainEvalColumns();
    },
    applyItem(dl, itemData) {
        // 本年評価値（data-past）
        const evalDd = dl.querySelector(':scope > dd.main-eval-val');
        if (!itemData.mainYearValue || !evalDd) return;
        const evalLis = evalDd.querySelectorAll(':scope > ul > li[data-past]');
        itemData.mainYearValue.forEach((v, i) => {
            if (evalLis[i]) evalLis[i].dataset.past = v;
        });
    },
    afterLoad(dataLoaded) {
        // 本年評価列：JSON を読めなかった場合のみ DOM の選択状態から補完
        if (!dataLoaded) populateMainEvalValues();
    },
});
