// MVP用サンプルデータ。正式版では永平寺町オープンデータCSV等で置き換える。
const facilities = [
  {
    id: 1,
    name: '永平寺町防災センター',
    category: '災害避難施設',
    address: '福井県吉田郡永平寺町松岡春日1-4',
    lat: 36.0929,
    lng: 136.3006,
    phone: '0776-61-1111',
    description: '地震・洪水などの災害時に利用される避難施設。',
    url: 'https://www.town.eiheiji.lg.jp/'
  },
  {
    id: 2,
    name: "松岡中学校",
    category: "災害避難施設",
    address: "永平寺町松岡吉野堺61-10-1",
    lat: 36.0925,
    lng: 136.2980
  },
  {
    id: 3,
    name: "永平寺中学校",
    category: "災害避難施設",
    address: "永平寺町東古市22-46",
    lat: 36.1130,
    lng: 136.2840
  },
  {
    id: 4,
    name: "上志比中学校",
    category: "災害避難施設",
    address: "永平寺町栗往波16-47",
    lat: 36.0610,
    lng: 136.3340
  },
{
  id: 5,
  name: "永平寺ハウス",
  category: "高齢者福祉",
  address: "〒910-1223 福井県吉田郡永平寺町けやき台813-1",
  lat: 36.1059,
  lng: 136.2976,
  phone: "0776-63-4373",
  description: "介護保険の要介護認定を受けた方を対象とした老人福祉施設。入所・短期利用・通所サービスを提供。",
  url: "https://www.fukusenkai.jp/eiheiji/"
},

{
  id: 6,
  name: "永平寺デイサービスセンター",
  category: "高齢者福祉",
  address: "〒910-1217 福井県吉田郡永平寺町飯島6-34",
  lat: 36.0908,
  lng: 136.2554,
  phone: "0776-63-3010",
  description: "月曜日から金曜日営業。高齢者向けデイサービス。",
  url: "https://www.eiheijishakyo.jp/shakyo/index.php?pid=eiheiji"
},

{
  id: 7,
  name: "松岡デイサービスセンター",
  category: "高齢者福祉",
  address: "〒910-1127 福井県吉田郡永平寺町松岡吉野堺15-47",
  lat: 36.0923,
  lng: 136.2987,
  phone: "0776-61-4575",
  description: "高齢者向けデイサービス。",
  url: "https://www.eiheijishakyo.jp/shakyo/index.php?pid=matsuoka"
},

{
  id: 8,
  name: "上志比デイサービスセンター",
  category: "高齢者福祉",
  address: "〒910-1313 福井県吉田郡永平寺町石上27-27",
  lat: 36.0607,
  lng: 136.3345,
  phone: "0776-64-3294",
  description: "高齢者向けデイサービス。",
  url: "https://www.eiheijishakyo.jp/shakyo/index.php?pid=kamishii"
},

{
  id: 9,
  name: "永平寺町地域包括支援センター",
  category: "高齢者福祉",
  address: "永平寺町松岡春日1-4",
  lat: 36.0929,
  lng: 136.3006,
  phone: "0776-61-6166",
  description: "高齢者の総合相談・介護予防・権利擁護等を行う地域包括支援センター。",
  url: "https://www.town.eiheiji.lg.jp/100/107/p001276.html"
},

{
  id: 10,
  name: "グループホーム りんごの木",
  category: "高齢者福祉",
  address: "〒910-1138 福井県吉田郡永平寺町松岡松ヶ原1丁目308",
  lat: 36.0896,
  lng: 136.3050,
  phone: "0776-61-6060",
  description: "認知症対応型グループホーム。",
  url: "https://www.ringoemori.com"
},

{
  id: 11,
  name: "いちごデイセンター松岡",
  category: "高齢者福祉",
  address: "〒910-1111 福井県吉田郡永平寺町松岡志比堺8-5",
  lat: 36.0938,
  lng: 136.3018,
  phone: "0776-61-6615",
  description: "高齢者向けデイサービス。",
  url: "https://www.kenkoukai.or.jp/daycare/matsuoka/"
},
{
  id: 12,
  name: "木漏れ日ハウス",
  category: "高齢者福祉",
  address: "〒910-1321 福井県吉田郡永平寺町山王7-28",
  lat: 36.0575,
  lng: 136.3390,
  phone: "0776-64-3355",
  description: "高齢者向け福祉施設。",
  url: "https://www.hikarigroup.jp/komorebi/"
},

{
  id: 13,
  name: "アニス松岡",
  category: "高齢者福祉",
  address: "福井県吉田郡永平寺町松岡椚31-7-1",
  lat: 36.0960,
  lng: 136.2925,
  phone: "0776-61-0725",
  description: "高齢者向け福祉施設。",
  url: "http://www.taiyo-kai.jp/anise.html"
},

{
  id: 14,
  name: "ケア福井はないろ",
  category: "高齢者福祉",
  address: "〒910-1118 福井県吉田郡永平寺町松岡薬師1丁目149番地",
  lat: 36.0915,
  lng: 136.2945,
  phone: "0776-61-7717",
  description: "高齢者向け介護・福祉施設。"
},

{
  id: 15,
  name: "特別養護老人ホーム ひかり苑",
  category: "高齢者福祉",
  address: "福井県吉田郡永平寺町山王7-30",
  lat: 36.0573,
  lng: 136.3393,
  phone: "0776-64-3500",
  description: "特別養護老人ホーム。",
  url: "https://www.hikarigroup.jp/hikarien/"
},

{
  id: 16,
  name: "グループホームなないろ",
  category: "高齢者福祉",
  address: "〒910-1118 福井県吉田郡永平寺町松岡薬師1-145",
  lat: 36.0914,
  lng: 136.2943,
  description: "高齢者向けグループホーム。"
},

{
  id: 17,
  name: "ヘルパーステーションマミー",
  category: "高齢者福祉",
  address: "〒910-1117 福井県吉田郡永平寺町松岡神明3-98",
  lat: 36.0910,
  lng: 136.2897,
  phone: "0776-61-1676",
  description: "訪問介護サービスを行う高齢者福祉施設。"
},

{
  id: 18,
  name: "老人福祉センター永寿苑",
  category: "高齢者福祉",
  address: "〒910-1217 永平寺町飯島6-34",
  lat: 36.0908,
  lng: 136.2554,
  phone: "0776-63-3868",
  description: "高齢者の交流・福祉活動のための老人福祉センター。",
  url: "https://www.eiheijishakyo.jp/shakyo/index.php?pid=eijuen"
},
{
  id: 19,
  name: "永平寺町社会福祉協議会",
  category: "社会福祉協議会",
  address: "〒910-1313 福井県吉田郡永平寺町石上27-41",
  phone: "0776-64-3000",
  description: "地域福祉活動、ボランティア支援、介護・障害福祉サービス等を実施する社会福祉協議会。",
  url: "https://www.eiheijishakyo.jp/shakyo/",
  lat: 36.0608,
  lng: 136.3346
},

{
  id: 20,
  name: "永平寺町社会福祉協議会 小規模多機能型居宅介護事業所 ほっこり",
  category: "社会福祉協議会",
  address: "福井県吉田郡永平寺町飯島6-34",
  phone: "",
  description: "通い・訪問・宿泊を組み合わせた小規模多機能型居宅介護事業所。",
  url: "https://www.eiheijishakyo.jp/shakyo/",
  lat: 36.0908,
  lng: 136.2554
},

{
  id: 21,
  name: "永平寺社協デイサービス",
  category: "社会福祉協議会",
  address: "〒910-1217 福井県吉田郡永平寺町飯島6-34",
  phone: "0776-63-3010",
  description: "永平寺町社会福祉協議会が運営するデイサービスセンター。",
  url: "https://www.eiheijishakyo.jp/shakyo/",
  lat: 36.0908,
  lng: 136.2554
},

{
  id: 22,
  name: "就労継続支援スマイルメーカー",
  category: "障害者福祉",
  address: "〒910-1132 福井県吉田郡永平寺町松岡葵3丁目125-11",
  phone: "0776-63-6423",
  description: "就労継続支援事業所。就労訓練や一般就労への移行支援を実施。",
  url: "https://g-session.co.jp/",
  lat: 36.0906,
  lng: 136.3094
},

{
  id: 23,
  name: "はぁもにぃ永平寺",
  category: "障害者福祉",
  address: "〒910-1127 福井県吉田郡永平寺町松岡吉野堺18-5-1",
  phone: "0776-61-0258",
  description: "生活介護、放課後等デイサービス、児童発達支援、相談支援、短期入所などを提供。",
  url: "https://harmonyeiheiji.wixsite.com/harmony",
  lat: 36.0933,
  lng: 136.3004
},

{
  id: 24,
  name: "フレンズどれみ",
  category: "障害者福祉",
  address: "〒910-1117 福井県吉田郡永平寺町松岡神明1丁目128",
  phone: "0776-43-6582",
  description: "放課後等デイサービス。6歳以上18歳未満の児童を対象とした支援施設。",
  url: "https://www.asuwafukushikai.jp/facilities/f-doremi",
  lat: 36.0912,
  lng: 136.2926
},
{
  id: 25,
  name: "永平寺子育て支援センター（フレンドパーク）",
  category: "子育て支援",
  address: "永平寺町東古市10-5（永平寺町役場永平寺支所内）",
  lat: 36.1130,
  lng: 136.2850,
  phone: "0776-63-3113",
  hours: "月曜日〜金曜日 9:00〜11:30",
  service: "0歳から就学前までの子どもと保護者を対象に、遊び場の提供、情報交換、子育て相談を行う。",
  description: "未就園児と保護者向けの子育て支援施設。遊び・交流・育児相談に利用できる。",
  url: "https://www.town.eiheiji.lg.jp/600/602/p000139.html"
},

{
  id: 26,
  name: "松岡東幼児園",
  category: "子育て支援",
  address: "永平寺町松岡薬師1丁目63番地",
  lat: 36.0915,
  lng: 136.2947,
  phone: "0776-61-0346",
  hours: "7:00〜18:00／休園日：日曜・祝日・12月29日〜1月3日",
  service: "一時預かり事業、特定保育事業、ふれあい保育事業、地域交流事業、育児相談。",
  description: "0〜5歳児を対象とする幼児園。保育と地域交流、育児相談を行う。",
  url: "https://www.town.eiheiji.lg.jp/600/604/p000026.html"
},

{
  id: 27,
  name: "御陵幼児園",
  category: "子育て支援",
  address: "永平寺町松岡兼定島38-6",
  lat: 36.0960,
  lng: 136.3140,
  phone: "0776-61-2001",
  hours: "7:00〜19:00／休園日：日曜・祝日・12月29日〜1月3日",
  service: "産休明け保育、0歳児保育、延長保育、ふれあい保育、地域交流事業、世代間交流事業、育児相談。",
  description: "0〜5歳児を対象とする幼児園。延長保育や育児相談にも対応。",
  url: "https://www.town.eiheiji.lg.jp/600/604/p000092.html"
},

{
  id: 28,
  name: "上志比幼児園",
  category: "子育て支援",
  address: "永平寺町石上第26号26番地",
  lat: 36.0605,
  lng: 136.3350,
  phone: "0776-64-2145",
  hours: "7:00〜19:00／休園日：日曜・祝日・12月29日〜1月3日",
  service: "産休明け保育、0歳児保育、延長保育、ふれあい保育、地域交流事業、育児相談。",
  description: "上志比地区の幼児園。保育、延長保育、地域交流、育児相談を行う。",
  url: "https://www.town.eiheiji.lg.jp/600/604/p000028.html"
},

{
  id: 29,
  name: "永平寺町子育て支援課",
  category: "子育て支援",
  address: "永平寺町松岡春日1-4（永平寺町役場本庁1階）",
  lat: 36.0929,
  lng: 136.3006,
  phone: "0776-61-7250",
  hours: "平日 8:30〜17:15",
  service: "子育て支援センター、幼児園・幼稚園、児童手当など子育て関連行政サービスを担当。",
  description: "永平寺町の子育て行政窓口。保育施設、子育て支援、児童手当等の相談先。",
  url: "https://www.town.eiheiji.lg.jp/dept/3000/000014/index.html"
},
{
  id: 30,
  name: "一般社団法人ひとまち永平寺（Rantan・らんたん）",
  category: "障害者福祉",
  address: "〒910-1133 福井県吉田郡永平寺町松岡春日3丁目88",
  lat: 36.0919,
  lng: 136.3027,
  phone: "0776-63-6250",
  hours: "平日 9:00〜18:00",
  service: "障がい福祉サービス（計画相談支援、障害児相談支援、居宅介護、重度訪問介護）、地域交流、こどもの居場所づくり、まちづくり活動。",
  description: "地域福祉・障がい福祉・地域づくりを総合的に推進する一般社団法人。",
  url: "https://www.facebook.com/hitomachi.e/"
},
{
  id: 31,
  name: "松岡福祉総合センター翠荘（保健センター）",
  category: "社会福祉協議会",
  address: "〒910-1127 福井県吉田郡永平寺町松岡吉野堺15-44",
  lat: 36.0875,
  lng: 136.2976,
  phone: "0776-61-0111",
  hours: "8:30〜17:15（土・日・祝日、年末年始休館）",
  service: "健康相談、健康教育、健康診査、母子保健、予防接種、地域保健事業を実施。施設内には老人福祉センター、児童館、子育て支援センター等も設置。",
  description: "永平寺町の保健・福祉・子育て支援の総合拠点施設。",
  url: "https://www.town.eiheiji.lg.jp/600/602/p000019.html"
},
 {
  id: 32,
  name: "かさじぞうふれあい広場",
  category: "児童福祉",
  address: "永平寺町ふるさと学習館",
  lat: 36.0918,
  lng: 136.2995,
  phone: "",
  hours: "毎月第3土曜日 9:00～13:00",
  service: "子ども食堂、学習支援、こども宅食、紙芝居、ものづくり体験、ゲームイベント等を実施。",
  description: "地域の子どもや保護者が交流できる居場所づくりを目的とした活動。",
  url: "https://maps.app.goo.gl/nDZb4SZ5xRnpoGoz9"
},

{
  id: 33,
  name: "永平寺町 子育て支援課",
  category: "児童福祉",
  address: "〒910-1192 福井県吉田郡永平寺町松岡春日1-4",
  lat: 36.0929,
  lng: 136.3006,
  phone: "0776-61-7250",
  hours: "月・水・木・金 8:30～17:15 / 火 8:30～19:00",
  service: "子どもと子育て家庭への行政支援、児童手当、保育、子育て相談等。",
  description: "永平寺町の子育て支援行政窓口。",
  url: "https://maps.app.goo.gl/2PbCiPs7gGaGJcNu8"
},
{
  id: 34,
  name: "志比児童館",
  category: "児童福祉",
  address: "永平寺町志比地区",
  lat: 36.1142,
  lng: 136.2924,
  phone: "",
  hours: "月～金 13:00～18:00（土・日開催行事あり）",
  service: "18歳未満の児童を対象に遊び場の提供、各種児童活動を実施。",
  description: "地域の子どもたちが安心して遊び、交流できる児童館。",
  url: "https://maps.app.goo.gl/V7DidEmxKgucwJJBA"
},
{
  id: 35,
  name: "上志比児童館",
  category: "児童福祉",
  address: "やすらぎの郷内",
  lat: 36.0607,
  lng: 136.3349,
  phone: "",
  hours: "開館時間は施設に準ずる",
  service: "児童の遊び・交流・地域活動の場を提供。",
  description: "やすらぎの郷内に設置されている児童館。",
  url: "https://maps.app.goo.gl/DNhFvxrcMyEzYJkbA"
},
{
  id: 36,
  name: "小規模多機能型居宅介護事業所 ほっこり",
  category: "高齢者福祉",
  address: "〒910-1201 福井県吉田郡永平寺町鳴鹿山鹿22-39",
  lat: 36.0867,
  lng: 136.2795,
  phone: "0776-63-2233",
  hours: "現在休止中",
  service: "通い・訪問・宿泊を組み合わせた小規模多機能型居宅介護サービス。",
  description: "現在休止中。",
  url: "https://www.eiheijishakyo.jp/shakyo/index.php?pid=hokkori"
},
{
  id: 37,
  name: "上志比デイサービスセンター",
  category: "高齢者福祉",
  address: "〒910-1313 福井県吉田郡永平寺町石上27-27",
  lat: 36.0608,
  lng: 136.3346,
  phone: "0776-64-3294",
  hours: "月～金 9:00～16:30",
  service: "通所介護、機能訓練、レクリエーション、入浴・食事サービス。",
  description: "理学療法士・作業療法士による個別機能訓練を実施。",
  url: "https://www.eiheijishakyo.jp/shakyo/index.php?pid=kamishii"
},
{
  id: 38,
  name: "えいへいじ訪問介護ステーション",
  category: "高齢者福祉",
  address: "〒910-1217 福井県吉田郡永平寺町飯島6-34",
  lat: 36.0908,
  lng: 136.2554,
  phone: "0776-63-1119",
  hours: "平日 8:30～17:30",
  service: "身体介護、生活援助、訪問介護サービス。",
  description: "永平寺老人福祉センター永寿苑内。",
  url: "https://www.eiheijishakyo.jp/shakyo/"
},
{
  id: 39,
  name: "ヘルパーステーションマミー",
  category: "高齢者福祉",
  address: "〒910-1117 福井県吉田郡永平寺町松岡神明3-98",
  lat: 36.0910,
  lng: 136.2897,
  phone: "0776-61-1676",
  hours: "お問い合わせください",
  service: "訪問介護、生活援助、身体介護。",
  description: "地域の高齢者を対象とした訪問介護サービス。"
},
{
  id: 40,
  name: "ケア福井訪問介護センター",
  category: "高齢者福祉",
  address: "〒910-1118 福井県吉田郡永平寺町松岡薬師1-145",
  lat: 36.0914,
  lng: 136.2943,
  phone: "",
  hours: "お問い合わせください",
  service: "入浴・排せつ・食事介助などの身体介護、生活援助を提供し、自立した日常生活を支援。",
  description: "要介護者の能力に応じた訪問介護サービスを提供。"
},
{
  id: 41,
  name: "えいへいじ訪問入浴介護事業所",
  category: "高齢者福祉",
  address: "〒910-1217 福井県吉田郡永平寺町飯島6-34",
  lat: 36.0908,
  lng: 136.2554,
  phone: "",
  hours: "平日 8:30～17:30",
  service: "自宅での訪問入浴介護サービス。",
  description: "寝たきりや重度要介護者を対象とした訪問入浴サービス。",
  url: "https://www.eiheijishakyo.jp/shakyo/"
},
{
  id: 42,
  name: "WALLESS ACADEMY 永平寺",
  category: "児童福祉",
  address: "〒910-1133 福井県吉田郡永平寺町松岡春日三丁目89番2",
  lat: 36.0924,
  lng: 136.3018,
  phone: "0776-43-3411 / 0776-50-3623",
  hours: "火曜日～金曜日 10:30～19:30、土曜日 9:30～18:30（学校長期休暇期間含む）",
  service: "放課後等デイサービス、児童発達支援（サービス利用には「通所受給者証」が必要）",
  description: "マンツーマン特化型の放課後等デイサービス。児童一人ひとりの特性や発達段階に応じた個別支援を提供する。",
  url: "https://walless-academy.com/"
}];