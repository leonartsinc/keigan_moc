// 評価（アセスメント・360°）の設問と選択肢。評価画面 7 つ（102・104・106・108・112・114・115）で共通
//   大区分（tier）> 中区分（section：A 基礎力 など）> 見出し（group）> 設問（question）> 選択肢（option）
//   - question : title＝設問、commentName＝コメント欄の name、options＝選択肢。notes だけの行は説明文
//   - option   : type＝radio／checkbox、name・value＝入力欄の属性、status＝data-status、label＝文章、score＝点数の表示、
//                children＝選ぶと開く子の選択肢（childId＝子のグループの id）
// HTML は js/assessment-questions.js が作る
window.ASSESSMENT_TIERS = [
  {
    name: "一般",
    groups: [
      { title: "業務に支障なく日常業務が出来る", questions: [
        { notes: ["視野：実務", "ミッション：一人前になる"] },
      ] },
    ],
    sections: [
      {
        code: "A", name: "基礎力",
        groups: [
          { title: "A1 仕事の取り組む姿勢（担当業務において、合理的且つ効率的にこなすことが出来る）", questions: [
            { title: "A11 主体性：主体的に自分の責任において率先して仕事が完遂できる", commentName: "comment_A11", options: [
              { type: "checkbox", name: "A11_1_i[]", value: "1", status: "0", label: "やらされてる／指示待ち", score: "[-0.1]" },
              { type: "radio", name: "A11_1_r1", value: "1", label: "フォローが必要", score: "[0]" },
              { type: "radio", name: "A11_1_r1", value: "2", label: "可もなく不可もなく", score: "[0.1]" },
              { type: "radio", name: "A11_1_r1", value: "3", label: "自身に割り当てられた仕事に関して、主体的に責任を持って仕事が完遂できる", score: "[0.2]" },
            ] },
            { title: "A12 当事者意識：自身が実施した仕事でなくても、社が受けた仕事という意識を持ち、解決に取り組んだ実績を有する", commentName: "comment_A12", options: [
              { type: "checkbox", name: "A12_1_i[]", value: "1", status: "0", label: "自分は自分、他人は他人で割り切る", score: "[-0.05]" },
              { type: "checkbox", name: "A12_1_i[]", value: "2", label: "当事者意識をもって実務を遂行している", score: "[0.1]" },
              { type: "checkbox", name: "A12_1_i[]", value: "3", label: "チーム全体、プロジェクト全体に関して、自分事として主体的に責任を持って仕事が完遂できる（仕事のレベルの話。他者をフォローするなどは別項目）", score: "[0.2]" },
            ] },
            { title: "A13 準備と振り返り：未経験の仕事に取り組む際のあるべき姿", commentName: "comment_A13", options: [
              { type: "checkbox", name: "A13_1_i[]", value: "1", status: "0", label: "事前の準備がなく、当日教えてもらうのみ", score: "[-0.1]" },
              { type: "checkbox", name: "A13_1_i[]", value: "2", label: "当日学んだことの振り返り、復習、＋αの質問などなく、その日学んだこと＋αを自身の知識に落とし込むことがない", score: "[-0.1]" },
              { type: "checkbox", name: "A13_1_i[]", value: "3", label: "事前に概要を調査し、最低限の知識を有して取り組んでいる", score: "[0.2]" },
              { type: "checkbox", name: "A13_1_i[]", value: "4", label: "教えてもらったこと、どこまで理解したかのリターンや、前向きに理解しようとしている姿勢を魅せられる", score: "[0.1]" },
              { type: "checkbox", name: "A13_1_i[]", value: "5", label: "当日学んだこと＋αを知識として落とし込めている", score: "[0.2]" },
            ] },
            { title: "A14 見えないものを見る力：物事を大局で捉え、潜在ニーズを見抜き、真の目的を明確に発見できる", commentName: "comment_A14", options: [
              { type: "checkbox", name: "A14_1_i[]", value: "1", status: "0", label: "全体像を把握せずゴールを見誤り、無駄な仕事をする（木を見て森を見ず精神）", score: "[-0.2]" },
              { type: "checkbox", name: "A14_1_i[]", value: "2", label: "目的・何が問われているかを正しく捉えられる", score: "[0.2]" },
              { type: "checkbox", name: "A14_1_i[]", value: "3", label: "経緯・背景を意識し、物事を大局で捉えられる", score: "[0.2]" },
              { type: "checkbox", name: "A14_1_i[]", value: "4", label: "相手の言葉を鵜呑みにせず、客観的な偏らない幅広い情報収集を行い、情報の質（出所、噂）を見極め、潜在ニーズを見抜ける", score: "[0.2]" },
            ] },
          ] },
          { title: "A2 仕事の取り組み方（担当業務において、合理的且つ効率的にこなすことが出来る）", questions: [
            { title: "A21 べき論の習得：仕事の進め方における役割毎のスタンダード(原理原則、べき論)を身につけ、実務を遂行できる", commentName: "comment_A21", options: [
              { type: "checkbox", name: "A21_1_i[]", value: "1", status: "0", label: "何度も同じミスをする／学びがない", score: "[-0.2]" },
              { type: "checkbox", name: "A21_1_i[]", value: "2", status: "0", label: "目的や意図を考えず行動する為、聞いた範囲以下のことしかできない", score: "[-0.2]" },
              { type: "radio", name: "A21_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "A21_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "A21_1_r1", value: "3", label: "従事する業界で最初に従事するスタンダードな業務で遂行できる", score: "[0.1]" },
              { type: "radio", name: "A21_1_r1", value: "4", label: "従事する業界で中級な業務で遂行できる", score: "[0.2]" },
              { type: "radio", name: "A21_1_r1", value: "5", label: "従事する業界で広域な業務で遂行できる", score: "[0.4]" },
            ] },
            { title: "A22 作業見積と計画の策定：与えられた仕事に関して、自らの力でゴール（納期）までの全体計画を立案でき、日別に計画を落としこめる", commentName: "comment_A22", options: [
              { type: "radio", name: "A22_1_r1", value: "1", label: "上長が立案する", score: "[0]" },
              { type: "radio", name: "A22_1_r1", value: "2", label: "自身で立案するがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "A22_1_r1", value: "3", label: "業界で最初に従事する一般的な業務について、自身で立案できる", score: "[0.1]" },
              { type: "radio", name: "A22_1_r1", value: "4", label: "業界で最初に従事する一般的な業務（週単位以上の作業）について、自身で立案できる", score: "[0.2]" },
            ] },
            { title: "A23 仕事の優先順位付け：自身で立案した計画にそって、正しい優先順位で業務を遂行できる", commentName: "comment_A23", options: [
              { type: "checkbox", name: "A23_1_i[]", value: "1", status: "0", label: "日中自分ひとりで出来る仕事に没頭し、周りに確認しないと進まない物事を後回しにし、定時後などで確認できず納期に影響を及ぼす", score: "[-0.1]" },
              { type: "radio", name: "A23_1_r1", value: "1", label: "フォローが必要", score: "[0]" },
              { type: "radio", name: "A23_1_r1", value: "2", label: "日々発生する仕事の優先順位付けが正しく行えるがたまに漏れる（①トラブル、②納期間近、③周りに影響する仕事、④本来の仕事）", score: "[0.1]" },
              { type: "radio", name: "A23_1_r1", value: "3", label: "日々発生する仕事の優先順位付けが常に正しく行え、実施できる（①トラブル、②納期間近、③周りに影響する仕事、④本来の仕事）", score: "[0.2]" },
            ] },
            { title: "A24 最短で仕事を終わらせる：実施した仕事が全然違うということがなく、最適な方法で業務が遂行できる", commentName: "comment_A24", options: [
              { type: "checkbox", name: "A24_1_i[]", value: "1", status: "0", label: "確認不足などが原因で、的外れな仕事をしてしまう（向かうべきゴールを見誤り全く違うところにゴールしている）", score: "[-0.1]" },
              { type: "radio", name: "A24_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "A24_1_r1", value: "2", label: "一部ではできているが、フォローが必要", score: "[0.05]" },
              { type: "radio", name: "A24_1_r1", value: "3", label: "常に自身の仕事の進め方が最短コースで進んでいるか確認を取りながら進められ、無駄なく仕事が進められる", score: "[0.1]" },
              { type: "radio", name: "A24_1_r1", value: "4", label: "難易度の高い仕事で実施できる", score: "[0.2]" },
            ] },
            { title: "A25 業務改善：常に改善意識を持ち、創意工夫しながら仕事の質を改善した実績を有する", commentName: "comment_A25", options: [
              { type: "checkbox", name: "A25_1_i[]", value: "1", status: "0", label: "目的・理由を自身の腹に落とさず、教えられたことを鵜呑みにただ作業をする", score: "[-0.1]" },
              { type: "radio", name: "A25_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "A25_1_r1", value: "2", label: "一部ではできているが、フォローが必要", score: "[0.05]" },
              { type: "radio", name: "A25_1_r1", value: "3", label: "仕事の進め方について、常に工夫し、改善して取り組んでいる", score: "[0.2]" },
              { type: "checkbox", name: "A25_1_i[]", value: "2", label: "改善した手法をスタンダードとして、組織に浸透→改善を繰り返し実施している", score: "[0.2]" },
            ] },
            { title: "A26 能力向上：自身の立場を理解し、不足している能力を補うため行動し、対応できるよう活動している（＋αの勉強・時間、自身への投資）", commentName: "comment_A26", options: [
              { type: "checkbox", name: "A26_1_i[]", value: "1", status: "0", label: "口だけ／目に見える実績が無い／業務に支障がでている", score: "[-0.1]" },
              { type: "radio", name: "A26_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "A26_1_r1", value: "2", label: "他者からフォローされて実施している", score: "[0]" },
              { type: "radio", name: "A26_1_r1", value: "3", label: "自身の気づきで努力しているが、成果が完全にはでていない", score: "[0.1]" },
              { type: "radio", name: "A26_1_r1", value: "4", label: "自身で気づき行動し、できた実績を有する", score: "[0.2]" },
            ] },
          ] },
          { title: "A3 ビジネスレター（基本的なビジネスシーンで、クオリティの高いビジネスレターが作成できる）", questions: [
            { title: "A31 議事録", commentName: "comment_A31", options: [
              { type: "radio", name: "A3m1_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "A3m1_1_r1", value: "2", label: "一部ではできているが、フォローが必要", score: "[0.05]" },
              { type: "radio", name: "A3m1_1_r1", value: "3", label: "時間はかかるが高品質な成果物が作成できる", score: "[0.1]" },
              { type: "radio", name: "A3m1_1_r1", value: "4", label: "リアルタイムで高品質な成果物が作成できる", score: "[0.2]" },
            ] },
            { title: "A32 メール", commentName: "comment_A32", options: [
              { type: "radio", name: "A3m1_2_r1", value: "1", status: "0", label: "返信スピードが遅い／言葉足らずで質問が質問を生む内容", score: "[-0.01]" },
              { type: "radio", name: "A3m1_2_r1", value: "2", label: "アクション及び内容にフォローが必要", score: "[-0.05]" },
              { type: "radio", name: "A3m1_2_r1", value: "3", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "A3m1_2_r1", value: "4", label: "返信スピードが速く、的を得た内容", score: "[0.1]" },
            ] },
            { title: "A33 コミュニケーションの結果を事実に基づき、簡潔なビジネスレター・アクション項目として纏めることができる", commentName: "comment_A33", options: [
              { type: "radio", name: "A3m1_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "A3m1_3_r1", value: "2", label: "リアルタイムに時間をかけず、高品質な成果物が作成できる", score: "[0.1]" },
            ] },
          ] },
        ],
      },
      {
        code: "B", name: "応用力",
        groups: [
          { title: "B1 未経験の仕事（従来の考え方・やり方にとらわれず、過去の経験を基に創意工夫し、仕事が遂行出来る）", questions: [
            { title: "B11 業務遂行力：未経験の仕事も過去の近い経験や経験者の仕事ぶりを参考に遂行できる", commentName: "comment_B11", options: [
              { type: "checkbox", name: "B11_1_i[]", value: "1", status: "0", label: "業界経験年数を踏まえると、出来るようにならないといけないのに出来ない", score: "[-0.1]" },
              { type: "radio", name: "B11_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "B11_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "B11_1_r1", value: "3", label: "未経験な仕事でも遂行できるが、出来る範囲（立場、業務内容、規模）が広域でない", score: "[0.1]" },
              { type: "radio", name: "B11_1_r1", value: "4", label: "べき論や未経験の仕事を進めるための知識を身につけ、臨機応変に最適解を導き、常に未経験な仕事でも遂行できる", score: "[0.2]" },
            ] },
            { title: "B12 リスク管理：未経験の仕事でも過去の経験値や知識から、実務に関するリスク管理ができる", commentName: "comment_B12", options: [
              { type: "radio", name: "B12_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "B12_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "B12_1_r1", value: "3", label: "作業単位で出来る", score: "[0.1]" },
              { type: "radio", name: "B12_1_r1", value: "4", label: "プロジェクト単位で出来る", score: "[0.2]" },
            ] },
            { title: "B13 上位職の仕事：現在の職位より上位の職位の仕事を行い、成功した実績を有する", commentName: "comment_B13", options: [
              { type: "checkbox", name: "B13_1_p[]", value: "1", status: "0", label: "業界経験年数を踏まえると担えるようにならないといけない職位の仕事が遂行できない", score: "[-0.1]" },
              { type: "checkbox", name: "B13_1_p[]", value: "2", label: "基礎職（プログラマー、インフラエンジニアなど）の立場の人間が上位職（SEなど）を実施", childId: "cg1", children: [
                { type: "radio", name: "B13_1_c2", value: "1", label: "取り組んでいるが評価できるレベルに到達していない", score: "[0]" },
                { type: "radio", name: "B13_1_c2", value: "2", label: "フォローが必要", score: "[0.1]" },
                { type: "radio", name: "B13_1_c2", value: "3", label: "自身で完遂できる", score: "[0.2]" },
              ] },
              { type: "checkbox", name: "B13_1_p[]", value: "3", label: "メンバがリーダなどの上位職を実施", childId: "cg2", children: [
                { type: "radio", name: "B13_1_c3", value: "1", label: "取り組んでいるが評価できるレベルに到達していない", score: "[0]" },
                { type: "radio", name: "B13_1_c3", value: "2", label: "フォローが必要", score: "[0.1]" },
                { type: "radio", name: "B13_1_c3", value: "3", label: "自身で完遂できる", score: "[0.2]" },
              ] },
              { type: "checkbox", name: "B13_1_p[]", value: "4", label: "プロジェクトの責任者の知見を活かし、組織のマネージャ職を実施", childId: "cg3", children: [
                { type: "radio", name: "B13_1_c4", value: "1", label: "取り組んでいるが評価できるレベルに到達していない", score: "[0]" },
                { type: "radio", name: "B13_1_c4", value: "2", label: "フォローが必要", score: "[0.1]" },
                { type: "radio", name: "B13_1_c4", value: "3", label: "自身で完遂できる", score: "[0.2]" },
              ] },
            ] },
            { title: "B14 経験をチカラに変える：失敗を基に学びを得て、類似のケースで失敗を繰り返さない", commentName: "comment_B14", options: [
              { type: "checkbox", name: "B14_1_i[]", value: "1", status: "0", label: "業務に支障が出るレベルで繰り返す", score: "[-0.1]" },
              { type: "radio", name: "B14_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "B14_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "B14_1_r1", value: "3", label: "繰り返さない", score: "[0.2]" },
            ] },
          ] },
        ],
      },
      {
        code: "C", name: "コミュニケーション",
        groups: [
          { title: "C1 対話力（明るく積極的な(待ちではない)姿勢で、自分の考えを明確にかつ効果的に表現・伝達出来る）", questions: [
            { title: "明るく、芯を得たコミュニケーションが図れる", commentName: "comment_C1_1", options: [
              { type: "checkbox", name: "C1m1_1_i[]", value: "1", status: "0", label: "何度も会話のキャッチボールが発生する", score: "[-0.1]" },
              { type: "checkbox", name: "C1m1_1_i[]", value: "2", status: "0", label: "聞かれている質問に対する回答ではなく、的外れな関係のない回答をしてしまう", score: "[-0.1]" },
              { type: "radio", name: "C1m1_1_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "C1m1_1_r1", value: "2", label: "自身で行える", score: "[0.1]" },
            ] },
            { title: "業務事に関して、積極的にコミュニケーションが図れる", commentName: "comment_C1_2", options: [
              { type: "checkbox", name: "C1m1_2_i[]", value: "1", status: "0", label: "相手に苦手意識を持ち、コミュニケーションが図れなくなる", score: "[-0.1]" },
              { type: "checkbox", name: "C1m1_2_i[]", value: "2", status: "0", label: "理解したふりをしてやり過ごし、後に問題になる", score: "[-0.1]" },
              { type: "checkbox", name: "C1m1_2_i[]", value: "3", label: "業務上のコミュニケーションのみ問題なく行える", score: "[0]" },
              { type: "checkbox", name: "C1m1_2_i[]", value: "4", label: "積極的に的を得た発言が行える", score: "[0.1]" },
              { type: "checkbox", name: "C1m1_2_i[]", value: "5", label: "自ら積極的に動き、雰囲気の良いコミュニケーション環境づくりに貢献している", score: "[0.1]" },
            ] },
            { title: "業務事以外のシチュエーションでも積極的にコミュニケーションが図れる", commentName: "comment_C1_3", options: [
              { type: "checkbox", name: "C1m1_3_i[]", value: "1", status: "0", label: "業務時間内にやることをせずにずっとしゃべっている", score: "[-0,2]" },
              { type: "radio", name: "C1m1_3_r1", value: "1", label: "業務上のコミュニケーションのみ問題なく行える", score: "[0]" },
              { type: "radio", name: "C1m1_3_r1", value: "2", label: "小休止や昼休憩、業務の合間など適切なタイミングで行える", score: "[0.1]" },
            ] },
            { title: "レスポンス良くコミュニケーションが図れる", commentName: "comment_C1_4", options: [
              { type: "checkbox", name: "C1m1_4_i[]", value: "1", status: "0", label: "即答できない／会話のレスポンスが悪く相手にストレスを与える", score: "[-0.1]" },
              { type: "radio", name: "C1m1_4_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "C1m1_4_r1", value: "2", label: "適切に図れる", score: "[0.1]" },
            ] },
            { title: "コミュニケーション下手な人、癖の強い人でも円滑なコミュニケーションを図り、信頼関係を築ける", commentName: "comment_C1_5", options: [
              { type: "radio", name: "C1m1_5_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C1m1_5_r1", value: "2", label: "業務上のコミュニケーションのみ問題なく行える", score: "[0]" },
              { type: "radio", name: "C1m1_5_r1", value: "3", label: "自ら進んで積極的に動き、円滑なコミュニケーションを図り、信頼関係を築ける", score: "[0.1]" },
            ] },
            { title: "経営層の人でも円滑なコミュニケーションを図り、信頼関係を築ける", commentName: "comment_C1_6", options: [
              { type: "radio", name: "C1m1_6_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C1m1_6_r1", value: "2", label: "業務上のコミュニケーションのみ問題なく行える", score: "[0.05]" },
              { type: "radio", name: "C1m1_6_r1", value: "3", label: "自ら進んで積極的に動き、円滑なコミュニケーションを図り、信頼関係を築ける", score: "[0.2]" },
            ] },
            { title: "内容によりTPOに合わせた最適な方法（FtoF・電話・メールなど）を使い分け、対処できる", commentName: "comment_C1_7", options: [
              { type: "checkbox", name: "C1m1_7_i[]", value: "1", status: "0", label: "本来電話やFtoFで対処すべき物事を、苦手な相手にはメールですますなど間違った対処をする", score: "[-0.1]" },
              { type: "radio", name: "C1m1_7_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "C1m1_7_r1", value: "2", label: "適切に対処できる", score: "[0.1]" },
            ] },
            { title: "効果的にクローズドクエスチョン・オープンクエスチョンを使いわけ、コミュニケーションを円滑に進められる", commentName: "comment_C1_8", options: [
              { type: "radio", name: "C1m1_8_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C1m1_8_r1", value: "2", label: "テクニックとして使い分け、コミュニケーションを円滑に進められる", score: "[0.2]" },
            ] },
            { title: "曖昧な表現の質問に対しても、質疑応答を繰り返し、本筋を導き出せる", commentName: "comment_C1_9", options: [
              { type: "radio", name: "C1m1_9_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C1m1_9_r1", value: "2", label: "質問の前後の状況から何が聞きたいか予測し、正しい言葉に翻訳し、確認できる", score: "[0.2]" },
            ] },
            { title: "会話の中で、何が聞きたいのか、何を伝えたいのか紐解き、会話の質を向上させられる", commentName: "comment_C1_10", options: [
              { type: "radio", name: "C1m1_10_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C1m1_10_r1", value: "2", label: "質問されていること＋α何が聞きたいのかを見極め会話をリードしていける", score: "[0.2]" },
            ] },
          ] },
          { title: "C2 報・連・相（適正な報告/連絡/相談/質問が行える）", questions: [
            { title: "報連相の目的を理解し、最適なタイミング・方法で自ら主体的に報連相が行える", commentName: "comment_C1_11", options: [
              { type: "checkbox", name: "C2m1_1_i[]", value: "1", status: "0", label: "聞かないと答えない／タイミング・方法を間違え指摘される", score: "[-0.1]" },
              { type: "radio", name: "C2m1_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C2m1_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "C2m1_1_r1", value: "3", label: "実務について自身で行える", score: "[0.1]" },
              { type: "radio", name: "C2m1_1_r1", value: "4", label: "イレギュラー業務についても自身で行える", score: "[0.2]" },
            ] },
            { title: "報連相で状況報告だけでなく、自分の考え・意見を踏まえた伝達ができる", commentName: "comment_C1_12", options: [
              { type: "checkbox", name: "C2m1_2_i[]", value: "1", status: "0", label: "自身の考え・意見が言えない", score: "[-0.1]" },
              { type: "radio", name: "C2m1_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C2m1_2_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "C2m1_2_r1", value: "3", label: "自分の考えを明確かつ効果的に、表現・伝達出来る", score: "[0.1]" },
            ] },
            { title: "事実と所感を明確に適切に伝達できる", commentName: "comment_C1_13", options: [
              { type: "checkbox", name: "C2m1_3_i[]", value: "1", status: "0", label: "事実と所感が混在し、曖昧で纏まりの無い内容", score: "[-0.1]" },
              { type: "radio", name: "C2m1_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C2m1_3_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "C2m1_3_r1", value: "3", label: "明確に適切に伝達できる", score: "[0.1]" },
            ] },
            { title: "結論から話し、経緯や背景、結論に至った理由を明確に伝えられる", commentName: "comment_C1_14", options: [
              { type: "checkbox", name: "C2m1_4_i[]", value: "1", status: "0", label: "説明不足で、何度も質問が繰り返され相手にストレスを与える", score: "[-0.1]" },
              { type: "radio", name: "C2m1_4_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C2m1_4_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "C2m1_4_r1", value: "3", label: "自身で行える", score: "[0.1]" },
            ] },
            { title: "常に認識齟齬が無いように対処できる", commentName: "comment_C1_15", options: [
              { type: "checkbox", name: "C2m1_5_i[]", value: "1", status: "0", label: "記憶は薄れることや常に認識齟齬が発生する可能性を考えず、口頭のエビデンスがないことで業務に支障をきたす", score: "[-0.1]" },
              { type: "radio", name: "C2m1_5_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C2m1_5_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "C2m1_5_r1", value: "3", label: "口頭約束、電話の内容などメール等で関係各所と共有し、常にエビデンスを残している", score: "[0.1]" },
            ] },
            { title: "情報共有する際、最適な人選で共有できる", commentName: "comment_C1_16", options: [
              { type: "checkbox", name: "C2m1_6_i[]", value: "1", status: "0", label: "感覚で人選する・無計画／必要な人に共有できない", score: "[-0.1]" },
              { type: "radio", name: "C2m1_6_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C2m1_6_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "C2m1_6_r1", value: "3", label: "自身で行える", score: "[0.1]" },
            ] },
          ] },
          { title: "C3 エスカレーション（様々なシチュエーションで適正なエスカレーションが行え、必要な対処が行える）", questions: [
            { title: "報連相について、最適なエスカレーションが行える", commentName: "comment_C1_17", options: [
              { type: "checkbox", name: "C3m1_1_i[]", value: "1", status: "0", label: "自身で行えず、第３者から情報共有される", score: "[-0.1]" },
              { type: "radio", name: "C3m1_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C3m1_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "C3m1_1_r1", value: "3", label: "最適なタイミングで自身で行える", score: "[0.2]" },
            ] },
            { title: "日常業務で割り込みなど納期に影響する想定外の事象が発生した場合、最適なエスカレーションを行い、対処できる", commentName: "comment_C1_18", options: [
              { type: "checkbox", name: "C3m1_2_i[]", value: "1", status: "0", label: "自身で行えず、第３者から情報共有される", score: "[-0.1]" },
              { type: "checkbox", name: "C3m1_2_i[]", value: "2", status: "0", label: "上長へ相談・承認なく自身の勝手な判断で取り組み支障をきたす※対処が最善の策でない可能性がある", score: "[-0.1]" },
              { type: "radio", name: "C3m1_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C3m1_2_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "C3m1_2_r1", value: "3", label: "最適な行動が行える", childId: "cg4", children: [
                { type: "checkbox", name: "C3m1_2_c1[]", value: "1", label: "最適なエスカレーションが行える（タイミング、対象者、伝達内容）", score: "[0.2]" },
                { type: "checkbox", name: "C3m1_2_c1[]", value: "2", label: "最適な仕事の優先順位付け・納期の設定を提案できる", score: "[0.2]" },
                { type: "checkbox", name: "C3m1_2_c1[]", value: "3", label: "最適な対処方法（残業、要員のアサイン、リスケなど）を提案できる", score: "[0.1]" },
              ] },
            ] },
            { title: "未経験の仕事で遅延が発生した（予測される）場合、最適なエスカレーションを行い、対処できる", commentName: "comment_C1_19", options: [
              { type: "checkbox", name: "C3m1_3_i[]", value: "1", status: "0", label: "自身で行えず、第３者から情報共有される", score: "[-0.1]" },
              { type: "checkbox", name: "C3m1_3_i[]", value: "2", status: "0", label: "上長へ相談・承認なく自身の勝手な判断で取り組み支障をきたす※対処が最善の策でない可能性がある", score: "[-0.1]" },
              { type: "radio", name: "C3m1_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "C3m1_3_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "C3m1_3_r1", value: "3", label: "最適な行動が行える", childId: "cg5", children: [
                { type: "checkbox", name: "C3m1_3_c1[]", value: "1", label: "最適なエスカレーションが行える（タイミング、対象者、伝達内容）", score: "[0.2]" },
                { type: "checkbox", name: "C3m1_3_c1[]", value: "2", label: "最適な仕事の優先順位付け・納期の設定を提案できる", score: "[0.2]" },
                { type: "checkbox", name: "C3m1_3_c1[]", value: "3", label: "最適な対処方法（残業、要員のアサイン、リスケなど）を提案できる", score: "[0.1]" },
              ] },
            ] },
          ] },
        ],
      },
      {
        code: "D", name: "企業人意識",
        groups: [
          { title: "D1 振る舞い（自己管理に努め、社内外に礼儀正しい社会人として好印象を与える言動が行える）", questions: [
            { title: "元気、好印象を与える発言", commentName: "comment_D1_1", options: [
              { type: "checkbox", name: "D1m1_1_i[]", value: "1", status: "0", label: "暗い・疲れた印象を与える", score: "[-0.1]" },
              { type: "checkbox", name: "D1m1_1_i[]", value: "2", status: "0", label: "一部マイナスの印象を与える", score: "[-0.05]" },
              { type: "radio", name: "D1m1_1_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D1m1_1_r1", value: "2", label: "好印象を与える言動（ポジティブ発言）", score: "[0.1]" },
            ] },
            { title: "挨拶", commentName: "comment_D1_2", options: [
              { type: "checkbox", name: "D1m1_2_i[]", value: "1", status: "0", label: "普段の挨拶／年末年始挨拶／異動などで実施しない", score: "[-0.1]" },
              { type: "checkbox", name: "D1m1_2_i[]", value: "2", status: "0", label: "一部できていない", score: "[-0.05]" },
              { type: "radio", name: "D1m1_2_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D1m1_2_r1", value: "2", label: "場所、相手を問わず常にできる", score: "[0.1]" },
            ] },
            { title: "勤務態度", commentName: "comment_D1_3", options: [
              { type: "checkbox", name: "D1m1_3_i[]", value: "1", status: "0", label: "離席が多い（トイレ、たばこ、携帯を良く触る）", score: "[-0.2]" },
              { type: "radio", name: "D1m1_3_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D1m1_3_r1", value: "2", label: "業務に集中している", score: "[0.1]" },
            ] },
            { title: "体調管理ができる", commentName: "comment_D1_4", options: [
              { type: "checkbox", name: "D1m1_4_i[]", value: "1", status: "0", label: "業務中に居眠り、遅刻、早退がある", score: "[-0.2]" },
              { type: "checkbox", name: "D1m1_4_i[]", value: "2", status: "0", label: "繁忙期になると体調を崩すことがある／勤務状況が変わる", score: "[-0.1]" },
              { type: "radio", name: "D1m1_4_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D1m1_4_r1", value: "2", label: "繁忙期でも体調管理ができる", score: "[0.1]" },
            ] },
            { title: "好印象を与える見た目（服装、髪、笑顔）", commentName: "comment_D1_5", options: [
              { type: "checkbox", name: "D1m1_5_i[]", value: "1", status: "0", label: "自己主張が強い／TPOに合わない", score: "[-0.1]" },
              { type: "radio", name: "D1m1_5_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D1m1_5_r1", value: "2", label: "清潔感があり、好印象を与える", score: "[0.1]" },
            ] },
            { title: "言葉遣い、マナー", commentName: "comment_D1_6", options: [
              { type: "checkbox", name: "D1m1_6_i[]", value: "1", status: "0", label: "横柄", score: "[-0.1]" },
              { type: "radio", name: "D1m1_6_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D1m1_6_r1", value: "2", label: "ビジネスシーンにおける基本的なマナーを身に付けている", score: "[0.1]" },
            ] },
            { title: "周囲への配慮", commentName: "comment_D1_7", options: [
              { type: "checkbox", name: "D1m1_7_i[]", value: "1", status: "0", label: "自己中心的／八方美人／人の話を聞かない", score: "[-0.1]" },
              { type: "radio", name: "D1m1_7_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D1m1_7_r1", value: "2", label: "謙虚／気遣い・気配りができる", score: "[0.1]" },
            ] },
            { title: "率先垂範（受付・電話応対、事務、移動など）", commentName: "comment_D1_8", options: [
              { type: "checkbox", name: "D1m1_8_i[]", value: "1", status: "0", label: "指示待ち", score: "[-0.1]" },
              { type: "checkbox", name: "D1m1_8_i[]", value: "2", status: "0", label: "先頭を歩かない／常にだれかの後をついていく", score: "[-0.1]" },
              { type: "radio", name: "D1m1_8_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D1m1_8_r1", value: "2", label: "進んで実行している", score: "[0.1]" },
            ] },
            { title: "ストレス対策", commentName: "comment_D1_9", options: [
              { type: "checkbox", name: "D1m1_9_i[]", value: "1", status: "0", label: "ストレスをためやすい／しんどくなる／精神的不安定", score: "[0]" },
              { type: "checkbox", name: "D1m1_9_i[]", value: "2", label: "可もなく不可もなく", score: "[0]" },
              { type: "checkbox", name: "D1m1_9_i[]", value: "3", label: "自分でストレスを貯めない対策を講じ、解消できる", score: "[0.1]" },
              { type: "checkbox", name: "D1m1_9_i[]", value: "4", label: "自分以外の周囲が感じているストレスレベルをキャッチし、解消することができる", score: "[0.2]" },
            ] },
          ] },
          { title: "D2 倫理観（高い倫理観を持ち、職場の規則、上司の命令が守れ、社の一員として責任のある言動が行える）", questions: [
            { title: "職場の規則、上司の命令が守れる", commentName: "comment_D1_10", options: [
              { type: "checkbox", name: "D2m1_1_i[]", value: "1", status: "0", label: "他者から指摘されてもなおらない", score: "[-0.1]" },
              { type: "checkbox", name: "D2m1_1_i[]", value: "2", status: "0", label: "偏った主張・理由を付けて、守らない", score: "[-0.1]" },
              { type: "radio", name: "D2m1_1_r1", value: "1", status: "0", label: "他者からの指摘で正す（自分では気づかない）", score: "[0]" },
              { type: "radio", name: "D2m1_1_r1", value: "2", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D2m1_1_r1", value: "3", label: "自身の気づきで遵守できている", score: "[0.1]" },
            ] },
            { title: "おかしなことがあれば立場に関係なく、問題提議、改善点の提案が行える", commentName: "comment_D1_11", options: [
              { type: "checkbox", name: "D2m1_2_i[]", value: "1", status: "0", label: "問題に気づかない／気づけない／気づいても行動しない", score: "[-0.1]" },
              { type: "checkbox", name: "D2m1_2_i[]", value: "2", label: "同僚・部下にできる", score: "[0.1]" },
              { type: "checkbox", name: "D2m1_2_i[]", value: "3", label: "上司にできる", score: "[0.1]" },
              { type: "checkbox", name: "D2m1_2_i[]", value: "4", label: "顧客にできる", score: "[0.1]" },
            ] },
            { title: "一人でできる仕事は無いことを認識し、関係者で協力して業務を遂行し、常に仲間への感謝の気持ちを持つ", commentName: "comment_D1_12", options: [
              { type: "checkbox", name: "D2m1_3_i[]", value: "1", status: "0", label: "常に全て自分の手柄だと思っている", score: "[-0.1]" },
              { type: "radio", name: "D2m1_3_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D2m1_3_r1", value: "2", label: "GIVE&TAKEの関係を築き、仲間をリスペクトしている", score: "[0.1]" },
            ] },
            { title: "課題に遭遇しても最後まで諦めないで、忍耐強く誠実に対応できる", commentName: "comment_D1_13", options: [
              { type: "checkbox", name: "D2m1_4_i[]", value: "1", status: "0", label: "逃げる／人に任せがち／自分で実施しない", score: "[-0.1]" },
              { type: "radio", name: "D2m1_4_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D2m1_4_r1", value: "2", label: "自ら進んで忍耐強く誠実に対応できる", score: "[0.1]" },
            ] },
            { title: "自身の魅せ方", commentName: "comment_D1_14", options: [
              { type: "checkbox", name: "D2m1_5_i[]", value: "1", status: "0", label: "他人を悪く風評しがち", score: "[-0.1]" },
              { type: "radio", name: "D2m1_5_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "D2m1_5_r1", value: "2", label: "評価は周囲が決めることを自覚し、謙虚な姿勢でいる（実力があるのにが前提。実績が無い場合は対象外）", score: "[0.1]" },
            ] },
          ] },
        ],
      },
      {
        code: "E", name: "自己啓発",
        groups: [
          { title: "E1 ナレッジ（最新のサービスや技術の動向をリサーチし、自身の未来の糧になるよう尽力している）", questions: [
            { title: "技術の知識（流行、最新技術など）", commentName: "comment_E1_1", options: [
              { type: "checkbox", name: "E1m1_1_i[]", value: "1", status: "0", label: "実務で必要な最低限の知識の習得しかしない", score: "[-0.1]" },
              { type: "radio", name: "E1m1_1_r1", value: "1", label: "対象外", score: "[0]" },
              { type: "radio", name: "E1m1_1_r1", value: "2", label: "実務外で今後自身の成長につながる知識・技能の吸収に取り組んでいる", score: "[0.1]" },
              { type: "radio", name: "E1m1_1_r1", value: "3", label: "身につけた知識で、企業貢献した実績を有する", score: "[0.2]" },
            ] },
            { title: "産業の知識（業務、業界、一般常識など）", commentName: "comment_E1_2", options: [
              { type: "checkbox", name: "E1m1_2_i[]", value: "1", status: "0", label: "実務で必要な最低限の知識の習得しかしない", score: "[-0.1]" },
              { type: "radio", name: "E1m1_2_r1", value: "1", label: "対象外", score: "[0]" },
              { type: "radio", name: "E1m1_2_r1", value: "2", label: "実務外で今後自身の成長につながる知識・技能の吸収に取り組んでいる", score: "[0.1]" },
              { type: "radio", name: "E1m1_2_r1", value: "3", label: "身につけた知識で、企業貢献した実績を有する", score: "[0.2]" },
            ] },
            { title: "仕事に関連する知識（デザイン、専門知識（法律、労務、人事など）、マネジメント）", commentName: "comment_E1_3", options: [
              { type: "checkbox", name: "E1m1_3_i[]", value: "1", status: "0", label: "実務で必要な最低限の知識の習得しかしない", score: "[-0.1]" },
              { type: "radio", name: "E1m1_3_r1", value: "1", label: "対象外", score: "[0]" },
              { type: "radio", name: "E1m1_3_r1", value: "2", label: "実務外で今後自身の成長につながる知識・技能の吸収に取り組んでいる", score: "[0.1]" },
              { type: "radio", name: "E1m1_3_r1", value: "3", label: "身につけた知識で、企業貢献した実績を有する", score: "[0.2]" },
            ] },
          ] },
          { title: "E2 資格（IT関連)(資格取得(IT関連)）", questions: [
            { title: "国家資格", commentName: "comment_E1_4", options: [
              { type: "radio", name: "E2m1_1_r1", value: "1", status: "0", label: "取得すべきなのに取得しない", score: "[-0.1]" },
              { type: "radio", name: "E2m1_1_r1", value: "2", label: "未取得", score: "[0]" },
              { type: "radio", name: "E2m1_1_r1", value: "3", label: "ITパスポート", score: "[0.1]" },
              { type: "radio", name: "E2m1_1_r1", value: "4", label: "基本情報", score: "[0.2]" },
              { type: "radio", name: "E2m1_1_r1", value: "5", label: "応用", score: "[0.3]" },
              { type: "radio", name: "E2m1_1_r1", value: "6", label: "高度", score: "[0.5]" },
              { type: "radio", name: "E2m1_1_r1", value: "7", label: "上位高度", score: "[0.6]" },
              { type: "radio", name: "E2m1_1_r1", value: "8", label: "最上位高度", score: "[0.8]" },
            ] },
            { title: "ITベンダ資格", commentName: "comment_E1_5", options: [
              { type: "radio", name: "E2m1_2_r1", value: "1", status: "0", label: "取得すべきなのに取得しない", score: "[-0.1]" },
              { type: "radio", name: "E2m1_2_r1", value: "2", label: "未取得", score: "[0]" },
              { type: "radio", name: "E2m1_2_r1", value: "3", label: "ベンダ：ITSS1", score: "[0.1]" },
              { type: "radio", name: "E2m1_2_r1", value: "4", label: "ベンダ：ITSS2", score: "[0.2]" },
              { type: "radio", name: "E2m1_2_r1", value: "5", label: "ベンダ：ITSS3", score: "[0.4]" },
              { type: "radio", name: "E2m1_2_r1", value: "6", label: "ベンダ：ITSS4", score: "[0.6]" },
            ] },
          ] },
          { title: "E3 資格（IT以外）（資格取得（IT以外））", questions: [
            { title: "ビジネスに役立つその他資格、語学の習得を行っている", commentName: "comment_E1_6", options: [
              { type: "checkbox", name: "E3m1_1_p[]", value: "1", label: "", childId: "cg6", children: [
                { type: "radio", name: "E3m1_1_c1", value: "1", status: "0", label: "取得すべきなのに取得しない", score: "[-0.1]" },
                { type: "radio", name: "E3m1_1_c1", value: "2", label: "未取得", score: "[0]" },
                { type: "radio", name: "E3m1_1_c1", value: "3", label: "TOEIC500～595、英検2級", score: "[0.05]" },
                { type: "radio", name: "E3m1_1_c1", value: "4", label: "TOEIC600～695、英検2級A", score: "[0.1]" },
                { type: "radio", name: "E3m1_1_c1", value: "5", label: "TOEIC700～795、英検2級A～準1級", score: "[0.2]" },
                { type: "radio", name: "E3m1_1_c1", value: "6", label: "TOEIC800～895、英検準1級", score: "[0.4]" },
                { type: "radio", name: "E3m1_1_c1", value: "7", label: "TOEIC900～990、英検1級", score: "[0.6]" },
              ] },
              { type: "checkbox", name: "E3m1_1_p[]", value: "2", label: "", childId: "cg7", children: [
                { type: "radio", name: "E3m1_1_c2", value: "1", status: "0", label: "取得すべきなのに取得しない", score: "[-0.1]" },
                { type: "radio", name: "E3m1_1_c2", value: "2", label: "未取得", score: "[0]" },
                { type: "radio", name: "E3m1_1_c2", value: "3", label: "簿記(3級)", score: "[0.05]" },
                { type: "radio", name: "E3m1_1_c2", value: "4", label: "簿記(2級)", score: "[0.2]" },
                { type: "radio", name: "E3m1_1_c2", value: "5", label: "簿記(1級)", score: "[0.5]" },
              ] },
            ] },
          ] },
        ],
      },
      {
        code: "F", name: "プレゼンテーション",
        groups: [
          { title: "F1 運営（自身でプレゼンが運営できる）", questions: [
            { title: "タイムマネージメント", commentName: "comment_F1_1", options: [
              { type: "checkbox", name: "F1m1_1_i[]", value: "1", status: "0", label: "大幅に時間がおす、準備不足が露見する", score: "[-0.1]" },
              { type: "checkbox", name: "F1m1_1_i[]", value: "2", label: "決められた時間の中で質疑応答の時間などを想定し、計画の策定・進行できる", score: "[0.1]" },
              { type: "checkbox", name: "F1m1_1_i[]", value: "3", label: "準備・リハーサルを行い、イメージ通り進行できる", score: "[0.1]" },
            ] },
            { title: "運営", commentName: "comment_F1_2", options: [
              { type: "checkbox", name: "F1m2_2_i[]", value: "1", status: "0", label: "テーマに沿った参加者でない", score: "[-0.1]" },
              { type: "checkbox", name: "F1m2_2_i[]", value: "2", status: "0", label: "無法地帯、盛り上がらない", score: "[-0.1]" },
              { type: "checkbox", name: "F1m2_2_i[]", value: "3", status: "0", label: "運営でストレスを与える", score: "[-0.1]" },
              { type: "checkbox", name: "F1m2_2_i[]", value: "4", label: "テーマに沿った参加者が選定できる", score: "[0.1]" },
              { type: "checkbox", name: "F1m2_2_i[]", value: "5", label: "混沌となりそうなとき、瞬時に察知し、ずれを修正できる", score: "[0.1]" },
              { type: "checkbox", name: "F1m2_2_i[]", value: "6", label: "前置きの挨拶や終了前のトークなど、参加者にストレスを与えない進行ができる", score: "[0.2]" },
            ] },
          ] },
          { title: "(プレゼンテーションの基本マナーを身につけ、魅力的なプレゼンテーションが実施できる)", questions: [
            { title: "参加人数に関係なく、堂々と魅せるプレゼンが行える", commentName: "comment_F1_3", options: [
              { type: "radio", name: "F1_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "F1_3_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "F1_3_r1", value: "3", label: "この人に任せたいと思ってもらえる好印象を与えられる", score: "[0.2]" },
            ] },
            { title: "イレギュラーな質疑応答にも臨機応変に対応できる", commentName: "comment_F1_4", options: [
              { type: "radio", name: "F1_4_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "F1_4_r1", value: "2", label: "対応できる", score: "[0.1]" },
            ] },
            { title: "他社との競合でプレゼンで勝利した実績を保有する", commentName: "comment_F1_5", options: [
              { type: "radio", name: "F1_5_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "F1_5_r1", value: "2", label: "自身のプレゼンで受注した実績（軽微）を有する", score: "[0.1]" },
              { type: "radio", name: "F1_5_r1", value: "3", label: "自身のプレゼンで受注した実績を有する", score: "[0.3]" },
            ] },
            { title: "未経験、未知の領域で成功した実績を保有する", commentName: "comment_F1_6", options: [
              { type: "radio", name: "m1_5_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "m1_5_r1", value: "2", label: "自身のプレゼンで受注した実績（軽微）を有する", score: "[0.2]" },
              { type: "radio", name: "m1_5_r1", value: "3", label: "自身のプレゼンで受注した実績を有する", score: "[0.4]" },
            ] },
          ] },
          { title: "F2 資料のクオリティ（クオリティの高い提案書やプレゼンテーション資料が作成できる）", questions: [
            { title: "デザイン", commentName: "comment_F1_7", options: [
              { type: "checkbox", name: "F2m1_1_i[]", value: "1", status: "0", label: "字が小さい／詰め込み過ぎで見にくい／基本を押さえていない／センスが悪い", score: "[-0.1]" },
              { type: "radio", name: "F2m1_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "F2m1_1_r1", value: "2", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "F2m1_1_r1", value: "3", label: "基本を押さえた、センスの良い資料", score: "[0.1]" },
            ] },
            { title: "目的完遂のためのプランを描き、データなどを活用した内容", commentName: "comment_F1_8", options: [
              { type: "radio", name: "F2m2_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "F2m2_2_r1", value: "2", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "F2m2_2_r1", value: "3", label: "口説いた実績がある", score: "[0.2]" },
            ] },
            { title: "本題だけでなく、企業概要、実現した後の未来、体制などターゲットが知りたいことを事前にリサーチ・想定し、資料に反映できる", commentName: "comment_F1_9", options: [
              { type: "checkbox", name: "F2m2_3_i[]", value: "1", status: "0", label: "ストレスをあたえる", score: "[-0.1]" },
              { type: "radio", name: "F2m2_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "F2m2_3_r1", value: "2", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "F2m2_3_r1", value: "3", label: "ストレスなく伝えられる", score: "[0.2]" },
            ] },
          ] },
        ],
      },
      {
        code: "G", name: "運営・参加",
        groups: [
          { title: "G1 会の運営（様々な会の準備・運営・ファシリテーションが行える）", questions: [
            { title: "G11 準備：会の責任者として、関係各所にストレスを与えない準備が行える", commentName: "comment_G11", options: [
              { type: "radio", name: "G11_1_r1", value: "1", status: "0", label: "ストレスをあたえる", score: "[-0.1]" },
              { type: "radio", name: "G11_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "G11_1_r1", value: "3", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "G11_1_r1", value: "4", label: "会の目的ゴールを明確にし、計画が立案できる", childId: "cg9", children: [
                { type: "checkbox", name: "G11_1_c1[]", value: "1", label: "会の目的（学び、情報共有、議論、意思決定など）ゴールを明確にし、計画が立案できる", score: "[0.2]" },
                { type: "checkbox", name: "G11_1_c1[]", value: "2", label: "好き嫌いでなく、目的そった適切な参加メンバが選定でき、各自の役割・ポジションを明確にし、共有・行動させられる", score: "[0.1]" },
                { type: "checkbox", name: "G11_1_c1[]", value: "3", label: "目的に沿った正しい規模感（時期、回数、人数、場所、レベル）で計画できる", score: "[0.2]" },
                { type: "checkbox", name: "G11_1_c1[]", value: "4", label: "事前に主張すべき要件や要点を整理し、社内外の組織風土や相手のレベルに合わせてメンバに情報共有できる", score: "[0.2]" },
                { type: "checkbox", name: "G11_1_c1[]", value: "5", label: "関係各所へのエスカレーションがストレスなく行える", score: "[0.2]" },
                { type: "checkbox", name: "G11_1_c1[]", value: "6", label: "発生時点から開催まで最適なスピードで実施できる", score: "[0.1]" },
                { type: "checkbox", name: "G11_1_c1[]", value: "7", label: "当日の流れを想定したシミュレーションを行い、全体のプロセスをデザインできる", score: "[0.2]" },
              ] },
            ] },
            { title: "G12 運営：企画全体をコントロール・推進し、クオリティの高い運営が行える（●●会など）", commentName: "comment_G12", options: [
              { type: "radio", name: "G12_1_r1", value: "1", status: "0", label: "ストレスをあたえる", score: "[-0.1]" },
              { type: "radio", name: "G12_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "G12_1_r1", value: "3", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "G12_1_r1", value: "4", label: "会の運営", childId: "cg10", children: [
                { type: "checkbox", name: "G12_1_c1[]", value: "1", label: "質の高い会の運営ができる", score: "[0.2]" },
                { type: "checkbox", name: "G12_1_c1[]", value: "2", label: "日単位の会を運営できる", score: "[0.2]" },
                { type: "checkbox", name: "G12_1_c1[]", value: "3", label: "合意形成に向け、話の構成や時間配分を考えて意見を聞き出し、時間内に結論を出せるように会をリードできる", score: "[0.2]" },
                { type: "checkbox", name: "G12_1_c1[]", value: "4", label: "想定外の質疑応答なども考慮したタイムマネージメントで適切な時間軸で会を運営できる", score: "[0.2]" },
              ] },
            ] },
            { title: "G13 ファシリテーション：ファシリテーターとして質の高いファシリテーションが行える", commentName: "comment_G13", options: [
              { type: "radio", name: "G13_1_r1", value: "1", status: "0", label: "ストレスをあたえる", score: "[-0.1]" },
              { type: "radio", name: "G13_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "G13_1_r1", value: "3", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "G13_1_r1", value: "4", label: "会を進行できる", childId: "cg11", children: [
                { type: "checkbox", name: "G13_1_c1[]", value: "1", label: "中立・公平な立場で会を進行できる", score: "[0.2]" },
                { type: "checkbox", name: "G13_1_c1[]", value: "2", label: "場の雰囲気に合わせて臨機応変に対応し、質の高いコミュニケーションが図れるように進行できる（質問を振る、会話しやすい雰囲気作り、熱くなると冷静に落ち着かせるなど）", score: "[0.2]" },
                { type: "checkbox", name: "G13_1_c1[]", value: "3", label: "全体感を把握し、計画に近づける・ゴールに向けて進みやすいようにその場へ働きかけられる", score: "[0.2]" },
                { type: "checkbox", name: "G13_1_c1[]", value: "4", label: "ゴールを達成するため、時には熱意を持って価値を伝えることができる", score: "[0.2]" },
              ] },
            ] },
            { title: "G14 参加：参加すべき集まりに前向きに参加し、率先して有意義な集まりに貢献できる", commentName: "comment_G14", options: [
              { type: "checkbox", name: "G14_1_i[]", value: "1", status: "0", label: "理由にならない理由を付けて参加しない", score: "[-0.1]" },
              { type: "checkbox", name: "G14_1_i[]", value: "2", status: "0", label: "前向きではない／参加してても意味のない存在", score: "[-0.1]" },
              { type: "checkbox", name: "G14_1_i[]", value: "3", label: "前向きに参加している", score: "[0.1]" },
              { type: "checkbox", name: "G14_1_i[]", value: "4", label: "集まりをリードし、結果を創出している", score: "[0.1]" },
            ] },
          ] },
        ],
      },
      {
        code: "H", name: "業務改善",
        groups: [
          { title: "H1 企業貢献（職位外の活動で、会社のケイパビリティを向上させた実績を有する）", questions: [
            { title: "他部署の仕事に協力し、貢献した実績を有する", commentName: "comment_H1_1", options: [
              { type: "radio", name: "H1m1_1_r1", value: "1", label: "対象外", score: "[0]" },
              { type: "radio", name: "H1m1_1_r1", value: "2", label: "人事（採用、教育）", childId: "cg12", children: [
                { type: "checkbox", name: "H1m1_1_c1[]", value: "1", label: "総務（会社行事の企画・運営、助成金）", score: "[0]" },
                { type: "checkbox", name: "H1m1_1_c1[]", value: "2", label: "CSR（働き方改革の促進）", score: "[0.1]" },
                { type: "checkbox", name: "H1m1_1_c1[]", value: "3", label: "広報（HP）", score: "[0.1]" },
                { type: "checkbox", name: "H1m1_1_c1[]", value: "4", label: "情シス（資産管理、社内インフラ全般）", score: "[0.1]" },
                { type: "checkbox", name: "H1m1_1_c1[]", value: "5", label: "チームワークを向上させる集まりの創出・運営（企業内の有志会など）", score: "[0.1]" },
              ] },
            ] },
            { title: "会社に関わる課題について、積極的な解決策の提案を心がけ、解決に参画している", commentName: "comment_H1_2", options: [
              { type: "radio", name: "H1m1_2_r1", value: "1", label: "対象外", score: "[0]" },
              { type: "radio", name: "H1m1_2_r1", value: "2", label: "メンバーとして実施した実績を有する", score: "[0.1]" },
              { type: "radio", name: "H1m1_2_r1", value: "3", label: "責任者として実施した実績を有する", score: "[0.2]" },
              { type: "checkbox", name: "H1m1_2_i[]", value: "1", label: "問題提起～改善案の作り込みができる", score: "[0.2]" },
            ] },
          ] },
        ],
      },
    ],
  },
  {
    name: "指導",
    groups: [
      { title: "現場で一般職員をまとめつつ管理職に必要なマネジメントを学ぶ", questions: [
        { notes: ["視野：実務", "ミッション：高度なプレーヤー"] },
      ] },
    ],
    sections: [
      {
        code: "I", name: "実務",
        groups: [
          { title: "I1 高い実務遂行力（実績で信頼を勝ち得る（お客様、社内））", questions: [
            { title: "【ITスキル標準V3 2011】フレームワーク（ビジネス貢献）", commentName: "comment_I1_1", options: [
              { type: "radio", name: "I11_1_r1", value: "1", label: "未経験、レベル１～２", score: "[0]" },
              { type: "radio", name: "I11_1_r1", value: "2", label: "ITSSレベル３", score: "[0.1]" },
              { type: "radio", name: "I11_1_r1", value: "3", label: "ITSSレベル４", score: "[0.3]" },
              { type: "radio", name: "I11_1_r1", value: "4", label: "ITSSレベル５", score: "[0.7]" },
              { type: "radio", name: "I11_1_r1", value: "5", label: "ITSSレベル６", score: "[1]" },
              { type: "radio", name: "I11_1_r1", value: "6", label: "ITSSレベル７", score: "[1.5]" },
            ] },
            { title: "【ITスキル標準V3 2011】フレームワーク（プロフェッショナル貢献）", commentName: "comment_I1_2", options: [
              { type: "radio", name: "I11_2_r1", value: "1", label: "未経験、レベル１～２", score: "[0]" },
              { type: "radio", name: "I11_2_r1", value: "2", label: "ITSSレベル３", score: "[0.1]" },
              { type: "radio", name: "I11_2_r1", value: "3", label: "ITSSレベル４", score: "[0.3]" },
              { type: "radio", name: "I11_2_r1", value: "4", label: "ITSSレベル５", score: "[0.7]" },
              { type: "radio", name: "I11_2_r1", value: "5", label: "ITSSレベル６", score: "[1]" },
              { type: "radio", name: "I11_2_r1", value: "6", label: "ITSSレベル７", score: "[1.5]" },
            ] },
          ] },
          { title: "(生産性の高い仕事が実施できる)", questions: [
            { title: "与えられた仕事の量と生産性を考えた働き方ができる", commentName: "comment_I1_3", options: [
              { type: "checkbox", name: "I1_3_i[]", value: "1", label: "生産性が低い", score: "[-0.1]" },
              { type: "radio", name: "I1_3_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "I1_3_r1", value: "2", label: "ある業務は高いが別の業務だと普通", score: "[0.1]" },
              { type: "radio", name: "I1_3_r1", value: "3", label: "生産性の高い働きができる", score: "[0.2]" },
            ] },
            { title: "高いクオリティで業務が遂行できる", commentName: "comment_I1_4", options: [
              { type: "checkbox", name: "I1_4_i[]", value: "1", label: "クオリティが低い", score: "[-0.1]" },
              { type: "radio", name: "I1_4_r1", value: "1", label: "可もなく不可もなく", score: "[0]" },
              { type: "radio", name: "I1_4_r1", value: "2", label: "ばらつきがる。ある業務は高いが別の業務だと低い", score: "[0.1]" },
              { type: "radio", name: "I1_4_r1", value: "3", label: "高いクオリティ", score: "[0.2]" },
            ] },
            { title: "仕事の契約形態・労務ルールを理解し、契約の特性を最大限生かした働き方を行っている", commentName: "comment_I1_5", options: [
              { type: "checkbox", name: "I1_5_i[]", value: "1", status: "0", label: "契約形態・労務ルールを理解せず、マイナスの実績を出している", score: "[-0.1]" },
              { type: "radio", name: "I1_5_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "I1_5_r1", value: "2", label: "ルールを理解し、それに従い働いている", score: "[0.1]" },
              { type: "radio", name: "I1_5_r1", value: "3", label: "ルールを理解し、チームの生産性を向上させている", score: "[0.2]" },
            ] },
            { title: "実施した仕事の実績で次の仕事につなげた実績を有する", commentName: "comment_I1_6", options: [
              { type: "checkbox", name: "m1_4_i[]", value: "1", status: "0", label: "実績で仕事を失った", score: "[-0.1]" },
              { type: "checkbox", name: "m1_4_i[]", value: "2", label: "個人の実績で次につなげた実績を有する", score: "[0.1]" },
              { type: "checkbox", name: "m1_4_i[]", value: "3", label: "チームとしての実績で次につなげた実績を有する", score: "[0.2]" },
            ] },
          ] },
          { title: "I2 高い問題解決力", questions: [
            { title: "問題を発見(発生型、潜在型、設定型)・明確化し、調査・分析し、優先順位づけを行い、解決策を立案できる", commentName: "comment_I1_7", options: [
              { type: "radio", name: "I21_1_r1", value: "1", status: "0", label: "通常気づくであろう課題に気づかない／気づいても対処できない", score: "[-0.1]" },
              { type: "radio", name: "I21_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "I21_1_r1", value: "3", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "I21_1_r1", value: "4", label: "", childId: "cg13", children: [
                { type: "checkbox", name: "I21_1_c1[]", value: "1", label: "発生型の課題を正しく見極め、定義できる：発生型…既に発生してしまった問題。異常が見えているため認識は簡単", score: "[0.2]" },
                { type: "checkbox", name: "I21_1_c1[]", value: "2", label: "潜在型の課題を正しく見極め、定義できる：潜在型…将来発生すると予想される問題。認識することは難しいが、ロジカルシンキングで解決策を模索可能", score: "[0.2]" },
                { type: "checkbox", name: "I21_1_c1[]", value: "3", label: "設定型の課題を正しく見極め、定義できる：設定型…高い理想に近づけるために設定した問題。現状に必要な根本的な解決策を探る必要がある", score: "[0.2]" },
                { type: "checkbox", name: "I21_1_c1[]", value: "4", label: "問題発見の手法（面接調査/ブレーンストーミング/アンケート調査/観察調査/資料調査など）と問題整理・解決の手法（デシジョンテーブル/ＱＣの７つ道具/ＫＪ法など）を用いて課題発見できる", score: "[0.1]" },
                { type: "checkbox", name: "I21_1_c1[]", value: "5", label: "真の原因を見極め、目標と現状の差異を明確にでき、差異を生じさせた理由を調査・分析できる", score: "[0.2]" },
              ] },
            ] },
            { title: "柔軟性を持ち、意見の違いや立場の違いを理解し、客観的な思考で自己の采配で対処でき、再発防止が行える", commentName: "comment_I1_8", options: [
              { type: "radio", name: "I21_2_r1", value: "1", status: "0", label: "対策・再発防止できない", score: "[-0.1]" },
              { type: "radio", name: "I21_2_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "I21_2_r1", value: "3", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "I21_2_r1", value: "4", label: "", childId: "cg14", children: [
                { type: "checkbox", name: "I21_2_c1[]", value: "1", label: "問題発生時、課題・問題となる事実を正しく把握し、必要な範囲でお客様/上司/同僚と共有できる", score: "[0.2]" },
                { type: "checkbox", name: "I21_2_c1[]", value: "2", label: "問題を置き去りにせず、当事者意識を持って原因究明にあたれる", score: "[0.1]" },
                { type: "checkbox", name: "I21_2_c1[]", value: "3", label: "最適な方法で解決・必要最小限の影響に抑えられる", score: "[0.2]" },
                { type: "checkbox", name: "I21_2_c1[]", value: "4", label: "必要な場合には費用対効果を無視した対策が実施できる", score: "[0.2]" },
                { type: "checkbox", name: "I21_2_c1[]", value: "5", label: "再発防止案を実施し、計画とのズレを調整しながら、再発を防止することができる（同じ失敗を繰り返さない）", score: "[0.2]" },
              ] },
            ] },
            { title: "根本原因を突き止め「解決」「解消」「発散」を行い、ストレスの発生源に対応できる", commentName: "comment_I1_9", options: [
              { type: "checkbox", name: "I21_3_i[]", value: "1", status: "0", label: "対処する立場で周りにストレスを与える／対処できない", score: "[-0.1]" },
              { type: "radio", name: "I21_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "I21_3_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "I21_3_r1", value: "3", label: "根本となる原因を踏まえ、お客様のストレスレベルを最小限に抑えられる", score: "[0.2]" },
            ] },
            { title: "クレーム対応、無理難題を言う相手など、難易度の高いシチュエーションでも冷静に対応できる", commentName: "comment_I1_10", options: [
              { type: "radio", name: "I21_4_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "I21_4_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "I21_4_r1", value: "3", label: "意見の違いや立場の違いを理解し、難易度普通のシチュエーションで冷静に対応できる", score: "[0.1]" },
              { type: "radio", name: "I21_4_r1", value: "4", label: "意見の違いや立場の違いを理解し、難易度の高いシチュエーションで冷静に対応できる", score: "[0.2]" },
            ] },
          ] },
        ],
      },
      {
        code: "J", name: "上司や管理職のサポート",
        groups: [
          { title: "J1 上司と部下のパイプ役", questions: [
            { title: "J11 メンバとのパイプ役:会社・チームの指示を漏れなく共有できる", commentName: "comment_J11", options: [
              { type: "checkbox", name: "J11_1_i[]", value: "1", status: "0", label: "正しく伝達できない", score: "[-0.1]" },
              { type: "radio", name: "J11_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "J11_3_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "J11_3_r1", value: "3", label: "意見の違いや立場の違いを理解し、難易度普通のシチュエーションで冷静に対応できる", score: "[0.2]" },
            ] },
            { title: "共有した内容についてメンバへ行動を促し、様々なギャップの補完と調整を行い、行動させられる", commentName: "comment_J1_1", options: [
              { type: "checkbox", name: "J11_2_i[]", value: "1", status: "0", label: "人間関係が構築できず、業務支障をきたす", score: "[-0.1]" },
              { type: "checkbox", name: "J11_2_i[]", value: "2", label: "情報共有だけで終わっている", score: "[-0.1]" },
              { type: "checkbox", name: "J11_2_i[]", value: "3", label: "命令ではなく、目的を遂行するために必要な状態へ本人を意識付けできる", score: "[0.2]" },
              { type: "checkbox", name: "J11_2_i[]", value: "4", label: "誤解が生じない表現で、相手に正しく伝わったか把握し、状況に応じて臨機応変に対応できる", score: "[0.2]" },
              { type: "checkbox", name: "J11_2_i[]", value: "5", label: "伝えるだけでなく、その後、継続して精神状態が維持できているか見極め、状況に応じて臨機応変に対応できる", score: "[0.2]" },
              { type: "checkbox", name: "J11_2_i[]", value: "6", label: "ギャップが発生した場合、しかるべき対処が行える", score: "[0.2]" },
            ] },
            { title: "メンバの状況を正しく把握し、上長やメンバに正しくエスカレーションできる", commentName: "comment_J1_2", options: [
              { type: "checkbox", name: "J11_3_i[]", value: "1", status: "0", label: "正しい内容をエスカレーションできない", score: "[-0.1]" },
              { type: "radio", name: "J1_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "J1_2_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "J1_2_r1", value: "3", label: "正しい状況把握ができ、正しい表現で正しい対象者へエスカレーションできる", score: "[0.2]" },
            ] },
            { title: "J12 意見具申：上司の判断に大きな影響を与えうる積極的な意見具申が行える", commentName: "comment_J12", options: [
              { type: "checkbox", name: "J12_1_i[]", value: "1", status: "0", label: "言うべきこと言わず、周囲にストレスを与える", score: "[-0.1]" },
              { type: "checkbox", name: "J12_1_i[]", value: "2", label: "許容量を超えて、言い過ぎ対象者と関係が悪化する", score: "[-0.1]" },
              { type: "checkbox", name: "J12_1_i[]", value: "3", label: "指導層へ影響を与えうる意見具申が行える", score: "[0.1]" },
              { type: "checkbox", name: "J12_1_i[]", value: "4", label: "正しい判断のためなら上司との衝突も辞さず、正しい決断をした実績を有する", score: "[0.2]" },
            ] },
          ] },
          { title: "J2 上長の仕事のサポート", questions: [
            { title: "上位職（管理職）の業務が円滑に行えるよう支援した実績を有する", commentName: "comment_J1_3", options: [
              { type: "radio", name: "J2m1_1_r1", value: "1", status: "0", label: "上位職の仕事の業務に支障をきたす", score: "[-0.1]" },
              { type: "radio", name: "J2m1_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "J2m1_1_r1", value: "3", label: "", childId: "cg15", children: [
                { type: "checkbox", name: "J2m1_1_c1[]", value: "1", label: "仕事の規模を発展", score: "[0.2]" },
                { type: "checkbox", name: "J2m1_1_c1[]", value: "2", label: "部下の模範となる現場プレイヤー", score: "[0.2]" },
                { type: "checkbox", name: "J2m1_1_c1[]", value: "3", label: "組織のパイプ役", score: "[0.2]" },
                { type: "checkbox", name: "J2m1_1_c1[]", value: "4", label: "上長の仕事のサポート", score: "[0.2]" },
                { type: "checkbox", name: "J2m1_1_c1[]", value: "5", label: "部下の業務遂行及び管理", score: "[0.2]" },
                { type: "checkbox", name: "J2m1_1_c1[]", value: "6", label: "部下の人材育成", score: "[0.2]" },
              ] },
            ] },
          ] },
        ],
      },
      {
        code: "K", name: "メンバーの指導",
        groups: [
          { title: "K1 一般職員の管理・指導", questions: [] },
          { title: "(メンバーの指導が行える)", questions: [
            { title: "社会人として、仕事の進め方／取り組み方を身につけ、こうあるべきをメンバの状況に応じて指導できる", commentName: "comment_K1_1", options: [
              { type: "checkbox", name: "K1_1_i[]", value: "1", status: "0", label: "指導すべき立場なのに、指導しない／できない", score: "[-0.1]" },
              { type: "checkbox", name: "K1_1_i[]", value: "2", status: "0", label: "指導内容が的外れ", score: "[-0.1]" },
              { type: "checkbox", name: "K1_1_i[]", value: "3", status: "0", label: "厳しすぎて対象者のヤル気をそぐ、関係が悪化する", score: "[-0.1]" },
              { type: "radio", name: "K1_1_r1", value: "1", label: "未経験／実践しているが対象者が成長していない", score: "[0]" },
              { type: "radio", name: "K1_1_r1", value: "2", label: "対象者に適性がなく（対象者の問題）求める水準に達していないが、少しは成長している", score: "[0.05]" },
              { type: "radio", name: "K1_1_r1", value: "3", label: "対象者が優秀でほぼ手がかからず成長した後進を有する", score: "[0.05]" },
              { type: "radio", name: "K1_1_r1", value: "4", label: "対象者の適正が普通で、指導し、成長した後進を有する", score: "[0.1]" },
              { type: "radio", name: "K1_1_r1", value: "5", label: "適性の無い対象者を指導し、成長した後進を有する", score: "[0.2]" },
            ] },
            { title: "実務を遂行する上で必要な技能（技術、業務知識）についてこうあるべきを身につけ、メンバの状況に応じて指導できる", commentName: "comment_K1_2", options: [
              { type: "checkbox", name: "K1_2_i[]", value: "1", status: "0", label: "指導内容が的外れ", score: "[-0.1]" },
              { type: "checkbox", name: "K1_2_i[]", value: "2", status: "0", label: "課題が見抜けない、課題がわかっているのに見て見ぬふり", score: "[-0.1]" },
              { type: "checkbox", name: "K1_2_i[]", value: "3", status: "0", label: "対象者のヤル気をそぐ、厳しすぎる、関係が悪化する", score: "[-0.1]" },
              { type: "radio", name: "K1_2_r1", value: "1", label: "未経験／実践しているが対象者が成長していない", score: "[0]" },
              { type: "radio", name: "K1_2_r1", value: "2", label: "対象者に適性がなく（対象者の問題）求める水準に達していないが、少しは成長している", score: "[0.05]" },
              { type: "radio", name: "K1_2_r1", value: "3", label: "対象者が優秀でほぼ手がかからず成長した後進を有する", score: "[0.05]" },
              { type: "radio", name: "K1_2_r1", value: "4", label: "対象者の適正が普通で、指導し、成長した後進を有する", score: "[0.1]" },
              { type: "radio", name: "K1_2_r1", value: "5", label: "適性の無い対象者を指導し、成長した後進を有する", score: "[0.2]" },
            ] },
            { title: "メンバそれぞれの得意不得意を押さえ、成長を支援できる", commentName: "comment_K1_3", options: [
              { type: "checkbox", name: "K1_3_i[]", value: "1", label: "未経験／実践しているが対象者が成長していない", score: "[0]" },
              { type: "checkbox", name: "K1_3_i[]", value: "2", label: "メンバの目標と実務状況を把握し、どのようにアプローチすれば達成できるか立案できる", score: "[0.2]" },
              { type: "checkbox", name: "K1_3_i[]", value: "3", label: "立案に基づき、日々、目標達成できるようにフォローしている", score: "[0.2]" },
              { type: "checkbox", name: "K1_3_i[]", value: "4", label: "計画と現実にギャップが発生した場合、自身で施策を立案し、関係各所に承認を得て目標の達成をフォローしている", score: "[0.2]" },
              { type: "checkbox", name: "K1_3_i[]", value: "5", label: "自身がフォローすることで、成長させた実績を有する", score: "[0.2]" },
            ] },
          ] },
        ],
      },
    ],
  },
  {
    name: "管理補佐",
    groups: [
      { title: "チームリーダーとしてチームの管理を行う", questions: [
        { notes: ["視野：リーダー", "ミッション：プレイングマネジャー"] },
      ] },
    ],
    sections: [
      {
        code: "L", name: "仕事の創出",
        groups: [
          { title: "L1 仕事の規模を発展", questions: [] },
          { title: "(お客様のビジネス、自社のビジネスを発展させられる)", questions: [
            { title: "相手の真意を正しく認識し、課題・期待・潜在ニーズを発見し、ビジネスに繋げられる", commentName: "comment_L1_1", options: [
              { type: "checkbox", name: "m1_1_p[]", value: "1", label: "自社のビジネスについて", childId: "cg16", children: [
                { type: "radio", name: "m1_1_c1", value: "1", label: "取り組んでいるが実績になっていない", score: "[0]" },
                { type: "radio", name: "m1_1_c1", value: "2", label: "ビジネスに繋げた実績（軽微）を有する", score: "[0.1]" },
                { type: "radio", name: "m1_1_c1", value: "3", label: "ビジネスに繋げた実績を有する", score: "[0.3]" },
              ] },
              { type: "checkbox", name: "m1_1_p[]", value: "2", label: "お客様のビジネスについて", childId: "cg17", children: [
                { type: "radio", name: "m1_1_c2", value: "1", label: "取り組んでいるが実績になっていない", score: "[0]" },
                { type: "radio", name: "m1_1_c2", value: "2", label: "ビジネスに繋げた実績（軽微）を有する", score: "[0.1]" },
                { type: "radio", name: "m1_1_c2", value: "3", label: "ビジネスに繋げた実績を有する", score: "[0.3]" },
              ] },
            ] },
            { title: "自らの人脈／能力を使い、仕事を受注し、業績の向上/維持が図れる", commentName: "comment_L1_2", options: [
              { type: "checkbox", name: "L1_2_i[]", value: "1", label: "個人の価値で業績貢献（単価アップ/長期契約/残業/その他）", score: "[0.2]" },
              { type: "checkbox", name: "L1_2_i[]", value: "2", label: "チームとしての業績貢献（増員/請負/その他）", score: "[0.2]" },
            ] },
          ] },
          { title: "(戦略的なビジネス思考と行動ができる)", questions: [
            { title: "競合他社の戦略研究や成功事例分析を通じ、自社や自部門の差別化戦略研究を実施している", commentName: "comment_L1_3", options: [
              { type: "radio", name: "L1_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "L1_3_r1", value: "2", label: "他社戦略の動向や成功事例の把握に努め、自社や自部門の戦略に取り込めるか分析している", score: "[0.1]" },
              { type: "radio", name: "L1_3_r1", value: "3", label: "分析した結果を自分の組織の事業に取り込み、プラス要因に影響させた実績を有する", score: "[0.3]" },
            ] },
            { title: "自部門の目標達成のために経営資源の重点投資を誘導できる", commentName: "comment_L1_4", options: [
              { type: "radio", name: "L1_4_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "L1_4_r1", value: "2", label: "誘導した実績（軽微）を有する", score: "[0.1]" },
              { type: "radio", name: "L1_4_r1", value: "3", label: "誘導し、プラス要因に影響させた実績を有する", score: "[0.3]" },
            ] },
          ] },
        ],
      },
      {
        code: "M", name: "実務",
        groups: [
          { title: "M1 部下の模範となる現場プレイヤー", questions: [
            { title: "M11 仕事:自社のビジネス戦略、自部門の役割と具体的施策を理解し、自己のミッションを立案し、遂行できる", commentName: "comment_M11", options: [
              { type: "radio", name: "M11_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "M11_1_r1", value: "2", label: "誘導した実績（軽微）を有する", score: "[0.1]" },
              { type: "radio", name: "M11_1_r1", value: "3", label: "誘導し、プラス要因に影響させた実績を有する", score: "[0.2]" },
            ] },
            { title: "チームの仕事について、全体の計画を頭に入れ目的を理解し、自分の責任で計画的に遂行できる", commentName: "comment_M1_1", options: [
              { type: "radio", name: "M11_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "M11_2_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "M11_2_r1", value: "3", label: "", childId: "cg18", children: [
                { type: "checkbox", name: "M11_2_c1[]", value: "1", label: "自身の職務を考え、自走できる", score: "[0.2]" },
                { type: "checkbox", name: "M11_2_c1[]", value: "2", label: "計画の策定・納期に責任を持って、遂行できる", score: "[0.2]" },
                { type: "checkbox", name: "M11_2_c1[]", value: "3", label: "品質に責任を持ち、遂行できる", score: "[0.2]" },
              ] },
            ] },
            { title: "チームとして発生した問題に対して自身の意思決定で解決できる", commentName: "comment_M1_2", options: [
              { type: "checkbox", name: "M11_3_i[]", value: "1", label: "自身の意思決定で大事・問題になった", score: "[-0.1]" },
              { type: "radio", name: "M11_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "M11_3_r1", value: "2", label: "自身の意思決定で解決できる", score: "[0.1]" },
            ] },
            { title: "社会人及びプレイヤーとしてお手本である", commentName: "comment_M1_3", options: [
              { type: "checkbox", name: "M11_4_i[]", value: "1", label: "プレイヤーとして良いお手本として存在している", score: "[0.2]" },
              { type: "checkbox", name: "M11_4_i[]", value: "2", label: "社会人として良いお手本として存在している", score: "[0.2]" },
            ] },
            { title: "自身及びメンバ全員のリスクを洗い出し、チーム全体のリスク分散が行える", commentName: "comment_M1_4", options: [
              { type: "radio", name: "M12_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "M12_2_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "M12_2_r1", value: "3", label: "係長自身のリスクは勿論、メンバそれぞれのリスクも洗い出し、チーム全体のリスク分散が行える", score: "[0.2]" },
            ] },
            { title: "M13 業務改善：チームの仕事の進め方に改善意識を持ち、案及び具体的施策の提案～浸透まで率先して行動できる", commentName: "comment_M13", options: [
              { type: "checkbox", name: "M13_1_i[]", value: "1", label: "課題が多くある（改善点の多い）環境で、改善提案の行動を起こさない", score: "[-0.1]" },
              { type: "radio", name: "M13_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "M13_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "M13_1_r1", value: "3", label: "改善した実績を有する", score: "[0.2]" },
            ] },
            { title: "M14 率先垂範：担当範囲の責任者として、率先垂範、結果を出すことを認識し、ゴールに導くことができる", commentName: "comment_M14", options: [
              { type: "checkbox", name: "M14_1_i[]", value: "1", label: "責任者の立場で無責任に投げ出したり、周囲にストレスを与える", score: "[-0.1]" },
              { type: "radio", name: "M14_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "M14_1_r1", value: "2", label: "担当範囲：グループの責任者の補佐として、率先垂範し、ゴールへ導いた実績を有する", score: "[0.1]" },
              { type: "radio", name: "M14_1_r1", value: "3", label: "担当範囲：グループの責任者として、率先垂範し、ゴールへ導いた実績を有する", score: "[0.2]" },
            ] },
          ] },
        ],
      },
      {
        code: "N", name: "責任者としての対応",
        groups: [
          { title: "N1 組織のパイプ役", questions: [
            { title: "N11 社外とのパイプ役:現場での社の代表として周囲に認知されている", commentName: "comment_N11", options: [
              { type: "checkbox", name: "N11_2_i[]", value: "1", label: "現場の代表として、お客様の満足度向上を意識したチームワークに貢献できる", score: "[0.2]" },
              { type: "checkbox", name: "N11_2_i[]", value: "2", label: "自社の強みや自社サービスの優れた点を理解し、顧客・協力会社に伝え、社のイメージアップを図っている", score: "[0.1]" },
            ] },
            { title: "責任者として信頼を得ている", commentName: "comment_N1_1", options: [
              { type: "checkbox", name: "N1_1_i[]", value: "1", label: "仕事の成果で顧客・協力会社のキーマンから信頼されている", score: "[0.2]" },
              { type: "checkbox", name: "N1_1_i[]", value: "2", label: "人望で顧客・協力会社のキーマンから信頼される", score: "[0.2]" },
            ] },
            { title: "他部門・会社との様々なギャップの補完と調整が行える", commentName: "comment_N1_2", options: [
              { type: "checkbox", name: "N12_2_i[]", value: "1", label: "人間関係が構築できず、業務に支障をきたす", score: "[-0.1]" },
              { type: "radio", name: "N12_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "N12_2_r1", value: "2", label: "責任者の立場で指示/意図を対象と共有し、良い方向へ向かわせられる", score: "[0.1]" },
            ] },
            { title: "N13 意見具申：上司の判断に大きな影響を与えうる積極的な意見具申が行える", commentName: "comment_N13", options: [
              { type: "checkbox", name: "N13_1_i[]", value: "1", label: "言うべきこと言わず周囲にストレスを与える", score: "[-0.1]" },
              { type: "checkbox", name: "N13_1_i[]", value: "2", label: "許容量を超えて、言い過ぎ上司との関係が悪化する", score: "[-0.1]" },
              { type: "checkbox", name: "N13_1_i[]", value: "3", label: "管理層へ影響を与えうる意見具申が行える", score: "[0.1]" },
              { type: "checkbox", name: "N13_1_i[]", value: "4", label: "正しい判断のためなら上司との衝突も辞さず、正しい決断をした実績を有する", score: "[0.1]" },
              { type: "checkbox", name: "N13_1_i[]", value: "5", label: "顧客：キーマンの判断に大きな影響を与えうる意見具申が行える", score: "[0.2]" },
            ] },
            { title: "N14 査定支援：上長評価の支援が行える", commentName: "comment_N14", options: [
              { type: "radio", name: "N14_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "N14_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "N14_1_r1", value: "3", label: "", childId: "cg19", children: [
                { type: "checkbox", name: "N14_1_c1[]", value: "1", label: "メンバの状況（実績・メンタル・モチベーション・問題等）を関係各所（会社・上長・同僚）と正しく情報共有できる", score: "[0.2]" },
                { type: "checkbox", name: "N14_1_c1[]", value: "2", label: "メンバの評価を、最適な尺度で上長へアドバイスできる", score: "[0.2]" },
              ] },
            ] },
          ] },
          { title: "N2 上長の仕事のサポート", questions: [
            { title: "上位職（管理職）の業務が円滑に行えるよう支援した実績を有する", commentName: "comment_N1_3", options: [
              { type: "radio", name: "N2m1_1_r1", value: "1", label: "上位職の仕事の業務に支障をきたす", score: "[-0.1]" },
              { type: "radio", name: "N2m1_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "N2m1_1_r1", value: "3", label: "", childId: "cg20", children: [
                { type: "checkbox", name: "N2m1_1_c1[]", value: "1", label: "新しい事業開拓", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "2", label: "方針策定", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "3", label: "業績", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "4", label: "金額の承認・決裁・内容の妥当性・契約責任", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "5", label: "運営", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "6", label: "対内的対応", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "7", label: "対外的対応", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "8", label: "ネゴシエーション", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "9", label: "部下の仕事の割り振り・指示・伝達", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "10", label: "部下の管理", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "11", label: "部下の労務管理", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "12", label: "部下の育成", score: "[0.2]" },
                { type: "checkbox", name: "N2m1_1_c1[]", value: "13", label: "部下の評価", score: "[0.2]" },
              ] },
            ] },
          ] },
        ],
      },
      {
        code: "O", name: "メンバーのマネジメント",
        groups: [
          { title: "O1 部下の業務遂行及び管理", questions: [
            { title: "O11 成長支援：自チーム全体の進捗状況及びメンバの状況を把握し、成長を支援できる", commentName: "comment_O11", options: [
              { type: "radio", name: "O11_1_r1", value: "1", label: "甘やかすだけ／厳しくするだけで成長させられない", score: "[-0.1]" },
              { type: "radio", name: "O11_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "O11_1_r1", value: "3", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "O11_1_r1", value: "4", label: "", childId: "cg21", children: [
                { type: "checkbox", name: "O11_1_c1[]", value: "1", label: "常にメンバの状況を把握し、必要な都度、適切なアドバイスを行い、成長を支援できる", score: "[0.2]" },
                { type: "checkbox", name: "O11_1_c1[]", value: "2", label: "メンバーの成長／育成につながる「誉め方」と「叱り方」ができる", score: "[0.2]" },
              ] },
            ] },
            { title: "O12 統率：メンバから信頼を得て、統率できる", commentName: "comment_O12", options: [
              { type: "radio", name: "O12_1_r1", value: "1", label: "問題を見過ごし、秩序が保てない", score: "[-0.1]" },
              { type: "radio", name: "O12_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "O12_1_r1", value: "3", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "O12_1_r1", value: "4", label: "", childId: "cg22", children: [
                { type: "checkbox", name: "O12_1_c1[]", value: "1", label: "方針の目的を理解し、メンバに経緯・意図を適切なレベルで共有し（人別に臨機応変に対応できる）、統率できる", score: "[0.2]" },
                { type: "checkbox", name: "O12_1_c1[]", value: "2", label: "職場の規則、上司の指示を理解し、秩序を保てる", score: "[0.1]" },
                { type: "checkbox", name: "O12_1_c1[]", value: "3", label: "問題児（業務に支障をきたすレベル）を引き受け、業務に支障が出ないレベルに改善した実績を有する", score: "[0.2]" },
              ] },
            ] },
          ] },
          { title: "O2 部下の人材育成", questions: [
            { title: "理想のチーム像を描き、自身の言動で周りと協力し、（企業内の有志会など）チームビルドした実績を有する", commentName: "comment_O1_1", options: [
              { type: "checkbox", name: "O21_2_i[]", value: "1", label: "自身が影響してうまくいっていない状況を生み出す", score: "[-0.1]" },
              { type: "radio", name: "O21_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "O21_2_r1", value: "2", label: "チームビルドした実績を有する", score: "[0.1]" },
            ] },
          ] },
          { title: "(メンバーに目標、役割を明確に説明・行動させ、上位職へ導くことができる)", questions: [
            { title: "本人の希望も汲み取りながら資質を見極め、企業・部門が求めるキャリアパスを提示・共有し、導いていける。", commentName: "comment_O1_2", options: [
              { type: "checkbox", name: "O1_2_i[]", value: "1", label: "指導内容が的外れ", score: "[-0.1]" },
              { type: "checkbox", name: "O1_2_i[]", value: "2", label: "資質が見抜けない、方向性の設定が間違い、課題がわかっているのに見て見ぬふり", score: "[-0.1]" },
              { type: "checkbox", name: "O1_2_i[]", value: "3", label: "放任し過ぎ", score: "[-0.1]" },
              { type: "checkbox", name: "O1_2_i[]", value: "4", label: "実践しているが対象者は日々の業務を実施するだけでなるようにしかなっていない", score: "[0]" },
              { type: "checkbox", name: "O1_2_i[]", value: "5", label: "会社の方針を踏まえた本人の資質に最適なキャリアパスを提示できる", score: "[0.1]" },
              { type: "checkbox", name: "O1_2_i[]", value: "6", label: "目標が無いメンバや本人と会社のゴールが相反するメンバも、目指す先がいかに素晴らしく価値のある事かを魅せ導いていける", score: "[0.2]" },
            ] },
            { title: "実際にやらせてみて、状況を把握し、乖離がある場合は都度、結果を共有・補正しながら思い描く姿に導いていける", commentName: "comment_O1_3", options: [
              { type: "checkbox", name: "O1_3_i[]", value: "1", label: "指導内容が的外れ", score: "[-0.1]" },
              { type: "checkbox", name: "O1_3_i[]", value: "2", label: "乖離に気づかない", score: "[-0.1]" },
              { type: "checkbox", name: "O1_3_i[]", value: "3", label: "実践しているが対象者は日々の業務を実施するだけでなるようにしかなっていない", score: "[0]" },
              { type: "checkbox", name: "O1_3_i[]", value: "4", label: "将来像を頭に入れ、実現するために現時点から目標とする姿になるまでの段階的な成長する像、役割を明確に共有できる", score: "[0.2]" },
              { type: "checkbox", name: "O1_3_i[]", value: "5", label: "日々状況を把握し、乖離がある場合は都度、結果を共有・補正しながら思い描く姿に導いていける", score: "[0.2]" },
            ] },
            { title: "メンバの状況を上長と共有し、モチベーションの管理・ストレスコントロールを行い、成長させることができる", commentName: "comment_O1_4", options: [
              { type: "checkbox", name: "O1_4_i[]", value: "1", label: "メンバの状況を把握していない／断片的にしか把握できていない", score: "[0]" },
              { type: "checkbox", name: "O1_4_i[]", value: "2", label: "メンバのメンタル（モチベーション・ストレス）状況を正しく把握できる", score: "[0.1]" },
              { type: "checkbox", name: "O1_4_i[]", value: "3", label: "モチベーションの管理・ストレスコントロールを行い、良い方向へ導ける", score: "[0.1]" },
            ] },
            { title: "メンバーの顕在能力を向上させ、潜在能力を引き出す仕事の割り当てを行い、成長させた実績を有する", commentName: "comment_O1_5", options: [
              { type: "radio", name: "O1_5_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "O1_5_r1", value: "2", label: "未開発の能力を伸ばした実績を有する", score: "[0.2]" },
            ] },
          ] },
        ],
      },
    ],
  },
  {
    name: "管理",
    groups: [
      { title: "経営陣から伝えられた方針をもとに課の目標を設定し、部下と共に達成する", questions: [
        { notes: ["視野：戦術", "ミッション：率先垂範"] },
      ] },
    ],
    sections: [
      {
        code: "P", name: "課の仕事の創出",
        groups: [
          { title: "P1 新しい事業開拓", questions: [] },
          { title: "(担当範囲(課)の目標を達成する為、ビジネスの創出に努めている)", questions: [
            { title: "事業計画に基づいた顧客・市場を獲得していける", commentName: "comment_P1_1", options: [
              { type: "radio", name: "P1_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "P1_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "P1_1_r1", value: "3", label: "獲得した顧客・市場（軽微）を維持していける", score: "[0.1]" },
              { type: "radio", name: "P1_1_r1", value: "4", label: "獲得した顧客・市場を維持していける", score: "[0.2]" },
              { type: "radio", name: "P1_1_r1", value: "5", label: "獲得した顧客・市場を成長させていける", score: "[0.4]" },
            ] },
            { title: "ビジネス環境の変化、新しいビジネスモデルの把握に努め、得た知識で組織を強化する取り組みが行える", commentName: "comment_P1_2", options: [
              { type: "checkbox", name: "P1_2_i[]", value: "1", label: "取り組んでいるが実績になっていない", score: "[0]" },
              { type: "checkbox", name: "P1_2_i[]", value: "2", label: "幅広い知識の吸収に心がけ、自身の進みたい道を持ち、将来自部門の事業に取り入れられるか常に模索している", score: "[0.2]" },
              { type: "checkbox", name: "P1_2_i[]", value: "3", label: "メンバを刺激し、来る将来に向けて能力向上を図る取り組みを行っている", score: "[0].2" },
            ] },
          ] },
          { title: "P2 方針策定", questions: [] },
          { title: "(担当範囲(課)の将来像をイメージし、中期の事業戦略を立案し、事業の持続的成長が維持できる)", questions: [
            { title: "グループの将来像：中期目標（３年 or ５年）を策定できる", commentName: "comment_P1_3", options: [
              { type: "radio", name: "P1_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "P1_3_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "P1_3_r1", value: "3", label: "策定できる", score: "[0.2]" },
            ] },
            { title: "グループの将来像をお客様／メンバ／会社と共有できる", commentName: "comment_P1_4", options: [
              { type: "radio", name: "P1_4_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "P1_4_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "P1_4_r1", value: "3", label: "ステークホルダーに理解を得られ、共有できる", score: "[0.2]" },
            ] },
            { title: "共有した将来像に向けて行動し、発生する課題を解決しながら実現できる", commentName: "comment_P1_5", options: [
              { type: "radio", name: "P1_5_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "P1_5_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "P1_5_r1", value: "3", label: "推進し、実現した実績を有する（段階的な途中まで）", score: "[0.2]" },
              { type: "radio", name: "P1_5_r1", value: "4", label: "推進し、実現した実績を有する（最終ゴールまで）", score: "[0.4]" },
            ] },
          ] },
        ],
      },
      {
        code: "Q", name: "課の仕事の管理",
        groups: [
          { title: "Q1 業績", questions: [
            { title: "Q11 予実管理：担当範囲(課)の年間目標：業績維持・向上が図れる", commentName: "comment_Q11", options: [
              { type: "checkbox", name: "Q11_1_i[]", value: "1", label: "努力すれば達成できるのに努力しないため未達", score: "[-0.1]" },
              { type: "radio", name: "Q11_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "Q11_1_r1", value: "2", label: "未達成", score: "[0]" },
              { type: "radio", name: "Q11_1_r1", value: "3", label: "なるようにしてれば達成", score: "[0]" },
              { type: "radio", name: "Q11_1_r1", value: "4", label: "売上・粗利いずれか短期で達成した実績を有する", score: "[0.1]" },
              { type: "radio", name: "Q11_1_r1", value: "5", label: "売上・粗利ともに長期的に達成した実績を有する", score: "[0.3]" },
            ] },
            { title: "Q12 受注：経緯、背景を踏まえ、最高の形で仕事が受注できる", commentName: "comment_Q12", options: [
              { type: "checkbox", name: "Q12_1_i[]", value: "1", label: "考慮・想定漏れなど人的ミスで、限界値で受注できない", score: "[-0.1]" },
              { type: "checkbox", name: "Q12_1_i[]", value: "2", label: "目先の利益を求め、長期的な収益を逃す", score: "[-0.1]" },
              { type: "checkbox", name: "Q12_1_i[]", value: "3", label: "筋違いや信頼を失い、受注できない", score: "[-0.1]" },
              { type: "checkbox", name: "Q12_1_i[]", value: "4", label: "仕事の精度やその人のキャラクターで受注できない", score: "[-0.1]" },
              { type: "radio", name: "Q12_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "Q12_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "Q12_1_r1", value: "3", label: "経緯・背景を踏まえ、最高の形で仕事が受注できる", score: "[0.3]" },
            ] },
            { title: "Q13 組織の成長：中期事業計画の成長規模に沿った組織の増員が行える", commentName: "comment_Q13", options: [
              { type: "radio", name: "Q13_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "Q13_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "Q13_1_r1", value: "3", label: "計画にのっとった仕事を増やし、それにともなった増員ができる", score: "[0.3]" },
            ] },
          ] },
          { title: "Q2 金額の承認・決裁・内容の妥当性・契約責任", questions: [
            { title: "Q21 金額責任（承認・決裁・内容）：書類（見積書、注文書、請求書など）", commentName: "comment_Q21", options: [
              { type: "radio", name: "Q21_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "Q21_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "Q21_1_r1", value: "3", label: "", childId: "cg23", children: [
                { type: "checkbox", name: "Q21_1_c1[]", value: "1", label: "数字の根拠・妥当性を正しく共有できる", score: "[0.2]" },
                { type: "checkbox", name: "Q21_1_c1[]", value: "2", label: "リスクを考慮した最適な数字で提示できる", score: "[0.2]" },
                { type: "checkbox", name: "Q21_1_c1[]", value: "3", label: "筋を大切にし、最終ゴールは収益を得ることを忘れず、感情的にならず、臨機応変に対処できる", score: "[0.2]" },
              ] },
            ] },
            { title: "Q22 契約関連：契約書の策定・責任、回収管理、トラブル処理が行える", commentName: "comment_Q22", options: [
              { type: "checkbox", name: "Q22_1_i[]", value: "1", label: "業務に必要なリーガルナレッジが不足・無い", score: "[-0.1]" },
              { type: "checkbox", name: "Q22_1_i[]", value: "2", label: "ハイリスクな条件で契約を締結する", score: "[-0.2]" },
              { type: "checkbox", name: "Q22_1_i[]", value: "3", label: "最悪の状態を想定し、自社に有利な条件で契約を締結できる", score: "[0.2]" },
              { type: "checkbox", name: "Q22_1_i[]", value: "4", label: "メインプランを持ちつつ、真逆になっても困らない、将来的に有利な結果につながる活動が行える", score: "[0.2]" },
            ] },
          ] },
          { title: "Q3 運営", questions: [] },
          { title: "(現場の業務に精通し、広い視野で実務上で優れた判断が行える)", questions: [
            { title: "自部門の業務に精通している", commentName: "comment_Q1_1", options: [
              { type: "radio", name: "Q1_1_r1", value: "1", label: "対象外／他部門からの異動などで精通していない", score: "[0]" },
              { type: "radio", name: "Q1_1_r1", value: "2", label: "精通しているが、導くことにフォローが必要", score: "[0.1]" },
              { type: "radio", name: "Q1_1_r1", value: "3", label: "精通し、指導・導いていける", score: "[0.3]" },
            ] },
            { title: "日々仕事の全状況を把握し、広い視野で実務上での優れた判断が行える", commentName: "comment_Q1_2", options: [
              { type: "checkbox", name: "Q1_2_i[]", value: "1", label: "最適な意思決定できない", score: "[-0.1]" },
              { type: "checkbox", name: "Q1_2_i[]", value: "2", label: "常に自分の意見を押し通し、周囲の意見を取り入れない／常に周囲の意見に流される", score: "[-0.1]" },
              { type: "radio", name: "Q1_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "Q1_2_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "Q1_2_r1", value: "3", label: "", childId: "cg24", children: [
                { type: "checkbox", name: "m1_2_c1[]", value: "1", label: "最適な意思決定ができる", score: "[0.3]" },
                { type: "checkbox", name: "m1_2_c1[]", value: "2", label: "会議や打ち合わせでは、メンバーの発言や意見などを傾聴して意思決定の参考にできる", score: "[0.1]" },
                { type: "checkbox", name: "m1_2_c1[]", value: "3", label: "即決が適当でない場合、最適な納期を再設定し、意思決定できる", score: "[0.1]" },
              ] },
            ] },
            { title: "状況に合わせて計画を変更し、推進していける", commentName: "comment_Q1_3", options: [
              { type: "checkbox", name: "Q1_3_i[]", value: "1", label: "状況に合わせて対処できない", score: "[-0.1]" },
              { type: "radio", name: "Q1_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "Q1_3_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0.1]" },
              { type: "radio", name: "Q1_3_r1", value: "3", label: "柔軟に対応しながら運営できる", score: "[0.3]" },
            ] },
            { title: "Q32 目標達成：担当範囲（課）の目標を達成する運営が行える", commentName: "comment_Q32", options: [
              { type: "radio", name: "Q32_1_r1", value: "1", label: "なるようにしかならない（管理者としての存在価値がない）", score: "[-0.1]" },
              { type: "radio", name: "Q32_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "Q32_1_r1", value: "3", label: "一部で出来るがフォローが必要", score: "[0.05]" },
              { type: "radio", name: "Q32_1_r1", value: "4", label: "", childId: "cg25", children: [
                { type: "checkbox", name: "Q32_1_c1[]", value: "1", label: "目標完遂に向けて、メンバを鼓舞しながら推進できる", score: "[0.1]" },
                { type: "checkbox", name: "Q32_1_c1[]", value: "2", label: "困難な状況でも自身で施策を立案し、設定された目標を達成した実績を有する", score: "[0.2]" },
              ] },
            ] },
            { title: "Q33 品質責任：責任者として質の高いサービス（成果物）を提供することができる", commentName: "comment_Q33", options: [
              { type: "checkbox", name: "Q33_1_i[]", value: "1", label: "顧客・協力会社からの会社としての評価が低評価（信頼を失う・取引停止）", score: "[-0.2]" },
              { type: "checkbox", name: "Q33_1_i[]", value: "2", label: "顧客・協力会社からの会社としての評価が低評価（信頼を失う・取引継続）挽回のチャンスがある", score: "[-0.1]" },
              { type: "checkbox", name: "Q33_1_i[]", value: "3", label: "質の高い成果物（サービス）を提供することができ、顧客の満足度の維持・向上が図れる", score: "[0.2]" },
            ] },
          ] },
        ],
      },
      {
        code: "R", name: "責任者としての対応",
        groups: [
          { title: "R1 対内的対応", questions: [
            { title: "R11 千里眼：現場で何が起きているか正しく見極め・把握できる", commentName: "comment_R11", options: [
              { type: "checkbox", name: "R11_1_i[]", value: "1", label: "人間関係が悪化し、正確に情報を把握できない", score: "[-0.2]" },
              { type: "checkbox", name: "R11_1_i[]", value: "2", label: "対象者と信頼関係を築き、公式・非公式な場で本音の情報交換ができる", score: "[0.2]" },
              { type: "checkbox", name: "R11_1_i[]", value: "3", label: "日々、適正な状況把握が行える", score: "[0.1]" },
              { type: "checkbox", name: "R11_1_i[]", value: "4", label: "得た情報を感情抜きで正確かつ迅速に関係各所にエスカレーションできる", score: "[0.2]" },
            ] },
            { title: "R12 率先垂範：自身が率先しながら、メンバにも徹底し、推進していける", commentName: "comment_R12", options: [
              { type: "checkbox", name: "R12_1_i[]", value: "1", label: "メンバにばかり任せ、自身は何もしない", score: "[0]" },
              { type: "checkbox", name: "R12_1_i[]", value: "2", label: "いざというときは自身のチカラで状況を打開できる", score: "[0]" },
              { type: "checkbox", name: "R12_1_i[]", value: "3", label: "周囲から信頼されており、有事に頼りにされる", score: "[0]" },
            ] },
            { title: "R13 意見具申：上司の判断に大きな影響を与えうる積極的な意見具申が行える", commentName: "comment_R13", options: [
              { type: "checkbox", name: "R13_1_i[]", value: "1", label: "言うべきこと言わず周囲にストレスを与える", score: "[0]" },
              { type: "checkbox", name: "R13_1_i[]", value: "2", label: "許容量を超えて、言い過ぎ上司との関係が悪化する", score: "[0]" },
              { type: "checkbox", name: "R13_1_i[]", value: "3", label: "経営層へ影響を与えうる意見具申が行える", score: "[0]" },
              { type: "checkbox", name: "R13_1_i[]", value: "4", label: "正しい判断のためなら上司との衝突も辞さず、正しい決断をした実績を有する", score: "[0]" },
              { type: "checkbox", name: "R13_1_i[]", value: "5", label: "顧客：経営層の判断に大きな影響を与えうる意見具申が行える", score: "[0]" },
            ] },
          ] },
          { title: "R2 対外的対応", questions: [
            { title: "豊富な情報収集ルートを持っている", commentName: "comment_R1_1", options: [
              { type: "checkbox", name: "R21_2_i[]", value: "1", label: "幅広く顧客と親しい人間関係を構築することができ、非公式な情報収集ルートが豊富にある", score: "[0]" },
              { type: "checkbox", name: "R21_2_i[]", value: "2", label: "幅広くパートナーと親しい人間関係を構築することができ、非公式な情報収集ルートが豊富にある", score: "[0]" },
            ] },
            { title: "R22 人間関係の構築：顧客／協力会社と信頼関係のある人脈を構築できる", commentName: "comment_R22", options: [
              { type: "checkbox", name: "R22_1_i[]", value: "1", label: "気の合う付き合いやすい人のみ、立場や苦手な人は避ける", score: "[0]" },
              { type: "checkbox", name: "R22_1_i[]", value: "2", label: "仕事ぶりが低評価で信頼を失う", score: "[0]" },
              { type: "checkbox", name: "R22_1_i[]", value: "3", label: "様々な年齢層の人と接する機会は、自分の将来の可能性を広げるということを理解し、積極的に活動している", score: "[0]" },
              { type: "checkbox", name: "R22_1_i[]", value: "4", label: "社内外の人に対して、老若男女問わず積極的な人付き合いを行い、人脈を作っている", score: "[0]" },
              { type: "checkbox", name: "R22_1_i[]", value: "5", label: "キーマンを自分の協力者にできる", score: "[0]" },
              { type: "checkbox", name: "R22_1_i[]", value: "6", label: "いざというとき公式・非公式に適切な支援が受けられる人脈を持っている", score: "[0]" },
            ] },
            { title: "R23 トラブル対応：何か問題が生じたり、対外的なトラブルが起こった場合、責任者として最適な対処が行える", commentName: "comment_R23", options: [
              { type: "checkbox", name: "R23_1_i[]", value: "1", label: "自身で対処できない", score: "[0]" },
              { type: "checkbox", name: "R23_1_i[]", value: "2", label: "全社／組織に関わる問題に関して、積極的な解決策の提案を心がけ、対処した実績を有する", score: "[0]" },
              { type: "checkbox", name: "R23_1_i[]", value: "3", label: "目標と大きなギャップが生じ打開策が見出せない場合でも、諦めずにあらゆる手段と知恵を使い、達成できる", score: "[0]" },
              { type: "checkbox", name: "R23_1_i[]", value: "4", label: "再発防止策の立案と継続的な実施が行える", score: "[0]" },
            ] },
          ] },
          { title: "R3 ネゴシエーション（社内／顧客／協力会社と円滑な人間関係を築き、社の代表者として、状況に適した利害主体の折衝、戦略的な決定、付合いが行える。）", questions: [
            { title: "R31 情報収集：情報収集を行い、状況に応じた適切な対処が行える", commentName: "comment_R31", options: [
              { type: "checkbox", name: "R31_1_i[]", value: "1", label: "信頼性の低い情報しか得られず、その情報を基に行動し、良くない結果となった", score: "[0]" },
              { type: "checkbox", name: "R31_1_i[]", value: "2", label: "人間関係を構築し、本来得られない情報が得られ、目的遂行に有効に活用できる", score: "[0]" },
              { type: "checkbox", name: "R31_1_i[]", value: "3", label: "折衝を効果的に進めるため、要求（関係者の立場や状況、単なる個人的な要望か/企業としての要求）を正しく整理・見極め、対策を検討できる", score: "[0]" },
              { type: "checkbox", name: "R31_1_i[]", value: "4", label: "なぜ交渉する必要があるのか、有利にすすめるため、背景・経緯・立場を正しく認識できる", score: "[0]" },
              { type: "checkbox", name: "R31_1_i[]", value: "5", label: "相手の立場と状況、自分の立場と状況などを客観的に正しく認識することができる", score: "[0]" },
              { type: "checkbox", name: "R31_1_i[]", value: "6", label: "担当分野で自社の代表として、相手（お客様や協力企業）から認知されている", score: "[0]" },
            ] },
            { title: "R32 戦略と戦術：様々な状況を考慮した、交渉の準備が行える", commentName: "comment_R32", options: [
              { type: "checkbox", name: "R32_1_i[]", value: "1", label: "お客様の満足度を保ちながらより有利な条件で達成できる戦略と戦術（ストーリ作り）策定ができる", score: "[0]" },
              { type: "checkbox", name: "R32_1_i[]", value: "2", label: "予め譲れるポイントと着地点を明確にできる", score: "[0]" },
              { type: "checkbox", name: "R32_1_i[]", value: "3", label: "相手の状況を踏まえ、より良い時期とキャスティングを考慮した交渉のセットアップができる", score: "[0]" },
            ] },
            { title: "交渉の原則を実践している", commentName: "comment_R1_2", options: [
              { type: "checkbox", name: "R33_2_i[]", value: "1", label: "駆け引き型交渉（立場や人間関係を優先）と原則立脚型交渉（人と問題を切り離して双方の利害に焦点を当てる）の特質や原則を理解し、戦略的な使い分けができる", score: "[0]" },
              { type: "checkbox", name: "R33_2_i[]", value: "2", label: "原則立脚型交渉（人と問題を切り離して双方の利害に焦点を当てる）に際し、相手と自分に関する動機と利害の確認、交渉力のレベルが把握できる。", score: "[0]" },
              { type: "checkbox", name: "R33_2_i[]", value: "3", label: "最善の代替案を準備しながら、相手でなく利害（課題）に焦点をあてたWin-Winの考え方で交渉出来る。（ＮＴＹハーバード流交渉術の理解）", score: "[0]" },
            ] },
          ] },
          { title: "R4 上長の仕事のサポート", questions: [
            { title: "上位職（管理職）の業務が円滑に行えるよう支援した実績を有する", commentName: "comment_R1_3", options: [
              { type: "radio", name: "R4m1_1_r1", value: "1", label: "上位職の仕事の業務に支障をきたす", score: "[0]" },
              { type: "radio", name: "R4m1_1_r1", value: "2", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "R4m1_1_r1", value: "3", label: "方針策定", childId: "cg26", children: [
                { type: "checkbox", name: "R4m1_1_c1[]", value: "1", label: "業績", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "2", label: "金額の承認・決裁・内容の妥当性責任", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "3", label: "契約責任", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "4", label: "運営", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "5", label: "人員配置", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "6", label: "組織作り", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "7", label: "採用計画", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "8", label: "対外的対応", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "9", label: "マネージャの育成と仕事の指示", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "10", label: "部下の管理", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "11", label: "部下の育成", score: "[0]" },
                { type: "checkbox", name: "R4m1_1_c1[]", value: "12", label: "部下の評価・査定", score: "[0]" },
              ] },
            ] },
          ] },
        ],
      },
      {
        code: "S", name: "メンバーのマネジメント",
        groups: [
          { title: "S1 部下の仕事の割り振り・指示・伝達", questions: [
            { title: "メンバの成長を見据えた仕事のアサインができる", commentName: "comment_S1_1", options: [
              { type: "checkbox", name: "S1m1_1_i[]", value: "1", label: "単なる労働力としてでしかアサインできない", score: "[0]" },
              { type: "checkbox", name: "S1m1_1_i[]", value: "2", label: "メンバーの成長段階に適合した職務の割り当てを行っている", score: "[0]" },
              { type: "checkbox", name: "S1m1_1_i[]", value: "3", label: "メンバーの成長段階に応じた支援と動機付けができる", score: "[0]" },
              { type: "checkbox", name: "S1m1_1_i[]", value: "4", label: "仕事を割り当てる際、理想通り完遂した後の評価と尺度を明確に伝達できる", score: "[0]" },
            ] },
            { title: "担当範囲の業務状況を把握し、適切な優先順位付けを行い、メンバに業務の指示ができる", commentName: "comment_S1_2", options: [
              { type: "checkbox", name: "S1m1_2_i[]", value: "1", label: "自身の業務・目先の仕事に埋没し、メンバのマネジメントがおろそかになる", score: "[0]" },
              { type: "checkbox", name: "S1m1_2_i[]", value: "2", label: "仕事の優先順位付けがおかしい（課題を後回し、楽なものから実施するなど）", score: "[0]" },
              { type: "checkbox", name: "S1m1_2_i[]", value: "3", label: "適材適所メンバに任せず、自身で抱え込みボトルネックを発生させる", score: "[0]" },
              { type: "radio", name: "S1m1_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "S1m1_2_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0]" },
              { type: "radio", name: "S1m1_2_r1", value: "3", label: "チーム全体の状況を把握し、自身の業務と周囲を動かす業務の優先順位付けが行え、最適な指示ができる", score: "[0]" },
            ] },
          ] },
          { title: "S2 部下の管理", questions: [
            { title: "S21 目標策定：広い視野でメンバに方向性を気づかせ導ける", commentName: "comment_S21", options: [
              { type: "checkbox", name: "S21_1_i[]", value: "1", label: "本質と達成した先に本人が望む未来があることを伝えず、状況説明だけでモチベーションの向上に貢献しない", score: "[0]" },
              { type: "checkbox", name: "S21_1_i[]", value: "2", label: "組織の目標を達成するため役割を細分化し、メンバの適性にあった目標を提示・設定できる", score: "[0]" },
              { type: "checkbox", name: "S21_1_i[]", value: "3", label: "組織の目標と本人の希望を踏まえ（ギャップがあっても）最適な落し所を提示し、「魅力的な目標」と認識させ、実行させられる", score: "[0]" },
              { type: "checkbox", name: "S21_1_i[]", value: "4", label: "目標達成に必要な職務、権限、プロセスを具体的に説明し、行動させられる", score: "[0]" },
              { type: "checkbox", name: "S21_1_i[]", value: "5", label: "目標を達成するだけでなく、より高い目標や期待以上の成果を挙げるようメンバへ促し、結果に結びついた実績を有する", score: "[0]" },
            ] },
            { title: "S22 環境作り：円滑に業務遂行できる環境を提供できる", commentName: "comment_S22", options: [
              { type: "checkbox", name: "S22_1_i[]", value: "1", label: "自身が影響して、チーム全体の雰囲気が悪い", score: "[0]" },
              { type: "checkbox", name: "S22_1_i[]", value: "2", label: "治安が維持できない", score: "[0]" },
              { type: "checkbox", name: "S22_1_i[]", value: "3", label: "メンバが各自及びチーム全体で目標を達成しようという貢献意識をもつ組織を作れる", score: "[0]" },
              { type: "checkbox", name: "S22_1_i[]", value: "4", label: "治安を維持できる", score: "[0]" },
              { type: "checkbox", name: "S22_1_i[]", value: "5", label: "気軽に話せる雰囲気作りをし、質の高いコミュニケーションが行える環境を生み出している", score: "[0]" },
              { type: "checkbox", name: "S22_1_i[]", value: "6", label: "信頼感を醸成する表現、メンバの意識を高める積極的な傾聴姿勢", score: "[0]" },
              { type: "checkbox", name: "S22_1_i[]", value: "7", label: "メンバのメンタルやパーソナル面に配慮した会話を行い、コミュニケーション水準の改善に貢献できる", score: "[0]" },
              { type: "checkbox", name: "S22_1_i[]", value: "8", label: "TA理論や共感的理解を深めるアサーティブな自己表現の意義を理解し、コミュニケーションに活かしている", score: "[0]" },
            ] },
          ] },
          { title: "S3 部下の労務管理", questions: [
            { title: "S31 労務管理：メンバの状況に合わせた仕事の量の調整を行い、労務管理が実施できる", commentName: "comment_S31", options: [
              { type: "checkbox", name: "S31_1_i[]", value: "1", label: "メンバを単なる労働者として扱い、成長させられない", score: "[0]" },
              { type: "checkbox", name: "S31_1_i[]", value: "2", label: "ハラスメント抑止・防止が実施できる", score: "[0]" },
              { type: "checkbox", name: "S31_1_i[]", value: "3", label: "メンバの状況を把握し、最適な労働条件に管理できる", score: "[0]" },
              { type: "checkbox", name: "S31_1_i[]", value: "4", label: "メンバの生活と仕事のバランスを管理できる", score: "[0]" },
              { type: "checkbox", name: "S31_1_i[]", value: "5", label: "メンバのメンタルコントロールを行い、精神的ケアができる", score: "[0]" },
            ] },
          ] },
          { title: "S4 部下の育成", questions: [
            { title: "S41 リーダ育成：指導層（チーフ、アシスタントマネージャ）の人材育成を行った実績を有する", commentName: "comment_S41", options: [
              { type: "radio", name: "S41_1_r1", value: "1", label: "未経験／実践しているが対象者が成長していない", score: "[0]" },
              { type: "radio", name: "S41_1_r1", value: "2", label: "指導しているが対象者に適性がなく求める水準に成長していない（対象者の問題）少しは成長している", score: "[0]" },
              { type: "radio", name: "S41_1_r1", value: "3", label: "対象者が優秀で、ほぼ手がかからず指導し、成長した後進を有する", score: "[0]" },
              { type: "radio", name: "S41_1_r1", value: "4", label: "対象者の適正が普通で、指導し、成長した後進を有する", score: "[0]" },
              { type: "radio", name: "S41_1_r1", value: "5", label: "適性の無い対象者を指導し、成長した後進を有する", score: "[0]" },
            ] },
            { title: "S42 技術者育成：未来の組織に必要な職責（各種スペシャリスト）の人材育成を行った実績を有する", commentName: "comment_S42", options: [
              { type: "radio", name: "S42_1_r1", value: "1", label: "未経験／実践しているが対象者が成長していない", score: "[0]" },
              { type: "radio", name: "S42_1_r1", value: "2", label: "指導しているが対象者に適性がなく求める水準に成長していない（対象者の問題）少しは成長している", score: "[0]" },
              { type: "radio", name: "S42_1_r1", value: "3", label: "対象者が優秀で、ほぼ手がかからず指導し、成長した後進を有する", score: "[0]" },
              { type: "radio", name: "S42_1_r1", value: "4", label: "対象者の適正が普通で、指導し、成長した後進を有する", score: "[0]" },
              { type: "radio", name: "S42_1_r1", value: "5", label: "適性の無い対象者を指導し、成長した後進を有する", score: "[0]" },
            ] },
          ] },
          { title: "S5 部下の評価", questions: [
            { title: "S51 目標策定：メンバに最適な目標設定が行える", commentName: "comment_S51", options: [
              { type: "checkbox", name: "S51_1_i[]", value: "1", label: "メンバの意向を無視し、会社の意向を押し付け、自身で立案した目標という認識をもたないままスタートする", score: "[0]" },
              { type: "checkbox", name: "S51_1_i[]", value: "2", label: "会社の意向を踏まえず、メンバのいいなり", score: "[0]" },
              { type: "checkbox", name: "S51_1_i[]", value: "3", label: "目標と現実に乖離があり、達成できない目標になっている", score: "[0]" },
              { type: "checkbox", name: "S51_1_i[]", value: "4", label: "取り組んでいるがフォローが必要", score: "[0]" },
              { type: "checkbox", name: "S51_1_i[]", value: "5", label: "メンバの現状・適性、本人の希望する昇給・昇進レベル感と会社の意向を正しく把握できる", score: "[0]" },
              { type: "checkbox", name: "S51_1_i[]", value: "6", label: "上の本人と会社の意向を踏まえ、現実的なゴールをメンバと検討し、最適な目標が設定できる", score: "[0]" },
            ] },
            { title: "S52 フォロー：良いときも悪いときも次につなげるフィードバックを行っている", commentName: "comment_S52", options: [
              { type: "checkbox", name: "S52_1_i[]", value: "1", label: "日々発生都度は黙認し、評価面談の際、纏めて白黒を伝え、本人のやる気をそぐ", score: "[0]" },
              { type: "checkbox", name: "S52_1_i[]", value: "2", label: "メンバーの気質に振り回される", score: "[0]" },
              { type: "checkbox", name: "S52_1_i[]", value: "3", label: "取り組んでいるがフォローが必要", score: "[0]" },
              { type: "checkbox", name: "S52_1_i[]", value: "4", label: "自己主張が強いメンバー、説明下手のメンバーを認識し、本人の仕事ぶりを正しく把握し、メンバの主張に左右されることなく正しく結果を共有できる", score: "[0]" },
              { type: "checkbox", name: "S52_1_i[]", value: "5", label: "日々メンバの状況を把握し、毎月の1on1や発生都度、良い悪い共に共有し、昇給・昇進できるように導ける", score: "[0]" },
            ] },
            { title: "S53 査定：正しい査定が行える", commentName: "comment_S53", options: [
              { type: "checkbox", name: "S53_1_i[]", value: "1", label: "評価が未熟、観点が属人的、腹に落ちる理由が説明できない、好き嫌いで評価する", score: "[0]" },
              { type: "checkbox", name: "S53_1_i[]", value: "2", label: "本人の成長を望んでの愛ある評価ではなく、できないことへの不満が強い評価を行う", score: "[0]" },
              { type: "checkbox", name: "S53_1_i[]", value: "3", label: "他部署とのレベル感や業界標準の査定ではなく、自身の経験や思い込みで視野の狭い評価を行う", score: "[0]" },
              { type: "checkbox", name: "S53_1_i[]", value: "4", label: "火だねとして残る査定をしてしまう", score: "[0]" },
              { type: "checkbox", name: "S53_1_i[]", value: "5", label: "取り組んだ本人の気持ち・背景と事実・結果を正しく把握できている", score: "[0]" },
              { type: "checkbox", name: "S53_1_i[]", value: "6", label: "好き嫌いや属人的な要素、過去の評価や問題にとらわれず、業界標準の基準で公平・公正な査定が行える", score: "[0]" },
            ] },
            { title: "S54 評価後フォロー：査定後、メンバが納得するようフォローが行える", commentName: "comment_S54", options: [
              { type: "checkbox", name: "S54_1_i[]", value: "1", label: "メンバの状況を把握できていない", score: "[0]" },
              { type: "checkbox", name: "S54_1_i[]", value: "2", label: "好き嫌いなど正確にエスカレーションできない", score: "[0]" },
              { type: "checkbox", name: "S54_1_i[]", value: "3", label: "正すべき点を隠して査定する", score: "[0]" },
              { type: "checkbox", name: "S54_1_i[]", value: "4", label: "部下の手柄や業績を正しく周囲に伝達できる", score: "[0]" },
              { type: "checkbox", name: "S54_1_i[]", value: "5", label: "結果の良し悪しに関わらず、次への意欲を高め成長に繋げるようにフィードバックできる", score: "[0]" },
              { type: "checkbox", name: "S54_1_i[]", value: "6", label: "メンバの満足度の維持・向上が図れる", score: "[0]" },
            ] },
          ] },
        ],
      },
    ],
  },
  {
    name: "経営",
    groups: [
      { title: "経営陣の経営判断をサポートする役割を担い、現場に方針を示し、「新しいこと」へ挑戦経営陣から伝えられた方針をもとに課の目標を設定し、部下と共に達成する", questions: [
        { notes: ["視野：戦略", "ミッション：環境づくり"] },
      ] },
    ],
    sections: [
      {
        code: "T", name: "部の仕事の創出",
        groups: [
          { title: "T1 事業開拓・拡大", questions: [
            { title: "T11 ビジネスの創出：経営戦略から新しい価値・事業を創り出すことができる", commentName: "comment_T11", options: [
              { type: "radio", name: "T11_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "T11_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0]" },
              { type: "radio", name: "T11_1_r1", value: "3", label: "獲得した顧客・市場（軽微）を維持していける", score: "[0]" },
              { type: "radio", name: "T11_1_r1", value: "4", label: "獲得した顧客・市場を維持していける", score: "[0]" },
              { type: "radio", name: "T11_1_r1", value: "5", label: "獲得した顧客・市場を成長させていける", score: "[0]" },
            ] },
          ] },
          { title: "T2 方針策定", questions: [] },
          { title: "(担当範囲(部)の将来像をイメージし、長期の事業戦略を立案し、事業の持続的成長が維持できる)", questions: [
            { title: "グループの将来像：長期目標（１０年）を策定できる", commentName: "comment_T1_1", options: [
              { type: "radio", name: "T1_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "T1_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0]" },
              { type: "radio", name: "T1_1_r1", value: "3", label: "策定できる", score: "[0]" },
            ] },
            { title: "グループの将来像・経営戦略を素早くお客様／メンバ／会社と共有し、理解・浸透させられる", commentName: "comment_T1_2", options: [
              { type: "radio", name: "T1_2_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "T1_2_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0]" },
              { type: "radio", name: "T1_2_r1", value: "3", label: "ステークホルダーに理解を得られ、共有できる", score: "[0]" },
            ] },
            { title: "共有した将来像に向けて行動し、発生する課題を解決しながら推進していける", commentName: "comment_T1_3", options: [
              { type: "radio", name: "T1_3_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "T1_3_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0]" },
              { type: "radio", name: "T1_3_r1", value: "3", label: "推進し、社会の変化に適用しながら実現した実績を有する（段階的な途中まで）", score: "[0]" },
              { type: "radio", name: "T1_3_r1", value: "4", label: "推進し、社会の変化に適用しながら実現した実績を有する（最終ゴールまで）", score: "[0]" },
            ] },
          ] },
          { title: "T3 組織作り", questions: [
            { title: "T31 幹部候補の育成：適性を見極め素養のあるメンバを上級職に従事させ、将来的に会社を担う人材に育成した実績を有する", commentName: "comment_T31", options: [
              { type: "radio", name: "T31_1_r1", value: "1", label: "未経験／実践しているが対象者が成長していない", score: "[0]" },
              { type: "radio", name: "T31_1_r1", value: "2", label: "指導しているが対象者に適性がなく求める水準に成長していない（対象者の問題）少しは成長している", score: "[0]" },
              { type: "radio", name: "T31_1_r1", value: "3", label: "対象者が優秀で、ほぼ手がかからず指導し、成長した後進を有する", score: "[0]" },
              { type: "radio", name: "T31_1_r1", value: "4", label: "対象者の適正が普通で、指導し、成長した後進を有する", score: "[0]" },
              { type: "radio", name: "T31_1_r1", value: "5", label: "適性の無い対象者を指導し、成長した後進を有する", score: "[0]" },
            ] },
            { title: "T32 人材の育成：発展し続ける組織を担う人材を育成できる", commentName: "comment_T32", options: [
              { type: "checkbox", name: "T32_1_i[]", value: "1", label: "時代に合わせた事業が実現できるスキルを持ったスタッフを育成できる", score: "[0]" },
              { type: "checkbox", name: "T32_1_i[]", value: "2", label: "管理職の人材を育成できる", score: "[0]" },
            ] },
            { title: "スクラップ＆ビルドを繰り返し、組織を変革させ、ケイパビリティをスケールさせられる", commentName: "comment_T1_4", options: [
              { type: "checkbox", name: "T33_2_i[]", value: "1", label: "会社全体のケイパビリティの向上を考えず、自身の組織の利益だけを考えて行動している", score: "[0]" },
              { type: "checkbox", name: "T33_2_i[]", value: "2", label: "本人の意向・適性と組織の目指す姿を考え、両者にとって最適な配属・異動が行える", score: "[0]" },
              { type: "checkbox", name: "T33_2_i[]", value: "3", label: "長期計画で描いた未来の組織をつくるため、新しい人材を採用していける", score: "[0]" },
              { type: "checkbox", name: "T33_2_i[]", value: "4", label: "業績を踏まえ、不足している戦力を補強していける", score: "[0]" },
            ] },
          ] },
        ],
      },
      {
        code: "U", name: "部の仕事の管理",
        groups: [
          { title: "U1 業績", questions: [
            { title: "U11 将来の業績責任：長期（１０年）までの業績向上を考え、運営・維持できる", commentName: "comment_U11", options: [
              { type: "checkbox", name: "U11_1_i[]", value: "1", label: "努力すれば達成できるのに努力しないため未達", score: "[0]" },
              { type: "radio", name: "U11_1_r1", value: "1", label: "未達成", score: "[0]" },
              { type: "radio", name: "U11_1_r1", value: "2", label: "なるようにしてれば達成", score: "[0]" },
              { type: "radio", name: "U11_1_r1", value: "3", label: "売上・粗利いずれか中期（３～５年）で達成した実績を有する", score: "[0]" },
              { type: "radio", name: "U11_1_r1", value: "4", label: "売上・粗利ともに長期的（１０年）に達成した実績を有する", score: "[0]" },
            ] },
            { title: "U12 戦略内容に沿った業績：戦略に沿った事業内容で業績確保できる", commentName: "comment_U12", options: [
              { type: "checkbox", name: "U12_1_i[]", value: "1", label: "目先の利益を求め、長期的な収益を逃す", score: "[0]" },
              { type: "checkbox", name: "U12_1_i[]", value: "2", label: "筋違いや信頼を失い、受注できない", score: "[0]" },
              { type: "checkbox", name: "U12_1_i[]", value: "3", label: "仕事の精度やその人のキャラクターで受注できない", score: "[0]" },
              { type: "radio", name: "U12_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "U12_1_r1", value: "2", label: "一部で出来るがフォローが必要／戦略外のビジネスで達成できる", score: "[0]" },
              { type: "radio", name: "U12_1_r1", value: "3", label: "戦略に沿ったビジネスで業績確保できる", score: "[0]" },
            ] },
            { title: "U13 資源を有効活用し最大の業績を確保：経営資源「ヒト・モノ・カネ・情報」を有効活用して、最大限の業績をあげる支援ができる", commentName: "comment_U13", options: [
              { type: "radio", name: "U13_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "U13_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0]" },
              { type: "radio", name: "U13_1_r1", value: "3", label: "会社の経営資源を使い、事業への投資・人員配置・採用・調達が行える（現在だけでなく将来に向かって）", score: "[0]" },
            ] },
          ] },
          { title: "U2 金額の承認・決裁・内容の妥当性・契約責任", questions: [
            { title: "U21 金額責任（承認・決裁・内容）：書類（見積書、注文書、請求書など）", commentName: "comment_U21", options: [
              { type: "radio", name: "U21_1_r1", value: "1", label: "対象外／未経験／低クオリティ", score: "[0]" },
              { type: "radio", name: "U21_1_r1", value: "2", label: "一部で出来るがフォローが必要", score: "[0]" },
              { type: "radio", name: "U21_1_r1", value: "3", label: "裁量の範囲で目先の利益ではなく、未来を見据えた総合的な利益を考えた意思決定が行える", childId: "cg27", children: [
                { type: "checkbox", name: "U21_1_c1[]", value: "1", label: "最終の数字に全責任を持っている", score: "[0]" },
              ] },
            ] },
            { title: "U22 契約関連：契約書の策定・責任、回収管理、トラブル処理が行える", commentName: "comment_U22", options: [
              { type: "checkbox", name: "U22_1_i[]", value: "1", label: "業務に必要なリーガルナレッジが不足・無い", score: "[0]" },
              { type: "checkbox", name: "U22_1_i[]", value: "2", label: "交渉・抵抗なく最悪な条件で契約する", score: "[0]" },
              { type: "checkbox", name: "U22_1_i[]", value: "3", label: "回収不能となっても、他案や他の最善の策を講じ、別の形で回収できるように対応できる", score: "[0]" },
              { type: "checkbox", name: "U22_1_i[]", value: "4", label: "企業間のトラブルを最小限に収束できる", score: "[0]" },
            ] },
          ] },
          { title: "U3 運営", questions: [
            { title: "自身は全体の調整を行い、現場が目標を達成できるよう・最高のパフォーマンスを発揮できるよう支援できる", commentName: "comment_U1_1", options: [
              { type: "checkbox", name: "U31_2_i[]", value: "1", label: "計画と現実のギャップの発見ができない", score: "[0]" },
              { type: "checkbox", name: "U31_2_i[]", value: "2", label: "最適な指示・提案が行えない", score: "[0]" },
              { type: "checkbox", name: "U31_2_i[]", value: "3", label: "マネージャやキーマンの状況を大局で把握し、計画どおり物事が進んでいるか見極め、ギャップを発見できる", score: "[0]" },
              { type: "checkbox", name: "U31_2_i[]", value: "4", label: "ギャップがある場合、自身が動くのではなく原因・課題・ゴールをマネージャへ共有し、具体的な改善指示が行える", score: "[0]" },
              { type: "checkbox", name: "U31_2_i[]", value: "5", label: "目標を達成するだけでなく、より高い目標や期待以上の成果を挙げるようメンバへ促し、結果に結びついた実績を有する", score: "[0]" },
            ] },
            { title: "純粋リスク：損失のみを発生させるリスク", commentName: "comment_U1_2", options: [
              { type: "checkbox", name: "U32_1_i[]", value: "1", label: "財産リスク：物質的な資産が被害を受けるリスク", score: "[0]" },
              { type: "checkbox", name: "U32_1_i[]", value: "2", label: "費用・利益リスク：予期しない費用のが発生、見込んでいた利益が得られないリスク", score: "[0]" },
              { type: "checkbox", name: "U32_1_i[]", value: "3", label: "人的リスク：組織の人材に関連するリスク（退職、病欠など）", score: "[0]" },
              { type: "checkbox", name: "U32_1_i[]", value: "4", label: "賠償責任リスク：製品の欠陥や業務上の過失により、他者に対する賠償責任が発生するリスク", score: "[0]" },
            ] },
            { title: "投機的リスク：損失だけでなく、利益を生む可能性のあるリスク", commentName: "comment_U1_3", options: [
              { type: "checkbox", name: "U32_2_i[]", value: "1", label: "経済的情勢変動リスク：マクロ経済の変動によって生じるリスク（投資など）", score: "[0]" },
              { type: "checkbox", name: "U32_2_i[]", value: "2", label: "政治的情勢変動リスク：政治の不安定性や政策の変更により生じるリスク", score: "[0]" },
              { type: "checkbox", name: "U32_2_i[]", value: "3", label: "法的規制の変更に関するリスク：法律や規制の変更によって生じるリスク", score: "[0]" },
              { type: "checkbox", name: "U32_2_i[]", value: "4", label: "技術的情勢変動リスク：新しい技術の進歩や技術革新によって生じるリスク", score: "[0]" },
            ] },
          ] },
        ],
      },
      {
        code: "W", name: "責任者としての対応",
        groups: [
          { title: "W1 対内的対応", questions: [
            { title: "W11 社内のパイプ役：部門内で起こる全ての物事を把握し、経営層・関連部門・メンバへ適切に共有し、対処できる", commentName: "comment_W11", options: [
              { type: "checkbox", name: "W11_1_i[]", value: "1", label: "共有・対処できない", score: "[0]" },
              { type: "checkbox", name: "W11_1_i[]", value: "2", label: "現場の状況・ビジネスチャンス・部署や会社としての今後の課題・リスクの予兆などが共有できる", score: "[0]" },
              { type: "checkbox", name: "W11_1_i[]", value: "3", label: "問題が発生した場合、社内へはメンバーへ説明・指示・他部署との交渉など、適切な対処が行える", score: "[0]" },
            ] },
            { title: "W12 意見具申：上司の判断に大きな影響を与えうる積極的な意見具申が行える", commentName: "comment_W12", options: [
              { type: "checkbox", name: "W12_1_i[]", value: "1", label: "言うべきこと言わず周囲にストレスを与える", score: "[0]" },
              { type: "checkbox", name: "W12_1_i[]", value: "2", label: "許容量を超えて、言い過ぎ上司との関係が悪化する", score: "[0]" },
              { type: "checkbox", name: "W12_1_i[]", value: "3", label: "経営層へ影響を与えうる意見具申が行える", score: "[0]" },
              { type: "checkbox", name: "W12_1_i[]", value: "4", label: "正しい判断のためなら上司との衝突も辞さず、正しい決断をした実績を有する", score: "[0]" },
              { type: "checkbox", name: "W12_1_i[]", value: "5", label: "顧客：経営層の判断に大きな影響を与えうる意見具申が行える", score: "[0]" },
            ] },
          ] },
          { title: "W2 対外的対応", questions: [
            { title: "W21 ステークホルダーとのパイプ役：担当範囲（部）のステークホルダーと会社のパイプ役として、社の意図を伝え、理想の形に落とし込める", commentName: "comment_W21", options: [
              { type: "checkbox", name: "W21_1_i[]", value: "1", label: "行動させられない", score: "[0]" },
              { type: "checkbox", name: "W21_1_i[]", value: "2", label: "経営層の立場で経営のテーマについて、ユーザへ指示/意図を展開し、行動させられる", score: "[0]" },
              { type: "checkbox", name: "W21_1_i[]", value: "3", label: "経営層の立場で経営のテーマについて、メンバへ指示/意図を展開し、行動させられる", score: "[0]" },
              { type: "checkbox", name: "W21_1_i[]", value: "4", label: "対象者が正確に情報を受け取り、発信者の期待するとおりに行動してくれているかフォローできる", score: "[0]" },
            ] },
            { title: "W22 渉外：適正な「営業、交渉、外交」が行える", commentName: "comment_W22", options: [
              { type: "checkbox", name: "W22_1_i[]", value: "1", label: "利害の対立やトレードオフ（二律背反）に適切に対処し、事業経営の当事者として意思決定できる", score: "[0]" },
              { type: "checkbox", name: "W22_1_i[]", value: "2", label: "お客様の目標達成と自社のビジネス目標達成が、共通の利害に繋がることを共有し、落とし所へ誘導しながら合意の形成ができる", score: "[0]" },
              { type: "checkbox", name: "W22_1_i[]", value: "3", label: "利害と選択肢を探り、課題に対する最適な対応案を客観的に提示し、冷静に友好的に交渉を進められる", score: "[0]" },
              { type: "checkbox", name: "W22_1_i[]", value: "4", label: "自部門のミッションを理解し、背反する事象をいち早く発見し、問題の本質を見極め、重要度、緊急度を考慮した適切な対処が行える", score: "[0]" },
              { type: "checkbox", name: "W22_1_i[]", value: "5", label: "問題が発生した場合、部を代表して問題の解決に取り組み、自らの判断・部下がしたことに対して、全責任を負う対処が行える", score: "[0]" },
            ] },
          ] },
        ],
      },
      {
        code: "X", name: "メンバーのマネジメント",
        groups: [
          { title: "X1 部下の管理", questions: [
            { title: "X11 働きやすい環境作り：部下が働きやすい環境を整えられる", commentName: "comment_X11", options: [
              { type: "checkbox", name: "X11_1_i[]", value: "1", label: "健康的にやり甲斐を持って、安定して働けるようメンタル面のケアが行える", score: "[0]" },
              { type: "checkbox", name: "X11_1_i[]", value: "2", label: "日頃から信頼関係を築き、生活と仕事のバランスを調整し、働きやすい環境を提供できる", score: "[0]" },
              { type: "checkbox", name: "X11_1_i[]", value: "3", label: "部下に適材適所で仕事を割り振り、仕事に意欲的に取り組めるよう配慮できる", score: "[0]" },
            ] },
            { title: "X12 キャリアデザインと支援：現在の役割や仕事を踏まえ本人と組織にとって今後どのようなキャリアパスがプラスとなるか今後の役割や仕事の采配を考えられる", commentName: "comment_X12", options: [
              { type: "checkbox", name: "X12_1_i[]", value: "1", label: "本人の適性と意向を踏まえ、組織としてパフォーマンスを向上させる方向性を提案できる", score: "[0]" },
              { type: "checkbox", name: "X12_1_i[]", value: "2", label: "実現できるキャリアを積ませ、成長を支援できる", score: "[0]" },
            ] },
          ] },
          { title: "X2 部下の査定", questions: [
            { title: "X21 メンバーの査定：正しい査定が行える", commentName: "comment_X21", options: [
              { type: "checkbox", name: "X21_1_i[]", value: "1", label: "正すべき点を隠して査定する", score: "[0]" },
              { type: "checkbox", name: "X21_1_i[]", value: "2", label: "提出されたメンバの評価が妥当な内容か確認できない（いわれるがまま受け入れている）", score: "[0]" },
              { type: "checkbox", name: "X21_1_i[]", value: "3", label: "火だねとして残る査定をしてしまう", score: "[0]" },
              { type: "checkbox", name: "X21_1_i[]", value: "4", label: "関連するメンバと信頼関係を構築し、自身の目でメンバの実績が把握できる（見えないものを見る）", score: "[0]" },
              { type: "checkbox", name: "X21_1_i[]", value: "5", label: "提出されたメンバの評価が妥当な内容か、自身の目・マネージャとの質疑応答を通じて確認できる", score: "[0]" },
            ] },
            { title: "X22 マネージャの査定：正しい査定が行える", commentName: "comment_X22", options: [
              { type: "checkbox", name: "X22_1_i[]", value: "1", label: "正すべき点を隠して査定する", score: "[0]" },
              { type: "checkbox", name: "X22_1_i[]", value: "2", label: "マネージャの評価が行えない", score: "[0]" },
              { type: "checkbox", name: "X22_1_i[]", value: "3", label: "火だねとして残る査定をしてしまう", score: "[0]" },
              { type: "checkbox", name: "X22_1_i[]", value: "4", label: "マネージャが部下を正しく評価できているか査定でき、評価結果の最終承認・結果に対する全責任をおっている", score: "[0]" },
              { type: "checkbox", name: "X22_1_i[]", value: "5", label: "マネージャの評価が行える", score: "[0]" },
            ] },
            { title: "X23 評価後フォロー：査定後、メンバが納得するようフォローが行える", commentName: "comment_X23", options: [
              { type: "checkbox", name: "X23_1_i[]", value: "1", label: "前向きに向かうようにコントロールできない", score: "[0]" },
              { type: "checkbox", name: "X23_1_i[]", value: "2", label: "メンバの状況を把握できていない／フォローできない", score: "[0]" },
              { type: "checkbox", name: "X23_1_i[]", value: "3", label: "好き嫌いなどで正確にエスカレーションできない", score: "[0]" },
              { type: "checkbox", name: "X23_1_i[]", value: "4", label: "結果の良し悪しに関わらず、次への意欲を高め成長に繋げるようにフィードバックし、前向きに進むよう動機付けできる", score: "[0]" },
              { type: "checkbox", name: "X23_1_i[]", value: "5", label: "査定後のメンバの状況を把握し、フォローし続けられる", score: "[0]" },
              { type: "checkbox", name: "X23_1_i[]", value: "6", label: "部下の手柄や業績を正しく周囲に伝達できる", score: "[0]" },
            ] },
          ] },
        ],
      },
    ],
  },
];
