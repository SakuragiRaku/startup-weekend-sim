const Scenarios={
    ideas:[
        {name:'フードロス削減マッチングアプリ',difficulty:3,market:4,empathy:5,icon:'🍱'},
        {name:'高齢者見守りIoTサービス',difficulty:4,market:5,empathy:4,icon:'👴'},
        {name:'学生スキルマッチングプラットフォーム',difficulty:2,market:3,empathy:4,icon:'🎓'},
        {name:'ペット健康管理アプリ',difficulty:2,market:4,empathy:5,icon:'🐕'},
        {name:'地方観光DXプラットフォーム',difficulty:3,market:4,empathy:3,icon:'🏔️'},
        {name:'子育てシェアリングサービス',difficulty:3,market:4,empathy:5,icon:'👶'},
        {name:'フリーランス請求書自動化ツール',difficulty:2,market:3,empathy:3,icon:'📄'},
        {name:'サステナブルファッションEC',difficulty:3,market:3,empathy:4,icon:'👗'},
    ],
    names:['田中','佐藤','鈴木','高橋','伊藤','渡辺','山本','中村','小林','加藤','吉田','松本','井上','木村','林','清水','山口','前田','藤田','岡田'],
    firstNames:['太郎','花子','翔太','美咲','健太','陽菜','大輝','結衣','拓海','さくら'],
    roles:['エンジニア','デザイナー','ビジネス','マーケター'],
    roleIcons:{'エンジニア':'💻','デザイナー':'🎨','ビジネス':'📈','マーケター':'📣'},
    personalities:['積極的','慎重','クリエイティブ','分析的'],
    actions:{
        sat:[
            {name:'顧客インタビュー',icon:'🗣️',effects:{product:0,market:15,morale:0,pitch:5},desc:'潜在顧客5人にインタビュー'},
            {name:'プロトタイプ開発',icon:'💻',effects:{product:20,market:0,morale:-5,pitch:0},desc:'MVPの開発を進める'},
            {name:'ビジネスモデル設計',icon:'📊',effects:{product:0,market:10,morale:0,pitch:10},desc:'収益モデルを設計する'},
            {name:'チームMTG',icon:'🤝',effects:{product:5,market:5,morale:15,pitch:0},desc:'全員で方向性を確認'},
            {name:'メンターセッション',icon:'👨‍🏫',effects:{product:8,market:8,morale:5,pitch:8},desc:'メンターにアドバイスをもらう'},
            {name:'休憩',icon:'☕',effects:{product:0,market:0,morale:10,pitch:0},desc:'チームでリフレッシュ'}
        ]
    },
    events:[
        {text:'💡 メンターが「このアイデアは面白い！」と絶賛してくれた！',effects:{morale:10,pitch:5},positive:true},
        {text:'⚡ チーム内で方向性について意見が割れてしまった...',effects:{morale:-15},positive:false,choices:[
            {text:'話し合いで解決する',effects:{morale:10,product:-5}},
            {text:'リーダーとして決断する',effects:{morale:-5,product:5,pitch:5}}
        ]},
        {text:'🎉 仮想顧客から「ぜひ使いたい！」という反応が！',effects:{market:10,morale:5},positive:true},
        {text:'🔧 技術的な壁にぶつかった...',effects:{product:-10,morale:-5},positive:false,choices:[
            {text:'別のアプローチを試す',effects:{product:5,morale:5}},
            {text:'機能を削ってシンプルにする',effects:{product:10,market:-5}}
        ]},
        {text:'👀 競合チームが似たアイデアを発表していた！',effects:{morale:-10},positive:false,choices:[
            {text:'差別化ポイントを明確にする',effects:{market:10,pitch:5}},
            {text:'気にせず自分たちの道を進む',effects:{morale:5}}
        ]},
        {text:'☕ 近くのカフェのオーナーが協力を申し出てくれた',effects:{morale:8,market:5},positive:true},
    ],
    pitchQuestions:[
        {q:'このサービスの競合優位性は何ですか？',answers:[
            {text:'独自のアルゴリズムによるマッチング精度です',score:3},
            {text:'まだ競合はいないと思います',score:1},
            {text:'ユーザー体験にこだわった設計です',score:2}
        ]},
        {q:'マネタイズの方法を教えてください',answers:[
            {text:'フリーミアムモデルで、pro版に課金します',score:3},
            {text:'広告モデルを考えています',score:2},
            {text:'まだ具体的には決めていません',score:1}
        ]},
        {q:'想定しているターゲットユーザーは？',answers:[
            {text:'ペルソナを設定し、30代都市部在住の共働き世帯です',score:3},
            {text:'全ての人が対象です',score:1},
            {text:'まずは20-30代のITリテラシーが高い層から',score:2}
        ]},
        {q:'チームの強みは何ですか？',answers:[
            {text:'各メンバーの専門性が異なり、バランスが良いです',score:3},
            {text:'全員のモチベーションが高いことです',score:2},
            {text:'リーダーの経験が豊富です',score:1}
        ]},
        {q:'顧客検証はどのように行いましたか？',answers:[
            {text:'10人以上にインタビューし、ニーズを定量化しました',score:3},
            {text:'友人に聞いてみて好評でした',score:1},
            {text:'アンケートを実施して統計的に分析しました',score:2}
        ]},
        {q:'今後の展望を教えてください',answers:[
            {text:'まずPMFを達成し、半年後にシード調達を目指します',score:3},
            {text:'とにかくユーザーを増やしたいです',score:1},
            {text:'機能拡充をしながら、パートナー企業を開拓します',score:2}
        ]}
    ]
};
