// Component: AssessmentBody（評価画面の本文の枠。102・104・106・112・115 で共通）
// 目次と設問は、data/assessment-questions.js のデータから js/assessment-questions.js が作って差し込む（__ASSESSMENT_TOC__・__ASSESSMENT_QUESTIONS__）
// file:// で開いても表示できるよう、HTML を JS の文字列として持ち <script> で読み込む（XHR・fetch は file:// で使えない）。
// 中身は普通の HTML として編集してよい。ただしバッククォート（`）・${・バックスラッシュ（\）は書かないこと。
// 読み込みと見出し文言の置換は js/assessment-body-loader.js の includeAssessmentBody / registerAssessmentBody。
registerAssessmentBody(String.raw`        <!-- Component: LoadingModal -->
        <div id="loading-modal">
            <div class="loading-box">
                <div class="loading-header">LOADING</div>
                <div class="loading-body">
                    <span class="loading-spinner"></span>
                    <span class="loading-text">データを読み込んでいます...</span>
                </div>
            </div>
        </div>
        <!-- /Component: LoadingModal -->
        <!-- Component: PageWrapper -->
        <div class="page-wrapper">
            <!-- Component: TocSidebar -->
            <div class="toc-wrapper toc-collapsed" id="toc-wrapper">
            <button class="toc-toggle-btn" id="toc-toggle"></button>
            <nav class="toc-nav" id="toc">
                <div class="toc-header">目次</div>
                <div class="toc-controls">
                    <button class="toc-btn" id="content-expand-all">全て展開</button>
                    <button class="toc-btn" id="content-collapse-all">全て閉じる</button>
                </div>
                <ul class="toc-list">__ASSESSMENT_TOC__</ul>
                <div class="toc-actions">
                    <button class="c-btn--primary" type="button" id="toc-send">診断する</button>
                    <button class="c-btn--secondary" type="button" id="toc-temporary">一時保存</button>
                </div>
            </nav>
            </div>
            <!-- /Component: TocSidebar -->
            <!-- Component: MainContent -->
            <div class="l-content-wrapper">
                <!-- Component: PageHeader -->
                <header>
                    <h1>__ASSESSMENT_MODE_TITLE__</h1>
                </header>
                <!-- /Component: PageHeader -->
                <!-- Component: AssessmentSection -->
                <section>
                    __ASSESSMENT_QUESTIONS__
                    <!-- Component: FooterActions -->
                    <div class="c-page-footer">
                        <button class="c-btn--cancel" type="button" id="cancel">キャンセル</button>
                        <button class="c-btn--primary" type="button" id="send">診断する</button>
                        <button class="c-btn--secondary" type="button" id="temporary">一次保存</button>
                    </div>
                    <!-- /Component: FooterActions -->
                </section>
                <!-- /Component: AssessmentSection -->
                <!-- 共通フッター（common.js の mountFooter で差し込む） -->
                <div id="app-footer"></div>
            </div>
            <!-- /Component: MainContent -->
        </div>
        <!-- /Component: PageWrapper -->
        <!-- /.page-wrapper -->
        <!-- Component: ScrollControls -->
        <button id="scroll-to-top" title="最上部へジャンプ">
            <span class="stb-arrow">↑</span>
            <span class="stb-label">TOP</span>
        </button>
        <button id="scroll-to-bottom" title="最下部へジャンプ">
            <span class="stb-arrow">↓</span>
            <span class="stb-label">END</span>
        </button>
        <!-- /Component: ScrollControls -->
`);
