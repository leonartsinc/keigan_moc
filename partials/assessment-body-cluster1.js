// Component: AssessmentBody（アセスメント設問の共通マークアップ）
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
                <ul class="toc-list">
                    <li class="toc-large">
                        <a href="#tier-一般">一般</a>
                        <ul class="toc-sub-list">
                            <li class="toc-medium"><a href="#sec-A">A 基礎力</a></li>
                            <li class="toc-medium"><a href="#sec-B">B 応用力</a></li>
                            <li class="toc-medium"><a href="#sec-C">C コミュニケーション</a></li>
                            <li class="toc-medium"><a href="#sec-D">D 企業人意識</a></li>
                            <li class="toc-medium"><a href="#sec-E">E 自己啓発</a></li>
                            <li class="toc-medium"><a href="#sec-F">F プレゼンテーション</a></li>
                            <li class="toc-medium"><a href="#sec-G">G 運営・参加</a></li>
                            <li class="toc-medium"><a href="#sec-H">H 業務改善</a></li>
                        </ul>
                    </li>
                    <li class="toc-large">
                        <a href="#tier-指導">指導</a>
                        <ul class="toc-sub-list">
                            <li class="toc-medium"><a href="#sec-I">I 実務</a></li>
                            <li class="toc-medium"><a href="#sec-J">J 上司や管理職のサポート</a></li>
                            <li class="toc-medium"><a href="#sec-K">K メンバーの指導</a></li>
                        </ul>
                    </li>
                    <li class="toc-large">
                        <a href="#tier-管理補佐">管理補佐</a>
                        <ul class="toc-sub-list">
                            <li class="toc-medium"><a href="#sec-L">L 仕事の創出</a></li>
                            <li class="toc-medium"><a href="#sec-M">M 実務</a></li>
                            <li class="toc-medium"><a href="#sec-N">N 責任者としての対応</a></li>
                            <li class="toc-medium"><a href="#sec-O">O メンバーのマネジメント</a></li>
                        </ul>
                    </li>
                    <li class="toc-large">
                        <a href="#tier-管理">管理</a>
                        <ul class="toc-sub-list">
                            <li class="toc-medium"><a href="#sec-P">P 課の仕事の創出</a></li>
                            <li class="toc-medium"><a href="#sec-Q">Q 課の仕事の管理</a></li>
                            <li class="toc-medium"><a href="#sec-R">R 責任者としての対応</a></li>
                            <li class="toc-medium"><a href="#sec-S">S メンバーのマネジメント</a></li>
                        </ul>
                    </li>
                    <li class="toc-large">
                        <a href="#tier-経営">経営</a>
                        <ul class="toc-sub-list">
                            <li class="toc-medium"><a href="#sec-T">T 部の仕事の創出</a></li>
                            <li class="toc-medium"><a href="#sec-U">U 部の仕事の管理</a></li>
                            <li class="toc-medium"><a href="#sec-W">W 責任者としての対応</a></li>
                            <li class="toc-medium"><a href="#sec-X">X メンバーのマネジメント</a></li>
                        </ul>
                    </li>
                </ul>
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
                    <div class="c-tier" id="tier-一般">
                        <div class="c-tier__header">
                            <h2>__ASSESSMENT_HEADING_LINE__</h2>
                            <h3><span id="1ymago">?</span></h3>
                            <h4><span id="2ymago">?</span></h4>
                            <h4><span id="3ymago">?</span></h4>
                            <h4><span id="4ymago">?</span></h4>
                        </div>
                        <div class="c-tier__header">
                            <h1>一般</h1>
                        </div>
                    </div>
                    <div class="c-tier__body">
                        <h1>業務に支障なく日常業務が出来る</h1>
                        <dl>
                            <dt>
                                <ul>
                                    <li><label>視野：実務</label></li>
                                    <li><label>ミッション：一人前になる</label></li>
                                </ul>
                            </dt>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-A">
                        <h1>A 基礎力</h1>
                    </div>

                    <div class="c-subsection">
                        <h1>A1 仕事の取り組む姿勢（担当業務において、合理的且つ効率的にこなすことが出来る）</h1>
                        <dl>
                            <dt>A11 主体性：主体的に自分の責任において率先して仕事が完遂できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="A11_1_i[]" value="1" data-status="0" />やらされてる／指示待ち<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A11_1_r1" value="1" />フォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A11_1_r1" value="2" />可もなく不可もなく<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="A11_1_r1" value="3" />自身に割り当てられた仕事に関して、主体的に責任を持って仕事が完遂できる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_A11" name="comment_A11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A12 当事者意識：自身が実施した仕事でなくても、社が受けた仕事という意識を持ち、解決に取り組んだ実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="A12_1_i[]" value="1" data-status="0" />自分は自分、他人は他人で割り切る<span class="c-score-badge">[-0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="A12_1_i[]" value="2" />当事者意識をもって実務を遂行している<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="A12_1_i[]"
                                                value="3"
                                            />チーム全体、プロジェクト全体に関して、自分事として主体的に責任を持って仕事が完遂できる（仕事のレベルの話。他者をフォローするなどは別項目）<span
                                                class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_A12" name="comment_A12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A13 準備と振り返り：未経験の仕事に取り組む際のあるべき姿</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="A13_1_i[]" value="1" data-status="0" />事前の準備がなく、当日教えてもらうのみ<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="A13_1_i[]"
                                                value="2"
                                            />当日学んだことの振り返り、復習、＋αの質問などなく、その日学んだこと＋αを自身の知識に落とし込むことがない<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="A13_1_i[]" value="3" />事前に概要を調査し、最低限の知識を有して取り組んでいる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="A13_1_i[]" value="4" />教えてもらったこと、どこまで理解したかのリターンや、前向きに理解しようとしている姿勢を魅せられる<span
                                                class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="A13_1_i[]" value="5" />当日学んだこと＋αを知識として落とし込めている<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_A13" name="comment_A13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A14 見えないものを見る力：物事を大局で捉え、潜在ニーズを見抜き、真の目的を明確に発見できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="A14_1_i[]" value="1" data-status="0" />全体像を把握せずゴールを見誤り、無駄な仕事をする（木を見て森を見ず精神）<span
                                                class="c-score-badge"
                                                >[-0.2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="A14_1_i[]" value="2" />目的・何が問われているかを正しく捉えられる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="A14_1_i[]" value="3" />経緯・背景を意識し、物事を大局で捉えられる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="A14_1_i[]"
                                                value="4"
                                            />相手の言葉を鵜呑みにせず、客観的な偏らない幅広い情報収集を行い、情報の質（出所、噂）を見極め、潜在ニーズを見抜ける<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_A14" name="comment_A14" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>A2 仕事の取り組み方（担当業務において、合理的且つ効率的にこなすことが出来る）</h1>
                        <dl>
                            <dt>A21 べき論の習得：仕事の進め方における役割毎のスタンダード(原理原則、べき論)を身につけ、実務を遂行できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="A21_1_i[]" value="1" data-status="0" />何度も同じミスをする／学びがない<span class="c-score-badge">[-0.2]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="A21_1_i[]" value="2" data-status="0" />目的や意図を考えず行動する為、聞いた範囲以下のことしかできない<span class="c-score-badge"
                                                >[-0.2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A21_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A21_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A21_1_r1" value="3" />従事する業界で最初に従事するスタンダードな業務で遂行できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A21_1_r1" value="4" />従事する業界で中級な業務で遂行できる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A21_1_r1" value="5" />従事する業界で広域な業務で遂行できる<span class="c-score-badge">[0.4]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_A21" name="comment_A21" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A22 作業見積と計画の策定：与えられた仕事に関して、自らの力でゴール（納期）までの全体計画を立案でき、日別に計画を落としこめる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="A22_1_r1" value="1" />上長が立案する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A22_1_r1" value="2" />自身で立案するがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A22_1_r1" value="3" />業界で最初に従事する一般的な業務について、自身で立案できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="A22_1_r1" value="4" />業界で最初に従事する一般的な業務（週単位以上の作業）について、自身で立案できる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_A22" name="comment_A22" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A23 仕事の優先順位付け：自身で立案した計画にそって、正しい優先順位で業務を遂行できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="A23_1_i[]"
                                                value="1"
                                                data-status="0"
                                            />日中自分ひとりで出来る仕事に没頭し、周りに確認しないと進まない物事を後回しにし、定時後などで確認できず納期に影響を及ぼす<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A23_1_r1" value="1" />フォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="radio"
                                                name="A23_1_r1"
                                                value="2"
                                            />日々発生する仕事の優先順位付けが正しく行えるがたまに漏れる（①トラブル、②納期間近、③周りに影響する仕事、④本来の仕事）<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="radio"
                                                name="A23_1_r1"
                                                value="3"
                                            />日々発生する仕事の優先順位付けが常に正しく行え、実施できる（①トラブル、②納期間近、③周りに影響する仕事、④本来の仕事）<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_A23" name="comment_A23" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A24 最短で仕事を終わらせる：実施した仕事が全然違うということがなく、最適な方法で業務が遂行できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="A24_1_i[]"
                                                value="1"
                                                data-status="0"
                                            />確認不足などが原因で、的外れな仕事をしてしまう（向かうべきゴールを見誤り全く違うところにゴールしている）<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A24_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A24_1_r1" value="2" />一部ではできているが、フォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="A24_1_r1" value="3" />常に自身の仕事の進め方が最短コースで進んでいるか確認を取りながら進められ、無駄なく仕事が進められる<span
                                                class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A24_1_r1" value="4" />難易度の高い仕事で実施できる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_A24" name="comment_A24" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A25 業務改善：常に改善意識を持ち、創意工夫しながら仕事の質を改善した実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="A25_1_i[]" value="1" data-status="0" />目的・理由を自身の腹に落とさず、教えられたことを鵜呑みにただ作業をする<span
                                                class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A25_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A25_1_r1" value="2" />一部ではできているが、フォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A25_1_r1" value="3" />仕事の進め方について、常に工夫し、改善して取り組んでいる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="A25_1_i[]" value="2" />改善した手法をスタンダードとして、組織に浸透→改善を繰り返し実施している<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_A25" name="comment_A25" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A26 能力向上：自身の立場を理解し、不足している能力を補うため行動し、対応できるよう活動している（＋αの勉強・時間、自身への投資）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="A26_1_i[]" value="1" data-status="0" />口だけ／目に見える実績が無い／業務に支障がでている<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A26_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A26_1_r1" value="2" />他者からフォローされて実施している<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A26_1_r1" value="3" />自身の気づきで努力しているが、成果が完全にはでていない<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A26_1_r1" value="4" />自身で気づき行動し、できた実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_A26" name="comment_A26" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>A3 ビジネスレター（基本的なビジネスシーンで、クオリティの高いビジネスレターが作成できる）</h1>
                        <dl>
                            <dt>A31 議事録</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="A3m1_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A3m1_1_r1" value="2" />一部ではできているが、フォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A3m1_1_r1" value="3" />時間はかかるが高品質な成果物が作成できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A3m1_1_r1" value="4" />リアルタイムで高品質な成果物が作成できる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_A31" name="comment_A31" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A32 メール</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="radio" name="A3m1_2_r1" value="1" data-status="0" />返信スピードが遅い／言葉足らずで質問が質問を生む内容<span class="c-score-badge"
                                                >[-0.01]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A3m1_2_r1" value="2" />アクション及び内容にフォローが必要<span class="c-score-badge">[-0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A3m1_2_r1" value="3" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A3m1_2_r1" value="4" />返信スピードが速く、的を得た内容<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_A32" name="comment_A32" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>A33 コミュニケーションの結果を事実に基づき、簡潔なビジネスレター・アクション項目として纏めることができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="A3m1_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="A3m1_3_r1" value="2" />リアルタイムに時間をかけず、高品質な成果物が作成できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_A33" name="comment_A33" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-B">
                        <h1>B 応用力</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>B1 未経験の仕事（従来の考え方・やり方にとらわれず、過去の経験を基に創意工夫し、仕事が遂行出来る）</h1>
                        <dl>
                            <dt>B11 業務遂行力：未経験の仕事も過去の近い経験や経験者の仕事ぶりを参考に遂行できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="B11_1_i[]" value="1" data-status="0" />業界経験年数を踏まえると、出来るようにならないといけないのに出来ない<span
                                                class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="B11_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="B11_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="B11_1_r1" value="3" />未経験な仕事でも遂行できるが、出来る範囲（立場、業務内容、規模）が広域でない<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="radio"
                                                name="B11_1_r1"
                                                value="4"
                                            />べき論や未経験の仕事を進めるための知識を身につけ、臨機応変に最適解を導き、常に未経験な仕事でも遂行できる<span class="c-score-badge">[0.2]</span></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_B11" name="comment_B11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>B12 リスク管理：未経験の仕事でも過去の経験値や知識から、実務に関するリスク管理ができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="B12_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="B12_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="B12_1_r1" value="3" />作業単位で出来る<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="B12_1_r1" value="4" />プロジェクト単位で出来る<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_B12" name="comment_B12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>B13 上位職の仕事：現在の職位より上位の職位の仕事を行い、成功した実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="B13_1_p[]" value="1" data-status="0" />業界経験年数を踏まえると担えるようにならないといけない職位の仕事が遂行できない<span
                                                class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li class="has-children">
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="B13_1_p[]"
                                                value="2"
                                                class="parent-ctrl"
                                                data-controls="cg1"
                                            />基礎職（プログラマー、インフラエンジニアなど）の立場の人間が上位職（SEなど）を実施</label
                                        >
                                        <ul class="child-group" id="cg1">
                                            <li>
                                                <label><input type="radio" name="B13_1_c2" value="1" />取り組んでいるが評価できるレベルに到達していない<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="B13_1_c2" value="2" />フォローが必要<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="B13_1_c2" value="3" />自身で完遂できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="checkbox" name="B13_1_p[]" value="3" class="parent-ctrl" data-controls="cg2" />メンバがリーダなどの上位職を実施</label>
                                        <ul class="child-group" id="cg2">
                                            <li>
                                                <label><input type="radio" name="B13_1_c3" value="1" />取り組んでいるが評価できるレベルに到達していない<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="B13_1_c3" value="2" />フォローが必要<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="B13_1_c3" value="3" />自身で完遂できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                    <li class="has-children">
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="B13_1_p[]"
                                                value="4"
                                                class="parent-ctrl"
                                                data-controls="cg3"
                                            />プロジェクトの責任者の知見を活かし、組織のマネージャ職を実施</label
                                        >
                                        <ul class="child-group" id="cg3">
                                            <li>
                                                <label><input type="radio" name="B13_1_c4" value="1" />取り組んでいるが評価できるレベルに到達していない<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="B13_1_c4" value="2" />フォローが必要<span class="c-score-badge">[0,1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="B13_1_c4" value="3" />自身で完遂できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_B13" name="comment_B13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>B14 経験をチカラに変える：失敗を基に学びを得て、類似のケースで失敗を繰り返さない</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="B14_1_i[]" value="1" data-status="0" />業務に支障が出るレベルで繰り返す<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="B14_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="B14_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="B14_1_r1" value="3" />繰り返さない<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_B14" name="comment_B14" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-C">
                        <h1>C コミュニケーション</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>C1 対話力（明るく積極的な(待ちではない)姿勢で、自分の考えを明確にかつ効果的に表現・伝達出来る）</h1>
                        <dl>
                            <dt>明るく、芯を得たコミュニケーションが図れる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="C1m1_1_i[]" value="1" data-status="0" />何度も会話のキャッチボールが発生する<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C1m1_1_i[]" value="2" data-status="0" />聞かれている質問に対する回答ではなく、的外れな関係のない回答をしてしまう<span
                                                class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_1_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_1_r1" value="2" />自身で行える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_1" name="comment_C1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>業務事に関して、積極的にコミュニケーションが図れる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C1m1_2_i[]" value="1" data-status="0" />相手に苦手意識を持ち、コミュニケーションが図れなくなる<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C1m1_2_i[]" value="2" data-status="0" />理解したふりをしてやり過ごし、後に問題になる<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="C1m1_2_i[]" value="3" />業務上のコミュニケーションのみ問題なく行える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="C1m1_2_i[]" value="4" />積極的に的を得た発言が行える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C1m1_2_i[]" value="5" />自ら積極的に動き、雰囲気の良いコミュニケーション環境づくりに貢献している<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_C1_2" name="comment_C1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>業務事以外のシチュエーションでも積極的にコミュニケーションが図れる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C1m1_3_i[]" value="1" data-status="0" />業務時間内にやることをせずにずっとしゃべっている<span class="c-score-badge"
                                                >[-0,2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_3_r1" value="1" />業務上のコミュニケーションのみ問題なく行える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_3_r1" value="2" />小休止や昼休憩、業務の合間など適切なタイミングで行える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_3" name="comment_C1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>レスポンス良くコミュニケーションが図れる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C1m1_4_i[]" value="1" data-status="0" />即答できない／会話のレスポンスが悪く相手にストレスを与える<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_4_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_4_r1" value="2" />適切に図れる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_4" name="comment_C1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>コミュニケーション下手な人、癖の強い人でも円滑なコミュニケーションを図り、信頼関係を築ける</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="C1m1_5_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_5_r1" value="2" />業務上のコミュニケーションのみ問題なく行える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="C1m1_5_r1" value="3" />自ら進んで積極的に動き、円滑なコミュニケーションを図り、信頼関係を築ける<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_C1_5" name="comment_C1_5" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>経営層の人でも円滑なコミュニケーションを図り、信頼関係を築ける</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="C1m1_6_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_6_r1" value="2" />業務上のコミュニケーションのみ問題なく行える<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="C1m1_6_r1" value="3" />自ら進んで積極的に動き、円滑なコミュニケーションを図り、信頼関係を築ける<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_C1_6" name="comment_C1_6" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>内容によりTPOに合わせた最適な方法（FtoF・電話・メールなど）を使い分け、対処できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="C1m1_7_i[]"
                                                value="1"
                                                data-status="0"
                                            />本来電話やFtoFで対処すべき物事を、苦手な相手にはメールですますなど間違った対処をする<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_7_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C1m1_7_r1" value="2" />適切に対処できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_7" name="comment_C1_7" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>効果的にクローズドクエスチョン・オープンクエスチョンを使いわけ、コミュニケーションを円滑に進められる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="C1m1_8_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="C1m1_8_r1" value="2" />テクニックとして使い分け、コミュニケーションを円滑に進められる<span class="c-score-badge">[0.2]</span></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_C1_8" name="comment_C1_8" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>曖昧な表現の質問に対しても、質疑応答を繰り返し、本筋を導き出せる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="C1m1_9_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="C1m1_9_r1" value="2" />質問の前後の状況から何が聞きたいか予測し、正しい言葉に翻訳し、確認できる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_C1_9" name="comment_C1_9" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>会話の中で、何が聞きたいのか、何を伝えたいのか紐解き、会話の質を向上させられる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="C1m1_10_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="C1m1_10_r1" value="2" />質問されていること＋α何が聞きたいのかを見極め会話をリードしていける<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_C1_10" name="comment_C1_10" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>C2 報・連・相（適正な報告/連絡/相談/質問が行える）</h1>
                        <dl>
                            <dt>報連相の目的を理解し、最適なタイミング・方法で自ら主体的に報連相が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C2m1_1_i[]" value="1" data-status="0" />聞かないと答えない／タイミング・方法を間違え指摘される<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_1_r1" value="3" />実務について自身で行える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_1_r1" value="4" />イレギュラー業務についても自身で行える<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_11" name="comment_C1_11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>報連相で状況報告だけでなく、自分の考え・意見を踏まえた伝達ができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="C2m1_2_i[]" value="1" data-status="0" />自身の考え・意見が言えない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_2_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_2_r1" value="3" />自分の考えを明確かつ効果的に、表現・伝達出来る<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_12" name="comment_C1_12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>事実と所感を明確に適切に伝達できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C2m1_3_i[]" value="1" data-status="0" />事実と所感が混在し、曖昧で纏まりの無い内容<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_3_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_3_r1" value="3" />明確に適切に伝達できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_13" name="comment_C1_13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>結論から話し、経緯や背景、結論に至った理由を明確に伝えられる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C2m1_4_i[]" value="1" data-status="0" />説明不足で、何度も質問が繰り返され相手にストレスを与える<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_4_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_4_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_4_r1" value="3" />自身で行える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_14" name="comment_C1_14" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>常に認識齟齬が無いように対処できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="C2m1_5_i[]"
                                                value="1"
                                                data-status="0"
                                            />記憶は薄れることや常に認識齟齬が発生する可能性を考えず、口頭のエビデンスがないことで業務に支障をきたす<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_5_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_5_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="C2m1_5_r1" value="3" />口頭約束、電話の内容などメール等で関係各所と共有し、常にエビデンスを残している<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_C1_15" name="comment_C1_15" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>情報共有する際、最適な人選で共有できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="C2m1_6_i[]" value="1" data-status="0" />感覚で人選する・無計画／必要な人に共有できない<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_6_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_6_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C2m1_6_r1" value="3" />自身で行える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_16" name="comment_C1_16" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>C3 エスカレーション（様々なシチュエーションで適正なエスカレーションが行え、必要な対処が行える）</h1>
                        <dl>
                            <dt>報連相について、最適なエスカレーションが行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="C3m1_1_i[]" value="1" data-status="0" />自身で行えず、第３者から情報共有される<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C3m1_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C3m1_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C3m1_1_r1" value="3" />最適なタイミングで自身で行える<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_17" name="comment_C1_17" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>日常業務で割り込みなど納期に影響する想定外の事象が発生した場合、最適なエスカレーションを行い、対処できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="C3m1_2_i[]" value="1" data-status="0" />自身で行えず、第３者から情報共有される<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="C3m1_2_i[]"
                                                value="2"
                                                data-status="0"
                                            />上長へ相談・承認なく自身の勝手な判断で取り組み支障をきたす※対処が最善の策でない可能性がある<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C3m1_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C3m1_2_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="C3m1_2_r1" value="3" class="parent-ctrl" data-controls="cg4" />最適な行動が行える</label>
                                        <ul class="child-group" id="cg4">
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="C3m1_2_c1[]" value="1" />最適なエスカレーションが行える（タイミング、対象者、伝達内容）<span class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="C3m1_2_c1[]" value="2" />最適な仕事の優先順位付け・納期の設定を提案できる<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="C3m1_2_c1[]" value="3" />最適な対処方法（残業、要員のアサイン、リスケなど）を提案できる<span class="c-score-badge"
                                                        >[0.1]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_18" name="comment_C1_18" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>未経験の仕事で遅延が発生した（予測される）場合、最適なエスカレーションを行い、対処できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="C3m1_3_i[]" value="1" data-status="0" />自身で行えず、第３者から情報共有される<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="C3m1_3_i[]"
                                                value="2"
                                                data-status="0"
                                            />上長へ相談・承認なく自身の勝手な判断で取り組み支障をきたす※対処が最善の策でない可能性がある<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C3m1_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="C3m1_3_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="C3m1_3_r1" value="3" class="parent-ctrl" data-controls="cg5" />最適な行動が行える</label>
                                        <ul class="child-group" id="cg5">
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="C3m1_3_c1[]" value="1" />最適なエスカレーションが行える（タイミング、対象者、伝達内容）<span class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="C3m1_3_c1[]" value="2" />最適な仕事の優先順位付け・納期の設定を提案できる<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="C3m1_3_c1[]" value="3" />最適な対処方法（残業、要員のアサイン、リスケなど）を提案できる<span class="c-score-badge"
                                                        >[0.1]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_C1_19" name="comment_C1_19" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-D">
                        <h1>D 企業人意識</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>D1 振る舞い（自己管理に努め、社内外に礼儀正しい社会人として好印象を与える言動が行える）</h1>
                        <dl>
                            <dt>元気、好印象を与える発言</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_1_i[]" value="1" data-status="0" />暗い・疲れた印象を与える<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_1_i[]" value="2" data-status="0" />一部マイナスの印象を与える<span class="c-score-badge">[-0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_1_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_1_r1" value="2" />好印象を与える言動（ポジティブ発言）<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_1" name="comment_D1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>挨拶</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="D1m1_2_i[]" value="1" data-status="0" />普段の挨拶／年末年始挨拶／異動などで実施しない<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_2_i[]" value="2" data-status="0" />一部できていない<span class="c-score-badge">[-0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_2_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_2_r1" value="2" />場所、相手を問わず常にできる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_2" name="comment_D1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>勤務態度</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="D1m1_3_i[]" value="1" data-status="0" />離席が多い（トイレ、たばこ、携帯を良く触る）<span class="c-score-badge"
                                                >[-0.2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_3_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_3_r1" value="2" />業務に集中している<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_3" name="comment_D1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>体調管理ができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_4_i[]" value="1" data-status="0" />業務中に居眠り、遅刻、早退がある<span class="c-score-badge">[-0.2]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="D1m1_4_i[]" value="2" data-status="0" />繁忙期になると体調を崩すことがある／勤務状況が変わる<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_4_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_4_r1" value="2" />繁忙期でも体調管理ができる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_4" name="comment_D1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>好印象を与える見た目（服装、髪、笑顔）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_5_i[]" value="1" data-status="0" />自己主張が強い／TPOに合わない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_5_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_5_r1" value="2" />清潔感があり、好印象を与える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_5" name="comment_D1_5" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>言葉遣い、マナー</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_6_i[]" value="1" data-status="0" />横柄<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_6_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_6_r1" value="2" />ビジネスシーンにおける基本的なマナーを身に付けている<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_6" name="comment_D1_6" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>周囲への配慮</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_7_i[]" value="1" data-status="0" />自己中心的／八方美人／人の話を聞かない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_7_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_7_r1" value="2" />謙虚／気遣い・気配りができる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_7" name="comment_D1_7" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>率先垂範（受付・電話応対、事務、移動など）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_8_i[]" value="1" data-status="0" />指示待ち<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="D1m1_8_i[]" value="2" data-status="0" />先頭を歩かない／常にだれかの後をついていく<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_8_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D1m1_8_r1" value="2" />進んで実行している<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_8" name="comment_D1_8" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>ストレス対策</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="D1m1_9_i[]" value="1" data-status="0" />ストレスをためやすい／しんどくなる／精神的不安定<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_9_i[]" value="2" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="D1m1_9_i[]" value="3" />自分でストレスを貯めない対策を講じ、解消できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="D1m1_9_i[]" value="4" />自分以外の周囲が感じているストレスレベルをキャッチし、解消することができる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_D1_9" name="comment_D1_9" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>D2 倫理観（高い倫理観を持ち、職場の規則、上司の命令が守れ、社の一員として責任のある言動が行える）</h1>
                        <dl>
                            <dt>職場の規則、上司の命令が守れる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D2m1_1_i[]" value="1" data-status="0" />他者から指摘されてもなおらない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="D2m1_1_i[]" value="2" data-status="0" />偏った主張・理由を付けて、守らない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D2m1_1_r1" value="1" data-status="0" />他者からの指摘で正す（自分では気づかない）<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D2m1_1_r1" value="2" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D2m1_1_r1" value="3" />自身の気づきで遵守できている<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_10" name="comment_D1_10" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>おかしなことがあれば立場に関係なく、問題提議、改善点の提案が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="D2m1_2_i[]" value="1" data-status="0" />問題に気づかない／気づけない／気づいても行動しない<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="D2m1_2_i[]" value="2" />同僚・部下にできる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="D2m1_2_i[]" value="3" />上司にできる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="D2m1_2_i[]" value="4" />顧客にできる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_11" name="comment_D1_11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>一人でできる仕事は無いことを認識し、関係者で協力して業務を遂行し、常に仲間への感謝の気持ちを持つ</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D2m1_3_i[]" value="1" data-status="0" />常に全て自分の手柄だと思っている<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D2m1_3_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D2m1_3_r1" value="2" />GIVE&amp;TAKEの関係を築き、仲間をリスペクトしている<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_12" name="comment_D1_12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>課題に遭遇しても最後まで諦めないで、忍耐強く誠実に対応できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D2m1_4_i[]" value="1" data-status="0" />逃げる／人に任せがち／自分で実施しない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D2m1_4_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D2m1_4_r1" value="2" />自ら進んで忍耐強く誠実に対応できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_D1_13" name="comment_D1_13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>自身の魅せ方</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="D2m1_5_i[]" value="1" data-status="0" />他人を悪く風評しがち<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="D2m1_5_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="D2m1_5_r1" value="2" />評価は周囲が決めることを自覚し、謙虚な姿勢でいる（実力があるのにが前提。実績が無い場合は対象外）<span
                                                class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_D1_14" name="comment_D1_14" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-E">
                        <h1>E 自己啓発</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>E1 ナレッジ（最新のサービスや技術の動向をリサーチし、自身の未来の糧になるよう尽力している）</h1>
                        <dl>
                            <dt>技術の知識（流行、最新技術など）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="E1m1_1_i[]" value="1" data-status="0" />実務で必要な最低限の知識の習得しかしない<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E1m1_1_r1" value="1" />対象外<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="E1m1_1_r1" value="2" />実務外で今後自身の成長につながる知識・技能の吸収に取り組んでいる<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E1m1_1_r1" value="3" />身につけた知識で、企業貢献した実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_E1_1" name="comment_E1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>産業の知識（業務、業界、一般常識など）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="E1m1_2_i[]" value="1" data-status="0" />実務で必要な最低限の知識の習得しかしない<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E1m1_2_r1" value="1" />対象外<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="E1m1_2_r1" value="2" />実務外で今後自身の成長につながる知識・技能の吸収に取り組んでいる<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E1m1_2_r1" value="3" />身につけた知識で、企業貢献した実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_E1_2" name="comment_E1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>仕事に関連する知識（デザイン、専門知識（法律、労務、人事など）、マネジメント）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="E1m1_3_i[]" value="1" data-status="0" />実務で必要な最低限の知識の習得しかしない<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E1m1_3_r1" value="1" />対象外<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="E1m1_3_r1" value="2" />実務外で今後自身の成長につながる知識・技能の吸収に取り組んでいる<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E1m1_3_r1" value="3" />身につけた知識で、企業貢献した実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_E1_3" name="comment_E1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>E2 資格（IT関連)(資格取得(IT関連)）</h1>
                        <dl>
                            <dt>国家資格</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="E2m1_1_r1" value="1" data-status="0" />取得すべきなのに取得しない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_1_r1" value="2" />未取得<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_1_r1" value="3" />ITパスポート<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_1_r1" value="4" />基本情報<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_1_r1" value="5" />応用<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_1_r1" value="6" />高度<span class="c-score-badge">[0.5]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_1_r1" value="7" />上位高度<span class="c-score-badge">[0.6]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_1_r1" value="8" />最上位高度<span class="c-score-badge">[0.8]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_E1_4" name="comment_E1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>ITベンダ資格</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="E2m1_2_r1" value="1" data-status="0" />取得すべきなのに取得しない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_2_r1" value="2" />未取得<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_2_r1" value="3" />ベンダ：ITSS1<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_2_r1" value="4" />ベンダ：ITSS2<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_2_r1" value="5" />ベンダ：ITSS3<span class="c-score-badge">[0.4]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="E2m1_2_r1" value="6" />ベンダ：ITSS4<span class="c-score-badge">[0.6]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_E1_5" name="comment_E1_5" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>E3 資格（IT以外）（資格取得（IT以外））</h1>
                        <dl>
                            <dt>ビジネスに役立つその他資格、語学の習得を行っている</dt>
                            <dd>
                                <ul>
                                    <li class="has-children">
                                        <label><input type="checkbox" name="E3m1_1_p[]" value="1" class="parent-ctrl" data-controls="cg6" /></label>
                                        <ul class="child-group" id="cg6">
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c1" value="1" data-status="0" />取得すべきなのに取得しない<span class="c-score-badge">[-0.1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c1" value="2" />未取得<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c1" value="3" />TOEIC500～595、英検2級<span class="c-score-badge">[0.05]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c1" value="4" />TOEIC600～695、英検2級A<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c1" value="5" />TOEIC700～795、英検2級A～準1級<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c1" value="6" />TOEIC800～895、英検準1級<span class="c-score-badge">[0.4]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c1" value="7" />TOEIC900～990、英検1級<span class="c-score-badge">[0.6]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="checkbox" name="E3m1_1_p[]" value="2" class="parent-ctrl" data-controls="cg7" /></label>
                                        <ul class="child-group" id="cg7">
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c2" value="1" data-status="0" />取得すべきなのに取得しない<span class="c-score-badge">[-0.1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c2" value="2" />未取得<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c2" value="3" />簿記(3級)<span class="c-score-badge">[0.05]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c2" value="4" />簿記(2級)<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="E3m1_1_c2" value="5" />簿記(1級)<span class="c-score-badge">[0.5]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_E1_6" name="comment_E1_6" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-F">
                        <h1>F プレゼンテーション</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>F1 運営（自身でプレゼンが運営できる）</h1>
                        <dl>
                            <dt>タイムマネージメント</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="F1m1_1_i[]" value="1" data-status="0" />大幅に時間がおす、準備不足が露見する<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="F1m1_1_i[]" value="2" />決められた時間の中で質疑応答の時間などを想定し、計画の策定・進行できる<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="F1m1_1_i[]" value="3" />準備・リハーサルを行い、イメージ通り進行できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_F1_1" name="comment_F1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>運営</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="F1m2_2_i[]" value="1" data-status="0" />テーマに沿った参加者でない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="F1m2_2_i[]" value="2" data-status="0" />無法地帯、盛り上がらない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="F1m2_2_i[]" value="3" data-status="0" />運営でストレスを与える<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="F1m2_2_i[]" value="4" />テーマに沿った参加者が選定できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="F1m2_2_i[]" value="5" />混沌となりそうなとき、瞬時に察知し、ずれを修正できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="F1m2_2_i[]" value="6" />前置きの挨拶や終了前のトークなど、参加者にストレスを与えない進行ができる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_F1_2" name="comment_F1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>(プレゼンテーションの基本マナーを身につけ、魅力的なプレゼンテーションが実施できる)</h1>
                        <dl>
                            <dt>参加人数に関係なく、堂々と魅せるプレゼンが行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="3" />この人に任せたいと思ってもらえる好印象を与えられる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_F1_3" name="comment_F1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>イレギュラーな質疑応答にも臨機応変に対応できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="2" />対応できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_F1_4" name="comment_F1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>他社との競合でプレゼンで勝利した実績を保有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_4_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_4_r1" value="2" />自身のプレゼンで受注した実績（軽微）を有する<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_4_r1" value="3" />自身のプレゼンで受注した実績を有する<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_F1_5" name="comment_F1_5" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>未経験、未知の領域で成功した実績を保有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_5_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_5_r1" value="2" />自身のプレゼンで受注した実績（軽微）を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_5_r1" value="3" />自身のプレゼンで受注した実績を有する<span class="c-score-badge">[0.4]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_F1_6" name="comment_F1_6" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>F2 資料のクオリティ（クオリティの高い提案書やプレゼンテーション資料が作成できる）</h1>
                        <dl>
                            <dt>デザイン</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="F2m1_1_i[]" value="1" data-status="0" />字が小さい／詰め込み過ぎで見にくい／基本を押さえていない／センスが悪い<span
                                                class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="F2m1_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="F2m1_1_r1" value="2" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="F2m1_1_r1" value="3" />基本を押さえた、センスの良い資料<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_F1_7" name="comment_F1_7" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>目的完遂のためのプランを描き、データなどを活用した内容</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="F2m2_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="F2m2_2_r1" value="2" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="F2m2_2_r1" value="3" />口説いた実績がある<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_F1_8" name="comment_F1_8" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>本題だけでなく、企業概要、実現した後の未来、体制などターゲットが知りたいことを事前にリサーチ・想定し、資料に反映できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="F2m2_3_i[]" value="1" data-status="0" />ストレスをあたえる<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="F2m2_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="F2m2_3_r1" value="2" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="F2m2_3_r1" value="3" />ストレスなく伝えられる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_F1_9" name="comment_F1_9" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-G">
                        <h1>G 運営・参加</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>G1 会の運営（様々な会の準備・運営・ファシリテーションが行える）</h1>
                        <dl>
                            <dt>G11 準備：会の責任者として、関係各所にストレスを与えない準備が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="G11_1_r1" value="1" data-status="0" />ストレスをあたえる<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="G11_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="G11_1_r1" value="3" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="G11_1_r1" value="4" class="parent-ctrl" data-controls="cg9" />会の目的ゴールを明確にし、計画が立案できる</label>
                                        <ul class="child-group" id="cg9">
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="G11_1_c1[]" value="1" />会の目的（学び、情報共有、議論、意思決定など）ゴールを明確にし、計画が立案できる<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="G11_1_c1[]"
                                                        value="2"
                                                    />好き嫌いでなく、目的そった適切な参加メンバが選定でき、各自の役割・ポジションを明確にし、共有・行動させられる<span class="c-score-badge"
                                                        >[0.1]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="G11_1_c1[]" value="3" />目的に沿った正しい規模感（時期、回数、人数、場所、レベル）で計画できる<span class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="G11_1_c1[]"
                                                        value="4"
                                                    />事前に主張すべき要件や要点を整理し、社内外の組織風土や相手のレベルに合わせてメンバに情報共有できる<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="G11_1_c1[]" value="5" />関係各所へのエスカレーションがストレスなく行える<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="G11_1_c1[]" value="6" />発生時点から開催まで最適なスピードで実施できる<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="G11_1_c1[]" value="7" />当日の流れを想定したシミュレーションを行い、全体のプロセスをデザインできる<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_G11" name="comment_G11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>G12 運営：企画全体をコントロール・推進し、クオリティの高い運営が行える（●●会など）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="G12_1_r1" value="1" data-status="0" />ストレスをあたえる<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="G12_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="G12_1_r1" value="3" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="G12_1_r1" value="4" class="parent-ctrl" data-controls="cg10" />会の運営</label>
                                        <ul class="child-group" id="cg10">
                                            <li>
                                                <label><input type="checkbox" name="G12_1_c1[]" value="1" />質の高い会の運営ができる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="G12_1_c1[]" value="2" />日単位の会を運営できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="G12_1_c1[]"
                                                        value="3"
                                                    />合意形成に向け、話の構成や時間配分を考えて意見を聞き出し、時間内に結論を出せるように会をリードできる<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="G12_1_c1[]" value="4" />想定外の質疑応答なども考慮したタイムマネージメントで適切な時間軸で会を運営できる<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_G12" name="comment_G12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>G13 ファシリテーション：ファシリテーターとして質の高いファシリテーションが行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="G13_1_r1" value="1" data-status="0" />ストレスをあたえる<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="G13_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="G13_1_r1" value="3" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="G13_1_r1" value="4" class="parent-ctrl" data-controls="cg11" />会を進行できる</label>
                                        <ul class="child-group" id="cg11">
                                            <li>
                                                <label><input type="checkbox" name="G13_1_c1[]" value="1" />中立・公平な立場で会を進行できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="G13_1_c1[]"
                                                        value="2"
                                                    />場の雰囲気に合わせて臨機応変に対応し、質の高いコミュニケーションが図れるように進行できる（質問を振る、会話しやすい雰囲気作り、熱くなると冷静に落ち着かせるなど）<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="G13_1_c1[]" value="3" />全体感を把握し、計画に近づける・ゴールに向けて進みやすいようにその場へ働きかけられる<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="G13_1_c1[]" value="4" />ゴールを達成するため、時には熱意を持って価値を伝えることができる<span class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_G13" name="comment_G13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>G14 参加：参加すべき集まりに前向きに参加し、率先して有意義な集まりに貢献できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="G14_1_i[]" value="1" data-status="0" />理由にならない理由を付けて参加しない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="G14_1_i[]" value="2" data-status="0" />前向きではない／参加してても意味のない存在<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="G14_1_i[]" value="3" />前向きに参加している<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="G14_1_i[]" value="4" />集まりをリードし、結果を創出している<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_G14" name="comment_G14" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-H">
                        <h1>H 業務改善</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>H1 企業貢献（職位外の活動で、会社のケイパビリティを向上させた実績を有する）</h1>
                        <dl>
                            <dt>他部署の仕事に協力し、貢献した実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="H1m1_1_r1" value="1" />対象外<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="H1m1_1_r1" value="2" class="parent-ctrl" data-controls="cg12" />人事（採用、教育）</label>
                                        <ul class="child-group" id="cg12">
                                            <li>
                                                <label><input type="checkbox" name="H1m1_1_c1[]" value="1" />総務（会社行事の企画・運営、助成金）<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="H1m1_1_c1[]" value="2" />CSR（働き方改革の促進）<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="H1m1_1_c1[]" value="3" />広報（HP）<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="H1m1_1_c1[]" value="4" />情シス（資産管理、社内インフラ全般）<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="H1m1_1_c1[]" value="5" />チームワークを向上させる集まりの創出・運営（企業内の有志会など）<span class="c-score-badge"
                                                        >[0.1]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_H1_1" name="comment_H1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>会社に関わる課題について、積極的な解決策の提案を心がけ、解決に参画している</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="H1m1_2_r1" value="1" />対象外<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="H1m1_2_r1" value="2" />メンバーとして実施した実績を有する<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="H1m1_2_r1" value="3" />責任者として実施した実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="H1m1_2_i[]" value="1" />問題提起～改善案の作り込みができる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_H1_2" name="comment_H1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-tier" id="tier-指導">
                        <div class="c-tier__header">
                            <h1>指導</h1>
                        </div>
                    </div>

                    <div class="c-tier__body">
                        <h1>現場で一般職員をまとめつつ管理職に必要なマネジメントを学ぶ</h1>
                        <dl>
                            <dt>
                                <ul>
                                    <li><label>視野：実務</label></li>
                                    <li><label>ミッション：高度なプレーヤー</label></li>
                                </ul>
                            </dt>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-I">
                        <h1>I 実務</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>I1 高い実務遂行力（実績で信頼を勝ち得る（お客様、社内））</h1>
                        <dl>
                            <dt>【ITスキル標準V3 2011】フレームワーク（ビジネス貢献）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="I11_1_r1" value="1" />未経験、レベル１～２<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_1_r1" value="2" />ITSSレベル３<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_1_r1" value="3" />ITSSレベル４<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_1_r1" value="4" />ITSSレベル５<span class="c-score-badge">[0.7]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_1_r1" value="5" />ITSSレベル６<span class="c-score-badge">[1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_1_r1" value="6" />ITSSレベル７<span class="c-score-badge">[1.5]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_I1_1" name="comment_I1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>【ITスキル標準V3 2011】フレームワーク（プロフェッショナル貢献）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="I11_2_r1" value="1" />未経験、レベル１～２<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_2_r1" value="2" />ITSSレベル３<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_2_r1" value="3" />ITSSレベル４<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_2_r1" value="4" />ITSSレベル５<span class="c-score-badge">[0.7]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_2_r1" value="5" />ITSSレベル６<span class="c-score-badge">[1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I11_2_r1" value="6" />ITSSレベル７<span class="c-score-badge">[1.5]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_I1_2" name="comment_I1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>(生産性の高い仕事が実施できる)</h1>
                        <dl>
                            <dt>与えられた仕事の量と生産性を考えた働き方ができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_1_i[]" value="1" />生産性が低い<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="2" />ある業務は高いが別の業務だと普通<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="3" />生産性の高い働きができる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_I1_3" name="comment_I1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>高いクオリティで業務が遂行できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_2_i[]" value="1" />クオリティが低い<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="1" />可もなく不可もなく<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="2" />ばらつきがる。ある業務は高いが別の業務だと低い<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="3" />高いクオリティ<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_I1_4" name="comment_I1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>仕事の契約形態・労務ルールを理解し、契約の特性を最大限生かした働き方を行っている</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_3_i[]" value="1" data-status="0" />契約形態・労務ルールを理解せず、マイナスの実績を出している<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="2" />ルールを理解し、それに従い働いている<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="3" />ルールを理解し、チームの生産性を向上させている<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_I1_5" name="comment_I1_5" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>実施した仕事の実績で次の仕事につなげた実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_4_i[]" value="1" data-status="0" />実績で仕事を失った<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="m1_4_i[]" value="2" />個人の実績で次につなげた実績を有する<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="m1_4_i[]" value="3" />チームとしての実績で次につなげた実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_I1_6" name="comment_I1_6" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>I2 高い問題解決力</h1>
                        <dl>
                            <dt>問題を発見(発生型、潜在型、設定型)・明確化し、調査・分析し、優先順位づけを行い、解決策を立案できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="radio" name="I21_1_r1" value="1" data-status="0" />通常気づくであろう課題に気づかない／気づいても対処できない<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I21_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I21_1_r1" value="3" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="I21_1_r1" value="4" class="parent-ctrl" data-controls="cg13" /></label>
                                        <ul class="child-group" id="cg13">
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="I21_1_c1[]"
                                                        value="1"
                                                    />発生型の課題を正しく見極め、定義できる：発生型…既に発生してしまった問題。異常が見えているため認識は簡単<span class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="I21_1_c1[]"
                                                        value="2"
                                                    />潜在型の課題を正しく見極め、定義できる：潜在型…将来発生すると予想される問題。認識することは難しいが、ロジカルシンキングで解決策を模索可能<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="I21_1_c1[]"
                                                        value="3"
                                                    />設定型の課題を正しく見極め、定義できる：設定型…高い理想に近づけるために設定した問題。現状に必要な根本的な解決策を探る必要がある<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="I21_1_c1[]"
                                                        value="4"
                                                    />問題発見の手法（面接調査/ブレーンストーミング/アンケート調査/観察調査/資料調査など）と問題整理・解決の手法（デシジョンテーブル/ＱＣの７つ道具/ＫＪ法など）を用いて課題発見できる<span
                                                        class="c-score-badge"
                                                        >[0.1]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="I21_1_c1[]" value="5" />真の原因を見極め、目標と現状の差異を明確にでき、差異を生じさせた理由を調査・分析できる<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_I1_7" name="comment_I1_7" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>柔軟性を持ち、意見の違いや立場の違いを理解し、客観的な思考で自己の采配で対処でき、再発防止が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="I21_2_r1" value="1" data-status="0" />対策・再発防止できない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I21_2_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I21_2_r1" value="3" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="I21_2_r1" value="4" class="parent-ctrl" data-controls="cg14" /></label>
                                        <ul class="child-group" id="cg14">
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="I21_2_c1[]" value="1" />問題発生時、課題・問題となる事実を正しく把握し、必要な範囲でお客様/上司/同僚と共有できる<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="I21_2_c1[]" value="2" />問題を置き去りにせず、当事者意識を持って原因究明にあたれる<span class="c-score-badge"
                                                        >[0.1]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="I21_2_c1[]" value="3" />最適な方法で解決・必要最小限の影響に抑えられる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="I21_2_c1[]" value="4" />必要な場合には費用対効果を無視した対策が実施できる<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="I21_2_c1[]"
                                                        value="5"
                                                    />再発防止案を実施し、計画とのズレを調整しながら、再発を防止することができる（同じ失敗を繰り返さない）<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_I1_8" name="comment_I1_8" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>根本原因を突き止め「解決」「解消」「発散」を行い、ストレスの発生源に対応できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="I21_3_i[]" value="1" data-status="0" />対処する立場で周りにストレスを与える／対処できない<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I21_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I21_3_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="I21_3_r1" value="3" />根本となる原因を踏まえ、お客様のストレスレベルを最小限に抑えられる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_I1_9" name="comment_I1_9" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>クレーム対応、無理難題を言う相手など、難易度の高いシチュエーションでも冷静に対応できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="I21_4_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="I21_4_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="I21_4_r1" value="3" />意見の違いや立場の違いを理解し、難易度普通のシチュエーションで冷静に対応できる<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="I21_4_r1" value="4" />意見の違いや立場の違いを理解し、難易度の高いシチュエーションで冷静に対応できる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_I1_10" name="comment_I1_10" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-J">
                        <h1>J 上司や管理職のサポート</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>J1 上司と部下のパイプ役</h1>

                        <dl>
                            <dt>J11 メンバとのパイプ役:会社・チームの指示を漏れなく共有できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="J11_1_i[]" value="1" data-status="0" />正しく伝達できない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="J11_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="J11_3_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="J11_3_r1" value="3" />意見の違いや立場の違いを理解し、難易度普通のシチュエーションで冷静に対応できる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_J11" name="comment_J11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>

                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>

                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>

                        <dl>
                            <dt>共有した内容についてメンバへ行動を促し、様々なギャップの補完と調整を行い、行動させられる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="J11_2_i[]" value="1" data-status="0" />人間関係が構築できず、業務支障をきたす<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="J11_2_i[]" value="2" />情報共有だけで終わっている<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="J11_2_i[]" value="3" />命令ではなく、目的を遂行するために必要な状態へ本人を意識付けできる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="J11_2_i[]" value="4" />誤解が生じない表現で、相手に正しく伝わったか把握し、状況に応じて臨機応変に対応できる<span
                                                class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="J11_2_i[]"
                                                value="5"
                                            />伝えるだけでなく、その後、継続して精神状態が維持できているか見極め、状況に応じて臨機応変に対応できる<span class="c-score-badge">[0.2]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="J11_2_i[]" value="6" />ギャップが発生した場合、しかるべき対処が行える<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_J1_1" name="comment_J1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>メンバの状況を正しく把握し、上長やメンバに正しくエスカレーションできる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="J11_3_i[]" value="1" data-status="0" />正しい内容をエスカレーションできない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="J11_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="J11_3_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="J11_3_r1" value="3" />正しい状況把握ができ、正しい表現で正しい対象者へエスカレーションできる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_J1_2" name="comment_J1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>J12 意見具申：上司の判断に大きな影響を与えうる積極的な意見具申が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="J12_1_i[]" value="1" data-status="0" />言うべきこと言わず、周囲にストレスを与える<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="J12_1_i[]" value="2" />許容量を超えて、言い過ぎ対象者と関係が悪化する<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="J12_1_i[]" value="3" />指導層へ影響を与えうる意見具申が行える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="J12_1_i[]" value="4" />正しい判断のためなら上司との衝突も辞さず、正しい決断をした実績を有する<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_J12" name="comment_J12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>J2 上長の仕事のサポート</h1>
                        <dl>
                            <dt>上位職（管理職）の業務が円滑に行えるよう支援した実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="J2m1_1_r1" value="1" data-status="0" />上位職の仕事の業務に支障をきたす<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="J2m1_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="J2m1_1_r1" value="3" class="parent-ctrl" data-controls="cg15" /></label>
                                        <ul class="child-group" id="cg15">
                                            <li>
                                                <label><input type="checkbox" name="J2m1_1_c1[]" value="1" />仕事の規模を発展<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="J2m1_1_c1[]" value="2" />部下の模範となる現場プレイヤー<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="J2m1_1_c1[]" value="3" />組織のパイプ役<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="J2m1_1_c1[]" value="4" />上長の仕事のサポート<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="J2m1_1_c1[]" value="5" />部下の業務遂行及び管理<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="J2m1_1_c1[]" value="6" />部下の人材育成<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_J1_3" name="comment_J1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-K">
                        <h1>K メンバーの指導</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>K1 一般職員の管理・指導</h1>
                        <h1>(メンバーの指導が行える)</h1>
                        <dl>
                            <dt>社会人として、仕事の進め方／取り組み方を身につけ、こうあるべきをメンバの状況に応じて指導できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_1_i[]" value="1" data-status="0" />指導すべき立場なのに、指導しない／できない<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="m1_1_i[]" value="2" data-status="0" />指導内容が的外れ<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_1_i[]" value="3" data-status="0" />厳しすぎて対象者のヤル気をそぐ、関係が悪化する<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="1" />未経験／実践しているが対象者が成長していない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="m1_1_r1" value="2" />対象者に適性がなく（対象者の問題）求める水準に達していないが、少しは成長している<span class="c-score-badge"
                                                >[0.05]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="3" />対象者が優秀でほぼ手がかからず成長した後進を有する<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="4" />対象者の適正が普通で、指導し、成長した後進を有する<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="5" />適性の無い対象者を指導し、成長した後進を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_K1_1" name="comment_K1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>実務を遂行する上で必要な技能（技術、業務知識）についてこうあるべきを身につけ、メンバの状況に応じて指導できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_2_i[]" value="1" data-status="0" />指導内容が的外れ<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_2_i[]" value="2" data-status="0" />課題が見抜けない、課題がわかっているのに見て見ぬふり<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_2_i[]" value="3" data-status="0" />対象者のヤル気をそぐ、厳しすぎる、関係が悪化する<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="1" />未経験／実践しているが対象者が成長していない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="m1_2_r1" value="2" />対象者に適性がなく（対象者の問題）求める水準に達していないが、少しは成長している<span class="c-score-badge"
                                                >[0.05]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="3" />対象者が優秀でほぼ手がかからず成長した後進を有する<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="4" />対象者の適正が普通で、指導し、成長した後進を有する<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="5" />適性の無い対象者を指導し、成長した後進を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_K1_2" name="comment_K1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>メンバそれぞれの得意不得意を押さえ、成長を支援できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_3_i[]" value="1" />未経験／実践しているが対象者が成長していない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_3_i[]" value="2" />メンバの目標と実務状況を把握し、どのようにアプローチすれば達成できるか立案できる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="m1_3_i[]" value="3" />立案に基づき、日々、目標達成できるようにフォローしている<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="m1_3_i[]"
                                                value="4"
                                            />計画と現実にギャップが発生した場合、自身で施策を立案し、関係各所に承認を得て目標の達成をフォローしている<span class="c-score-badge">[0.2]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="m1_3_i[]" value="5" />自身がフォローすることで、成長させた実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_K1_3" name="comment_K1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-tier" id="tier-管理補佐">
                        <div class="c-tier__header">
                            <h1>管理補佐</h1>
                        </div>
                    </div>
                    <div class="c-tier__body">
                        <h1>チームリーダーとしてチームの管理を行う</h1>
                        <dl>
                            <dt>
                                <ul>
                                    <li><label>視野：リーダー</label></li>
                                    <li><label>ミッション：プレイングマネジャー</label></li>
                                </ul>
                            </dt>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-L">
                        <h1>L 仕事の創出</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>L1 仕事の規模を発展</h1>
                        <h1>(お客様のビジネス、自社のビジネスを発展させられる)</h1>
                        <dl>
                            <dt>相手の真意を正しく認識し、課題・期待・潜在ニーズを発見し、ビジネスに繋げられる</dt>
                            <dd>
                                <ul>
                                    <li class="has-children">
                                        <label><input type="checkbox" name="m1_1_p[]" value="1" class="parent-ctrl" data-controls="cg16" />自社のビジネスについて</label>
                                        <ul class="child-group" id="cg16">
                                            <li>
                                                <label><input type="radio" name="m1_1_c1" value="1" />取り組んでいるが実績になっていない<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="m1_1_c1" value="2" />ビジネスに繋げた実績（軽微）を有する<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="m1_1_c1" value="3" />ビジネスに繋げた実績を有する<span class="c-score-badge">[0.3]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="checkbox" name="m1_1_p[]" value="2" class="parent-ctrl" data-controls="cg17" />お客様のビジネスについて</label>
                                        <ul class="child-group" id="cg17">
                                            <li>
                                                <label><input type="radio" name="m1_1_c2" value="1" />取り組んでいるが実績になっていない<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="m1_1_c2" value="2" />ビジネスに繋げた実績（軽微）を有する<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="radio" name="m1_1_c2" value="3" />ビジネスに繋げた実績を有する<span class="c-score-badge">[0.3]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_L1_1" name="comment_L1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>自らの人脈／能力を使い、仕事を受注し、業績の向上/維持が図れる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_2_i[]" value="1" />個人の価値で業績貢献（単価アップ/長期契約/残業/その他）<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="m1_2_i[]" value="2" />チームとしての業績貢献（増員/請負/その他）<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_L1_2" name="comment_L1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>(戦略的なビジネス思考と行動ができる)</h1>
                        <dl>
                            <dt>競合他社の戦略研究や成功事例分析を通じ、自社や自部門の差別化戦略研究を実施している</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="m1_1_r1" value="2" />他社戦略の動向や成功事例の把握に努め、自社や自部門の戦略に取り込めるか分析している<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="m1_1_r1" value="3" />分析した結果を自分の組織の事業に取り込み、プラス要因に影響させた実績を有する<span class="c-score-badge"
                                                >[0.3]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_L1_3" name="comment_L1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>自部門の目標達成のために経営資源の重点投資を誘導できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="2" />誘導した実績（軽微）を有する<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="3" />誘導し、プラス要因に影響させた実績を有する<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_L1_4" name="comment_L1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-M">
                        <h1>M 実務</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>M1 部下の模範となる現場プレイヤー</h1>
                        <dl>
                            <dt>M11 仕事:自社のビジネス戦略、自部門の役割と具体的施策を理解し、自己のミッションを立案し、遂行できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="M11_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M11_1_r1" value="2" />誘導した実績（軽微）を有する<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M11_1_r1" value="3" />誘導し、プラス要因に影響させた実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_M11" name="comment_M11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>

                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>

                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>チームの仕事について、全体の計画を頭に入れ目的を理解し、自分の責任で計画的に遂行できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="M11_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M11_2_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="M11_2_r1" value="3" class="parent-ctrl" data-controls="cg18" /></label>
                                        <ul class="child-group" id="cg18">
                                            <li>
                                                <label><input type="checkbox" name="M11_2_c1[]" value="1" />自身の職務を考え、自走できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="M11_2_c1[]" value="2" />計画の策定・納期に責任を持って、遂行できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="M11_2_c1[]" value="3" />品質に責任を持ち、遂行できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_M1_1" name="comment_M1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>チームとして発生した問題に対して自身の意思決定で解決できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="M11_3_i[]" value="1" />自身の意思決定で大事・問題になった<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M11_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M11_3_r1" value="2" />自身の意思決定で解決できる<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_M1_2" name="comment_M1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>社会人及びプレイヤーとしてお手本である</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="M11_4_i[]" value="1" />プレイヤーとして良いお手本として存在している<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="M11_4_i[]" value="2" />社会人として良いお手本として存在している<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_M1_3" name="comment_M1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>自身及びメンバ全員のリスクを洗い出し、チーム全体のリスク分散が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="M12_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M12_2_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="M12_2_r1" value="3" />係長自身のリスクは勿論、メンバそれぞれのリスクも洗い出し、チーム全体のリスク分散が行える<span
                                                class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_M1_4" name="comment_M1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>M13 業務改善：チームの仕事の進め方に改善意識を持ち、案及び具体的施策の提案～浸透まで率先して行動できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="M13_1_i[]" value="1" />課題が多くある（改善点の多い）環境で、改善提案の行動を起こさない<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M13_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M13_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M13_1_r1" value="3" />改善した実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_M13" name="comment_M13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>M14 率先垂範：担当範囲の責任者として、率先垂範、結果を出すことを認識し、ゴールに導くことができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="M14_1_i[]" value="1" />責任者の立場で無責任に投げ出したり、周囲にストレスを与える<span class="c-score-badge">[-0.1]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="M14_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="M14_1_r1" value="2" />担当範囲：グループの責任者の補佐として、率先垂範し、ゴールへ導いた実績を有する<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="M14_1_r1" value="3" />担当範囲：グループの責任者として、率先垂範し、ゴールへ導いた実績を有する<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_M14" name="comment_M14" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-N">
                        <h1>N 責任者としての対応</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>N1 組織のパイプ役</h1>
                        <dl>
                            <dt>N11 社外とのパイプ役:現場での社の代表として周囲に認知されている</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="N11_2_i[]" value="1" />現場の代表として、お客様の満足度向上を意識したチームワークに貢献できる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="N11_2_i[]" value="2" />自社の強みや自社サービスの優れた点を理解し、顧客・協力会社に伝え、社のイメージアップを図っている<span
                                                class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_N11" name="comment_N11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>

                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>

                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>

                        <dl>
                            <dt>責任者として信頼を得ている</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="N11_2_i[]" value="1" />仕事の成果で顧客・協力会社のキーマンから信頼されている<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="N11_2_i[]" value="2" />人望で顧客・協力会社のキーマンから信頼される<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_N1_1" name="comment_N1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>他部門・会社との様々なギャップの補完と調整が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="N12_2_i[]" value="1" />人間関係が構築できず、業務に支障をきたす<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="N12_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="N12_2_r1" value="2" />責任者の立場で指示/意図を対象と共有し、良い方向へ向かわせられる<span class="c-score-badge">[0.1]</span></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_N1_2" name="comment_N1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>N13 意見具申：上司の判断に大きな影響を与えうる積極的な意見具申が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="N13_1_i[]" value="1" />言うべきこと言わず周囲にストレスを与える<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="N13_1_i[]" value="2" />許容量を超えて、言い過ぎ上司との関係が悪化する<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="N13_1_i[]" value="3" />管理層へ影響を与えうる意見具申が行える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="N13_1_i[]" value="4" />正しい判断のためなら上司との衝突も辞さず、正しい決断をした実績を有する<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="N13_1_i[]" value="5" />顧客：キーマンの判断に大きな影響を与えうる意見具申が行える<span class="c-score-badge">[0.2]</span></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_N13" name="comment_N13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>N14 査定支援：上長評価の支援が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="N14_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="N14_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="N14_1_r1" value="3" class="parent-ctrl" data-controls="cg19" /></label>
                                        <ul class="child-group" id="cg19">
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="N14_1_c1[]"
                                                        value="1"
                                                    />メンバの状況（実績・メンタル・モチベーション・問題等）を関係各所（会社・上長・同僚）と正しく情報共有できる<span class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="N14_1_c1[]" value="2" />メンバの評価を、最適な尺度で上長へアドバイスできる<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_N14" name="comment_N14" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>N2 上長の仕事のサポート</h1>
                        <dl>
                            <dt>上位職（管理職）の業務が円滑に行えるよう支援した実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="N2m1_1_r1" value="1" />上位職の仕事の業務に支障をきたす<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="N2m1_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="N2m1_1_r1" value="3" class="parent-ctrl" data-controls="cg20" /></label>
                                        <ul class="child-group" id="cg20">
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="1" />新しい事業開拓<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="2" />方針策定<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="3" />業績<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="4" />金額の承認・決裁・内容の妥当性・契約責任<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="5" />運営<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="6" />対内的対応<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="7" />対外的対応<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="8" />ネゴシエーション<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="9" />部下の仕事の割り振り・指示・伝達<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="10" />部下の管理<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="11" />部下の労務管理<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="12" />部下の育成<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="N2m1_1_c1[]" value="13" />部下の評価<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_N1_3" name="comment_N1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-O">
                        <h1>O メンバーのマネジメント</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>O1 部下の業務遂行及び管理</h1>
                        <dl>
                            <dt>O11 成長支援：自チーム全体の進捗状況及びメンバの状況を把握し、成長を支援できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="O11_1_r1" value="1" />甘やかすだけ／厳しくするだけで成長させられない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="O11_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="O11_1_r1" value="3" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="O11_1_r1" value="4" class="parent-ctrl" data-controls="cg21" /></label>
                                        <ul class="child-group" id="cg21">
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="O11_1_c1[]" value="1" />常にメンバの状況を把握し、必要な都度、適切なアドバイスを行い、成長を支援できる<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="O11_1_c1[]" value="2" />メンバーの成長／育成につながる「誉め方」と「叱り方」ができる<span class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_O11" name="comment_O11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>O12 統率：メンバから信頼を得て、統率できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="O12_1_r1" value="1" />問題を見過ごし、秩序が保てない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="O12_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="O12_1_r1" value="3" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="O12_1_r1" value="4" class="parent-ctrl" data-controls="cg22" /></label>
                                        <ul class="child-group" id="cg22">
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="O12_1_c1[]"
                                                        value="1"
                                                    />方針の目的を理解し、メンバに経緯・意図を適切なレベルで共有し（人別に臨機応変に対応できる）、統率できる<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="O12_1_c1[]" value="2" />職場の規則、上司の指示を理解し、秩序を保てる<span class="c-score-badge">[0.1]</span></label>
                                            </li>
                                            <li>
                                                <label
                                                    ><input
                                                        type="checkbox"
                                                        name="O12_1_c1[]"
                                                        value="3"
                                                    />問題児（業務に支障をきたすレベル）を引き受け、業務に支障が出ないレベルに改善した実績を有する<span class="c-score-badge">[0.2]</span></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_O12" name="comment_O12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>O2 部下の人材育成</h1>
                        <dl>
                            <dt>理想のチーム像を描き、自身の言動で周りと協力し、（企業内の有志会など）チームビルドした実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="O21_2_i[]" value="1" />自身が影響してうまくいっていない状況を生み出す<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="O21_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="O21_2_r1" value="2" />チームビルドした実績を有する<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_O1_1" name="comment_O1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>(メンバーに目標、役割を明確に説明・行動させ、上位職へ導くことができる)</h1>
                        <dl>
                            <dt>本人の希望も汲み取りながら資質を見極め、企業・部門が求めるキャリアパスを提示・共有し、導いていける。</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_1_i[]" value="1" />指導内容が的外れ<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_1_i[]" value="2" />資質が見抜けない、方向性の設定が間違い、課題がわかっているのに見て見ぬふり<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="m1_1_i[]" value="3" />放任し過ぎ<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_1_i[]" value="4" />実践しているが対象者は日々の業務を実施するだけでなるようにしかなっていない<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_1_i[]" value="5" />会社の方針を踏まえた本人の資質に最適なキャリアパスを提示できる<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="m1_1_i[]"
                                                value="6"
                                            />目標が無いメンバや本人と会社のゴールが相反するメンバも、目指す先がいかに素晴らしく価値のある事かを魅せ導いていける<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_O1_2" name="comment_O1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>実際にやらせてみて、状況を把握し、乖離がある場合は都度、結果を共有・補正しながら思い描く姿に導いていける</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_2_i[]" value="1" />指導内容が的外れ<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="m1_2_i[]" value="2" />乖離に気づかない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_2_i[]" value="3" />実践しているが対象者は日々の業務を実施するだけでなるようにしかなっていない<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="m1_2_i[]"
                                                value="4"
                                            />将来像を頭に入れ、実現するために現時点から目標とする姿になるまでの段階的な成長する像、役割を明確に共有できる<span class="c-score-badge">[0.2]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_2_i[]" value="5" />日々状況を把握し、乖離がある場合は都度、結果を共有・補正しながら思い描く姿に導いていける<span
                                                class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_O1_3" name="comment_O1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>メンバの状況を上長と共有し、モチベーションの管理・ストレスコントロールを行い、成長させることができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_3_i[]" value="1" />メンバの状況を把握していない／断片的にしか把握できていない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_3_i[]" value="2" />メンバのメンタル（モチベーション・ストレス）状況を正しく把握できる<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_3_i[]" value="3" />モチベーションの管理・ストレスコントロールを行い、良い方向へ導ける<span class="c-score-badge"
                                                >[0.1]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_O1_4" name="comment_O1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>メンバーの顕在能力を向上させ、潜在能力を引き出す仕事の割り当てを行い、成長させた実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_4_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_4_r1" value="2" />未開発の能力を伸ばした実績を有する<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_O1_5" name="comment_O1_5" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-tier" id="tier-管理">
                        <div class="c-tier__header">
                            <h1>管理</h1>
                        </div>
                    </div>
                    <div class="c-tier__body">
                        <h1>経営陣から伝えられた方針をもとに課の目標を設定し、部下と共に達成する</h1>
                        <dl>
                            <dt>
                                <ul>
                                    <li><label>視野：戦術</label></li>
                                    <li><label>ミッション：率先垂範</label></li>
                                </ul>
                            </dt>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-P">
                        <h1>P 課の仕事の創出</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>P1 新しい事業開拓</h1>
                        <h1>(担当範囲(課)の目標を達成する為、ビジネスの創出に努めている)</h1>
                        <dl>
                            <dt>事業計画に基づいた顧客・市場を獲得していける</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="3" />獲得した顧客・市場（軽微）を維持していける<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="4" />獲得した顧客・市場を維持していける<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="5" />獲得した顧客・市場を成長させていける<span class="c-score-badge">[0.4]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_P1_1" name="comment_P1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>ビジネス環境の変化、新しいビジネスモデルの把握に努め、得た知識で組織を強化する取り組みが行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_2_i[]" value="1" />取り組んでいるが実績になっていない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="m1_2_i[]"
                                                value="2"
                                            />幅広い知識の吸収に心がけ、自身の進みたい道を持ち、将来自部門の事業に取り入れられるか常に模索している<span class="c-score-badge">[0.2]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_2_i[]" value="3" />メンバを刺激し、来る将来に向けて能力向上を図る取り組みを行っている<span class="c-score-badge"
                                                >[0].2</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_P1_2" name="comment_P1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>P2 方針策定</h1>
                        <h1>(担当範囲(課)の将来像をイメージし、中期の事業戦略を立案し、事業の持続的成長が維持できる)</h1>
                        <dl>
                            <dt>グループの将来像：中期目標（３年 or ５年）を策定できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="3" />策定できる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_P1_3" name="comment_P1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>グループの将来像をお客様／メンバ／会社と共有できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="3" />ステークホルダーに理解を得られ、共有できる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_P1_4" name="comment_P1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>共有した将来像に向けて行動し、発生する課題を解決しながら実現できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="3" />推進し、実現した実績を有する（段階的な途中まで）<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="4" />推進し、実現した実績を有する（最終ゴールまで）<span class="c-score-badge">[0.4]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_P1_5" name="comment_P1_5" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-Q">
                        <h1>Q 課の仕事の管理</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>Q1 業績</h1>
                        <dl>
                            <dt>Q11 予実管理：担当範囲(課)の年間目標：業績維持・向上が図れる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="Q11_1_i[]" value="1" />努力すれば達成できるのに努力しないため未達<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q11_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q11_1_r1" value="2" />未達成<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q11_1_r1" value="3" />なるようにしてれば達成<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q11_1_r1" value="4" />売上・粗利いずれか短期で達成した実績を有する<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q11_1_r1" value="5" />売上・粗利ともに長期的に達成した実績を有する<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_Q11" name="comment_Q11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>Q12 受注：経緯、背景を踏まえ、最高の形で仕事が受注できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="Q12_1_i[]" value="1" />考慮・想定漏れなど人的ミスで、限界値で受注できない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="Q12_1_i[]" value="2" />目先の利益を求め、長期的な収益を逃す<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="Q12_1_i[]" value="3" />筋違いや信頼を失い、受注できない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="Q12_1_i[]" value="4" />仕事の精度やその人のキャラクターで受注できない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q12_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q12_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q12_1_r1" value="3" />経緯・背景を踏まえ、最高の形で仕事が受注できる<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_Q12" name="comment_Q12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>Q13 組織の成長：中期事業計画の成長規模に沿った組織の増員が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="Q13_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q13_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q13_1_r1" value="3" />計画にのっとった仕事を増やし、それにともなった増員ができる<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_Q13" name="comment_Q13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>Q2 金額の承認・決裁・内容の妥当性・契約責任</h1>
                        <dl>
                            <dt>Q21 金額責任（承認・決裁・内容）：書類（見積書、注文書、請求書など）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="Q21_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q21_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="Q21_1_r1" value="3" class="parent-ctrl" data-controls="cg23" /></label>
                                        <ul class="child-group" id="cg23">
                                            <li>
                                                <label><input type="checkbox" name="Q21_1_c1[]" value="1" />数字の根拠・妥当性を正しく共有できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="Q21_1_c1[]" value="2" />リスクを考慮した最適な数字で提示できる<span class="c-score-badge">[0.2]</span></label>
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="Q21_1_c1[]" value="3" />筋を大切にし、最終ゴールは収益を得ることを忘れず、感情的にならず、臨機応変に対処できる<span
                                                        class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_Q21" name="comment_Q21" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>Q22 契約関連：契約書の策定・責任、回収管理、トラブル処理が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="Q22_1_i[]" value="1" />業務に必要なリーガルナレッジが不足・無い<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="Q22_1_i[]" value="2" />ハイリスクな条件で契約を締結する<span class="c-score-badge">[-0.2]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="Q22_1_i[]" value="3" />最悪の状態を想定し、自社に有利な条件で契約を締結できる<span class="c-score-badge">[0.2]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="Q22_1_i[]" value="4" />メインプランを持ちつつ、真逆になっても困らない、将来的に有利な結果につながる活動が行える<span
                                                class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_Q22" name="comment_Q22" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>Q3 運営</h1>
                        <h1>(現場の業務に精通し、広い視野で実務上で優れた判断が行える)</h1>
                        <dl>
                            <dt>自部門の業務に精通している</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="1" />対象外／他部門からの異動などで精通していない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="2" />精通しているが、導くことにフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="3" />精通し、指導・導いていける<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_Q1_1" name="comment_Q1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>日々仕事の全状況を把握し、広い視野で実務上での優れた判断が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_2_i[]" value="1" />最適な意思決定できない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="m1_2_i[]" value="2" />常に自分の意見を押し通し、周囲の意見を取り入れない／常に周囲の意見に流される<span class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0,1]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="m1_2_r1" value="3" class="parent-ctrl" data-controls="cg24" /></label>
                                        <ul class="child-group" id="cg24">
                                            <li>
                                                <label><input type="checkbox" name="m1_2_c1[]" value="1" />最適な意思決定ができる<span class="c-score-badge">[0.3]</span></label>
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="m1_2_c1[]" value="2" />会議や打ち合わせでは、メンバーの発言や意見などを傾聴して意思決定の参考にできる<span
                                                        class="c-score-badge"
                                                        >[0.1]</span
                                                    ></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="m1_2_c1[]" value="3" />即決が適当でない場合、最適な納期を再設定し、意思決定できる<span class="c-score-badge"
                                                        >[0.1]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_Q1_2" name="comment_Q1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>状況に合わせて計画を変更し、推進していける</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="m1_3_i[]" value="1" />状況に合わせて対処できない<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="3" />柔軟に対応しながら運営できる<span class="c-score-badge">[0.3]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_Q1_3" name="comment_Q1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>Q32 目標達成：担当範囲（課）の目標を達成する運営が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="Q32_1_r1" value="1" />なるようにしかならない（管理者としての存在価値がない）<span class="c-score-badge">[-0.1]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q32_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="Q32_1_r1" value="3" />一部で出来るがフォローが必要<span class="c-score-badge">[0.05]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="Q32_1_r1" value="4" class="parent-ctrl" data-controls="cg25" /></label>
                                        <ul class="child-group" id="cg25">
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="Q32_1_c1[]" value="1" />目標完遂に向けて、メンバを鼓舞しながら推進できる<span class="c-score-badge">[0.1]</span></label
                                                >
                                            </li>
                                            <li>
                                                <label
                                                    ><input type="checkbox" name="Q32_1_c1[]" value="2" />困難な状況でも自身で施策を立案し、設定された目標を達成した実績を有する<span class="c-score-badge"
                                                        >[0.2]</span
                                                    ></label
                                                >
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_Q32" name="comment_Q32" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>Q33 品質責任：責任者として質の高いサービス（成果物）を提供することができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="Q33_1_i[]" value="1" />顧客・協力会社からの会社としての評価が低評価（信頼を失う・取引停止）<span class="c-score-badge"
                                                >[-0.2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="Q33_1_i[]" value="2" />顧客・協力会社からの会社としての評価が低評価（信頼を失う・取引継続）挽回のチャンスがある<span
                                                class="c-score-badge"
                                                >[-0.1]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="Q33_1_i[]" value="3" />質の高い成果物（サービス）を提供することができ、顧客の満足度の維持・向上が図れる<span
                                                class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_Q33" name="comment_Q33" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-R">
                        <h1>R 責任者としての対応</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>R1 対内的対応</h1>
                        <dl>
                            <dt>R11 千里眼：現場で何が起きているか正しく見極め・把握できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="R11_1_i[]" value="1" />人間関係が悪化し、正確に情報を把握できない<span class="c-score-badge">[-0.2]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R11_1_i[]" value="2" />対象者と信頼関係を築き、公式・非公式な場で本音の情報交換ができる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R11_1_i[]" value="3" />日々、適正な状況把握が行える<span class="c-score-badge">[0.1]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R11_1_i[]" value="4" />得た情報を感情抜きで正確かつ迅速に関係各所にエスカレーションできる<span class="c-score-badge"
                                                >[0.2]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_R11" name="comment_R11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>R12 率先垂範：自身が率先しながら、メンバにも徹底し、推進していける</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="R12_1_i[]" value="1" />メンバにばかり任せ、自身は何もしない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R12_1_i[]" value="2" />いざというときは自身のチカラで状況を打開できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R12_1_i[]" value="3" />周囲から信頼されており、有事に頼りにされる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_R12" name="comment_R12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>R13 意見具申：上司の判断に大きな影響を与えうる積極的な意見具申が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="R13_1_i[]" value="1" />言うべきこと言わず周囲にストレスを与える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R13_1_i[]" value="2" />許容量を超えて、言い過ぎ上司との関係が悪化する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R13_1_i[]" value="3" />経営層へ影響を与えうる意見具申が行える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R13_1_i[]" value="4" />正しい判断のためなら上司との衝突も辞さず、正しい決断をした実績を有する<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R13_1_i[]" value="5" />顧客：経営層の判断に大きな影響を与えうる意見具申が行える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_R13" name="comment_R13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>R2 対外的対応</h1>
                        <dl>
                            <dt>豊富な情報収集ルートを持っている</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R21_2_i[]" value="1" />幅広く顧客と親しい人間関係を構築することができ、非公式な情報収集ルートが豊富にある<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R21_2_i[]" value="2" />幅広くパートナーと親しい人間関係を構築することができ、非公式な情報収集ルートが豊富にある<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_R1_1" name="comment_R1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>R22 人間関係の構築：顧客／協力会社と信頼関係のある人脈を構築できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="R22_1_i[]" value="1" />気の合う付き合いやすい人のみ、立場や苦手な人は避ける<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R22_1_i[]" value="2" />仕事ぶりが低評価で信頼を失う<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R22_1_i[]" value="3" />様々な年齢層の人と接する機会は、自分の将来の可能性を広げるということを理解し、積極的に活動している<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R22_1_i[]" value="4" />社内外の人に対して、老若男女問わず積極的な人付き合いを行い、人脈を作っている<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R22_1_i[]" value="5" />キーマンを自分の協力者にできる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R22_1_i[]" value="6" />いざというとき公式・非公式に適切な支援が受けられる人脈を持っている<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_R22" name="comment_R22" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>R23 トラブル対応：何か問題が生じたり、対外的なトラブルが起こった場合、責任者として最適な対処が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="R23_1_i[]" value="1" />自身で対処できない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R23_1_i[]" value="2" />全社／組織に関わる問題に関して、積極的な解決策の提案を心がけ、対処した実績を有する<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R23_1_i[]" value="3" />目標と大きなギャップが生じ打開策が見出せない場合でも、諦めずにあらゆる手段と知恵を使い、達成できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R23_1_i[]" value="4" />再発防止策の立案と継続的な実施が行える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_R23" name="comment_R23" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>R3 ネゴシエーション（社内／顧客／協力会社と円滑な人間関係を築き、社の代表者として、状況に適した利害主体の折衝、戦略的な決定、付合いが行える。）</h1>
                        <dl>
                            <dt>R31 情報収集：情報収集を行い、状況に応じた適切な対処が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R31_1_i[]" value="1" />信頼性の低い情報しか得られず、その情報を基に行動し、良くない結果となった<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R31_1_i[]" value="2" />人間関係を構築し、本来得られない情報が得られ、目的遂行に有効に活用できる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="R31_1_i[]"
                                                value="3"
                                            />折衝を効果的に進めるため、要求（関係者の立場や状況、単なる個人的な要望か/企業としての要求）を正しく整理・見極め、対策を検討できる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R31_1_i[]" value="4" />なぜ交渉する必要があるのか、有利にすすめるため、背景・経緯・立場を正しく認識できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R31_1_i[]" value="5" />相手の立場と状況、自分の立場と状況などを客観的に正しく認識することができる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R31_1_i[]" value="6" />担当分野で自社の代表として、相手（お客様や協力企業）から認知されている<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_R31" name="comment_R31" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>R32 戦略と戦術：様々な状況を考慮した、交渉の準備が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R32_1_i[]" value="1" />お客様の満足度を保ちながらより有利な条件で達成できる戦略と戦術（ストーリ作り）策定ができる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="R32_1_i[]" value="2" />予め譲れるポイントと着地点を明確にできる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="R32_1_i[]" value="3" />相手の状況を踏まえ、より良い時期とキャスティングを考慮した交渉のセットアップができる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_R32" name="comment_R32" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>交渉の原則を実践している</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="R33_2_i[]"
                                                value="1"
                                            />駆け引き型交渉（立場や人間関係を優先）と原則立脚型交渉（人と問題を切り離して双方の利害に焦点を当てる）の特質や原則を理解し、戦略的な使い分けができる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="R33_2_i[]"
                                                value="2"
                                            />原則立脚型交渉（人と問題を切り離して双方の利害に焦点を当てる）に際し、相手と自分に関する動機と利害の確認、交渉力のレベルが把握できる。<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="R33_2_i[]"
                                                value="3"
                                            />最善の代替案を準備しながら、相手でなく利害（課題）に焦点をあてたWin-Winの考え方で交渉出来る。（ＮＴＹハーバード流交渉術の理解）<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_R1_2" name="comment_R1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>R4 上長の仕事のサポート</h1>
                        <dl>
                            <dt>上位職（管理職）の業務が円滑に行えるよう支援した実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="R4m1_1_r1" value="1" />上位職の仕事の業務に支障をきたす<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="R4m1_1_r1" value="2" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label><input type="radio" name="R4m1_1_r1" value="3" class="parent-ctrl" data-controls="cg26" />方針策定</label>
                                        <ul class="child-group" id="cg26">
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="1" />業績<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="2" />金額の承認・決裁・内容の妥当性責任<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="3" />契約責任<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="4" />運営<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="5" />人員配置<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="6" />組織作り<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="7" />採用計画<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="8" />対外的対応<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="9" />マネージャの育成と仕事の指示<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="10" />部下の管理<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="11" />部下の育成<span class="c-score-badge">[0]</span></label>
                                            </li>
                                            <li>
                                                <label><input type="checkbox" name="R4m1_1_c1[]" value="12" />部下の評価・査定<span class="c-score-badge">[0]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_R1_3" name="comment_R1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-S">
                        <h1>S メンバーのマネジメント</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>S1 部下の仕事の割り振り・指示・伝達</h1>
                        <dl>
                            <dt>メンバの成長を見据えた仕事のアサインができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="S1m1_1_i[]" value="1" />単なる労働力としてでしかアサインできない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S1m1_1_i[]" value="2" />メンバーの成長段階に適合した職務の割り当てを行っている<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S1m1_1_i[]" value="3" />メンバーの成長段階に応じた支援と動機付けができる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S1m1_1_i[]" value="4" />仕事を割り当てる際、理想通り完遂した後の評価と尺度を明確に伝達できる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_S1_1" name="comment_S1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>担当範囲の業務状況を把握し、適切な優先順位付けを行い、メンバに業務の指示ができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S1m1_2_i[]" value="1" />自身の業務・目先の仕事に埋没し、メンバのマネジメントがおろそかになる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S1m1_2_i[]" value="2" />仕事の優先順位付けがおかしい（課題を後回し、楽なものから実施するなど）<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S1m1_2_i[]" value="3" />適材適所メンバに任せず、自身で抱え込みボトルネックを発生させる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="S1m1_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="S1m1_2_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="S1m1_2_r1" value="3" />チーム全体の状況を把握し、自身の業務と周囲を動かす業務の優先順位付けが行え、最適な指示ができる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_S1_2" name="comment_S1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>S2 部下の管理</h1>
                        <dl>
                            <dt>S21 目標策定：広い視野でメンバに方向性を気づかせ導ける</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S21_1_i[]" value="1" />本質と達成した先に本人が望む未来があることを伝えず、状況説明だけでモチベーションの向上に貢献しない<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S21_1_i[]" value="2" />組織の目標を達成するため役割を細分化し、メンバの適性にあった目標を提示・設定できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="S21_1_i[]"
                                                value="3"
                                            />組織の目標と本人の希望を踏まえ（ギャップがあっても）最適な落し所を提示し、「魅力的な目標」と認識させ、実行させられる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S21_1_i[]" value="4" />目標達成に必要な職務、権限、プロセスを具体的に説明し、行動させられる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="S21_1_i[]"
                                                value="5"
                                            />目標を達成するだけでなく、より高い目標や期待以上の成果を挙げるようメンバへ促し、結果に結びついた実績を有する<span class="c-score-badge">[0]</span></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_S21" name="comment_S21" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>S22 環境作り：円滑に業務遂行できる環境を提供できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="S22_1_i[]" value="1" />自身が影響して、チーム全体の雰囲気が悪い<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S22_1_i[]" value="2" />治安が維持できない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S22_1_i[]" value="3" />メンバが各自及びチーム全体で目標を達成しようという貢献意識をもつ組織を作れる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S22_1_i[]" value="4" />治安を維持できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S22_1_i[]" value="5" />気軽に話せる雰囲気作りをし、質の高いコミュニケーションが行える環境を生み出している<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S22_1_i[]" value="6" />信頼感を醸成する表現、メンバの意識を高める積極的な傾聴姿勢<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S22_1_i[]" value="7" />メンバのメンタルやパーソナル面に配慮した会話を行い、コミュニケーション水準の改善に貢献できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S22_1_i[]" value="8" />TA理論や共感的理解を深めるアサーティブな自己表現の意義を理解し、コミュニケーションに活かしている<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_S22" name="comment_S22" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>S3 部下の労務管理</h1>
                        <dl>
                            <dt>S31 労務管理：メンバの状況に合わせた仕事の量の調整を行い、労務管理が実施できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="S31_1_i[]" value="1" />メンバを単なる労働者として扱い、成長させられない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S31_1_i[]" value="2" />ハラスメント抑止・防止が実施できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S31_1_i[]" value="3" />メンバの状況を把握し、最適な労働条件に管理できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S31_1_i[]" value="4" />メンバの生活と仕事のバランスを管理できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S31_1_i[]" value="5" />メンバのメンタルコントロールを行い、精神的ケアができる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_S31" name="comment_S31" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>S4 部下の育成</h1>
                        <dl>
                            <dt>S41 リーダ育成：指導層（チーフ、アシスタントマネージャ）の人材育成を行った実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="S41_1_r1" value="1" />未経験／実践しているが対象者が成長していない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="S41_1_r1" value="2" />指導しているが対象者に適性がなく求める水準に成長していない（対象者の問題）少しは成長している<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="S41_1_r1" value="3" />対象者が優秀で、ほぼ手がかからず指導し、成長した後進を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="S41_1_r1" value="4" />対象者の適正が普通で、指導し、成長した後進を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="S41_1_r1" value="5" />適性の無い対象者を指導し、成長した後進を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_S41" name="comment_S41" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>S42 技術者育成：未来の組織に必要な職責（各種スペシャリスト）の人材育成を行った実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="S42_1_r1" value="1" />未経験／実践しているが対象者が成長していない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="S42_1_r1" value="2" />指導しているが対象者に適性がなく求める水準に成長していない（対象者の問題）少しは成長している<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="S42_1_r1" value="3" />対象者が優秀で、ほぼ手がかからず指導し、成長した後進を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="S42_1_r1" value="4" />対象者の適正が普通で、指導し、成長した後進を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="S42_1_r1" value="5" />適性の無い対象者を指導し、成長した後進を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_S42" name="comment_S42" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>S5 部下の評価</h1>
                        <dl>
                            <dt>S51 目標策定：メンバに最適な目標設定が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S51_1_i[]" value="1" />メンバの意向を無視し、会社の意向を押し付け、自身で立案した目標という認識をもたないままスタートする<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S51_1_i[]" value="2" />会社の意向を踏まえず、メンバのいいなり<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S51_1_i[]" value="3" />目標と現実に乖離があり、達成できない目標になっている<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S51_1_i[]" value="4" />取り組んでいるがフォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S51_1_i[]" value="5" />メンバの現状・適性、本人の希望する昇給・昇進レベル感と会社の意向を正しく把握できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S51_1_i[]" value="6" />上の本人と会社の意向を踏まえ、現実的なゴールをメンバと検討し、最適な目標が設定できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_S51" name="comment_S51" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>S52 フォロー：良いときも悪いときも次につなげるフィードバックを行っている</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S52_1_i[]" value="1" />日々発生都度は黙認し、評価面談の際、纏めて白黒を伝え、本人のやる気をそぐ<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S52_1_i[]" value="2" />メンバーの気質に振り回される<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S52_1_i[]" value="3" />取り組んでいるがフォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="S52_1_i[]"
                                                value="4"
                                            />自己主張が強いメンバー、説明下手のメンバーを認識し、本人の仕事ぶりを正しく把握し、メンバの主張に左右されることなく正しく結果を共有できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S52_1_i[]" value="5" />日々メンバの状況を把握し、毎月の1on1や発生都度、良い悪い共に共有し、昇給・昇進できるように導ける<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_S52" name="comment_S52" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>S53 査定：正しい査定が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S53_1_i[]" value="1" />評価が未熟、観点が属人的、腹に落ちる理由が説明できない、好き嫌いで評価する<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S53_1_i[]" value="2" />本人の成長を望んでの愛ある評価ではなく、できないことへの不満が強い評価を行う<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S53_1_i[]" value="3" />他部署とのレベル感や業界標準の査定ではなく、自身の経験や思い込みで視野の狭い評価を行う<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S53_1_i[]" value="4" />火だねとして残る査定をしてしまう<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S53_1_i[]" value="5" />取り組んだ本人の気持ち・背景と事実・結果を正しく把握できている<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S53_1_i[]" value="6" />好き嫌いや属人的な要素、過去の評価や問題にとらわれず、業界標準の基準で公平・公正な査定が行える<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_S53" name="comment_S53" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>S54 評価後フォロー：査定後、メンバが納得するようフォローが行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="S54_1_i[]" value="1" />メンバの状況を把握できていない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S54_1_i[]" value="2" />好き嫌いなど正確にエスカレーションできない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S54_1_i[]" value="3" />正すべき点を隠して査定する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S54_1_i[]" value="4" />部下の手柄や業績を正しく周囲に伝達できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="S54_1_i[]" value="5" />結果の良し悪しに関わらず、次への意欲を高め成長に繋げるようにフィードバックできる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="S54_1_i[]" value="6" />メンバの満足度の維持・向上が図れる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_S54" name="comment_S54" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-tier" id="tier-経営">
                        <div class="c-tier__header">
                            <h1>経営</h1>
                        </div>
                    </div>
                    <div class="c-tier__body">
                        <h1>経営陣の経営判断をサポートする役割を担い、現場に方針を示し、「新しいこと」へ挑戦経営陣から伝えられた方針をもとに課の目標を設定し、部下と共に達成する</h1>
                        <dl>
                            <dt>
                                <ul>
                                    <li><label>視野：戦略</label></li>
                                    <li><label>ミッション：環境づくり</label></li>
                                </ul>
                            </dt>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-T">
                        <h1>T 部の仕事の創出</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>T1 事業開拓・拡大</h1>
                        <dl>
                            <dt>T11 ビジネスの創出：経営戦略から新しい価値・事業を創り出すことができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="T11_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="T11_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="T11_1_r1" value="3" />獲得した顧客・市場（軽微）を維持していける<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="T11_1_r1" value="4" />獲得した顧客・市場を維持していける<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="T11_1_r1" value="5" />獲得した顧客・市場を成長させていける<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_T11" name="comment_T11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>T2 方針策定</h1>
                        <h1>(担当範囲(部)の将来像をイメージし、長期の事業戦略を立案し、事業の持続的成長が維持できる)</h1>
                        <dl>
                            <dt>グループの将来像：長期目標（１０年）を策定できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_1_r1" value="3" />策定できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_T1_1" name="comment_T1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>グループの将来像・経営戦略を素早くお客様／メンバ／会社と共有し、理解・浸透させられる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_2_r1" value="3" />ステークホルダーに理解を得られ、共有できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_T1_2" name="comment_T1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>共有した将来像に向けて行動し、発生する課題を解決しながら推進していける</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="m1_3_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="m1_3_r1" value="3" />推進し、社会の変化に適用しながら実現した実績を有する（段階的な途中まで）<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="m1_3_r1" value="4" />推進し、社会の変化に適用しながら実現した実績を有する（最終ゴールまで）<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_T1_3" name="comment_T1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>T3 組織作り</h1>
                        <dl>
                            <dt>T31 幹部候補の育成：適性を見極め素養のあるメンバを上級職に従事させ、将来的に会社を担う人材に育成した実績を有する</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="T31_1_r1" value="1" />未経験／実践しているが対象者が成長していない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="T31_1_r1" value="2" />指導しているが対象者に適性がなく求める水準に成長していない（対象者の問題）少しは成長している<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="radio" name="T31_1_r1" value="3" />対象者が優秀で、ほぼ手がかからず指導し、成長した後進を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="T31_1_r1" value="4" />対象者の適正が普通で、指導し、成長した後進を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="T31_1_r1" value="5" />適性の無い対象者を指導し、成長した後進を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_T31" name="comment_T31" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>T32 人材の育成：発展し続ける組織を担う人材を育成できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="T32_1_i[]" value="1" />時代に合わせた事業が実現できるスキルを持ったスタッフを育成できる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="T32_1_i[]" value="2" />管理職の人材を育成できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_T32" name="comment_T32" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>スクラップ＆ビルドを繰り返し、組織を変革させ、ケイパビリティをスケールさせられる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="T33_2_i[]" value="1" />会社全体のケイパビリティの向上を考えず、自身の組織の利益だけを考えて行動している<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="T33_2_i[]" value="2" />本人の意向・適性と組織の目指す姿を考え、両者にとって最適な配属・異動が行える<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="T33_2_i[]" value="3" />長期計画で描いた未来の組織をつくるため、新しい人材を採用していける<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="T33_2_i[]" value="4" />業績を踏まえ、不足している戦力を補強していける<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_T1_4" name="comment_T1_4" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-U">
                        <h1>U 部の仕事の管理</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>U1 業績</h1>
                        <dl>
                            <dt>U11 将来の業績責任：長期（１０年）までの業績向上を考え、運営・維持できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="U11_1_i[]" value="1" />努力すれば達成できるのに努力しないため未達<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="U11_1_r1" value="1" />未達成<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="U11_1_r1" value="2" />なるようにしてれば達成<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="U11_1_r1" value="3" />売上・粗利いずれか中期（３～５年）で達成した実績を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="U11_1_r1" value="4" />売上・粗利ともに長期的（１０年）に達成した実績を有する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_U11" name="comment_U11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>U12 戦略内容に沿った業績：戦略に沿った事業内容で業績確保できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="U12_1_i[]" value="1" />目先の利益を求め、長期的な収益を逃す<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="U12_1_i[]" value="2" />筋違いや信頼を失い、受注できない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="U12_1_i[]" value="3" />仕事の精度やその人のキャラクターで受注できない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="U12_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="U12_1_r1" value="2" />一部で出来るがフォローが必要／戦略外のビジネスで達成できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="U12_1_r1" value="3" />戦略に沿ったビジネスで業績確保できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_U12" name="comment_U12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>U13 資源を有効活用し最大の業績を確保：経営資源「ヒト・モノ・カネ・情報」を有効活用して、最大限の業績をあげる支援ができる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="U13_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="U13_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="radio" name="U13_1_r1" value="3" />会社の経営資源を使い、事業への投資・人員配置・採用・調達が行える（現在だけでなく将来に向かって）<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_U13" name="comment_U13" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>U2 金額の承認・決裁・内容の妥当性・契約責任</h1>
                        <dl>
                            <dt>U21 金額責任（承認・決裁・内容）：書類（見積書、注文書、請求書など）</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="radio" name="U21_1_r1" value="1" />対象外／未経験／低クオリティ<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="radio" name="U21_1_r1" value="2" />一部で出来るがフォローが必要<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li class="has-children">
                                        <label
                                            ><input
                                                type="radio"
                                                name="U21_1_r1"
                                                value="3"
                                                class="parent-ctrl"
                                                data-controls="cg27"
                                            />裁量の範囲で目先の利益ではなく、未来を見据えた総合的な利益を考えた意思決定が行える</label
                                        >
                                        <ul class="child-group" id="cg27">
                                            <li>
                                                <label><input type="checkbox" name="U21_1_c1[]" value="1" />最終の数字に全責任を持っている<span class="c-score-badge">[0]</span></label>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                                <textarea id="comment_U21" name="comment_U21" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>U22 契約関連：契約書の策定・責任、回収管理、トラブル処理が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="U22_1_i[]" value="1" />業務に必要なリーガルナレッジが不足・無い<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="U22_1_i[]" value="2" />交渉・抵抗なく最悪な条件で契約する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="U22_1_i[]" value="3" />回収不能となっても、他案や他の最善の策を講じ、別の形で回収できるように対応できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="U22_1_i[]" value="4" />企業間のトラブルを最小限に収束できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_U22" name="comment_U22" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>U3 運営</h1>
                        <dl>
                            <dt>自身は全体の調整を行い、現場が目標を達成できるよう・最高のパフォーマンスを発揮できるよう支援できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="U31_2_i[]" value="1" />計画と現実のギャップの発見ができない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="U31_2_i[]" value="2" />最適な指示・提案が行えない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="U31_2_i[]" value="3" />マネージャやキーマンの状況を大局で把握し、計画どおり物事が進んでいるか見極め、ギャップを発見できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="U31_2_i[]"
                                                value="4"
                                            />ギャップがある場合、自身が動くのではなく原因・課題・ゴールをマネージャへ共有し、具体的な改善指示が行える<span class="c-score-badge">[0]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="U31_2_i[]"
                                                value="5"
                                            />目標を達成するだけでなく、より高い目標や期待以上の成果を挙げるようメンバへ促し、結果に結びついた実績を有する<span class="c-score-badge">[0]</span></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_U1_1" name="comment_U1_1" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>純粋リスク：損失のみを発生させるリスク</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="U32_1_i[]" value="1" />財産リスク：物質的な資産が被害を受けるリスク<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="U32_1_i[]" value="2" />費用・利益リスク：予期しない費用のが発生、見込んでいた利益が得られないリスク<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="U32_1_i[]" value="3" />人的リスク：組織の人材に関連するリスク（退職、病欠など）<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="U32_1_i[]" value="4" />賠償責任リスク：製品の欠陥や業務上の過失により、他者に対する賠償責任が発生するリスク<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_U1_2" name="comment_U1_2" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>投機的リスク：損失だけでなく、利益を生む可能性のあるリスク</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="U32_2_i[]" value="1" />経済的情勢変動リスク：マクロ経済の変動によって生じるリスク（投資など）<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="U32_2_i[]" value="2" />政治的情勢変動リスク：政治の不安定性や政策の変更により生じるリスク<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="U32_2_i[]" value="3" />法的規制の変更に関するリスク：法律や規制の変更によって生じるリスク<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="U32_2_i[]" value="4" />技術的情勢変動リスク：新しい技術の進歩や技術革新によって生じるリスク<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_U1_3" name="comment_U1_3" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-W">
                        <h1>W 責任者としての対応</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>W1 対内的対応</h1>
                        <dl>
                            <dt>W11 社内のパイプ役：部門内で起こる全ての物事を把握し、経営層・関連部門・メンバへ適切に共有し、対処できる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="W11_1_i[]" value="1" />共有・対処できない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="W11_1_i[]" value="2" />現場の状況・ビジネスチャンス・部署や会社としての今後の課題・リスクの予兆などが共有できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="W11_1_i[]" value="3" />問題が発生した場合、社内へはメンバーへ説明・指示・他部署との交渉など、適切な対処が行える<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_W11" name="comment_W11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>W12 意見具申：上司の判断に大きな影響を与えうる積極的な意見具申が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="W12_1_i[]" value="1" />言うべきこと言わず周囲にストレスを与える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="W12_1_i[]" value="2" />許容量を超えて、言い過ぎ上司との関係が悪化する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="W12_1_i[]" value="3" />経営層へ影響を与えうる意見具申が行える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="W12_1_i[]" value="4" />正しい判断のためなら上司との衝突も辞さず、正しい決断をした実績を有する<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="W12_1_i[]" value="5" />顧客：経営層の判断に大きな影響を与えうる意見具申が行える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_W12" name="comment_W12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>W2 対外的対応</h1>
                        <dl>
                            <dt>W21 ステークホルダーとのパイプ役：担当範囲（部）のステークホルダーと会社のパイプ役として、社の意図を伝え、理想の形に落とし込める</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="W21_1_i[]" value="1" />行動させられない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="W21_1_i[]" value="2" />経営層の立場で経営のテーマについて、ユーザへ指示/意図を展開し、行動させられる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="W21_1_i[]" value="3" />経営層の立場で経営のテーマについて、メンバへ指示/意図を展開し、行動させられる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="W21_1_i[]" value="4" />対象者が正確に情報を受け取り、発信者の期待するとおりに行動してくれているかフォローできる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_W21" name="comment_W21" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>W22 渉外：適正な「営業、交渉、外交」が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="W22_1_i[]" value="1" />利害の対立やトレードオフ（二律背反）に適切に対処し、事業経営の当事者として意思決定できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="W22_1_i[]"
                                                value="2"
                                            />お客様の目標達成と自社のビジネス目標達成が、共通の利害に繋がることを共有し、落とし所へ誘導しながら合意の形成ができる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="W22_1_i[]" value="3" />利害と選択肢を探り、課題に対する最適な対応案を客観的に提示し、冷静に友好的に交渉を進められる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="W22_1_i[]"
                                                value="4"
                                            />自部門のミッションを理解し、背反する事象をいち早く発見し、問題の本質を見極め、重要度、緊急度を考慮した適切な対処が行える<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="W22_1_i[]"
                                                value="5"
                                            />問題が発生した場合、部を代表して問題の解決に取り組み、自らの判断・部下がしたことに対して、全責任を負う対処が行える<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_W22" name="comment_W22" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
                    <div class="c-section" id="sec-X">
                        <h1>X メンバーのマネジメント</h1>
                    </div>
                    <div class="c-subsection">
                        <h1>X1 部下の管理</h1>
                        <dl>
                            <dt>X11 働きやすい環境作り：部下が働きやすい環境を整えられる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="X11_1_i[]" value="1" />健康的にやり甲斐を持って、安定して働けるようメンタル面のケアが行える<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="X11_1_i[]" value="2" />日頃から信頼関係を築き、生活と仕事のバランスを調整し、働きやすい環境を提供できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="X11_1_i[]" value="3" />部下に適材適所で仕事を割り振り、仕事に意欲的に取り組めるよう配慮できる<span class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_X11" name="comment_X11" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>X12 キャリアデザインと支援：現在の役割や仕事を踏まえ本人と組織にとって今後どのようなキャリアパスがプラスとなるか今後の役割や仕事の采配を考えられる</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="X12_1_i[]" value="1" />本人の適性と意向を踏まえ、組織としてパフォーマンスを向上させる方向性を提案できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="X12_1_i[]" value="2" />実現できるキャリアを積ませ、成長を支援できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_X12" name="comment_X12" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <h1>X2 部下の査定</h1>
                        <dl>
                            <dt>X21 メンバーの査定：正しい査定が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="X21_1_i[]" value="1" />正すべき点を隠して査定する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="X21_1_i[]" value="2" />提出されたメンバの評価が妥当な内容か確認できない（いわれるがまま受け入れている）<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="X21_1_i[]" value="3" />火だねとして残る査定をしてしまう<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="X21_1_i[]" value="4" />関連するメンバと信頼関係を構築し、自身の目でメンバの実績が把握できる（見えないものを見る）<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                    <li>
                                        <label
                                            ><input type="checkbox" name="X21_1_i[]" value="5" />提出されたメンバの評価が妥当な内容か、自身の目・マネージャとの質疑応答を通じて確認できる<span
                                                class="c-score-badge"
                                                >[0]</span
                                            ></label
                                        >
                                    </li>
                                </ul>
                                <textarea id="comment_X21" name="comment_X21" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>X22 マネージャの査定：正しい査定が行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="X22_1_i[]" value="1" />正すべき点を隠して査定する<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="X22_1_i[]" value="2" />マネージャの評価が行えない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="X22_1_i[]" value="3" />火だねとして残る査定をしてしまう<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="X22_1_i[]"
                                                value="4"
                                            />マネージャが部下を正しく評価できているか査定でき、評価結果の最終承認・結果に対する全責任をおっている<span class="c-score-badge">[0]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="X22_1_i[]" value="5" />マネージャの評価が行える<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_X22" name="comment_X22" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                        <dl>
                            <dt>X23 評価後フォロー：査定後、メンバが納得するようフォローが行える</dt>
                            <dd>
                                <ul>
                                    <li>
                                        <label><input type="checkbox" name="X23_1_i[]" value="1" />前向きに向かうようにコントロールできない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="X23_1_i[]" value="2" />メンバの状況を把握できていない／フォローできない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="X23_1_i[]" value="3" />好き嫌いなどで正確にエスカレーションできない<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label
                                            ><input
                                                type="checkbox"
                                                name="X23_1_i[]"
                                                value="4"
                                            />結果の良し悪しに関わらず、次への意欲を高め成長に繋げるようにフィードバックし、前向きに進むよう動機付けできる<span class="c-score-badge">[0]</span></label
                                        >
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="X23_1_i[]" value="5" />査定後のメンバの状況を把握し、フォローし続けられる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                    <li>
                                        <label><input type="checkbox" name="X23_1_i[]" value="6" />部下の手柄や業績を正しく周囲に伝達できる<span class="c-score-badge">[0]</span></label>
                                    </li>
                                </ul>
                                <textarea id="comment_X23" name="comment_X23" class="c-section-comment-box" rows="3" placeholder="コメントを入力してください"></textarea>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                            <dd class="past-val">
                                <ul>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                    <li data-past=""></li>
                                </ul>
                            </dd>
                        </dl>
                    </div>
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
