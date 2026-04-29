// Taiwan standard Daqian (大千) Zhuyin keyboard: EN key → Zhuyin symbol
const EN_TO_ZHUYIN = {
  "1": "ㄅ",
  q: "ㄆ",
  a: "ㄇ",
  z: "ㄈ",
  "2": "ㄉ",
  w: "ㄊ",
  s: "ㄋ",
  x: "ㄌ",
  e: "ㄍ",
  d: "ㄎ",
  c: "ㄏ",
  r: "ㄐ",
  f: "ㄑ",
  v: "ㄒ",
  "5": "ㄓ",
  t: "ㄔ",
  g: "ㄕ",
  b: "ㄖ",
  y: "ㄗ",
  h: "ㄘ",
  n: "ㄙ",
  u: "ㄧ",
  j: "ㄨ",
  m: "ㄩ",
  "8": "ㄚ",
  i: "ㄛ",
  k: "ㄜ",
  ",": "ㄝ",
  "9": "ㄞ",
  o: "ㄟ",
  l: "ㄠ",
  ".": "ㄡ",
  "0": "ㄢ",
  p: "ㄣ",
  ";": "ㄤ",
  "/": "ㄥ",
  "-": "ㄦ",
  "6": "ˊ",
  "3": "ˇ",
  "4": "ˋ",
  "7": "˙"
};

// Reverse of EN_TO_ZHUYIN, built at load time
const ZHUYIN_TO_EN = Object.fromEntries(
  Object.entries(EN_TO_ZHUYIN).map(([key, symbol]) => [symbol, key])
);

// Approximate Pinyin per symbol — shown on keyboard keys when pinyin hints are enabled
const SYMBOL_TO_PINYIN_HINT = {
  "ㄅ": "b", "ㄆ": "p", "ㄇ": "m", "ㄈ": "f",
  "ㄉ": "d", "ㄊ": "t", "ㄋ": "n", "ㄌ": "l",
  "ㄍ": "g", "ㄎ": "k", "ㄏ": "h",
  "ㄐ": "j", "ㄑ": "q", "ㄒ": "x",
  "ㄓ": "zh", "ㄔ": "ch", "ㄕ": "sh", "ㄖ": "r",
  "ㄗ": "z", "ㄘ": "c", "ㄙ": "s",
  "ㄧ": "i", "ㄨ": "u", "ㄩ": "u:",
  "ㄚ": "a", "ㄛ": "o", "ㄜ": "e", "ㄝ": "e",
  "ㄞ": "ai", "ㄟ": "ei", "ㄠ": "ao", "ㄡ": "ou",
  "ㄢ": "an", "ㄣ": "en", "ㄤ": "ang", "ㄥ": "eng", "ㄦ": "er",
  "ˊ": "2", "ˇ": "3", "ˋ": "4", "˙": "5"
};

// QWERTY row order used to render the on-screen keyboard graphic
const KEYBOARD_ROWS = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-"],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"]
];

// Maximum hanzi length included in the drill pool (filters out long phrases in some modes)
const MAX_PRACTICE_HANZI = 5;

// Vocabulary drill items: each has traditional/simplified hanzi, Zhuyin, and Pinyin
const DRILL_SET = [
  { trad: "你", simp: "你", zhuyin: "ㄋㄧˇ", pinyin: "ni3" },
  { trad: "好", simp: "好", zhuyin: "ㄏㄠˇ", pinyin: "hao3" },
  { trad: "我", simp: "我", zhuyin: "ㄨㄛˇ", pinyin: "wo3" },
  { trad: "是", simp: "是", zhuyin: "ㄕˋ", pinyin: "shi4" },
  { trad: "的", simp: "的", zhuyin: "ㄉㄜ˙", pinyin: "de5" },
  { trad: "嗎", simp: "吗", zhuyin: "ㄇㄚ˙", pinyin: "ma5" },
  { trad: "學", simp: "学", zhuyin: "ㄒㄩㄝˊ", pinyin: "xue2" },
  { trad: "習", simp: "习", zhuyin: "ㄒㄧˊ", pinyin: "xi2" },
  { trad: "中", simp: "中", zhuyin: "ㄓㄨㄥ", pinyin: "zhong1" },
  { trad: "國", simp: "国", zhuyin: "ㄍㄨㄛˊ", pinyin: "guo2" },
  { trad: "臺", simp: "台", zhuyin: "ㄊㄞˊ", pinyin: "tai2" },
  { trad: "灣", simp: "湾", zhuyin: "ㄨㄢ", pinyin: "wan1" },
  { trad: "謝", simp: "谢", zhuyin: "ㄒㄧㄝˋ", pinyin: "xie4" },
  { trad: "請", simp: "请", zhuyin: "ㄑㄧㄥˇ", pinyin: "qing3" },
  { trad: "吃", simp: "吃", zhuyin: "ㄔ", pinyin: "chi1" },
  { trad: "喝", simp: "喝", zhuyin: "ㄏㄜ", pinyin: "he1" },
  { trad: "水", simp: "水", zhuyin: "ㄕㄨㄟˇ", pinyin: "shui3" },
  { trad: "日", simp: "日", zhuyin: "ㄖˋ", pinyin: "ri4" },
  { trad: "月", simp: "月", zhuyin: "ㄩㄝˋ", pinyin: "yue4" },
  { trad: "人", simp: "人", zhuyin: "ㄖㄣˊ", pinyin: "ren2" },
  { trad: "愛", simp: "爱", zhuyin: "ㄞˋ", pinyin: "ai4" },
  { trad: "書", simp: "书", zhuyin: "ㄕㄨ", pinyin: "shu1" },
  { trad: "你好", simp: "你好", zhuyin: "ㄋㄧˇ ㄏㄠˇ", pinyin: "ni3 hao3" },
  { trad: "謝謝", simp: "谢谢", zhuyin: "ㄒㄧㄝˋ ㄒㄧㄝˋ", pinyin: "xie4 xie4" },
  { trad: "中國", simp: "中国", zhuyin: "ㄓㄨㄥ ㄍㄨㄛˊ", pinyin: "zhong1 guo2" },
  { trad: "台灣", simp: "台湾", zhuyin: "ㄊㄞˊ ㄨㄢ", pinyin: "tai2 wan1" },
  { trad: "學習", simp: "学习", zhuyin: "ㄒㄩㄝˊ ㄒㄧˊ", pinyin: "xue2 xi2" },
  { trad: "對不起", simp: "对不起", zhuyin: "ㄉㄨㄟˋ ㄅㄨˋ ㄑㄧˇ", pinyin: "dui4 bu4 qi3" },
  { trad: "不知道", simp: "不知道", zhuyin: "ㄅㄨˋ ㄓ ㄉㄠˋ", pinyin: "bu4 zhi1 dao4" },
  { trad: "早安", simp: "早安", zhuyin: "ㄗㄠˇ ㄢ", pinyin: "zao3 an1" },
  { trad: "晚安", simp: "晚安", zhuyin: "ㄨㄢˇ ㄢ", pinyin: "wan3 an1" },

  { trad: "電腦", simp: "电脑", zhuyin: "ㄉㄧㄢˋ ㄋㄠˇ", pinyin: "dian4 nao3" },
  { trad: "手機", simp: "手机", zhuyin: "ㄕㄡˇ ㄐㄧ", pinyin: "shou3 ji1" },
  { trad: "學校", simp: "学校", zhuyin: "ㄒㄩㄝˊ ㄒㄧㄠˋ", pinyin: "xue2 xiao4" },
  { trad: "醫院", simp: "医院", zhuyin: "ㄧ ㄩㄢˋ", pinyin: "yi1 yuan4" },
  { trad: "圖書館", simp: "图书馆", zhuyin: "ㄊㄨˊ ㄕㄨ ㄍㄨㄢˇ", pinyin: "tu2 shu1 guan3" },
  { trad: "博物館", simp: "博物馆", zhuyin: "ㄅㄛˊ ㄨˋ ㄍㄨㄢˇ", pinyin: "bo2 wu4 guan3" },
  { trad: "便利商店", simp: "便利商店", zhuyin: "ㄅㄧㄢˋ ㄌㄧˋ ㄕㄤ ㄉㄧㄢˋ", pinyin: "bian4 li4 shang1 dian4" },
  { trad: "火車站", simp: "火车站", zhuyin: "ㄏㄨㄛˇ ㄔㄜ ㄓㄢˋ", pinyin: "huo3 che1 zhan4" },
  { trad: "計程車", simp: "计程车", zhuyin: "ㄐㄧˋ ㄔㄥˊ ㄔㄜ", pinyin: "ji4 cheng2 che1" },
  { trad: "公共汽車", simp: "公共汽车", zhuyin: "ㄍㄨㄥ ㄍㄨㄥˋ ㄑㄧˋ ㄔㄜ", pinyin: "gong1 gong4 qi4 che1" },
  { trad: "飛機場", simp: "飞机场", zhuyin: "ㄈㄟ ㄐㄧ ㄔㄤˇ", pinyin: "fei1 ji1 chang3" },
  { trad: "巧克力", simp: "巧克力", zhuyin: "ㄑㄧㄠˇ ㄎㄜˋ ㄌㄧˋ", pinyin: "qiao3 ke4 li4" },
  { trad: "冰淇淋", simp: "冰淇淋", zhuyin: "ㄅㄧㄥ ㄑㄧˊ ㄌㄧㄣˊ", pinyin: "bing1 qi2 lin2" },
  { trad: "國際化", simp: "国际化", zhuyin: "ㄍㄨㄛˊ ㄐㄧˋ ㄏㄨㄚˋ", pinyin: "guo2 ji4 hua4" },
  { trad: "軟體工程", simp: "软件工程", zhuyin: "ㄖㄨㄢˇ ㄊㄧˇ ㄍㄨㄥ ㄔㄥˊ", pinyin: "ruan3 ti3 gong1 cheng2" },
  { trad: "產品設計", simp: "产品设计", zhuyin: "ㄔㄢˇ ㄆㄧㄣˇ ㄕㄜˋ ㄐㄧˋ", pinyin: "chan3 pin3 she4 ji4" },
  { trad: "資料分析", simp: "资料分析", zhuyin: "ㄗ ㄌㄧㄠˋ ㄈㄣ ㄒㄧ", pinyin: "zi1 liao4 fen1 xi1" },
  { trad: "溝通能力", simp: "沟通能力", zhuyin: "ㄍㄡ ㄊㄨㄥ ㄋㄥˊ ㄌㄧˋ", pinyin: "gou1 tong1 neng2 li4" },
  { trad: "經驗分享", simp: "经验分享", zhuyin: "ㄐㄧㄥ ㄧㄢˋ ㄈㄣ ㄒㄧㄤˇ", pinyin: "jing1 yan4 fen1 xiang3" },
  { trad: "文化交流", simp: "文化交流", zhuyin: "ㄨㄣˊ ㄏㄨㄚˋ ㄐㄧㄠ ㄌㄧㄡˊ", pinyin: "wen2 hua4 jiao1 liu2" },

  { trad: "今天我很忙", simp: "今天我很忙", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ ㄨㄛˇ ㄏㄣˇ ㄇㄤˊ", pinyin: "jin1 tian1 wo3 hen3 mang2" },
  { trad: "明天一起吃飯", simp: "明天一起吃饭", zhuyin: "ㄇㄧㄥˊ ㄊㄧㄢ ㄧˋ ㄑㄧˇ ㄔ ㄈㄢˋ", pinyin: "ming2 tian1 yi4 qi3 chi1 fan4" },
  { trad: "你想喝咖啡嗎", simp: "你想喝咖啡吗", zhuyin: "ㄋㄧˇ ㄒㄧㄤˇ ㄏㄜ ㄎㄚ ㄈㄟ ㄇㄚ˙", pinyin: "ni3 xiang3 he1 ka1 fei1 ma5" },
  { trad: "我正在學中文", simp: "我正在学中文", zhuyin: "ㄨㄛˇ ㄓㄥˋ ㄗㄞˋ ㄒㄩㄝˊ ㄓㄨㄥ ㄨㄣˊ", pinyin: "wo3 zheng4 zai4 xue2 zhong1 wen2" },
  { trad: "這個問題很難", simp: "这个问题很难", zhuyin: "ㄓㄜˋ ㄍㄜ˙ ㄨㄣˋ ㄊㄧˊ ㄏㄣˇ ㄋㄢˊ", pinyin: "zhe4 ge5 wen4 ti2 hen3 nan2" },
  { trad: "今天天氣很好", simp: "今天天气很好", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ ㄊㄧㄢ ㄑㄧˋ ㄏㄣˇ ㄏㄠˇ", pinyin: "jin1 tian1 tian1 qi4 hen3 hao3" },
  { trad: "下午三點見面", simp: "下午三点见面", zhuyin: "ㄒㄧㄚˋ ㄨˇ ㄙㄢ ㄉㄧㄢˇ ㄐㄧㄢˋ ㄇㄧㄢˋ", pinyin: "xia4 wu3 san1 dian3 jian4 mian4" },
  { trad: "請慢慢說一次", simp: "请慢慢说一次", zhuyin: "ㄑㄧㄥˇ ㄇㄢˋ ㄇㄢˋ ㄕㄨㄛ ㄧˊ ㄘˋ", pinyin: "qing3 man4 man4 shuo1 yi2 ci4" },
  { trad: "這家餐廳很好吃", simp: "这家餐厅很好吃", zhuyin: "ㄓㄜˋ ㄐㄧㄚ ㄘㄢ ㄊㄧㄥ ㄏㄣˇ ㄏㄠˇ ㄔ", pinyin: "zhe4 jia1 can1 ting1 hen3 hao3 chi1" },
  { trad: "你的發音很清楚", simp: "你的发音很清楚", zhuyin: "ㄋㄧˇ ㄉㄜ˙ ㄈㄚ ㄧㄣ ㄏㄣˇ ㄑㄧㄥ ㄔㄨˇ", pinyin: "ni3 de5 fa1 yin1 hen3 qing1 chu3" },
  { trad: "我想去圖書館", simp: "我想去图书馆", zhuyin: "ㄨㄛˇ ㄒㄧㄤˇ ㄑㄩˋ ㄊㄨˊ ㄕㄨ ㄍㄨㄢˇ", pinyin: "wo3 xiang3 qu4 tu2 shu1 guan3" },
  { trad: "他每天都跑步", simp: "他每天都跑步", zhuyin: "ㄊㄚ ㄇㄟˇ ㄊㄧㄢ ㄉㄡ ㄆㄠˇ ㄅㄨˋ", pinyin: "ta1 mei3 tian1 dou1 pao3 bu4" },
  { trad: "這本書很有趣", simp: "这本书很有趣", zhuyin: "ㄓㄜˋ ㄅㄣˇ ㄕㄨ ㄏㄣˇ ㄧㄡˇ ㄑㄩˋ", pinyin: "zhe4 ben3 shu1 hen3 you3 qu4" },
  { trad: "週末去旅行吧", simp: "周末去旅行吧", zhuyin: "ㄓㄡ ㄇㄛˋ ㄑㄩˋ ㄌㄩˇ ㄒㄧㄥˊ ㄅㄚ˙", pinyin: "zhou1 mo4 qu4 lv3 xing2 ba5" },
  { trad: "請你再說一遍", simp: "请你再说一遍", zhuyin: "ㄑㄧㄥˇ ㄋㄧˇ ㄗㄞˋ ㄕㄨㄛ ㄧˊ ㄅㄧㄢˋ", pinyin: "qing3 ni3 zai4 shuo1 yi2 bian4" },
  { trad: "這個字怎麼念", simp: "这个字怎么念", zhuyin: "ㄓㄜˋ ㄍㄜ˙ ㄗˋ ㄗㄣˇ ㄇㄜ˙ ㄋㄧㄢˋ", pinyin: "zhe4 ge5 zi4 zen3 me5 nian4" },
  { trad: "我還沒吃早餐", simp: "我还没吃早餐", zhuyin: "ㄨㄛˇ ㄏㄞˊ ㄇㄟˊ ㄔ ㄗㄠˇ ㄘㄢ", pinyin: "wo3 hai2 mei2 chi1 zao3 can1" },
  { trad: "請問洗手間在哪", simp: "请问洗手间在哪", zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ ㄒㄧˇ ㄕㄡˇ ㄐㄧㄢ ㄗㄞˋ ㄋㄚˇ", pinyin: "qing3 wen4 xi3 shou3 jian1 zai4 na3" },
  { trad: "今天晚上有空嗎", simp: "今天晚上有空吗", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ ㄨㄢˇ ㄕㄤˋ ㄧㄡˇ ㄎㄨㄥˋ ㄇㄚ˙", pinyin: "jin1 tian1 wan3 shang4 you3 kong4 ma5" },
  { trad: "這道題有點難", simp: "这道题有点难", zhuyin: "ㄓㄜˋ ㄉㄠˋ ㄊㄧˊ ㄧㄡˇ ㄉㄧㄢˇ ㄋㄢˊ", pinyin: "zhe4 dao4 ti2 you3 dian3 nan2" },
  { trad: "我在捷運站等你", simp: "我在捷运站等你", zhuyin: "ㄨㄛˇ ㄗㄞˋ ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ ㄉㄥˇ ㄋㄧˇ", pinyin: "wo3 zai4 jie2 yun4 zhan4 deng3 ni3" },
  { trad: "今天工作很順利", simp: "今天工作很顺利", zhuyin: "ㄐㄧㄣ ㄊㄧㄢ ㄍㄨㄥ ㄗㄨㄛˋ ㄏㄣˇ ㄕㄨㄣˋ ㄌㄧˋ", pinyin: "jin1 tian1 gong1 zuo4 hen3 shun4 li4" },
  { trad: "他正在開會中", simp: "他正在开会中", zhuyin: "ㄊㄚ ㄓㄥˋ ㄗㄞˋ ㄎㄞ ㄏㄨㄟˋ ㄓㄨㄥ", pinyin: "ta1 zheng4 zai4 kai1 hui4 zhong1" },
  { trad: "我需要一點時間", simp: "我需要一点时间", zhuyin: "ㄨㄛˇ ㄒㄩ ㄧㄠˋ ㄧˋ ㄉㄧㄢˇ ㄕˊ ㄐㄧㄢ", pinyin: "wo3 xu1 yao4 yi4 dian3 shi2 jian1" },
  { trad: "我今天想練習打字速度", simp: "我今天想练习打字速度", zhuyin: "ㄨㄛˇ ㄐㄧㄣ ㄊㄧㄢ ㄒㄧㄤˇ ㄌㄧㄢˋ ㄒㄧˊ ㄉㄚˇ ㄗˋ ㄙㄨˋ ㄉㄨˋ", pinyin: "wo3 jin1 tian1 xiang3 lian4 xi2 da3 zi4 su4 du4" },
  { trad: "請幫我安排明天的會議", simp: "请帮我安排明天的会议", zhuyin: "ㄑㄧㄥˇ ㄅㄤ ㄨㄛˇ ㄢ ㄆㄞˊ ㄇㄧㄥˊ ㄊㄧㄢ ㄉㄜ˙ ㄏㄨㄟˋ ㄧˋ", pinyin: "qing3 bang1 wo3 an1 pai2 ming2 tian1 de5 hui4 yi4" },
  { trad: "我每天都用手機學中文", simp: "我每天都用手机学中文", zhuyin: "ㄨㄛˇ ㄇㄟˇ ㄊㄧㄢ ㄉㄡ ㄩㄥˋ ㄕㄡˇ ㄐㄧ ㄒㄩㄝˊ ㄓㄨㄥ ㄨㄣˊ", pinyin: "wo3 mei3 tian1 dou1 yong4 shou3 ji1 xue2 zhong1 wen2" },
  { trad: "如果你有空請回訊息", simp: "如果你有空请回讯息", zhuyin: "ㄖㄨˊ ㄍㄨㄛˇ ㄋㄧˇ ㄧㄡˇ ㄎㄨㄥˋ ㄑㄧㄥˇ ㄏㄨㄟˊ ㄒㄩㄣˋ ㄒㄧˊ", pinyin: "ru2 guo3 ni3 you3 kong4 qing3 hui2 xun4 xi2" },
  { trad: "這個功能真的很實用", simp: "这个功能真的很实用", zhuyin: "ㄓㄜˋ ㄍㄜ˙ ㄍㄨㄥ ㄋㄥˊ ㄓㄣ ㄉㄜ˙ ㄏㄣˇ ㄕˊ ㄩㄥˋ", pinyin: "zhe4 ge5 gong1 neng2 zhen1 de5 hen3 shi2 yong4" },
  { trad: "我們下次再一起練習", simp: "我们下次再一起练习", zhuyin: "ㄨㄛˇ ㄇㄣ˙ ㄒㄧㄚˋ ㄘˋ ㄗㄞˋ ㄧˋ ㄑㄧˇ ㄌㄧㄢˋ ㄒㄧˊ", pinyin: "wo3 men5 xia4 ci4 zai4 yi4 qi3 lian4 xi2" }
];

// Phoneme categories — used for symbol color-coding and syllable-order validation
const INITIALS = [
  "ㄅ", "ㄆ", "ㄇ", "ㄈ", "ㄉ", "ㄊ", "ㄋ", "ㄌ", "ㄍ", "ㄎ", "ㄏ",
  "ㄐ", "ㄑ", "ㄒ", "ㄓ", "ㄔ", "ㄕ", "ㄖ", "ㄗ", "ㄘ", "ㄙ"
];
const INITIAL_SET = new Set(INITIALS);
const MEDIALS = new Set(["ㄧ", "ㄨ", "ㄩ"]);
const toneMarks = new Set(["ˊ", "ˇ", "ˋ", "˙"]);

// DOM references cached once at startup
const ui = {
  appRoot: document.getElementById("appRoot"),
  inputModeLabel: document.getElementById("inputModeLabel"),
  targetInline: document.querySelector(".target-inline"),
  targetTitle: document.getElementById("targetTitle"),
  targetChars: document.querySelector(".target-inline .chars"),
  tradChar: document.getElementById("tradChar"),
  simpChar: document.getElementById("simpChar"),
  pinyinLabel: document.getElementById("pinyinLabel"),
  pinyinHint: document.getElementById("pinyinHint"),
  typedZhuyin: document.getElementById("typedZhuyin"),
  typedKeys: document.getElementById("typedKeys"),
  expectedRow: document.getElementById("expectedRow"),
  expectedZhuyin: document.getElementById("expectedZhuyin"),
  feedback: document.getElementById("feedback"),
  tip: document.getElementById("tip"),
  nextBtn: document.getElementById("nextBtn"),
  clearBtn: document.getElementById("clearBtn"),
  toneMode: document.getElementById("toneMode"),
  toneToggleText: document.getElementById("toneToggleText"),
  hanziOverlay: document.getElementById("hanziOverlay"),
  overlayTrad: document.getElementById("overlayTrad"),
  overlaySimp: document.getElementById("overlaySimp"),
  correctCount: document.getElementById("correctCount"),
  totalCount: document.getElementById("totalCount"),
  accuracy: document.getElementById("accuracy"),
  accuracyPie: document.getElementById("accuracyPie"),
  streakCount: document.getElementById("streakCount"),
  streakFlame: document.getElementById("streakFlame"),
  typeLegend: document.querySelector(".type-legend"),
  mapCard: document.querySelector(".map-card"),
  keymapGraphic: document.getElementById("keymapGraphic"),
  pinyinHintToggle: document.getElementById("pinyinHintToggle"),
  keyScopeSwitch: document.getElementById("keyScopeSwitch"),
  keyScopeInputs: document.querySelectorAll('input[name="keyScope"]'),
  promptModeInputs: document.querySelectorAll('input[name="promptMode"]'),
  modeInputs: document.querySelectorAll('input[name="mode"]')
};

// Session state
let current = null;
let typedSymbols = "";
let typedKeys = "";
let correct = 0;
let total = 0;
let streak = 0;
let attemptLocked = false;
let promptScored = false;
let mode = "training";
let promptMode = "char";
let keyScope = "single";
let skipHintArmed = false;
let forceShowExpected = false;
let fitRaf = 0;
let overlayHideTimer = 0;

function stripTone(zhuyin) {
  return [...zhuyin].filter((ch) => !toneMarks.has(ch)).join("");
}

function stripPinyinTone(pinyin) {
  return pinyin.replace(/[1-5]/g, "");
}

function isReversePinyinMode() {
  return promptMode === "zhuyinToPinyin";
}

function isZhuyinToKeysMode() {
  return promptMode === "zhuyinToKeys";
}

// Returns the subset of DRILL_SET for the active prompt mode and key scope.
// Key-prompt modes can restrict to single characters or multi-character words.
function drillPoolForCurrentMode() {
  const limitedSet = DRILL_SET.filter((item) => [...item.trad].length <= MAX_PRACTICE_HANZI);
  const sourceSet = limitedSet.length > 0 ? limitedSet : DRILL_SET;
  const useScopedPool = isZhuyinToKeysMode() || isReversePinyinMode();
  if (!useScopedPool) {
    return sourceSet;
  }

  if (keyScope === "single") {
    const singleChars = sourceSet.filter((item) => [...item.trad].length === 1 && !item.zhuyin.includes(" "));
    if (singleChars.length > 0) {
      return singleChars;
    }
    const singleSyllableFallback = sourceSet.filter((item) => !item.zhuyin.includes(" "));
    if (singleSyllableFallback.length > 0) {
      return singleSyllableFallback;
    }
    return sourceSet;
  }

  const words = sourceSet.filter((item) => [...item.trad].length > 1 || item.zhuyin.includes(" "));
  return words.length > 0 ? words : sourceSet;
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function symbolClass(symbol) {
  if (symbol === " ") {
    return "z-sep";
  }
  if (toneMarks.has(symbol)) {
    return "z-tone";
  }
  if (INITIAL_SET.has(symbol)) {
    return "z-initial";
  }
  if (MEDIALS.has(symbol)) {
    return "z-middle";
  }
  return "z-terminal";
}

function classToLabel(symbolType) {
  if (symbolType === "z-initial") {
    return "initial";
  }
  if (symbolType === "z-middle") {
    return "middle";
  }
  if (symbolType === "z-terminal") {
    return "terminal";
  }
  if (symbolType === "z-sep") {
    return "separator";
  }
  return "tone";
}

function zhuyinToHtml(text, extraClass = "") {
  if (!text) {
    return "";
  }
  return [...text]
    .map((ch) => {
      const extra = extraClass ? ` ${extraClass}` : "";
      if (ch === " ") {
        return `<span class="zhuyin-symbol z-sep${extra}" aria-label="syllable gap">&nbsp;</span>`;
      }
      return `<span class="zhuyin-symbol ${symbolClass(ch)}${extra}">${ch}</span>`;
    })
    .join("");
}

function renderZhuyin(el, text) {
  const html = zhuyinToHtml(text);
  el.innerHTML = html || "&nbsp;";
}

function renderKeymapGraphic() {
  const rowsHtml = KEYBOARD_ROWS.map((row, rowIndex) => {
    const rowClass = `keymap-row row-${rowIndex + 1}`;
    const keysHtml = row
      .map((enKey) => {
        const zh = EN_TO_ZHUYIN[enKey] || "";
        const py = zh ? (SYMBOL_TO_PINYIN_HINT[zh] || "") : "";
        const zhClass = zh ? symbolClass(zh) : "";
        const keyRoleClass = zh ? `kkey-role-${zhClass.replace("z-", "")}` : "";
        const emptyClass = zh ? "" : " kkey-empty";
        return `<div class="kkey ${keyRoleClass}${emptyClass}" data-key="${enKey}"><span class="kkey-en">${enKey}</span><span class="kkey-zh ${zhClass}">${zh || ""}</span><span class="kkey-py">${py}</span></div>`;
      })
      .join("");
    return `<div class="${rowClass}">${keysHtml}</div>`;
  }).join("");

  const controlRow = `<div class="keymap-row row-controls"><div class="kkey kkey-space kkey-role-sep" data-key="space"><span class="kkey-en">Space</span></div><div class="kkey kkey-control kkey-role-sep" data-key="backspace"><span class="kkey-en">Backspace</span></div></div>`;
  ui.keymapGraphic.innerHTML = rowsHtml + controlRow;
  syncPinyinKeyboardHints();
}

function expectedTarget() {
  if (!current) {
    return "";
  }
  if (isZhuyinToKeysMode()) {
    return ui.toneMode.checked ? current.zhuyin : stripTone(current.zhuyin);
  }
  if (isReversePinyinMode()) {
    return ui.toneMode.checked ? current.pinyin : stripPinyinTone(current.pinyin);
  }
  return ui.toneMode.checked ? current.zhuyin : stripTone(current.zhuyin);
}

function isZhuyinTypeSolved() {
  return isZhuyinToKeysMode() && attemptLocked && typedSymbols === expectedTarget();
}

function hideHanziOverlay() {
  if (!ui.hanziOverlay) {
    return;
  }
  if (overlayHideTimer) {
    clearTimeout(overlayHideTimer);
    overlayHideTimer = 0;
  }
  ui.hanziOverlay.classList.remove("show");
}

function showHanziOverlay() {
  if (!isZhuyinToKeysMode() || !current) {
    return;
  }
  if (!ui.hanziOverlay || !ui.overlayTrad || !ui.overlaySimp) {
    return;
  }

  ui.overlayTrad.textContent = current.trad;
  ui.overlaySimp.textContent = current.simp;
  ui.hanziOverlay.classList.remove("show");
  ui.hanziOverlay.offsetWidth;
  ui.hanziOverlay.classList.add("show");

  if (overlayHideTimer) {
    clearTimeout(overlayHideTimer);
  }
  overlayHideTimer = setTimeout(() => {
    ui.hanziOverlay.classList.remove("show");
    overlayHideTimer = 0;
  }, 1850);
}

function renderPromptHint() {
  if (!current) {
    ui.pinyinHint.innerHTML = "&nbsp;";
    return;
  }

  if (isReversePinyinMode()) {
    const promptZhuyin = ui.toneMode.checked ? current.zhuyin : stripTone(current.zhuyin);
    renderZhuyin(ui.pinyinHint, promptZhuyin);
    return;
  }

  if (isZhuyinToKeysMode()) {
    if (isZhuyinTypeSolved()) {
      ui.pinyinHint.textContent = current.pinyin;
    } else {
      const promptZhuyin = ui.toneMode.checked ? current.zhuyin : stripTone(current.zhuyin);
      renderZhuyin(ui.pinyinHint, promptZhuyin);
    }
    return;
  }

  ui.pinyinHint.textContent = current.pinyin;
}

function refreshPromptHintState() {
  applyPromptMode();
  renderPromptHint();
}

function renderExpected() {
  const target = expectedTarget();
  if (isReversePinyinMode()) {
    ui.expectedZhuyin.innerHTML = target
      ? `<span class="pinyin-expected">${escapeHtml(target)}</span>`
      : "&nbsp;";
    return;
  }
  renderZhuyin(ui.expectedZhuyin, target);
}

function setTip(message, level = "") {
  ui.tip.textContent = message || "";
  ui.tip.classList.remove("warn", "good");
  if (level) {
    ui.tip.classList.add(level);
  }
}

// Scales the app to fit the viewport on large screens.
// Uses CSS zoom when available (Chrome/Edge); falls back to transform: scale for others.
function fitAppToViewport() {
  const app = ui.appRoot;
  if (!app) {
    return;
  }

  app.style.zoom = "1";
  app.style.transform = "none";

  // On phones/tablets, prefer true full-width layout over global downscaling.
  if (window.innerWidth <= 900) {
    return;
  }

  const viewportW = window.innerWidth;
  const viewportH = window.innerHeight;
  const rect = app.getBoundingClientRect();
  const scale = Math.min(1, (viewportW - 8) / rect.width, (viewportH - 8) / rect.height);

  if ("zoom" in app.style) {
    app.style.zoom = String(scale);
  } else {
    app.style.transform = `scale(${scale})`;
  }
}

function requestViewportFit() {
  if (fitRaf) {
    cancelAnimationFrame(fitRaf);
  }
  fitRaf = requestAnimationFrame(() => {
    fitRaf = 0;
    fitAppToViewport();
  });
}

function updateExpectedVisibility() {
  const target = expectedTarget();
  const revealByCompletion = typedSymbols.length >= target.length && target.length > 0;
  const revealByHint = forceShowExpected && target.length > 0;
  const reveal = revealByCompletion || revealByHint;
  ui.expectedRow.classList.toggle("expectation-hidden", !reveal);
}

function attemptAdvancePrompt() {
  const target = expectedTarget();
  const isCorrect = typedSymbols === target;

  if (isCorrect) {
    pickNext();
    return;
  }

  if (!skipHintArmed) {
    skipHintArmed = true;
    forceShowExpected = true;
    renderTyped();
    setFeedback("Not complete yet. Hint shown below.", "bad");
    if (isReversePinyinMode()) {
      setTip("Type the expected pinyin shown, or press Enter/Next again to skip.", "warn");
    } else if (isZhuyinToKeysMode()) {
      setTip("Type the expected Zhuyin shown, or press Enter/Next again to skip.", "warn");
    } else {
      setTip("Type the expected Zhuyin shown, or press Enter/Next again to skip.", "warn");
    }
    return;
  }

  pickNext();
}

function clearTrainingKeyHints() {
  ui.keymapGraphic
    .querySelectorAll(".kkey-next")
    .forEach((el) => el.classList.remove("kkey-next"));
}

// Returns the next symbol the user hasn't matched yet, used to highlight
// the corresponding key on the keyboard graphic in training mode.
function nextExpectedSymbolForHint() {
  const target = expectedTarget();
  const typedArr = [...typedSymbols];
  const targetArr = [...target];
  const sharedLength = Math.min(typedArr.length, targetArr.length);

  for (let i = 0; i < sharedLength; i += 1) {
    if (typedArr[i] !== targetArr[i]) {
      return targetArr[i] || "";
    }
  }

  return targetArr[typedArr.length] || "";
}

function hintKeyForSymbol(symbol) {
  if (symbol === " ") {
    return "space";
  }
  return ZHUYIN_TO_EN[symbol] || "";
}

function updateTrainingKeyHint() {
  clearTrainingKeyHints();

  if (isReversePinyinMode()) {
    return;
  }

  if (mode !== "training") {
    return;
  }

  const symbol = nextExpectedSymbolForHint();
  const key = hintKeyForSymbol(symbol);
  if (!key) {
    return;
  }

  const keyEl = ui.keymapGraphic.querySelector(`[data-key="${key}"]`);
  if (keyEl) {
    keyEl.classList.add("kkey-next");
  }
}

function syncPinyinKeyboardHints() {
  ui.keymapGraphic.classList.toggle("show-pinyin", ui.pinyinHintToggle.checked);
}

function applyPromptMode() {
  const isPinyinPrompt = promptMode === "pinyin";
  const isZhuyinToPinyinPrompt = promptMode === "zhuyinToPinyin";
  const isZhuyinToKeysPrompt = promptMode === "zhuyinToKeys";
  const isZhuyinPrompt = isZhuyinToPinyinPrompt || isZhuyinToKeysPrompt;
  const showScopedPromptSwitch = isZhuyinToPinyinPrompt || isZhuyinToKeysPrompt;
  const zhuyinTypeSolved = isZhuyinToKeysPrompt && isZhuyinTypeSolved();
  const hideChars = promptMode !== "char";

  if (ui.targetInline) {
    ui.targetInline.classList.toggle("pinyin-mode", isPinyinPrompt);
    ui.targetInline.classList.toggle("reverse-prompt-mode", isZhuyinPrompt);
  }
  if (ui.targetChars) {
    ui.targetChars.classList.toggle("hidden-by-mode", hideChars);
  }
  if (ui.inputModeLabel) {
    if (isZhuyinToPinyinPrompt) {
      ui.inputModeLabel.textContent = "Type Pinyin (using EN keys)";
    } else if (isZhuyinToKeysPrompt) {
      ui.inputModeLabel.textContent = "Type Zhuyin (using EN keys)";
    } else {
      ui.inputModeLabel.textContent = "Type Zhuyin (using EN keys)";
    }
  }
  if (ui.targetTitle) {
    if (promptMode === "char") {
      ui.targetTitle.textContent = "Target Character / Word";
    } else if (isPinyinPrompt) {
      ui.targetTitle.textContent = "Target Pinyin";
    } else {
      ui.targetTitle.textContent = "Target Zhuyin";
    }
  }
  if (ui.pinyinLabel) {
    if (promptMode === "char") {
      ui.pinyinLabel.textContent = "Pinyin";
    } else if (isPinyinPrompt) {
      ui.pinyinLabel.textContent = "Target Pinyin";
    } else if (isZhuyinToKeysPrompt) {
      ui.pinyinLabel.textContent = zhuyinTypeSolved ? "Pinyin" : "Target Zhuyin";
    } else {
      ui.pinyinLabel.textContent = "Target Zhuyin";
    }
  }
  if (ui.toneToggleText) {
    if (isZhuyinToPinyinPrompt) {
      ui.toneToggleText.textContent = "Require tone numbers";
    } else if (isZhuyinToKeysPrompt) {
      ui.toneToggleText.textContent = "Require tone marks";
    } else {
      ui.toneToggleText.textContent = "Require tone marks";
    }
  }
  if (ui.typeLegend) {
    ui.typeLegend.classList.toggle("hidden-by-mode", isZhuyinPrompt);
  }
  if (ui.mapCard) {
    ui.mapCard.classList.toggle("hidden-by-mode", isZhuyinToPinyinPrompt);
  }
  if (ui.keyScopeSwitch) {
    ui.keyScopeSwitch.classList.toggle("hidden-by-mode", !showScopedPromptSwitch);
  }
  ui.pinyinHint.classList.toggle("pinyin-prompt", isPinyinPrompt);
  ui.pinyinHint.classList.toggle("zhuyin-prompt", isZhuyinToPinyinPrompt || (isZhuyinToKeysPrompt && !zhuyinTypeSolved));
}

// Generates a diagnostic tip explaining which syllable-structure rule was violated
// (wrong initial/medial/terminal/tone order, extra space, extra symbol, etc.).
function orderTipForMismatch(typed, target) {
  const typedArr = [...typed];
  const targetArr = [...target];

  let mismatchIndex = 0;
  while (
    mismatchIndex < typedArr.length &&
    mismatchIndex < targetArr.length &&
    typedArr[mismatchIndex] === targetArr[mismatchIndex]
  ) {
    mismatchIndex += 1;
  }

  if (typed.startsWith(target) && typed.length > target.length) {
    const extra = typedArr[targetArr.length];
    if (extra === " ") {
      return "Extra space at the end. Remove it or press Next.";
    }
    const extraType = classToLabel(symbolClass(extra));
    if (extraType === "initial") {
      return `You typed an initial last (${extra}). Initials belong at the front of each syllable.`;
    }
    if (extraType === "middle") {
      return `You typed a middle after finishing the syllable (${extra}). Middles should come before terminals.`;
    }
    if (extraType === "terminal") {
      return `You already finished this syllable; terminal ${extra} is extra.`;
    }
    return "Tone marks should only appear once at the end of a syllable.";
  }

  const typedSymbol = typedArr[mismatchIndex];
  const expectedSymbol = targetArr[mismatchIndex];

  if (typedSymbol === " " && expectedSymbol !== " ") {
    return "Space was typed too early. Finish this syllable first, then press Space.";
  }

  if (expectedSymbol === " " && typedSymbol !== " ") {
    return "Missing syllable separator. Press Space before the next syllable.";
  }

  const typedType = classToLabel(symbolClass(typedSymbol));
  const expectedType = classToLabel(symbolClass(expectedSymbol));
  const atSyllableStart = mismatchIndex === 0 || targetArr[mismatchIndex - 1] === " ";

  if (atSyllableStart && typedType === "terminal" && expectedType !== "terminal") {
    return `You typed a terminal first (${typedSymbol}), but this syllable starts with ${expectedType}.`;
  }

  if (atSyllableStart && typedType === "middle" && expectedType === "initial") {
    return `You typed a middle first (${typedSymbol}); this syllable needs an initial first.`;
  }

  if (typedType === "initial" && !atSyllableStart) {
    return `You typed an initial too late (${typedSymbol}). Initials only go at the start of each syllable.`;
  }

  if (typedType === "middle" && expectedType === "terminal") {
    return `You typed a middle where a terminal is expected (${typedSymbol} vs ${expectedSymbol}). Middles come before terminals.`;
  }

  if (typedType === "terminal" && expectedType === "middle") {
    return `You typed a terminal too early (${typedSymbol}). This spot needs a middle first (${expectedSymbol}).`;
  }

  if (typedType === "tone" && expectedType !== "tone") {
    return `Tone mark was typed too early (${typedSymbol}). Tone should be last in each syllable.`;
  }

  if (expectedType === "tone" && typedType !== "tone") {
    return `This slot expects a tone mark (${expectedSymbol}) at the end of the syllable.`;
  }

  return `You typed ${typedSymbol} (${typedType}) where ${expectedSymbol} (${expectedType}) is expected.`;
}

function pinyinTipForMismatch(typed, target) {
  const typedArr = [...typed];
  const targetArr = [...target];

  let mismatchIndex = 0;
  while (
    mismatchIndex < typedArr.length &&
    mismatchIndex < targetArr.length &&
    typedArr[mismatchIndex] === targetArr[mismatchIndex]
  ) {
    mismatchIndex += 1;
  }

  if (typed.startsWith(target) && typed.length > target.length) {
    return "Extra characters at the end. Backspace, Clear, or Next.";
  }

  const typedChar = typedArr[mismatchIndex];
  const expectedChar = targetArr[mismatchIndex];

  if (typedChar === " " && expectedChar !== " ") {
    return "Space is too early. Finish this syllable first.";
  }

  if (expectedChar === " " && typedChar !== " ") {
    return "Missing syllable separator. Add a space before the next syllable.";
  }

  if (/[1-5]/.test(typedChar || "") && !/[1-5]/.test(expectedChar || "")) {
    return `Tone number is misplaced (${typedChar}). Put it at the end of that syllable.`;
  }

  if (!/[1-5]/.test(typedChar || "") && /[1-5]/.test(expectedChar || "")) {
    return `Tone number expected here (${expectedChar}).`;
  }

  return `Mismatch at position ${mismatchIndex + 1}: expected "${expectedChar || "end"}".`;
}


function pickNext() {
  const drillPool = drillPoolForCurrentMode();
  const idx = Math.floor(Math.random() * drillPool.length);
  current = drillPool[idx];
  typedSymbols = "";
  typedKeys = "";
  attemptLocked = false;
  promptScored = false;
  skipHintArmed = false;
  forceShowExpected = false;
  hideHanziOverlay();
  ui.tradChar.textContent = current.trad;
  ui.simpChar.textContent = current.simp;
  refreshPromptHintState();
  renderExpected();
  renderTyped();
  setFeedback("", "");
  setTip("");
  updateTrainingKeyHint();
  updateExpectedVisibility();
  requestViewportFit();
}

function setFeedback(message, level) {
  ui.feedback.textContent = message;
  ui.feedback.classList.remove("ok", "bad");
  if (level) {
    ui.feedback.classList.add(level);
  }
}

function renderTyped() {
  const target = expectedTarget();
  const plainInputMode = isReversePinyinMode();
  const inlineHintLimit = plainInputMode ? 36 : 22;
  const shouldShowInlineHint = (
    forceShowExpected &&
    typedSymbols !== target &&
    [...target].length <= inlineHintLimit
  );
  ui.typedZhuyin.classList.toggle("typed-pinyin", plainInputMode);

  if (plainInputMode) {
    if (shouldShowInlineHint) {
      let hintText = target;
      if (typedSymbols && target.startsWith(typedSymbols)) {
        hintText = target.slice(typedSymbols.length);
      }
      const typedHtml = typedSymbols ? `<span>${escapeHtml(typedSymbols)}</span>` : "";
      const hintHtml = hintText ? `<span class="pinyin-hint">${escapeHtml(hintText)}</span>` : "";
      ui.typedZhuyin.innerHTML = typedHtml + hintHtml || "&nbsp;";
    } else {
      ui.typedZhuyin.textContent = typedSymbols || " ";
    }
  } else {
    if (shouldShowInlineHint) {
      let hintText = target;
      if (typedSymbols && target.startsWith(typedSymbols)) {
        hintText = target.slice(typedSymbols.length);
      }
      const typedHtml = zhuyinToHtml(typedSymbols);
      const hintHtml = zhuyinToHtml(hintText, "hint-symbol");
      ui.typedZhuyin.innerHTML = (typedHtml + hintHtml) || "&nbsp;";
    } else {
      renderZhuyin(ui.typedZhuyin, typedSymbols);
    }
  }

  ui.typedKeys.textContent = typedKeys || " ";
  if (ui.typedZhuyin.scrollWidth > ui.typedZhuyin.clientWidth) {
    ui.typedZhuyin.scrollLeft = ui.typedZhuyin.scrollWidth;
  } else {
    ui.typedZhuyin.scrollLeft = 0;
  }
  updateTrainingKeyHint();
  updateExpectedVisibility();
}

function updateStats() {
  ui.correctCount.textContent = String(correct);
  ui.totalCount.textContent = String(total);
  ui.streakCount.textContent = String(streak);
  const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
  ui.accuracy.textContent = `${pct}%`;
  const deg = Math.round((pct / 100) * 360);
  ui.accuracyPie.style.background = `conic-gradient(#1da55a ${deg}deg, #e2d8c2 ${deg}deg 360deg)`;

  ui.streakFlame.classList.remove("show", "flame-red", "flame-orange", "flame-violet", "flame-blue");
  if (streak >= 5) {
    ui.streakFlame.classList.add("show");
    if (streak >= 60) {
      ui.streakFlame.classList.add("flame-blue");
    } else if (streak >= 30) {
      ui.streakFlame.classList.add("flame-violet");
    } else if (streak >= 15) {
      ui.streakFlame.classList.add("flame-orange");
    } else {
      ui.streakFlame.classList.add("flame-red");
    }
  }
}

function flashKey(key, outcome = "neutral") {
  const keyEl = ui.keymapGraphic.querySelector(`[data-key="${key}"]`);
  if (!keyEl) {
    return;
  }
  keyEl.classList.remove("kkey-flash-good", "kkey-flash-bad");
  keyEl.classList.remove("kkey-active");
  keyEl.offsetWidth;
  if (outcome === "good") {
    keyEl.classList.add("kkey-flash-good");
  } else if (outcome === "bad") {
    keyEl.classList.add("kkey-flash-bad");
  }
  keyEl.classList.add("kkey-active");
  setTimeout(() => {
    keyEl.classList.remove("kkey-active", "kkey-flash-good", "kkey-flash-bad");
  }, 220);
}

function getFlashOutcomeForSymbol(symbol) {
  if (attemptLocked) {
    return "bad";
  }
  if (!ui.toneMode.checked && toneMarks.has(symbol)) {
    return "good";
  }
  const target = expectedTarget();
  const nextTyped = typedSymbols + symbol;
  return target.startsWith(nextTyped) ? "good" : "bad";
}

function processSpaceInput() {
  const flashOutcome = getFlashOutcomeForSymbol(" ");
  flashKey("space", flashOutcome);
  handleMappedInput("space", " ", " ");
  if (mode === "training" && flashOutcome === "bad") {
    setTip("Space is misplaced. Only use Space between syllables.", "warn");
  }
}

function processBackspaceInput() {
  flashKey("backspace", "neutral");
  hideHanziOverlay();
  skipHintArmed = false;
  forceShowExpected = false;
  typedSymbols = typedSymbols.slice(0, -1);
  typedKeys = typedKeys.slice(0, -1);
  if (attemptLocked) {
    attemptLocked = false;
    setFeedback("Edited. Continue typing.", "");
  }
  renderTyped();
  evaluate();
  refreshPromptHintState();
}

function processMappedKeyboardInput(key) {
  const symbol = EN_TO_ZHUYIN[key];
  if (!symbol) {
    return;
  }
  const flashOutcome = getFlashOutcomeForSymbol(symbol);
  flashKey(key, flashOutcome);
  handleMappedInput(key, symbol);
}

function handleKeyPromptInput(keyChar) {
  if (attemptLocked) {
    setFeedback("Attempt already scored. Press Backspace, Clear, Enter, or Next.", "bad");
    return;
  }

  skipHintArmed = false;
  forceShowExpected = false;
  const symbol = keyChar === " " ? " " : EN_TO_ZHUYIN[keyChar];
  if (!symbol) {
    return;
  }
  typedKeys += keyChar;

  if (!ui.toneMode.checked && toneMarks.has(symbol)) {
    setFeedback("Tone input ignored because tone mode is off.", "");
    setTip("Tone mode is off, so tone keys are optional right now.");
    renderTyped();
    return;
  }

  typedSymbols += symbol;
  renderTyped();
  evaluate();
  refreshPromptHintState();
}

// Core validation called after every keystroke. Scores the attempt on first
// correct or wrong commit, updates stats, and sets feedback/tip messages.
// Sets attemptLocked once a definitive outcome is reached.
function evaluate() {
  if (attemptLocked) {
    return;
  }

  const target = expectedTarget();
  const keyPromptMode = isZhuyinToKeysMode();
  const reverseMode = isReversePinyinMode();
  const targetWithoutTone = reverseMode ? stripPinyinTone(target) : stripTone(target);

  if (typedSymbols === target) {
    if (!promptScored) {
      total += 1;
      correct += 1;
      streak += 1;
      promptScored = true;
      updateStats();
    }
    attemptLocked = true;
    setFeedback("Correct. Press Enter or Next to continue.", "ok");
    if (reverseMode) {
      setTip("Great spelling. Pinyin sequence is correct.", "good");
    } else if (keyPromptMode) {
      setTip("Great typing. Zhuyin sequence is correct.", "good");
      showHanziOverlay();
    } else {
      setTip("Great sequencing: Initial/Middle/Terminal/Tone order is correct.", "good");
    }
    return;
  }

  if (
    ui.toneMode.checked &&
    targetWithoutTone !== target &&
    typedSymbols === targetWithoutTone
  ) {
    if (reverseMode) {
      setFeedback("Base pinyin is correct, but tone number(s) are still missing.", "bad");
      setTip("Add the required tone number(s) to finish this word.", "warn");
    } else if (keyPromptMode) {
      setFeedback("Base syllables are correct, but tone mark(s) are still missing.", "bad");
      setTip("Add the required tone mark(s) to finish this word.", "warn");
    } else {
      setFeedback("Base syllables are correct, but tone mark(s) are still missing.", "bad");
      setTip("Add the required tone mark(s) to finish this word.", "warn");
    }
    return;
  }

  if (!target.startsWith(typedSymbols)) {
    if (!promptScored) {
      total += 1;
      streak = 0;
      promptScored = true;
      updateStats();
    }
    if (reverseMode) {
      attemptLocked = true;
      setFeedback("Not a valid pinyin sequence for this prompt. Backspace, Clear, or Next.", "bad");
      setTip(pinyinTipForMismatch(typedSymbols, target), "warn");
    } else if (keyPromptMode) {
      attemptLocked = true;
      setFeedback("Not a valid Zhuyin sequence for this prompt. Backspace, Clear, or Next.", "bad");
      setTip(orderTipForMismatch(typedSymbols, target), "warn");
    } else {
      attemptLocked = true;
      setFeedback("Not a valid sequence for this character or word. Backspace, Clear, or Next.", "bad");
      setTip(orderTipForMismatch(typedSymbols, target), "warn");
    }
  } else {
    setFeedback("", "");
    setTip("");
  }
}

function handlePinyinInput(inputChar) {
  if (attemptLocked) {
    setFeedback("Attempt already scored. Press Backspace, Clear, Enter, or Next.", "bad");
    return;
  }

  skipHintArmed = false;
  forceShowExpected = false;

  const nextChar = inputChar.toLowerCase();
  typedKeys += nextChar;
  typedSymbols += nextChar;
  renderTyped();
  evaluate();
}

function handleMappedInput(key, symbol, keyEcho = key) {
  if (attemptLocked) {
    setFeedback("Attempt already scored. Press Backspace, Clear, Enter, or Next.", "bad");
    return;
  }

  skipHintArmed = false;
  forceShowExpected = false;
  typedKeys += keyEcho;

  if (!ui.toneMode.checked && toneMarks.has(symbol)) {
    setFeedback("Tone input ignored because tone mode is off.", "");
    setTip("Tone mode is off, so tones are optional right now.");
    renderTyped();
    return;
  }

  typedSymbols += symbol;
  renderTyped();
  evaluate();
  refreshPromptHintState();
}

// Intercepts only trainer-relevant keys; lets browser shortcuts and function keys pass through.
document.addEventListener("keydown", (event) => {
  const k = event.key;

  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  if (k === "Tab") {
    return;
  }

  // Let browser/system shortcuts (e.g. F11 fullscreen) work normally.
  if (/^F\d{1,2}$/i.test(k)) {
    return;
  }

  const mappedKey = k.toLowerCase();
  const reverseMode = isReversePinyinMode();
  const keyPromptMode = isZhuyinToKeysMode();
  const isPinyinInputKey = /^[a-zA-Z0-9]$/.test(k) || k === " ";
  const isMappedZhuyinKey = k === " " || Boolean(EN_TO_ZHUYIN[mappedKey]);
  const isTrainerKey =
    k === "Enter" ||
    k === "Backspace" ||
    k === "Escape" ||
    (reverseMode ? isPinyinInputKey : isMappedZhuyinKey);

  if (!isTrainerKey) {
    return;
  }

  event.preventDefault();

  if (k === "Enter") {
    attemptAdvancePrompt();
    return;
  }

  if (k === "Backspace") {
    processBackspaceInput();
    return;
  }

  if (k === "Escape") {
    hideHanziOverlay();
    typedSymbols = "";
    typedKeys = "";
    attemptLocked = false;
    skipHintArmed = false;
    forceShowExpected = false;
    renderTyped();
    setFeedback("Cleared.", "");
    setTip("");
    refreshPromptHintState();
    return;
  }

  if (reverseMode) {
    if (k === " ") {
      handlePinyinInput(" ");
      return;
    }
    if (/^[a-zA-Z0-9]$/.test(k)) {
      handlePinyinInput(k);
    }
    return;
  }

  if (keyPromptMode) {
    if (k === " ") {
      const flashOutcome = getFlashOutcomeForSymbol(" ");
      flashKey("space", flashOutcome);
      handleKeyPromptInput(" ");
      return;
    }
    const keyChar = mappedKey;
    if (EN_TO_ZHUYIN[keyChar]) {
      const flashOutcome = getFlashOutcomeForSymbol(EN_TO_ZHUYIN[keyChar]);
      flashKey(keyChar, flashOutcome);
      handleKeyPromptInput(keyChar);
    }
    return;
  }

  if (k === " ") {
    processSpaceInput();
    return;
  }

  const key = mappedKey;
  if (EN_TO_ZHUYIN[key]) {
    processMappedKeyboardInput(key);
  }
});

ui.nextBtn.addEventListener("click", () => {
  attemptAdvancePrompt();
});

ui.clearBtn.addEventListener("click", () => {
  hideHanziOverlay();
  typedSymbols = "";
  typedKeys = "";
  attemptLocked = false;
  skipHintArmed = false;
  forceShowExpected = false;
  renderTyped();
  setFeedback("Cleared.", "");
  setTip("");
  refreshPromptHintState();
});

ui.toneMode.addEventListener("change", () => {
  hideHanziOverlay();
  skipHintArmed = false;
  forceShowExpected = false;
  typedSymbols = ui.toneMode.checked
    ? typedSymbols
    : (
      isReversePinyinMode()
        ? stripPinyinTone(typedSymbols)
        : stripTone(typedSymbols)
    );
  attemptLocked = false;
  renderPromptHint();
  renderExpected();
  renderTyped();
  evaluate();
  refreshPromptHintState();
});

ui.modeInputs.forEach((input) => {
  input.addEventListener("change", () => {
    if (!input.checked) {
      return;
    }
    mode = input.value;
    updateTrainingKeyHint();
  });
});

ui.promptModeInputs.forEach((input) => {
  input.addEventListener("change", () => {
    if (!input.checked) {
      return;
    }
    promptMode = input.value;
    pickNext();
    requestViewportFit();
  });
});

ui.keyScopeInputs.forEach((input) => {
  input.addEventListener("change", () => {
    if (!input.checked) {
      return;
    }
    keyScope = input.value;
    if (isZhuyinToKeysMode() || isReversePinyinMode()) {
      pickNext();
      requestViewportFit();
    }
  });
});

ui.pinyinHintToggle.addEventListener("change", () => {
  syncPinyinKeyboardHints();
  requestViewportFit();
});

ui.keymapGraphic.addEventListener("click", (event) => {
  if (isReversePinyinMode()) {
    setTip("In this mode, type pinyin directly on your keyboard.", "warn");
    return;
  }

  const keyEl = event.target.closest(".kkey[data-key]");
  if (!keyEl) {
    return;
  }
  const key = keyEl.dataset.key;
  if (!key) {
    return;
  }
  if (key === "backspace") {
    processBackspaceInput();
    return;
  }
  if (isZhuyinToKeysMode()) {
    if (key === "space") {
      const flashOutcome = getFlashOutcomeForSymbol(" ");
      flashKey("space", flashOutcome);
      handleKeyPromptInput(" ");
      return;
    }
    if (EN_TO_ZHUYIN[key]) {
      const flashOutcome = getFlashOutcomeForSymbol(EN_TO_ZHUYIN[key]);
      flashKey(key, flashOutcome);
      handleKeyPromptInput(key);
    }
    return;
  }
  if (key === "space") {
    processSpaceInput();
    return;
  }
  processMappedKeyboardInput(key);
});

window.addEventListener("resize", requestViewportFit);
window.addEventListener("orientationchange", requestViewportFit);

const checkedPromptMode = Array.from(ui.promptModeInputs).find((input) => input.checked);
if (checkedPromptMode) {
  promptMode = checkedPromptMode.value;
}
const checkedKeyScope = Array.from(ui.keyScopeInputs).find((input) => input.checked);
if (checkedKeyScope) {
  keyScope = checkedKeyScope.value;
}
applyPromptMode();

renderKeymapGraphic();
updateStats();
pickNext();
requestViewportFit();
