// options.guest = true：ログイン前画面用（ロゴのみのヘッダー。ヘルプ・ユーザーアイコン・サイドメニューなし）
// URL に single=1（または options.singleTab = true）：単独タブ（別タブで開いた画面）。ヘッダーとフッターだけを表示し、
//   サイドメニュー・ぱんくず・ロゴのリンクは出さない（タイトル・ヘルプ・ユーザーアイコンは残す。ユーザーアイコンは表示のみでメニューは出さない）。本文の角丸の枠は左右に少し余白を残す
// ダッシュボード（index.html）用
//   options.headerExtra      ：ヘッダー右側（ヘルプの左）に足す HTML
//   options.openMenu         ：最初から開いておくメニュー（personal など）。省略時は閉じた状態
//   options.onMenuOpen(menu) ：メニューを開いたときの画面側の処理（openMenu で最初に開くときは呼ばない）
//   options.mobileHeader = false：スマートフォン幅用のヘッダーを出さない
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
    if (e.target.closest("[data-unsaved-ignore], .c-modal, .fixed.inset-0")) return;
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
    root.className = "c-modal c-modal--confirm is-open";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    // ボタンの並び：左が「とどまる」側（キャンセルと同じ配色・既定で選択）、右が「OK」側（danger なら赤枠）
    root.innerHTML = `
      <div class="c-modal__backdrop" data-dialog-result="false"></div>
      <div class="c-modal__panel">
        <div class="c-modal__head">
          <h2 class="c-modal__title"></h2>
          <button type="button" class="c-modal__close" data-dialog-result="false" title="閉じる">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <p class="dk-dialog-message"></p>
        <div class="c-modal__foot">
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

// ========================================================
// Component: Modal（画面の HTML に書いたモーダルの開閉。css は layout.css・components.css の Component: Modal）
//   showModal(id)／hideModal(id) … モーダル（c-modal の要素）を開く／閉じる。値の初期化や保存は各画面で行う
//   data-modal-close             … モーダル内のこの属性を付けた要素（×・キャンセル・背景）を押すと閉じる
//   Angular 化：共通のモーダル枠コンポーネント（中身は ng-content）と、開閉の Signal に置き換える
// ========================================================
// 枠は c-modal（is-open で表示）。まだ Tailwind の枠（.fixed.inset-0 と hidden）を使う画面にも対応する
function toggleModal(id, open) {
  const modal = document.getElementById(id);
  if (modal.classList.contains("c-modal")) modal.classList.toggle("is-open", open);
  else modal.classList.toggle("hidden", !open);
}
function showModal(id) { toggleModal(id, true); }
function hideModal(id) { toggleModal(id, false); }

document.addEventListener("click", e => {
  const modal = e.target.closest?.("[data-modal-close]")?.closest(".c-modal, .fixed.inset-0");
  if (modal) hideModal(modal.id);
});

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
      if (!window.closed) alert("このタブを閉じて下さい（ブラウザの制限で自動では閉じられません）");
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
                  class="app-header__logo-img">`;
  placeholder.outerHTML = `
    <!-- Component: Header -->
    <header class="app-header">

      <!-- 左エリア -->
      <div class="app-header__left">

        <!-- ロゴ -->
        <div id="sidebarLogo"
            class="app-header__logo${noMenu ? " app-header__logo--no-menu" : ""}">
          <div class="app-header__logo-link">
            ${noMenu ? logoImg : `<a href="index.html">${logoImg}</a>`}
          </div>
        </div>

        <!-- タイトル（index.html と同じ表示。ログイン前画面では非表示） -->
        ${isGuest ? "" : `<h1 class="app-header__title">
          <span class="app-header__title-name">${CURRENT_USER.name}</span>
          <span class="app-header__title-sub">さんのダッシュボード</span>
          <span class="app-header__title-sub">【　${CURRENT_USER.company}　】</span>
        </h1>`}

      </div>

      <!-- 右エリア（ログイン前画面では非表示） -->
      ${isGuest ? "" : `<div class="app-header__right">
        ${options.headerExtra || ""}
        <!-- ヘルプ -->
        <button
          class="app-header__help"
          title="ヘルプ">
          <span class="app-header__help-mark">?</span>
        </button>

        <!-- ユーザーアイコン（単独タブは表示のみ。クリックしてもメニューを出さない） -->
        ${isSingleTab ? `<span class="app-header__avatar">
          <img src="img/丸アイコン_丸尾2.png"
              class="app-header__avatar-img"
              alt="ユーザ画像">
        </span>` : `<button onclick="toggleUserMenu(event)"
                class="app-header__avatar app-header__avatar--button"
                title="アカウント">
          <img src="img/丸アイコン_丸尾2.png"
              class="app-header__avatar-img"
              alt="ユーザ画像">
        </button>`}

        <!-- ユーザーメニュー（単独タブでは出さない） -->
        ${isSingleTab ? "" : `<div id="userMenu"
            onclick="event.stopPropagation()"
            class="user-menu">

          <!-- 上部プロフィール -->
          <div class="user-menu__profile">
            <div class="user-menu__row">
              <div class="user-menu__photo">
                <img src="img/丸アイコン_丸尾2.png"
                    class="app-header__avatar-img">
              </div>
              <div>
                <p class="user-menu__name">丸尾 幹</p>
                <p class="user-menu__text">株式会社レオンアーツ</p>
                <p class="user-menu__mail">k-maruo@leonarts.co.jp</p>
                <p class="user-menu__text">一般ユーザ</p>
              </div>
            </div>
          </div>

          <div class="user-menu__inquiry">
            <div class="user-menu__row">
              <div>
                <p class="user-menu__label">問い合わせ番号</p>
              </div>
            </div>
            <div class="user-menu__number-wrap">
              <div>
                <p class="user-menu__number">S133185-65127</p>
              </div>
            </div>
          </div>

          <!-- メニュー -->
          <div class="user-menu__links">
            <a href="#"
              class="user-menu__link">
              パスワード変更
            </a>
            <div class="user-menu__divider"></div>
            <a href="020_login.html"
              class="user-menu__link">
              ログアウト
            </a>
          </div>
        </div>`}

      </div>`}

    </header>
    <!-- /Component: Header -->

    ${options.mobileHeader === false ? "" : `<!-- Component: MobileHeader -->
    <header class="app-header-mobile">
      ${noMenu ? `<span class="app-header-mobile__spacer"></span>` : `<button onclick="toggleSidebar()" class="app-header-mobile__menu">☰</button>`}
      <h1 class="app-header-mobile__title">${title}</h1>
      ${isGuest ? `<span class="app-header-mobile__spacer"></span>` : `<div class="app-header-mobile__avatar"></div>`}
    </header>
    <!-- /Component: MobileHeader -->`}
${noMenu ? "" : `
    <!-- Component: Sidebar（アイコンメニュー／デフォルト閉じた状態） -->
    <aside id="sidebar"
      class="app-sidebar">

      <nav class="app-sidebar__nav">

        <!-- ダッシュボードアイコン -->
        <div>
          <button
            onclick="toggleSubSidebar()"
            class="app-sidebar__button">

            <div class="app-sidebar__icon">
              <svg xmlns="http://www.w3.org/2000/svg"
                  class="app-sidebar__svg"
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

        <div class="app-sidebar__space"></div>

        <!-- 個人 -->
        <div>
          <div class="app-sidebar__item">
            <button data-menu="personal" onclick="openSubMenu('personal')"
              class="app-sidebar__button">
              <div class="app-sidebar__icon">
                <svg xmlns="http://www.w3.org/2000/svg"
                    class="app-sidebar__svg"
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
          <div class="app-sidebar__item">
            <button data-menu="individual" onclick="openSubMenu('individual')"
              class="app-sidebar__button">
              <div class="app-sidebar__icon">
                <svg xmlns="http://www.w3.org/2000/svg" class="app-sidebar__svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 21h18M9 8h6m-6 4h6m-6 4h6M5 21V3h14v18"/>
                </svg>
              </div>
            </button>
          </div>
        </div>

        <!-- 企業【管理者】 -->
        <div>
          <div class="app-sidebar__item">
            <button data-menu="supervisor" onclick="openSubMenu('supervisor')"
              class="app-sidebar__button">
              <div class="app-sidebar__icon">
                <svg xmlns="http://www.w3.org/2000/svg" class="app-sidebar__svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 21h16M7 21V7l5-4 5 4v14M9 10h.01M9 13h.01M9 16h.01M15 10h.01M15 13h.01M15 16h.01"/>
                </svg>
                <span class="app-sidebar__badge">
                  10
                </span>
              </div>
            </button>
          </div>
        </div>

        <!-- 企業【システム管理者】 -->
        <div>
          <div class="app-sidebar__item">
            <button data-menu="administrator" onclick="openSubMenu('administrator')"
              class="app-sidebar__button">
              <div class="app-sidebar__icon">
                <svg xmlns="http://www.w3.org/2000/svg" class="app-sidebar__svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
      class="app-overlay">
    </div>

    <!-- Component: SubSidebar（デフォルト閉じた状態） -->
    <aside id="subSidebar"
      class="app-submenu sub-sidebar-collapsed">

      <div class="app-submenu__head">
        <h2 id="subSidebarTitle"
            class="app-submenu__title">
          メニュー
        </h2>
      </div>

      <div id="subSidebarContent"
            class="app-submenu__content">
      </div>
    </aside>
    <!-- /Component: SubSidebar -->`}
  `;

  if (noMenu) return;
  markCurrentMenu();
  if (options.openMenu) openSubMenu(options.openMenu);
  onMenuOpen = options.onMenuOpen || null;
}

function mountFooter() {
  const placeholder = document.getElementById('app-footer');
  if (!placeholder) return;
  placeholder.outerHTML = `
    <!-- Component: Footer -->
    <footer class="app-footer">
      <div class="app-footer__inner">
        <div class="app-footer__links">
          <a href="#" class="app-footer__link">利用規約</a>
          <span>|</span>
          <a href="#" class="app-footer__link">プライバシーポリシー</a>
          <span>|</span>
          <a href="#" class="app-footer__link">お問い合わせ</a>
        </div>
        <div class="app-footer__copyright">
          <img src="img/siteicon.png" class="app-footer__logo">
          <span>© 2026 LEON ARTS Inc.</span>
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

// メニューの定義（menuData・PAGE_LINKS・UNIFIED_HEADER_PAGES・pageLinkAttrs）は js/menu-data.js にある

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
// 同じページが複数メニューにある場合（MBO一覧 など）は、サブメニューで最後にクリックしたメニューを優先する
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
let onMenuOpen = null; // メニューを開いたときの画面側の処理（mountHeader の options.onMenuOpen）

function toggleSidebar() {
  document.getElementById("sidebar")?.classList.toggle("is-closed");
  document.getElementById("overlay")?.classList.toggle("is-open");
}

function toggleUserMenu(event) {
  event.stopPropagation();
  document.getElementById("userMenu")?.classList.toggle("is-open");
}

// ========================================================
// 一覧画面の共通処理（検索の選択肢・全選択のチェック・明細の並べ替え）
// ========================================================

// 検索条件の入力欄の値
function fieldValue(id) {
  return document.getElementById(id).value;
}

// 一覧のデータから、指定した項目の値を重複・空欄なしで取り出す（検索条件の選択肢に使う）
function uniqueValues(rows, key) {
  return [...new Set(rows.map(row => row[key]).filter(v => v))];
}

// Component: SearchSelectOptions
// 検索条件のプルダウンに「全て」＋values の選択肢を作る。
// defaultValue があればそれを選ぶ。なければ作り直す前に選んでいた値を残す（values にあるときだけ）
function renderSelectOptions(selectId, values, defaultValue) {
  const select = document.getElementById(selectId);
  const current = select.value;
  select.innerHTML = ['<option>全て</option>']
    .concat(values.map(v => `<option>${v}</option>`))
    .join("");
  if (defaultValue && values.includes(defaultValue)) select.value = defaultValue;
  else if (values.includes(current)) select.value = current;
}

// Component: CheckAllSync
// 見出しの「全て選択」チェックを、行のチェックの状態に合わせる（一部だけ選択中は中間状態）。
// rowSelector：行のチェックボックスのセレクタ（選べない行を除くときは :not(:disabled) を付ける）
function syncCheckAllState(masterId, rowSelector) {
  const total = document.querySelectorAll(rowSelector).length;
  const checked = document.querySelectorAll(`${rowSelector}:checked`).length;
  const master = document.getElementById(masterId);
  master.indeterminate = checked > 0 && checked < total;
  master.checked = total > 0 && checked === total;
}

// Component: RowSelection（一覧の行の選択）
// 行のチェックと見出しの「全て選択」を連動させ、選んだ行のキーを持つ。検索・並べ替えで描き直しても選択は残る。
//   options.masterId    ：見出しの「全て選択」チェックの id
//   options.rowSelector ：行のチェックボックスのセレクタ（選べない行を除くときは :not(:disabled) を付ける）
//   options.keyOf       ：チェックボックスから行のキー（社員コードなど）を取り出す関数
//   options.onChange    ：選択が変わったとき・描き直したときに呼ぶ関数（件数の表示、ボタンの活性など。省略可）
// 使い方：行の onchange に「rowSelection.onRowChange(this)」、見出しの onchange に「rowSelection.toggleAll(this)」を書き、
//   一覧を描いた後に refresh() を呼ぶ。選んだ行は keys（Set）で参照する
function createRowSelection({ masterId, rowSelector, keyOf, onChange = () => {} }) {
  const keys = new Set();
  const setChecked = (cb, checked) => {
    cb.checked = checked;
    checked ? keys.add(keyOf(cb)) : keys.delete(keyOf(cb));
    cb.closest("tr").classList.toggle("is-checked", checked);
  };
  const refresh = () => {
    syncCheckAllState(masterId, rowSelector);
    onChange();
  };
  return {
    keys,
    refresh,
    onRowChange(cb) {
      setChecked(cb, cb.checked);
      refresh();
    },
    toggleAll(masterCb) {
      document.querySelectorAll(rowSelector).forEach(cb => setChecked(cb, masterCb.checked));
      onChange();
    },
  };
}

// Component: StatusTabs（一覧の絞り込みタブ）
//   initial  ：最初に選んでおくタブ（HTML の is-active と合わせる）
//   onChange ：タブを切り替えたときに呼ぶ関数（一覧の絞り込み直し）
// 使い方：タブの onclick に「xxxStatusTab.select('未', this)」と書き、絞り込みでは matches(行の状態) を使う
function createStatusTab(initial, onChange) {
  let current = initial;
  return {
    matches: status => current === "全て" || status === current,
    select(status, btnEl) {
      current = status;
      btnEl.parentElement.querySelectorAll(".c-status-tab").forEach(btn => btn.classList.remove("is-active"));
      btnEl.classList.add("is-active");
      onChange();
    },
  };
}

// Component: ListSorter
// 明細の見出しクリックで並べ替える関数を作る。返した関数は (key, thEl) で呼ぶ（th の onclick から）。
// 同じ見出しをもう一度押すと昇順／降順が入れ替わり、押した見出しに is-sorted-asc／is-sorted-desc を付ける。
//   getRows  ：並べ替える配列を返す関数（配列そのものを並べ替える）
//   onSorted ：並べ替えた後に呼ぶ関数（一覧の再描画）
//   options.order       ：{ key: [並び順] } 決まった順で比べる項目（例：{ approve: ["未", "差戻し", "承認済"] }）
//   options.numericKeys ：数値で比べる項目
//   options.blanksLast  ：空欄を昇順・降順とも末尾に置く（既定 true）
//   options.getters     ：{ key: row => 値 } 行の項目そのままでなく、計算した値で比べる項目（例：日時の文字列を数値にする）
function createListSorter(getRows, onSorted, options = {}) {
  const { order = {}, numericKeys = [], blanksLast = true, getters = {} } = options;
  const valueOf = (row, key) => (getters[key] ? getters[key](row) : row[key]);
  const state = { key: null, dir: 1 };
  const isBlank = (row, key) => { const v = valueOf(row, key); return v === undefined || v === null || v === ""; };
  const compare = (key, a, b) => {
    const va = valueOf(a, key), vb = valueOf(b, key);
    if (order[key]) return order[key].indexOf(va) - order[key].indexOf(vb);
    if (numericKeys.includes(key)) return Number(va) - Number(vb);
    return String(va ?? "").localeCompare(String(vb ?? ""), "ja");
  };
  return function (key, thEl) {
    state.dir = state.key === key ? state.dir * -1 : 1;
    state.key = key;
    getRows().sort((a, b) => {
      if (blanksLast && (isBlank(a, key) || isBlank(b, key))) return isBlank(a, key) - isBlank(b, key);
      return compare(key, a, b) * state.dir;
    });
    onSorted();
    thEl.closest("thead").querySelectorAll("th.c-sortable").forEach(th => {
      th.classList.remove("is-sorted-asc", "is-sorted-desc");
    });
    thEl.classList.add(state.dir === 1 ? "is-sorted-asc" : "is-sorted-desc");
  };
}

// Component: CommentDock（css は components.css の c-comment-dock）
// コメント履歴＋入力欄の枠を画面の下に固定し、枠の高さを入力欄の分（＋上下の余白）にそろえる関数を返す。
// 固定中は枠の上端のつまみを上下にドラッグして高さを変えられる（入力欄の高さ〜画面の高さの 7 割。ダブルクリックで元の高さに戻す）。
// ドラッグで決めた高さは画面を開き直すと元に戻る（保存しない）
//   dockId      ：枠（c-comment-dock）の id
//   inputAreaId ：入力欄のまとまりの id（この高さに合わせる。高さが変わったら自動で合わせ直す）
//   isDocked    ：固定するかを返す関数（入力できるモードのときだけ true にする）
// 返した関数は ({ scrollToInput }) で呼ぶ。scrollToInput のときは枠の中を一番下（入力欄）までスクロールする
const COMMENT_DOCK_MAX_RATIO = 0.7; // ドラッグで広げられる上限（画面の高さに対する割合）
function setupCommentDock(dockId, inputAreaId, isDocked) {
  const dock = document.getElementById(dockId);
  const inputArea = document.getElementById(inputAreaId);

  // 枠の中身をスクロールする部分（c-comment-dock-scroll）にまとめ、その上につまみ（c-comment-dock-handle）を置く
  const scroller = document.createElement("div");
  scroller.className = "c-comment-dock-scroll";
  while (dock.firstChild) scroller.appendChild(dock.firstChild);
  const handle = document.createElement("div");
  handle.className = "c-comment-dock-handle";
  handle.title = "ドラッグで高さを変えられます（ダブルクリックで元の高さに戻す）";
  handle.innerHTML = '<span class="c-comment-dock-grip"></span>';
  dock.append(handle, scroller);

  let userHeight = null; // ドラッグで決めた高さ（null は入力欄の分だけ）
  const baseHeight = () => {
    const style = getComputedStyle(scroller);
    return Math.ceil(inputArea.getBoundingClientRect().height + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom));
  };
  const maxHeight = () => Math.max(baseHeight(), Math.floor(window.innerHeight * COMMENT_DOCK_MAX_RATIO - handle.offsetHeight));
  const clamp = h => Math.min(Math.max(h, baseHeight()), maxHeight());

  const sync = ({ scrollToInput = false } = {}) => {
    const docked = isDocked();
    dock.classList.toggle("is-docked", docked);
    scroller.style.maxHeight = docked ? `${userHeight === null ? baseHeight() : clamp(userHeight)}px` : "";
    if (docked && scrollToInput) scroller.scrollTop = scroller.scrollHeight;
  };

  // つまみのドラッグ：上へ動かすと高く、下へ動かすと低くする
  handle.addEventListener("pointerdown", e => {
    e.preventDefault();
    handle.setPointerCapture(e.pointerId);
    dock.classList.add("is-resizing");
    const startY = e.clientY, startHeight = scroller.getBoundingClientRect().height;
    const onMove = ev => {
      userHeight = clamp(startHeight + (startY - ev.clientY));
      scroller.style.maxHeight = `${userHeight}px`;
      scroller.scrollTop = scroller.scrollHeight; // 入力欄が見える位置を保つ
    };
    const onUp = () => {
      dock.classList.remove("is-resizing");
      handle.removeEventListener("pointermove", onMove);
      handle.removeEventListener("pointerup", onUp);
      handle.removeEventListener("pointercancel", onUp);
    };
    handle.addEventListener("pointermove", onMove);
    handle.addEventListener("pointerup", onUp);
    handle.addEventListener("pointercancel", onUp);
  });
  handle.addEventListener("dblclick", () => { userHeight = null; sync({ scrollToInput: true }); });

  new ResizeObserver(() => sync({ scrollToInput: true })).observe(inputArea);
  window.addEventListener("resize", () => sync());
  return sync;
}

// Component: CommentThread（コメント履歴と返信。css は components.css の c-comment-*）
// 履歴を親コメント → 返信の順に字下げして表示し、見出しクリックで折りたたみ、返信ボタンで返信先を選ぶ。
//   options.comments      ：コメントの配列 { author, datetime, text, collapsed, replyTo }（replyTo は返信元の番号。返信でなければなし）
//   options.listId        ：履歴（c-comment-list）の id
//   options.indicatorId   ：返信先の表示バー（c-reply-indicator）の id
//   options.inputId       ：コメント入力欄の id（返信を始めたらカーソルを移す）
//   options.canReply      ：返信ボタンを出すかを返す関数
//   options.onRender      ：履歴を描いた後に呼ぶ関数（固定枠の位置合わせなど）
//   options.onReplyChange ：返信の開始・終了で呼ぶ関数。引数は返信中か（送信ボタンの表示の切り替えなど）
// 返した render() で描画、add(投稿者, 本文) で追加（返信中なら返信として追加し、返信を終える）、
// cancelReply() で返信をやめる、isReplying() で返信中かを調べる
function createCommentThread({ comments, listId, indicatorId, inputId, canReply, onRender, onReplyChange }) {
  const list = document.getElementById(listId);
  const indicator = document.getElementById(indicatorId);
  let replyToIndex = null;

  const renderNode = (idx, depth) => {
    const c = comments[idx];
    const replyBtn = canReply()
      ? `<button type="button" class="c-comment-reply-btn" title="このコメントに返信">
          <i class="fa-solid fa-reply"></i>返信
        </button>`
      : "";
    const row = `
      <div class="c-comment ${depth > 0 ? "is-reply" : ""} ${c.collapsed ? "is-collapsed" : ""}" data-index="${idx}" style="margin-left: ${depth * 22}px;">
        <div class="c-comment-header">
          <span class="c-comment-author">${c.author}</span>
          <span class="c-comment-datetime">${c.datetime}</span>
          ${replyBtn}
          <i class="fa-solid fa-chevron-down c-comment-toggle"></i>
        </div>
        <div class="c-comment-body">${c.text}</div>
      </div>`;
    return row + renderChildren(idx, depth + 1);
  };
  const renderChildren = (parent, depth) => comments
    .map((c, idx) => (c.replyTo === parent ? renderNode(idx, depth) : ""))
    .join("");

  const render = () => {
    list.innerHTML = renderChildren(undefined, 0);
    onRender();
  };

  const setReplyTo = idx => {
    replyToIndex = idx;
    const isReplying = idx !== null;
    indicator.classList.toggle("is-hidden", !isReplying);
    indicator.innerHTML = isReplying
      ? `<i class="fa-solid fa-reply"></i>
        <span>${comments[idx].author}さんのコメントに返信</span>
        <button type="button" title="返信を取り消す">×</button>`
      : "";
    onReplyChange(isReplying);
  };

  list.addEventListener("click", e => {
    const header = e.target.closest(".c-comment-header");
    if (!header) return;
    const idx = Number(header.parentElement.dataset.index);
    if (e.target.closest(".c-comment-reply-btn")) {
      setReplyTo(idx);
      document.getElementById(inputId).focus();
      return;
    }
    comments[idx].collapsed = !comments[idx].collapsed;
    render();
  });
  indicator.addEventListener("click", e => {
    if (e.target.closest("button")) setReplyTo(null);
  });

  return {
    render,
    isReplying: () => replyToIndex !== null,
    cancelReply: () => setReplyTo(null),
    add(author, text) {
      const entry = { author, datetime: new Date().toLocaleString("ja-JP"), text, collapsed: false };
      if (replyToIndex !== null) entry.replyTo = replyToIndex;
      comments.push(entry);
      render();
      if (replyToIndex !== null) setReplyTo(null);
    },
  };
}

// 日時の文字列（"2026/3/21 9:05:22" など。月日・時刻は 1 桁でもよい）を並べ替え用の数値にする。空なら null
function toSortableDateTime(text) {
  if (!text) return null;
  const n = String(text).match(/\d+/g).map(Number);
  const [y, mo = 1, d = 1, h = 0, mi = 0, sec = 0] = n;
  return new Date(y, mo - 1, d, h, mi, sec).getTime();
}

// ========================================================
// 入力・詳細画面の共通処理（目次・都道府県・生年月日・職歴の出力）
// ========================================================

// Component: SideNav（目次）
// 目次（c-nav-link）を押したら、その見出しまでスクロールし、押した項目だけを選択中にする
function tocScrollTo(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;
  const link = event.currentTarget;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  link.closest("nav").querySelectorAll(".c-nav-link").forEach(el => el.classList.remove("is-active"));
  link.classList.add("is-active");
}

// Component: PrefectureSelect（都道府県のプルダウン）
const PREFECTURES = [
  "北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県",
  "茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県",
  "新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県","静岡県","愛知県",
  "三重県","滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県",
  "鳥取県","島根県","岡山県","広島県","山口県",
  "徳島県","香川県","愛媛県","高知県",
  "福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県"
];

function renderPrefectureOptions(selectId, selectedValue) {
  const select = document.getElementById(selectId);
  if (!select) return;
  select.innerHTML = ['<option value="">選択して下さい</option>']
    .concat(PREFECTURES.map(p => `<option value="${p}" ${p === selectedValue ? "selected" : ""}>${p}</option>`))
    .join("");
}

// Component: BirthDateField（生年月日：曜日／年齢／和暦の自動計算）
const WEEKDAY_LABELS = ["日", "月", "火", "水", "木", "金", "土"];

const WAREKI_ERAS = [
  { name: "令和", start: [2019, 5, 1] },
  { name: "平成", start: [1989, 1, 8] },
  { name: "昭和", start: [1926, 12, 25] },
  { name: "大正", start: [1912, 7, 30] },
  { name: "明治", start: [1868, 1, 25] },
];

// "2026-12-15" → "(火)"
function weekdayLabel(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return `(${WEEKDAY_LABELS[new Date(y, m - 1, d).getDay()]})`;
}

function toWareki(y, m, d) {
  for (const era of WAREKI_ERAS) {
    const [sy, sm, sd] = era.start;
    if (y > sy || (y === sy && (m > sm || (m === sm && d >= sd)))) {
      const eraYear = y - sy + 1;
      return `${era.name}${eraYear === 1 ? "元" : eraYear}年${m}月${d}日`;
    }
  }
  return `${y}年${m}月${d}日`;
}

// 今日の時点の年齢
function calcAge(y, m, d) {
  const today = new Date();
  const month = today.getMonth() + 1;
  const birthdayPassed = month > m || (month === m && today.getDate() >= d);
  return today.getFullYear() - y - (birthdayPassed ? 0 : 1);
}

// prefix：画面ごとの id の接頭辞。`${prefix}-birth-date` の値から
// `${prefix}-birth-weekday`・`${prefix}-age`・`${prefix}-birth-era` の表示を更新する（空のときは何もしない）
function updateBirthComputed(prefix) {
  const dateStr = document.getElementById(`${prefix}-birth-date`).value;
  if (!dateStr) return;
  const [y, m, d] = dateStr.split("-").map(Number);
  document.getElementById(`${prefix}-birth-weekday`).textContent = weekdayLabel(dateStr);
  document.getElementById(`${prefix}-age`).textContent = `${calcAge(y, m, d)}歳`;
  document.getElementById(`${prefix}-birth-era`).textContent = toWareki(y, m, d);
}

// Component: WorkHistoryOutputField（080・082 の「職歴を出力」）
// 「する」のときだけ「別シートで出力」（id は `${radioName}-sheet`）を選べるようにする
function applyWorkHistoryOutputMode(radioName) {
  const doOutput = document.querySelector(`input[name="${radioName}"]:checked`).value === "する";
  const sheetCheck = document.getElementById(`${radioName}-sheet`);
  sheetCheck.disabled = !doOutput;
  if (!doOutput) sheetCheck.checked = false;
}

// パスワード欄の表示／非表示を切り替える（Component: PasswordField。ボタンは c-pw-wrap の中に置く）
function togglePasswordField(btn) {
  const input = btn.closest(".c-pw-wrap").querySelector("input");
  const visible = input.type === "password";
  input.type = visible ? "text" : "password";
  btn.classList.toggle("is-active", visible);
  btn.innerHTML = visible ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
  btn.title = visible ? "パスワードを隠す" : "パスワードを表示";
}

// サブメニューの開閉に合わせて、本文の枠の位置と幅を変える
// 枠は app-main（is-menu-open で切り替え）。まだ style 属性で幅を指定している画面にも対応する
function setMainMenuOpen(mainContent, open) {
  if (mainContent.classList.contains("app-main")) {
    mainContent.classList.toggle("is-menu-open", open);
    return;
  }
  mainContent.style.marginLeft = open ? "290px" : "78px";
  mainContent.style.width = open ? "calc(100% - 292px)" : "calc(100% - 80px)";
}

function toggleSubSidebar() {
  const subSidebar = document.getElementById("subSidebar");
  const mainContent = document.getElementById("mainContent");
  if (!subSidebar || !mainContent) return;

  // 閉じる
  if (!subSidebar.classList.contains("sub-sidebar-collapsed")) {
    subSidebar.classList.add("sub-sidebar-collapsed");
    setMainMenuOpen(mainContent, false);
    return;
  }

  // 開く
  subSidebar.classList.remove("sub-sidebar-collapsed");
  setMainMenuOpen(mainContent, true);
}

function openSubMenu(menu) {

  document.querySelectorAll("[data-menu]").forEach(btn => {
    btn.classList.remove("is-active");
  });

  const subSidebar = document.getElementById("subSidebar");
  const mainContent = document.getElementById("mainContent");
  const subSidebarTitle = document.getElementById("subSidebarTitle");
  const subSidebarContent = document.getElementById("subSidebarContent");
  if (!subSidebar || !mainContent || !subSidebarTitle || !subSidebarContent) return;

  if (currentMenu === menu) {

    currentMenu = null;

    document.querySelector(`[data-menu="${menu}"]`)
      ?.classList.remove("is-active");

    subSidebar.classList.add("sub-sidebar-collapsed");
    setMainMenuOpen(mainContent, false);

    return;
  }

  currentMenu = menu;

  document.querySelector(`[data-menu="${menu}"]`)
    ?.classList.add("is-active");

  const data = menuData[menu];
  if (!data) return;
  onMenuOpen?.(menu);

  subSidebarTitle.textContent = data.title;
  subSidebarContent.innerHTML = "";

  data.items.forEach(item => {

    // タイトル行
    if (typeof item === "object" && item.section) {
      subSidebarContent.innerHTML += `
        <div class="app-submenu__section">
          <div class="app-submenu__section-line">
            <span class="app-submenu__section-name">
              ${item.section}
            </span>
          </div>
        </div>
      `;
      return;
    }

    // 通常メニュー
    const href = PAGE_LINKS[menu + ':' + item];
    const isCurrent = isCurrentPageLink(href) && menu === findCurrentPageMenu();

    subSidebarContent.innerHTML += `
      <a href="${href || '#'}"
        ${pageLinkAttrs(href)}
        ${isCurrent ? 'aria-current="page"' : ''}
        data-owner-menu="${menu}"
        class="app-submenu__link ${isCurrent ? 'is-current' : ''}">
          ${item}
      </a>
    `;
  });

  subSidebar.classList.remove("sub-sidebar-collapsed");
  setMainMenuOpen(mainContent, true);
}

// メニュー外クリックで閉じる
document.addEventListener("click", function () {
  document.getElementById("userMenu")?.classList.remove("is-open");
});
