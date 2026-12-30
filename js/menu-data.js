// ========================================================
// サイドメニューの定義（メニュー項目・リンク先）
// ダッシュボード（index.html）を含む、common.js を使う全ページで共通。
// メニューを変えるときはこのファイルだけを直す。
// 読み込み順：js/menu-data.js → js/common.js
// ========================================================

const menuData = {

  personal: {
    title: "フリーランス",
    items: [
       { section: "パーソナルナレッジ" },
      "プロフィール"
    ]
  },

  individual: {
    title: "個　人",
    items: [
       { section: "パーソナルナレッジ" },
      "プロフィール",
       { section: "目標管理" },
      "MBO一覧",
       { section: "アセスメント" },
      "360°一覧"
    ]
  },

  supervisor: {
    title: "管　理　者",
    items: [
       { section: "管理業務" },
      "従業員一覧",
      "経歴書一覧",
      "職務経歴一覧",
      "MBO一覧",
      "アセスメント一覧",
       { section: "組織" },
      "組織ツリー",
      "配属シミュレーション",
      "相性分析",
       { section: "エンゲージメント" },
      "パルスサーベイ",
      "ストレスチェック"
    ]
  },

  administrator: {
    title: "システム管理者",
    items: [
       { section: "締め処理" },
      "年度確定",
       { section: "請求管理" },
      "ご利用プラン/請求一覧",
       { section: "情報管理" },
      "ユーザ一覧",
      "設定"
    ]
  }

};

// サブメニュー項目 → 作成済みページのリンク先（メニュー種別ごと）
const PAGE_LINKS = {
  "personal:プロフィール": "050_profile.html?c=2",
  "individual:プロフィール": "050_profile.html?c=1",
  "individual:MBO一覧": "070_mbo_list.html",
  "individual:360°一覧": "110_360_list.html",
  "supervisor:従業員一覧": "090_employee_list.html",
  "supervisor:経歴書一覧": "082_career_document_list.html",
  "supervisor:職務経歴一覧": "084_work_history_list.html",
  "supervisor:MBO一覧": "070_mbo_list.html",
  "supervisor:アセスメント一覧": "100_assessment_list.html",
  "administrator:年度確定": "120_assessment_finalize.html",
  "administrator:ご利用プラン/請求一覧": "130_billing_list.html",
  "administrator:ユーザ一覧": "040_user_list.html",
  "administrator:設定": "012_settings.html",
};

// ヘッダー・フッターが共通コンポーネント化済みのページ
// → 同一タブで遷移。未対応のページ → 別タブで開く
const UNIFIED_HEADER_PAGES = new Set([
  "000_new_application.html",
  "010_system_admin_registration.html",
  "012_settings.html",
  "040_user_list.html",
  "042_user_registration.html",
  "050_profile.html",
  "060_work_history.html",
  "070_mbo_list.html",
  "072_mbo.html",
  "080_career_document_individual.html",
  "082_career_document_list.html",
  "084_work_history_list.html",
  "090_employee_list.html",
  "100_assessment_list.html",
  "110_360_list.html",
  "120_assessment_finalize.html",
  "130_billing_list.html",
]);

function pageLinkAttrs(href) {
  if (!href || href === "#") return "";
  const file = href.split("?")[0].split("#")[0];
  return UNIFIED_HEADER_PAGES.has(file) ? "" : 'target="_blank" rel="noopener"';
}
