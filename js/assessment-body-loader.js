// Component: AssessmentBodyLoader
// 複数ページ（102/104/106など）で完全に共通のアセスメント設問マークアップを
// partials/ 配下の共有部品（partials/*.js）から読み込み、ページ固有の見出し文言のみ置換して挿入する。
// file:// で開いても動くよう、XHR ではなく <script> で読み込む（file:// では XHR・fetch でファイルを読めない）。
// document.write で <script> を差し込み、その部品が registerAssessmentBody(html) を呼んで本文を書き出すため、
// 静的HTMLをその場に直接書いていた場合と同じタイミング・同じDOM構造になる。
var pendingAssessmentReplacements = null;

function includeAssessmentBody(src, replacements) {
  pendingAssessmentReplacements = replacements || {};
  document.write('<script src="' + src + '"><\/script>');
}

// partials/*.js から呼ばれる
function registerAssessmentBody(html) {
  var replacements = pendingAssessmentReplacements || {};
  pendingAssessmentReplacements = null;
  for (var token in replacements) {
    html = html.split(token).join(replacements[token]);
  }

  document.write(html);
}
