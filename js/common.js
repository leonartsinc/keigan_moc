// options.guest = true：ログイン前画面用（ロゴのみのヘッダー。ヘルプ・ユーザーアイコン・サイドメニューなし）
// URL に single=1（または options.singleTab = true）：単独タブ（別タブで開いた画面）。ヘッダーとフッターだけを表示し、
//   サイドメニュー・ぱんくず・ロゴのリンクは出さない（タイトル・ヘルプ・ユーザーアイコンは残す。ユーザーアイコンは表示のみでメニューは出さない）。本文の角丸の枠は左右に少し余白を残す
const IS_SINGLE_TAB = new URLSearchParams(location.search).get("single") === "1";

// 今のページが単独タブか（single=1、または mountHeader の options.singleTab。mountHeader で確定する）
let isSingleTabPage = IS_SINGLE_TAB;

// ========================================================
// Component: UnsavedChangesGuard（未保存の変更があるまま画面を離れるときの警告）
// - 画面内のリンク（ぱんくず・メニュー・ロゴ等）、navigateTo()、キャンセル（leavePageOnCancel）では独自の確認ダイアログ（ConfirmDialog）を出す
// - 再読み込み・タブを閉じる・URL 直接入力・ブラウザの戻るは beforeunload（文言はブラウザ標準で固定）
// 各画面の使い方：
//   watchUnsavedChanges(root)      … root 内の入力（input／change）で「変更あり」にする。
//                                      [data-unsaved-ignore]（絞り込み・コメント欄等）とモーダル内は対象外
//   markUnsaved()                  … 行の追加・削除・並べ替えなど、入力以外で内容を変えたとき
//   setUnsavedChangesCheck(fn)     … 画面側で変更の有無を判定する関数（保存済みの状態と比べる等）を登録
//   markSaved()                    … 保存・取り消しの後に「変更なし」に戻す
// Angular 化：hasUnsavedChanges() ＝ 各画面コンポーネントの hasUnsavedChanges()（Reactive Forms の form.dirty 等）、
//   confirmLeavePage() ＝ CanDeactivate ガード、beforeunload ＝ @HostListener('window:beforeunload')
// ========================================================
let unsavedFlag = false;
const unsavedChecks = [];
let leaveConfirmed = false; // 確認済みの移動で beforeunload の警告を重ねて出さないため

function markUnsaved() { unsavedFlag = true; }
function markSaved() { unsavedFlag = false; }
function setUnsavedChangesCheck(fn) { unsavedChecks.push(fn); }
function hasUnsavedChanges() {
  return unsavedFlag || unsavedChecks.some(fn => fn());
}

function watchUnsavedChanges(root) {
  const el = typeof root === "string" ? document.querySelector(root) : root;
  if (!el) return;
  const onEdit = e => {
    if (e.target.closest("[data-unsaved-ignore], .fixed.inset-0")) return;
    markUnsaved();
  };
  el.addEventListener("input", onEdit);
  el.addEventListener("change", onEdit);
}

// ========================================================
// Component: ConfirmDialog（確認ダイアログ。共通モーダルのデザインで表示し、結果を Promise で返す）
//   showConfirmDialog({ title, message, okLabel, cancelLabel }) → 「OK 側」なら true、閉じる・Esc・背景クリックは false
//   Angular 化：共通の確認ダイアログコンポーネント（afterClosed() 等で結果を返す）に置き換える
// ========================================================
function showConfirmDialog({ title, message, okLabel = "OK", cancelLabel = "キャンセル", danger = false }) {
  return new Promise(resolve => {
    const root = document.createElement("div");
    root.className = "fixed inset-0 z-[60] flex items-center justify-center";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    // ボタンの並び：左が「とどまる」側（キャンセルと同じ配色・既定で選択）、右が「OK」側（danger なら赤枠）
    root.innerHTML = `
      <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" data-dialog-result="false"></div>
      <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div class="flex items-center justify-between px-6 pt-5 pb-3">
          <h2 class="text-base font-semibold text-gray-800"></h2>
          <button type="button" class="text-gray-400 hover:text-gray-600" data-dialog-result="false" title="閉じる">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <p class="dk-dialog-message text-gray-700"></p>
        <div class="flex gap-3 px-6 py-5">
          <button type="button" class="dk-dialog-btn dk-dialog-btn-cancel" data-dialog-result="false"></button>
          <button type="button" class="dk-dialog-btn ${danger ? "dk-dialog-btn-danger" : "dk-dialog-btn-primary"}" data-dialog-result="true"></button>
        </div>
      </div>`;
    root.querySelector("h2").textContent = title;
    root.querySelector(".dk-dialog-message").textContent = message;
    const [stayBtn, okBtn] = root.querySelectorAll(".dk-dialog-btn");
    stayBtn.textContent = cancelLabel;
    okBtn.textContent = okLabel;

    const close = result => {
      document.removeEventListener("keydown", onKey, true);
      root.remove();
      resolve(result);
    };
    const onKey = e => {
      if (e.key === "Escape") { e.preventDefault(); close(false); }
    };
    root.addEventListener("click", e => {
      const target = e.target.closest("[data-dialog-result]");
      if (target) close(target.dataset.dialogResult === "true");
    });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(root);
    stayBtn.focus();
  });
}

// 変更があれば確認する。離れてよければ true（Promise。Angular の CanDeactivate ガードと同じく結果を待つ）
async function confirmLeavePage() {
  if (!hasUnsavedChanges()) return true;
  const ok = await showConfirmDialog({
    title: "変更が保存されていません",
    message: "このまま画面を離れると、変更内容は失われます。\n画面を離れてもよろしいですか？",
    cancelLabel: "編集を続ける",
    okLabel: "画面を離れる",
  });
  if (ok) {
    leaveConfirmed = true;
    setTimeout(() => { leaveConfirmed = false; }, 1000); // 移動しなかった場合（ダウンロード等）に備えて戻す
  }
  return ok;
}

// JS から画面を移動するときはこれを使う（window.location.href への直接代入の代わり）
async function navigateTo(url) {
  if (await confirmLeavePage()) window.location.href = url;
}

window.addEventListener("beforeunload", e => {
  if (leaveConfirmed || !hasUnsavedChanges()) return;
  e.preventDefault();
  e.returnValue = "";
});

// 画面内のリンク（同じタブで移動するもの）をクリックしたときの確認
// 変更があるときはいったん移動を止め、確認ダイアログで「画面を離れる」を選んだときだけ移動する
document.addEventListener("click", e => {
  const link = e.target.closest?.("a[href]");
  if (!link || e.defaultPrevented) return;
  if (link.target === "_blank" || link.hasAttribute("download") || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const href = link.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;
  if (!hasUnsavedChanges()) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  confirmLeavePage().then(ok => { if (ok) window.location.href = link.href; });
}, true);

// Component: CancelNavigation（画面のキャンセルボタン共通の動き）
// - 単独タブ：タブを閉じる
// - それ以外：ぱんくずの 1 つ前の画面（ぱんくず内の最後のリンク）に戻る。前の画面がなければダッシュボード
// - どちらも、未保存の変更があれば先に確認する
async function leavePageOnCancel() {
  if (!(await confirmLeavePage())) return; // 未保存の変更があれば確認（UnsavedChangesGuard）
  if (isSingleTabPage) {
    window.close();
    // URL を直接開いたタブなど、スクリプトから閉じられない場合の案内
    setTimeout(() => {
      if (!window.closed) alert("このタブを閉じてください（ブラウザの制限で自動では閉じられません）");
    }, 300);
    return;
  }
  const links = document.querySelectorAll(".site-breadcrumb a[href]");
  window.location.href = links.length ? links[links.length - 1].href : "index.html";
}

// 別タブで開くページの URL に単独タブの目印（single=1）を付ける
function singleTabUrl(url) {
  return url + (url.includes("?") ? "&" : "?") + "single=1";
}

// ログインユーザー（モックデータ。ヘッダーのタイトル表示に使用）
const CURRENT_USER = {
  name: "丸尾　幹",
  company: "株式会社レオンアーツ",
};

function mountHeader(title, options = {}) {
  const placeholder = document.getElementById('app-header');
  if (!placeholder) return;
  // 単独タブもログイン前画面と同じロゴのみのヘッダー（サイドメニューなし）にする
  // 評価系の独立画面（102〜115）は常に別タブで開くため、options.singleTab で単独タブにする
  const isSingleTab = IS_SINGLE_TAB || options.singleTab === true;
  const isGuest = options.guest === true;
  // サイドメニューとロゴのリンクを出さない（ログイン前画面・単独タブ）。
  // 単独タブはタイトル・ヘルプ・ユーザーアイコンは残す
  const noMenu = isGuest || isSingleTab;
  isSingleTabPage = isSingleTab;
  if (isSingleTab) {
    document.body.classList.add("is-single-tab");
    const main = document.getElementById("mainContent");
    if (main) {
      // サイドメニュー分の余白（margin-left:78px）をやめ、左右に同じ幅の余白を残す
      main.style.marginLeft = "12px";
      main.style.width = "calc(100% - 24px)";
    }
  }
  // ロゴ：LOGO02（暗い背景用の白文字ロゴ）
  const logoImg = `<img src="img/LOGO02.png"
                  alt="ロゴ"
                  class="h-9 object-contain">`;
  placeholder.outerHTML = `
    <!-- Component: Header -->
    <header class="hidden md:flex fixed z-40
                    top-0 left-0 right-0
                    h-14
                    py-2 px-3
                    backdrop-blur-md
                    bg-neutral-800
                    justify-between items-center">

      <!-- 左エリア -->
      <div class="flex items-center gap-3">

        <!-- ロゴ -->
        <div id="sidebarLogo"
            class="${noMenu ? "pl-2" : "pl-16"} pr-2 py-2 flex items-center gap-3">
          <div class="flex items-center pr-4 shrink-0">
            ${noMenu ? logoImg : `<a href="index.html">${logoImg}</a>`}
          </div>
        </div>

        <!-- タイトル（index.html と同じ表示。ログイン前画面では非表示） -->
        ${isGuest ? "" : `<h1 class="sticky top-0 z-30
                  pl-12 pt-5 pb-4
                  text-white">
          <span class="text-sm">${CURRENT_USER.name}</span>
          <span class="ml-2 text-xs">さんのダッシュボード</span>
          <span class="ml-2 text-xs">【　${CURRENT_USER.company}　】</span>
        </h1>`}

      </div>

      <!-- 右エリア（ログイン前画面では非表示） -->
      ${isGuest ? "" : `<div class="flex items-center gap-4 relative">

        <!-- ヘルプ -->
        <button
          class="w-8 h-8 flex items-center justify-center
                rounded-full
                text-white
                hover:bg-amber-400
                hover:text-white
                transition"
          title="ヘルプ">
          <span class="text-sm font-semibold">?</span>
        </button>

        <!-- ユーザーアイコン（単独タブは表示のみ。クリックしてもメニューを出さない） -->
        ${isSingleTab ? `<span class="block w-8 h-8 rounded-full overflow-hidden">
          <img src="img/丸アイコン_丸尾2.png"
              class="w-full h-full object-cover"
              alt="ユーザー画像">
        </span>` : `<button onclick="toggleUserMenu(event)"
                class="w-8 h-8 rounded-full overflow-hidden hover:ring-1 hover:ring-orange-300 transition"
                title="アカウント">
          <img src="img/丸アイコン_丸尾2.png"
              class="w-full h-full object-cover"
              alt="ユーザー画像">
        </button>`}

        <!-- ユーザーメニュー（単独タブでは出さない） -->
        ${isSingleTab ? "" : `<div id="userMenu"
            onclick="event.stopPropagation()"
            class="p-2 hidden absolute right-0 top-11 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 transition duration-200">

          <!-- 上部プロフィール -->
          <div class="p-4 bg-gray-100">
            <div class="flex items-center gap-3">
              <div class="w-20 h-20 rounded-full overflow-hidden">
                <img src="img/丸アイコン_丸尾2.png"
                    class="w-full h-full object-cover">
              </div>
              <div>
                <p class="font-bold text-sm">丸尾 幹</p>
                <p class="text-xs text-gray-500">株式会社レオンアーツ</p>
                <p class="text-xs text-blue-500">k-maruo@leonarts.co.jp</p>
                <p class="text-xs text-gray-500">一般ユーザ</p>
              </div>
            </div>
          </div>

          <div class="p-4 border-b border-gray-100 ">
            <div class="flex items-center gap-3">
              <div>
                <p class="font-bold text-xs">問い合わせ番号</p>
              </div>
            </div>
            <div class="pt-2 flex items-center justify-center gap-3">
              <div>
                <p class="p-3 rounded-xl text-lg text-neutral-700 border border-neutral-200 justify-center">S133185-65127</p>
              </div>
            </div>
          </div>

          <!-- メニュー -->
          <div class="py-0 text-xs font-medium">
            <a href="#"
              class="flex items-center px-4 py-3 rounded hover:bg-amber-400 hover:text-white">
              パスワード変更
            </a>
            <div class="border-t border-gray-100"></div>
            <a href="020_login.html"
              class="flex items-center px-4 py-3 rounded hover:bg-amber-400 hover:text-white">
              ログアウト
            </a>
          </div>
        </div>`}

      </div>`}

    </header>
    <!-- /Component: Header -->

    <!-- Component: MobileHeader -->
    <header class="md:hidden shadow p-4 flex justify-between items-center bg-white">
      ${noMenu ? `<span class="w-8"></span>` : `<button onclick="toggleSidebar()" class="text-xl">☰</button>`}
      <h1 class="font-bold">${title}</h1>
      ${isGuest ? `<span class="w-8"></span>` : `<div class="w-8 h-8 bg-gray-300 rounded-full"></div>`}
    </header>
    <!-- /Component: MobileHeader -->
${noMenu ? "" : `
    <!-- Component: Sidebar（アイコンメニュー／デフォルト閉じた状態） -->
    <aside id="sidebar"
      class="fixed z-50 top-0 left-0
            w-[66px]
            h-screen
            bg-neutral-900
            text-white
            backdrop-blur-md
            transition-all duration-300 ease-out
            overflow-visible">

      <nav class="pl-0 pr-0 pt-0 pb-0 text-sm space-y-0">

        <!-- ダッシュボードアイコン -->
        <div>
          <button
            onclick="toggleSubSidebar()"
            class="w-full flex justify-between items-center
                    px-3 py-3
                    hover:text-amber-400
                    hover:bg-neutral-800
                    transition-all duration-200 ease-out group">

            <div class="flex items-center justify-center w-full">
              <svg xmlns="http://www.w3.org/2000/svg"
                  class="w-4 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24">
                <circle cx="5" cy="5" r="1.5"/>
                <circle cx="12" cy="5" r="1.5"/>
                <circle cx="19" cy="5" r="1.5"/>
                <circle cx="5" cy="12" r="1.5"/>
                <circle cx="12" cy="12" r="1.5"/>
                <circle cx="19" cy="12" r="1.5"/>
                <circle cx="5" cy="19" r="1.5"/>
                <circle cx="12" cy="19" r="1.5"/>
                <circle cx="19" cy="19" r="1.5"/>
              </svg>
            </div>
          </button>
        </div>

        <div class="py-2"></div>

        <!-- 個人 -->
        <div>
          <div class="relative group">
            <button data-menu="personal" onclick="openSubMenu('personal')"
              class="w-full flex justify-between items-center
                      px-3 py-3
                      hover:text-amber-400
                      hover:bg-neutral-800
                      transition-all duration-200 ease-out group">
              <div class="flex items-center justify-center w-full">
                <svg xmlns="http://www.w3.org/2000/svg"
                    class="w-4 h-8 group-hover:text-amber-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.118a7.5 7.5 0 0115 0A17.933 17.933 0 0112 21.75a17.933 17.933 0 01-7.5-1.632z"/>
                </svg>
              </div>
            </button>
          </div>
        </div>

        <!-- 企業【個人】 -->
        <div>
          <div class="relative group">
            <button data-menu="individual" onclick="openSubMenu('individual')"
              class="w-full flex justify-between items-center
                    px-3 py-3
                    hover:text-amber-400
                    hover:bg-neutral-800
                    transition-all duration-200 ease-out group">
              <div class="flex items-center justify-center w-full">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-8 group-hover:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 21h18M9 8h6m-6 4h6m-6 4h6M5 21V3h14v18"/>
                </svg>
              </div>
            </button>
          </div>
        </div>

        <!-- 企業【管理者】 -->
        <div>
          <div class="relative group">
            <button data-menu="supervisor" onclick="openSubMenu('supervisor')"
              class="w-full flex justify-between items-center
                      px-3 py-3
                      hover:text-amber-400
                      hover:bg-neutral-800
                      transition-all duration-200 ease-out  group">
              <div class="relative flex items-center justify-center w-full">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-8 group-hover:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 21h16M7 21V7l5-4 5 4v14M9 10h.01M9 13h.01M9 16h.01M15 10h.01M15 13h.01M15 16h.01"/>
                </svg>
                <span class="absolute
                              top-1
                              right-0
                              bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400
                              text-white
                              text-[9px]
                              w-4
                              h-4
                              rounded-full
                              flex items-center justify-center">
                  10
                </span>
              </div>
            </button>
          </div>
        </div>

        <!-- 企業【システム管理者】 -->
        <div>
          <div class="relative group">
            <button data-menu="administrator" onclick="openSubMenu('administrator')"
              class="w-full flex justify-between items-center
                      px-3 py-3
                      hover:text-amber-400
                      hover:bg-neutral-800
                      transition-all duration-200 ease-out  group">
              <div class="flex items-center justify-center w-full">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-8 group-hover:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.8"
                        d="M12 4l8 4-8 4-8-4 8-4z"/>
                  <path stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.8"
                        d="M4 12l8 4 8-4"/>
                  <path stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.8"
                        d="M4 16l8 4 8-4"/>
                </svg>
              </div>
            </button>
          </div>
        </div>

      </nav>
    </aside>
    <!-- /Component: Sidebar -->

    <!-- Overlay（モバイル用） -->
    <div id="overlay" onclick="toggleSidebar()"
      class="fixed inset-0 bg-black bg-opacity-50 hidden md:hidden z-40">
    </div>

    <!-- Component: SubSidebar（デフォルト閉じた状態） -->
    <aside id="subSidebar"
      class="fixed z-30 top-14
            left-[66px]
            h-[calc(100vh-56px)]
            overflow-hidden
            transition-all duration-300 ease-out
            sub-sidebar-collapsed">

      <div class="px-4 pt-9 pb-4">
        <h2 id="subSidebarTitle"
            class="font-semibold text-sm text-white text-center">
          メニュー
        </h2>
      </div>

      <div id="subSidebarContent"
            class="text-xs text-white">
      </div>
    </aside>
    <!-- /Component: SubSidebar -->`}
  `;

  if (!noMenu) markCurrentMenu();
}

function mountFooter() {
  const placeholder = document.getElementById('app-footer');
  if (!placeholder) return;
  placeholder.outerHTML = `
    <!-- Component: Footer -->
    <footer class="mt-auto bg-neutral-800">
      <div class="px-6 py-4
                  flex flex-col md:flex-row
                  items-center justify-between
                  gap-3 text-xs text-white">
        <div class="flex items-center gap-4">
          <a href="#" class="hover:text-amber-400 transition">利用規約</a>
          <span>|</span>
          <a href="#" class="hover:text-amber-400 transition">プライバシーポリシー</a>
          <span>|</span>
          <a href="#" class="hover:text-amber-400 transition">お問い合わせ</a>
        </div>
        <div class="flex items-center gap-2">
          <img src="img/siteicon.png" class="w-8 h-8">
          <span class="text-xs">© 2026 LEON ARTS Inc.</span>
        </div>
      </div>
    </footer>
    <!-- /Component: Footer -->
  `;
}

// ========================================================
// Component: AppSidebarNav
// index.html と共通のメニュー定義／挙動（デフォルトは閉じた状態）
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
      "ＭＢＯ一覧",
       { section: "アセスメント" },
      "３６０℃評価"
    ]
  },

  supervisor: {
    title: "管　理　者",
    items: [
       { section: "管理業務" },
      "従業員一覧",
      "経歴書一覧",
      "職務経歴一覧",
      "ＭＢＯ一覧",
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
      "支払履歴（カード払い）",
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
  "individual:ＭＢＯ一覧": "070_mbo_list.html",
  "individual:３６０℃評価": "110_360_list.html",
  "supervisor:従業員一覧": "090_employee_list.html",
  "supervisor:経歴書一覧": "082_career_document_list.html",
  "supervisor:職務経歴一覧": "084_work_history_list.html",
  "supervisor:ＭＢＯ一覧": "070_mbo_list.html",
  "supervisor:アセスメント一覧": "100_assessment_list.html",
  "administrator:年度確定": "120_assessment_finalize.html",
  "administrator:支払履歴（カード払い）": "130_billing_list.html",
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

// サブメニュー項目のリンク先が、今開いているページかどうか
// （ファイル名が一致し、リンクに c= があれば c も一致。c 未指定・不正値は c=1 扱い）
function isCurrentPageLink(href) {
  if (!href || href === "#") return false;
  const url = new URL(href, location.href);
  const file = url.pathname.split("/").pop();
  const currentFile = location.pathname.split("/").pop() || "index.html";
  if (file !== currentFile) return false;
  const linkC = url.searchParams.get("c");
  if (!linkC) return true;
  const c = new URLSearchParams(location.search).get("c");
  return linkC === (["1", "2", "3"].includes(c) ? c : "1");
}

// 今開いているページが属するメニュー（personal / individual など）
// 同じページが複数メニューにある場合（ＭＢＯ一覧 など）は、サブメニューで最後にクリックしたメニューを優先する
const CURRENT_MENU_STORAGE_KEY = "sidebarCurrentMenu";

function findCurrentPageMenu() {
  const menus = Object.keys(menuData);
  const hasCurrentLink = menu =>
    Object.entries(PAGE_LINKS).some(([key, href]) => key.startsWith(menu + ":") && isCurrentPageLink(href));
  let stored = null;
  try { stored = sessionStorage.getItem(CURRENT_MENU_STORAGE_KEY); } catch (e) {}
  if (stored && menus.includes(stored) && hasCurrentLink(stored)) return stored;
  return menus.find(hasCurrentLink) || null;
}

// サイドバーのアイコン：今開いているページが属するメニューを、サブメニューを閉じていてもホバー時と同じ見た目にする
function markCurrentMenu() {
  const menu = findCurrentPageMenu();
  document.querySelectorAll("[data-menu]").forEach(btn => {
    btn.classList.toggle("is-current-menu", btn.dataset.menu === menu);
  });
}

// サブメニュー項目をクリックしたら、どのメニューから開いたかを記録する
document.addEventListener("click", function (e) {
  const link = e.target.closest?.("#subSidebarContent a[data-owner-menu]");
  if (!link) return;
  try { sessionStorage.setItem(CURRENT_MENU_STORAGE_KEY, link.dataset.ownerMenu); } catch (e) {}
});

let currentMenu = null;

function toggleSidebar() {
  document.getElementById("sidebar")?.classList.toggle("-translate-x-full");
  document.getElementById("overlay")?.classList.toggle("hidden");
}

function toggleUserMenu(event) {
  event.stopPropagation();
  document.getElementById("userMenu")?.classList.toggle("hidden");
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleSubSidebar() {
  const subSidebar = document.getElementById("subSidebar");
  const mainContent = document.getElementById("mainContent");
  if (!subSidebar || !mainContent) return;

  // 閉じる
  if (!subSidebar.classList.contains("sub-sidebar-collapsed")) {
    subSidebar.classList.add("sub-sidebar-collapsed");
    mainContent.style.marginLeft = "78px";
    mainContent.style.width = "calc(100% - 80px)";
    return;
  }

  // 開く
  subSidebar.classList.remove("sub-sidebar-collapsed");
  mainContent.style.marginLeft = "290px";
  mainContent.style.width = "calc(100% - 292px)";
}

function openSubMenu(menu) {

  document.querySelectorAll("[data-menu]").forEach(btn => {
    btn.classList.remove("bg-neutral-800", "text-white");
  });

  const subSidebar = document.getElementById("subSidebar");
  const mainContent = document.getElementById("mainContent");
  const subSidebarTitle = document.getElementById("subSidebarTitle");
  const subSidebarContent = document.getElementById("subSidebarContent");
  if (!subSidebar || !mainContent || !subSidebarTitle || !subSidebarContent) return;

  if (currentMenu === menu) {

    currentMenu = null;

    document.querySelector(`[data-menu="${menu}"]`)
      ?.classList.remove("bg-neutral-800", "text-white");

    subSidebar.classList.add("sub-sidebar-collapsed");
    mainContent.style.marginLeft = "78px";
    mainContent.style.width = "calc(100% - 80px)";

    return;
  }

  currentMenu = menu;

  document.querySelector(`[data-menu="${menu}"]`)
    ?.classList.add("bg-neutral-800", "text-white");

  const data = menuData[menu];
  if (!data) return;

  subSidebarTitle.textContent = data.title;
  subSidebarContent.innerHTML = "";

  data.items.forEach(item => {

    // タイトル行
    if (typeof item === "object" && item.section) {
      subSidebarContent.innerHTML += `
        <div class="px-4 mt-2 mb-2">
          <div class="flex items-center gap-2 py-2 border-b border-zinc-400">
            <span class="
              text-xs
              text-zinc-400
              tracking-wider
              whitespace-nowrap">
              ${item.section}
            </span>
          </div>
        </div>
      `;
      return;
    }

    // 通常メニュー
    let clickAction = "";

    switch (item) {

      case "アセスメント":
        clickAction = `onclick="scrollToSection('assessmentSection'); return false;"`;
        break;

      case "ＭＢＯ":
        clickAction = `onclick="scrollToSection('mboSection'); return false;"`;
        break;

      case "経歴":
        clickAction = `onclick="scrollToSection('careerSection'); return false;"`;
        break;

    }

    const href = PAGE_LINKS[menu + ':' + item];
    const isCurrent = isCurrentPageLink(href) && menu === findCurrentPageMenu();

    subSidebarContent.innerHTML += `
      <a href="${href || '#'}"
        ${pageLinkAttrs(href)}
        ${clickAction}
        ${isCurrent ? 'aria-current="page"' : ''}
        data-owner-menu="${menu}"
        class="
            ${isCurrent ? 'is-current' : ''}
            block
            px-4 py-3
            mx-2 my-1
            rounded
            font-semibold
            hover:bg-amber-400
            hover:text-white
            transition-all">
          ${item}
      </a>
    `;
  });

  subSidebar.classList.remove("sub-sidebar-collapsed");
  mainContent.style.marginLeft = "290px";
  mainContent.style.width = "calc(100% - 292px)";
}

// メニュー外クリックで閉じる
document.addEventListener("click", function () {
  document.getElementById("userMenu")?.classList.add("hidden");
});
