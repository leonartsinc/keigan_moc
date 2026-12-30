// ダッシュボード（index.html）のモックデータ。画面は js/dashboard.js がここから作る

// 開閉付きの一覧（キーは一覧の id。1 行＝列の並びの配列）
window.DASHBOARD_LISTS = {
  // ToDo（個人）：日付・種類・対象・内容
  dshTodoPersonal: [
    ["2026-03-01", "職務経歴", "2025", "職務経歴を最新にして下さい"],
    ["2026-03-01", "MBO", "2026", "今年の年間目標を登録して下さい"],
    ["2026-03-01", "MBO", "2026", "今月の1on1を実施して下さい"],
    ["2026-03-10", "アセスメント", "１件", "自身のアセスメント診断を実施して下さい"],
    ["2026-03-10", "アセスメント", "３件", "360°評価の依頼があります。実施して下さい"],
  ],
  // ToDo（管理者）
  dshTodoManager: [
    ["2026-03-01", "従業員", "２件", "承認待ちがあります。"],
    ["2026-03-01", "経歴書", "１件", "承認待ちがあります。"],
    ["2026-03-01", "職務経歴", "２件", "承認待ちがあります。"],
    ["2026-03-01", "MBO", "１件", "年間目標の承認待ちがあります。"],
    ["2026-03-10", "アセスメント", "２件", "承認待ちがあります。"],
  ],
  // ToDo（システム全般）
  dshTodoSystem: [
    ["2026-03-01", "請求管理", "2026/7", "支払が完了しています"],
    ["2026-03-01", "請求管理", "2026/6", "支払が完了しています"],
    ["2026-03-01", "請求管理", "2026/5", "支払が完了しています"],
    ["2026-03-01", "年度確定", "2025", "全ての承認完了後、今年度の年度確定を実施して下さい"],
    ["2026-03-01", "請求管理", "2026/4", "支払が完了しています"],
    ["2026-03-01", "請求管理", "2026/3", "支払が完了しています"],
  ],
  // 管理者からの通知：日付・内容
  dshNewsManager: [
    ["2026-03-31", "2025年度のアセスメント診断が承認されました"],
    ["2026-02-16", "1on1のコメントが登録されました"],
    ["2026-12-08", "1on1のコメントが登録されました"],
    ["2026-10-21", "1on1のコメントが登録されました"],
    ["2026-08-11", "1on1のコメントが登録されました"],
    ["2026-06-01", "今年の年間目標（MBO）が承認されました"],
  ],
  // お知らせ
  dshNewsSystem: [
    ["2026-11-02", "KEIGAN基本規約改定のお知らせ（改定日2026年11月2日）"],
    ["2026-11-01", "【影響なし】PHPの脆弱性による影響について"],
    ["2026-10-07", "システムメンテナンス終了のお知らせ（2026/10/07）"],
    ["2026-10-07", "【重要】本日実施のシステムメンテナンスのお知らせ（2026/10/07）"],
    ["2026-03-10", "アセスメントのお問い合わせ・サポート窓口の混雑について"],
  ],
};

// 項目と値の表（キーは表の id。values は列の並び。文字のほか、{ text, items } は下線付きの文字と、カーソルを合わせると出る一覧）
window.DASHBOARD_FACTS = {
  // パーソナルナレッジ
  dshKnowledge: [
    { label: "年齢・性別・血液型", values: ["51歳／男／A"] },
    { label: "MBTI", values: ["ENTJ-AC:指揮官"] },
    { label: "最終学歴", values: ["短大卒"] },
    { label: "社会人", values: ["30年"] },
    { label: "経験業界数", values: [{ text: "２つ", items: [
      "情報通信業（ソフトウェア業）",
      "製造業（食品）",
    ] }] },
    { label: "最長業界", values: ["情報通信業（ソフトウェア業）"] },
  ],
  // 能力向上：資格（取得数・最上位資格）
  dshQualifications: [
    { icon: "icon/iconmonstr-award-17-72.png", alt: "国家資格", label: "国家資格", values: [{ text: "３つ", items: [
      "応用情報技術者",
      "基本情報技術者",
      "ＩＴパスポート",
    ] }, "応用情報技術者"] },
    { icon: "icon/iconmonstr-award-5-72.png", alt: "ベンダー資格", label: "企業資格", values: [{ text: "１０個", items: [
      "Oracle Gold 10g",
      "Oracle Silver 10g",
      "Oracle Silver 9i",
      "Oracle Silver 8i",
      "Oracle Bronze 9i",
      "Oracle Silver PL/SQL 8i",
      "Oracle Java Programmer",
      "Oracle Associate、Java SE 5/SE 6",
      "MCP",
      "UMLファンダメンタル",
    ] }, "Oracle Gold 10g"] },
    { icon: "icon/iconmonstr-award-1-72.png", alt: "その他資格", label: "その他資格", values: ["１つ", "日商簿記３級"] },
  ],
  // 能力向上：研修
  dshTrainings: [
    { icon: "icon/iconmonstr-school-29-72.png", alt: "研修", label: "研修", values: [{ text: "５つ", items: [
      "説得力を高めるロジカルシンキング講座:2日間",
      "問題発見・課題解決の考え方:2日間",
      "若手リーダ研修:2日間",
      "【JavaのWebアプリ決定版】ゼロから環境構築,ツール,基礎文法,JSP,サーブレット,DB接続,MVCを一気に学ぶ。:35h",
      "大人のテーブルマナー研修:2h",
    ] }, ""] },
  ],
  // 現在のキャリア
  dshCareer: [
    { icon: "icon/iconmonstr-sitemap-25-72.png", alt: "所属", label: "所属", values: ["インダストリーズ本部　デジタルソリューション事業部"] },
    { icon: "icon/iconmonstr-calendar-8-72.png", alt: "勤続年数", label: "勤続年数", values: ["4.3年"] },
    { icon: "icon/iconmonstr-sitemap-24-72.png", alt: "勤続年数", label: "役職", values: ["シニアマネージャ"] },
    { icon: "icon/iconmonstr-award-23-72.png", alt: "勤続年数", label: "職種", values: ["チーフ・エキスパート"] },
  ],
};

// 総合スコア（positions は製品内などの順位）
window.DASHBOARD_SCORE = {
  score: 91.25,
  positions: [
    { label: "製品内", value: "上位5%" },
    { label: "同規模企業内", value: "上位2%" },
    { label: "企業内順位", value: "2位/47" },
  ],
};

// 個人のドーナツグラフ（キーは canvas の id。legend は凡例の id、center は中央の文字、value は年数）
window.DASHBOARD_CAREER_CHARTS = {
  // 経験したプロジェクトの ITSS レベル
  scaleChart: { legend: "scaleLegend", center: "ITSS", items: [
    { label: "Level 6", value: 9, color: "#ff6b00" },
    { label: "Level 5", value: 7.5, color: "#ff8a00" },
    { label: "Level 4", value: 1.5, color: "#ffad1f" },
    { label: "Level 3", value: 7, color: "#ffc94d" },
    { label: "Level 2", value: 2, color: "#ffe08a" },
  ] },
  // 職種（外側）と専門分野（内側＝ skills）
  careerChart: { legend: "careerLegend", center: "Career", items: [
    { label: "アプリケーションスペシャリスト", color: "#be185d", skills: [
      { label: "業務パッケージ", value: 19, color: "#ec4899" },
      { label: "業務システム", value: 5, color: "#f472b6" },
    ] },
    { label: "ＩＴサービスマネジメント", color: "#f9a8d4", skills: [
      { label: "サービスデスク", value: 2, color: "#f9a8d4" },
    ] },
    { label: "その他業種", color: "#fbcfe8", skills: [
      { label: "その他", value: 1, color: "#fbcfe8" },
    ] },
  ] },
  // 経験した産業
  industryChart: { legend: "industryLegend", center: "Industry", items: [
    { label: "卸売業，小売業", value: 15, color: "#2e7d32" },
    { label: "建設業", value: 4.5, color: "#43a047" },
    { label: "複合サービス事業", value: 2.5, color: "#66bb6a" },
    { label: "製造業", value: 2, color: "#81c784" },
    { label: "生活関連サービス", value: 1.5, color: "#a5d6a7" },
    { label: "公務", value: 1.5, color: "#c8e6c9" },
  ] },
  // 経験した立場
  positionChart: { legend: "positionLegend", center: "Position", items: [
    { label: "PM", value: 10, color: "#1e88e5" },
    { label: "PSL", value: 7.5, color: "#42a5f5" },
    { label: "リーダ", value: 3, color: "#64b5f6" },
    { label: "メンバ", value: 6.5, color: "#90caf9" },
  ] },
};

// 経験したプログラム言語（年数）
window.DASHBOARD_LANGUAGES = [
  { label: "Java", value: 17 },
  { label: "PL/SQL", value: 14 },
  { label: "VB.NET", value: 10 },
  { label: "C#", value: 8 },
  { label: "JavaScript", value: 5 },
  { label: "Angular/React", value: 5 },
];

// 管理者のドーナツグラフ（キーは canvas の id。value は人数）
window.DASHBOARD_PEOPLE_CHARTS = {
  // 職種
  managerJobChart: [
    { label: "SE", value: 8, color: "#ff6b00" },
    { label: "PG", value: 6, color: "#ff8a00" },
    { label: "PM", value: 2, color: "#ffad1f" },
    { label: "営業", value: 1, color: "#ffc94d" },
    { label: "その他", value: 1, color: "#ffe08a" },
  ],
  // 職責
  responsibilitiesChart: [
    { label: "ﾏﾈｰｼﾞｬ", value: 1, color: "#ffe08a" },
    { label: "Aﾏﾈｰｼﾞｬ", value: 0, color: "#ffc94d" },
    { label: "ﾁｰﾌ", value: 1, color: "#ffad1f" },
    { label: "Aﾁｰﾌ", value: 1, color: "#ff8a00" },
    { label: "ﾒﾝﾊﾞ", value: 15, color: "#ff6b00" },
  ],
};

// スキル構成（value は保有率 %。plainTrack は棒の背景を濃淡なしにする）
window.DASHBOARD_SKILLS = [
  { label: "Java", value: 68, color: "#9a3412" },
  { label: "HTML/CSS/JavaScript", value: 61, color: "#c2410c" },
  { label: "Python", value: 58, color: "#ea580c" },
  { label: "VisualBasic", value: 54, color: "#f97316", plainTrack: true },
  { label: "C#", value: 48, color: "#fb923c" },
  { label: "PHP", value: 36, color: "#fdba74" },
];

// 人材マトリクス（x は経験年数、y は能力スコア）
window.DASHBOARD_TALENT_MATRIX = [
  { x: 1, y: 26 }, { x: 2, y: 42 }, { x: 3, y: 51 }, { x: 4, y: 57 }, { x: 5, y: 63 },
  { x: 6, y: 68 }, { x: 7, y: 72 }, { x: 8, y: 78 }, { x: 9, y: 81 }, { x: 10, y: 85 },
  { x: 11, y: 83 }, { x: 12, y: 91 }, { x: 13, y: 88 }, { x: 14, y: 79 }, { x: 15, y: 94 },
];

// 要確認（level は色：high ＝オレンジ、middle ＝アンバー、low ＝黄）
window.DASHBOARD_ALERTS = [
  { level: "high", title: "組織", text: "管理層が１名、指導層が４名不足しています" },
  { level: "middle", title: "営業部", text: "管理職候補が不足しています" },
  { level: "low", title: "アセスメント", text: "未実施者が８名います" },
];

// 数値のカード（キーは並べる場所の id。note は下の小さい文字、tone はその色：up ＝増えた、down ＝減った、flat ＝変わらない、note ＝補足）
window.DASHBOARD_KPIS = {
  // 人材ダッシュボード
  dshManagerKpis: [
    { icon: "icon/iconmonstr-user-29-72.png", label: "在籍人数", value: "18人", note: "↑ 3人 前年比", tone: "up" },
    { icon: "icon/iconmonstr-chart-4-72.png", label: "平均総合スコア", value: "24.6", note: "↓ 2.5 前年比", tone: "down" },
    { icon: "icon/iconmonstr-chart-16-72.png", label: "平均共通スコア", value: "43.6", note: "↑ 1.2 前年比", tone: "up" },
    { icon: "icon/iconmonstr-chart-7-72.png", label: "平均指導層スコア", value: "6.6", note: "↑ 0.4 前年比", tone: "up" },
    { icon: "icon/iconmonstr-chart-5-72.png", label: "平均管理層スコア", value: "8.1", note: "↑ 0.5 前年比", tone: "up" },
    { icon: "icon/iconmonstr-chart-6-72.png", label: "平均経営層スコア", value: "0.0", note: "→ 0 前年比", tone: "flat" },
    { icon: "icon/iconmonstr-user-1-72.png", label: "指導層候補", value: { text: "２人", items: ["八木　亮介", "道澤　あかり"] }, note: "→ 0 前年比", tone: "flat" },
    { icon: "icon/iconmonstr-user-21-72.png", label: "管理層候補", value: { text: "１人", items: ["小林　豊"] }, note: "→ 0 前年比", tone: "flat" },
    { icon: "icon/iconmonstr-user-29-72.png", label: "経営層候補", value: { text: "２人", items: ["本田　委敬", "高木　宏江"] }, note: "↑ 1 前年比", tone: "up" },
  ],
  // システムダッシュボード
  dshSystemKpis: [
    { icon: "icon/iconmonstr-calendar-6-72.png", label: "契約開始日", value: "2023/12/12", note: "2年3ヶ月", tone: "note" },
    { icon: "icon/iconmonstr-calendar-9-72.png", label: "トライアル期間", value: "2024/1まで", note: "残り27日", tone: "down" },
    { icon: "icon/iconmonstr-user-23-72.png", label: "プラン適用人数", value: "18人", note: "↑ 2人 前年比", tone: "up" },
    { icon: "icon/iconmonstr-user-24-72.png", label: "未登録・承認待ち", value: "0人" },
    { icon: "icon/iconmonstr-user-22-72.png", label: "管理者", value: { text: "３人", items: ["本田　委敬", "高木　宏江", "北村　清和"] }, note: "メンバ：１５名", tone: "note" },
    { icon: "icon/iconmonstr-idea-8-72.png", label: "オプション契約", value: { text: "２つ", items: ["組織", "エンゲージメント"] } },
    { icon: "icon/iconmonstr-calendar-7-72.png", label: "現在の年度", value: "2025年度", note: "2024/04-2025/03", tone: "note" },
  ],
};

// ベンチマーク（大分類 → 中分類 → 小分類。items は [コード, 名前, 自社スコア, ベンチマーク]）
window.DASHBOARD_BENCHMARK = [
  {
    name: "一般",
    role: "",
    categories: [
      { code: "A", name: "基礎力", items: [
        ["A1","仕事の取り組む姿勢",68,65],
        ["A2","仕事の取り組み方",75,70],
        ["A3","ビジネスレター",82,75]
      ]},
      { code: "B", name: "応用力", items: [
        ["B1","未経験の仕事",89,80]
      ]},
      { code: "C", name: "コミュニケーション", items: [
        ["C1","対話力",96,85],
        ["C2","報・連・相",74,90],
        ["C3","エスカレーション",81,68]
      ]},
      { code: "D", name: "企業人意識", items: [
        ["D1","振る舞い",88,73],
        ["D2","倫理観",95,78]
      ]},
      { code: "E", name: "自己啓発", items: [
        ["E1","ナレッジ",73,83],
        ["E2","資格(IT関連)",80,88],
        ["E3","資格（IT以外）",87,66]
      ]},
      { code: "F", name: "プレゼンテーション", items: [
        ["F1","運営",94,71],
        ["F2","資料のクオリティ",72,76]
      ]},
      { code: "G", name: "運営・参加", items: [
        ["G1","会の運営",79,81]
      ]},
      { code: "H", name: "業務改善", items: [
        ["H1","企業貢献",86,86]
      ]}
    ]
  },
  {
    name: "指導",
    role: "副主任・主任",
    categories: [
      { code: "I", name: "実務", items: [
        ["I1","高い実務遂行力",93,91],
        ["I2","高い問題解決力",71,69]
      ]},
      { code: "J", name: "上司や管理職のサポート", items: [
        ["J1","上司と部下のパイプ役",78,74],
        ["J2","上長の仕事のサポート",85,79]
      ]},
      { code: "K", name: "メンバーの指導", items: [
        ["K1","一般職員の管理・指導",92,84]
      ]}
    ]
  },
  {
    name: "管理補佐",
    role: "アシスタントマネージャー",
    categories: [
      { code: "L", name: "仕事の創出", items: [
        ["L1","仕事の規模を発展",70,89]
      ]},
      { code: "M", name: "実務", items: [
        ["M1","部下の模範となる現場プレイヤー",77,67]
      ]},
      { code: "N", name: "責任者としての対応", items: [
        ["N1","組織のパイプ役",84,72],
        ["N2","上長の仕事のサポート",91,77]
      ]},
      { code: "O", name: "メンバーのマネジメント", items: [
        ["O1","部下の業務遂行及び管理",69,82],
        ["O2","部下の人材育成",76,87]
      ]}
    ]
  },
  {
    name: "管理",
    role: "マネージャ・次長",
    categories: [
      { code: "P", name: "課の仕事の創出", items: [
        ["P1","新しい事業開拓",83,65],
        ["P2","方針策定",90,70]
      ]},
      { code: "Q", name: "課の仕事の管理", items: [
        ["Q1","業績",68,75],
        ["Q2","金額の承認・決裁・内容の妥当性・契約責任",75,80],
        ["Q3","運営",82,85]
      ]},
      { code: "R", name: "責任者としての対応", items: [
        ["R1","対内的対応",89,90],
        ["R2","対外的対応",96,68],
        ["R3","ネゴシエーション",74,73],
        ["R4","上長の仕事のサポート",81,78]
      ]},
      { code: "S", name: "メンバーのマネジメント", items: [
        ["S1","部下の仕事の割り振り・指示・伝達",88,83],
        ["S2","部下の管理",95,88],
        ["S3","部下の労務管理",73,66],
        ["S4","部下の育成",80,71],
        ["S5","部下の評価",87,76]
      ]}
    ]
  },
  {
    name: "経営",
    role: "部長",
    categories: [
      { code: "T", name: "部の仕事の創出", items: [
        ["T1","事業開拓・拡大",94,81],
        ["T2","方針策定",72,86],
        ["T3","組織作り",79,91]
      ]},
      { code: "U", name: "部の仕事の管理", items: [
        ["U1","業績",86,69],
        ["U2","金額の承認・決裁・内容の妥当性・契約責任",93,74],
        ["U3","運営",71,79]
      ]},
      { code: "W", name: "責任者としての対応", items: [
        ["W1","対内的対応",78,84],
        ["W2","対外的対応",85,89]
      ]},
      { code: "X", name: "メンバーのマネジメント", items: [
        ["X1","部下の管理",92,67],
        ["X2","部下の査定",70,72]
      ]}
    ]
  }
];

// 項目と内容の一覧（キーは tbody の id。badge は枠付きで表示）
window.DASHBOARD_INFO = {
  // アカウント情報
  dshAccountInfo: [
    { label: "氏名", value: "丸尾 幹" },
    { label: "メールアドレス", value: "k-maruo@leonarts.co.jp" },
    { label: "連絡先", value: "090-1234-5678" },
    { label: "共通ID権限", value: "システム管理者" },
    { label: "2要素認証", value: "無効", badge: true },
  ],
  // 会社情報
  dshCompanyInfo: [
    { label: "会社名", value: "株式会社レオンアーツ" },
    { label: "産業", value: "G:情報通信業" },
    { label: "会社ID", value: "S133185-65127" },
  ],
};
