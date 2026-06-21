import { useState } from "react";

const lessons = [
  {
    id: 1, title: "Basic Greetings", titleMM: "အခြေခံနှုတ်ဆက်စကားများ", emoji: "👋",
    content: [
      { zh: "你好", pinyin: "Nǐ hǎo", mm: "မင်္ဂလာပါ / ဟယ်လို" },
      { zh: "早上好", pinyin: "Zǎoshang hǎo", mm: "မနက်ခင်းမင်္ဂလာ" },
      { zh: "晚上好", pinyin: "Wǎnshang hǎo", mm: "ညနေမင်္ဂလာ" },
      { zh: "再见", pinyin: "Zàijiàn", mm: "ဂုဒ်ဘိုင်း" },
      { zh: "谢谢", pinyin: "Xièxie", mm: "ကျေးဇူးတင်ပါတယ်" },
      { zh: "对不起", pinyin: "Duìbuqǐ", mm: "တောင်းပန်ပါတယ်" },
    ],
    note: "တရုတ်ဘာသာစကားမှာ 'nǐ' (သင်) ကို လေးစားသောအနေဖြင့် 'nín' ဟု ပြောနိုင်သည်။",
  },
  {
    id: 2, title: "Numbers 1–10", titleMM: "နံပါတ်များ ၁–၁၀", emoji: "🔢",
    content: [
      { zh: "一", pinyin: "Yī", mm: "တစ် (၁)" }, { zh: "二", pinyin: "Èr", mm: "နှစ် (၂)" },
      { zh: "三", pinyin: "Sān", mm: "သုံး (၃)" }, { zh: "四", pinyin: "Sì", mm: "လေး (၄)" },
      { zh: "五", pinyin: "Wǔ", mm: "ငါး (၅)" }, { zh: "六", pinyin: "Liù", mm: "ခြောက် (၆)" },
      { zh: "七", pinyin: "Qī", mm: "ခုနစ် (၇)" }, { zh: "八", pinyin: "Bā", mm: "ရှစ် (၈)" },
      { zh: "九", pinyin: "Jiǔ", mm: "ကိုး (၉)" }, { zh: "十", pinyin: "Shí", mm: "တစ်ဆယ် (၁၀)" },
    ],
    note: "တရုတ်ဘာသာတွင် tone (အသံတုံ) ၄ မျိုးရှိသည်။ တူညီသောစာလုံးပေမဲ့ tone ကွဲခြင်းဖြင့် အဓိပ္ပာယ်ကွဲပါသည်။",
  },
  {
    id: 3, title: "Colors", titleMM: "အရောင်များ", emoji: "🎨",
    content: [
      { zh: "红色", pinyin: "Hóngsè", mm: "အနီရောင်" }, { zh: "蓝色", pinyin: "Lánsè", mm: "အပြာရောင်" },
      { zh: "绿色", pinyin: "Lǜsè", mm: "အစိမ်းရောင်" }, { zh: "黄色", pinyin: "Huángsè", mm: "အဝါရောင်" },
      { zh: "白色", pinyin: "Báisè", mm: "အဖြူရောင်" }, { zh: "黑色", pinyin: "Hēisè", mm: "အမည်းရောင်" },
    ],
    note: "'色 (sè)' ဆိုသည်မှာ 'ရောင်' ဟု အဓိပ္ပာယ်ရသည်။",
  },
  {
    id: 4, title: "Family Members", titleMM: "မိသားစုဝင်များ", emoji: "👨‍👩‍👧‍👦",
    content: [
      { zh: "爸爸", pinyin: "Bàba", mm: "အဖေ" }, { zh: "妈妈", pinyin: "Māma", mm: "အမေ" },
      { zh: "哥哥", pinyin: "Gēge", mm: "ကိုကြီး" }, { zh: "姐姐", pinyin: "Jiějie", mm: "မနှမကြီး" },
      { zh: "弟弟", pinyin: "Dìdi", mm: "ညီလေး" }, { zh: "妹妹", pinyin: "Mèimei", mm: "နှမလေး" },
    ],
    note: "တရုတ်ဘာသာတွင် 'ကြီးသည်' နှင့် 'ငယ်သည်' ကို သီးခြားစကားလုံးများဖြင့် ခွဲခြားသည်။",
  },
];

const vocabCategories = [
  {
    id: "food", label: "Food & Drink", labelMM: "အစားအသောက်", emoji: "🍜",
    words: [
      { zh: "米饭", pinyin: "Mǐfàn", mm: "ထမင်း" },
      { zh: "面条", pinyin: "Miàntiáo", mm: "ခေါက်ဆွဲ" },
      { zh: "水", pinyin: "Shuǐ", mm: "ရေ" },
      { zh: "茶", pinyin: "Chá", mm: "လက်ဖက်ရည်" },
      { zh: "肉", pinyin: "Ròu", mm: "အသား" },
      { zh: "鱼", pinyin: "Yú", mm: "ငါး" },
      { zh: "蔬菜", pinyin: "Shūcài", mm: "ဟင်းသီးဟင်းရွက်" },
      { zh: "水果", pinyin: "Shuǐguǒ", mm: "သစ်သီးဝလံ" },
    ],
  },
  {
    id: "body", label: "Body Parts", labelMM: "ခန္ဓာကိုယ်", emoji: "🧍",
    words: [
      { zh: "头", pinyin: "Tóu", mm: "ခေါင်း" },
      { zh: "眼睛", pinyin: "Yǎnjing", mm: "မျက်လုံး" },
      { zh: "耳朵", pinyin: "Ěrduo", mm: "နား" },
      { zh: "嘴", pinyin: "Zuǐ", mm: "ပါးစပ်" },
      { zh: "手", pinyin: "Shǒu", mm: "လက်" },
      { zh: "脚", pinyin: "Jiǎo", mm: "ခြေထောက်" },
      { zh: "心", pinyin: "Xīn", mm: "နှလုံး" },
      { zh: "鼻子", pinyin: "Bízi", mm: "နှာခေါင်း" },
    ],
  },
  {
    id: "time", label: "Time & Days", labelMM: "အချိန်နှင့်နေ့ရက်", emoji: "📅",
    words: [
      { zh: "今天", pinyin: "Jīntiān", mm: "ယနေ့" },
      { zh: "明天", pinyin: "Míngtiān", mm: "မနက်ဖြန်" },
      { zh: "昨天", pinyin: "Zuótiān", mm: "မနေ့က" },
      { zh: "星期一", pinyin: "Xīngqīyī", mm: "တနင်္လာ" },
      { zh: "星期六", pinyin: "Xīngqīliù", mm: "စနေ" },
      { zh: "上午", pinyin: "Shàngwǔ", mm: "မနက်ပိုင်း" },
      { zh: "下午", pinyin: "Xiàwǔ", mm: "နေ့လည်ပိုင်း" },
      { zh: "晚上", pinyin: "Wǎnshang", mm: "ညနေ / ည" },
    ],
  },
  {
    id: "places", label: "Places", labelMM: "နေရာများ", emoji: "🏙️",
    words: [
      { zh: "学校", pinyin: "Xuéxiào", mm: "ကျောင်း" },
      { zh: "医院", pinyin: "Yīyuàn", mm: "ဆေးရုံ" },
      { zh: "餐厅", pinyin: "Cāntīng", mm: "စားသောက်ဆိုင်" },
      { zh: "商店", pinyin: "Shāngdiàn", mm: "ဆိုင် / စတိုး" },
      { zh: "图书馆", pinyin: "Túshūguǎn", mm: "စာကြည့်တိုက်" },
      { zh: "公园", pinyin: "Gōngyuán", mm: "ဥယျာဉ်" },
      { zh: "银行", pinyin: "Yínháng", mm: "ဘဏ်" },
      { zh: "机场", pinyin: "Jīchǎng", mm: "လေဆိပ်" },
    ],
  },
  {
    id: "home", label: "Home Items", labelMM: "အိမ်သုံးပစ္စည်းများ", emoji: "🏠",
    words: [
      { zh: "桌子", pinyin: "Zhuōzi", mm: "စားပွဲ" },
      { zh: "椅子", pinyin: "Yǐzi", mm: "ကုလားထိုင်" },
      { zh: "床", pinyin: "Chuáng", mm: "အိပ်ရာ" },
      { zh: "冰箱", pinyin: "Bīngxiāng", mm: "ရေခဲသေတ္တာ" },
      { zh: "电视", pinyin: "Diànshì", mm: "တီဗီ" },
      { zh: "手机", pinyin: "Shǒujī", mm: "မိုဘိုင်းဖုန်း" },
      { zh: "钥匙", pinyin: "Yàoshi", mm: "သော့" },
      { zh: "窗户", pinyin: "Chuānghù", mm: "ပြတင်းပေါက်" },
    ],
  },
  {
    id: "weather", label: "Weather", labelMM: "မိုးလေဝသ", emoji: "🌤️",
    words: [
      { zh: "天气", pinyin: "Tiānqì", mm: "မိုးလေဝသ" },
      { zh: "太阳", pinyin: "Tàiyáng", mm: "နေ" },
      { zh: "雨", pinyin: "Yǔ", mm: "မိုး" },
      { zh: "风", pinyin: "Fēng", mm: "လေ" },
      { zh: "云", pinyin: "Yún", mm: "တိမ်" },
      { zh: "雪", pinyin: "Xuě", mm: "နှင်းကျမှု" },
      { zh: "热", pinyin: "Rè", mm: "ပူသော" },
      { zh: "冷", pinyin: "Lěng", mm: "အေးသော" },
    ],
  },
  {
    id: "work", label: "Work & Jobs", labelMM: "အလုပ်အကိုင်", emoji: "💼",
    words: [
      { zh: "工作", pinyin: "Gōngzuò", mm: "အလုပ်" },
      { zh: "公司", pinyin: "Gōngsī", mm: "ကုမ္ပဏီ" },
      { zh: "老板", pinyin: "Lǎobǎn", mm: "သူဌေး" },
      { zh: "同事", pinyin: "Tóngshì", mm: "လုပ်ဖော်ကိုင်ဖက်" },
      { zh: "会议", pinyin: "Huìyì", mm: "အစည်းအဝေး" },
      { zh: "电脑", pinyin: "Diànnǎo", mm: "ကွန်ပျူတာ" },
      { zh: "工资", pinyin: "Gōngzī", mm: "လစာ" },
      { zh: "假期", pinyin: "Jiàqī", mm: "ရုံးပိတ်ရက် / အားလပ်ချိန်" },
    ],
  },
  {
    id: "animals", label: "Animals", labelMM: "တိရစ္ဆာန်များ", emoji: "🐶",
    words: [
      { zh: "狗", pinyin: "Gǒu", mm: "ခွေး" },
      { zh: "猫", pinyin: "Māo", mm: "ကြောင်" },
      { zh: "鸟", pinyin: "Niǎo", mm: "ငှက်" },
      { zh: "鱼", pinyin: "Yú", mm: "ငါး" },
      { zh: "马", pinyin: "Mǎ", mm: "မြင်း" },
      { zh: "牛", pinyin: "Niú", mm: "နွား" },
      { zh: "猪", pinyin: "Zhū", mm: "ဝက်" },
      { zh: "老虎", pinyin: "Lǎohǔ", mm: "ကျား" },
    ],
  },
  {
    id: "transport", label: "Transport", labelMM: "သယ်ယူပို့ဆောင်ရေး", emoji: "🚗",
    words: [
      { zh: "汽车", pinyin: "Qìchē", mm: "ကား" },
      { zh: "公共汽车", pinyin: "Gōnggòng qìchē", mm: "ဘတ်စ်ကား" },
      { zh: "火车", pinyin: "Huǒchē", mm: "ရထား" },
      { zh: "飞机", pinyin: "Fēijī", mm: "လေယာဉ်" },
      { zh: "自行车", pinyin: "Zìxíngchē", mm: "စက်ဘီး" },
      { zh: "出租车", pinyin: "Chūzūchē", mm: "တက်စီ" },
      { zh: "船", pinyin: "Chuán", mm: "လှေ / သင်္ဘော" },
      { zh: "地铁", pinyin: "Dìtiě", mm: "မြေအောက်ရထား" },
    ],
  },
  {
    id: "shopping", label: "Shopping", labelMM: "ဈေးဝယ်ခြင်း", emoji: "🛍️",
    words: [
      { zh: "钱", pinyin: "Qián", mm: "ပိုက်ဆံ" },
      { zh: "便宜", pinyin: "Piányí", mm: "ပေါ်ဖြစ်သော / ဈေးနှိမ့်သော" },
      { zh: "贵", pinyin: "Guì", mm: "ဈေးကြီးသော" },
      { zh: "多少钱", pinyin: "Duōshao qián", mm: "ဈေးဘယ်လောက်လဲ?" },
      { zh: "买", pinyin: "Mǎi", mm: "ဝယ်သည်" },
      { zh: "卖", pinyin: "Mài", mm: "ရောင်းသည်" },
      { zh: "衣服", pinyin: "Yīfu", mm: "အဝတ်အထည်" },
      { zh: "收据", pinyin: "Shōujù", mm: "ပြေစာ" },
    ],
  },
];

const flashcards = [
  { front: "你好", pinyin: "Nǐ hǎo", back: "မင်္ဂလာပါ", category: "နှုတ်ဆက်" },
  { front: "谢谢", pinyin: "Xièxie", back: "ကျေးဇူးတင်ပါတယ်", category: "နှုတ်ဆက်" },
  { front: "再见", pinyin: "Zàijiàn", back: "ဂုဒ်ဘိုင်း", category: "နှုတ်ဆက်" },
  { front: "一", pinyin: "Yī", back: "တစ် (၁)", category: "နံပါတ်" },
  { front: "五", pinyin: "Wǔ", back: "ငါး (၅)", category: "နံပါတ်" },
  { front: "十", pinyin: "Shí", back: "တစ်ဆယ် (၁၀)", category: "နံပါတ်" },
  { front: "红色", pinyin: "Hóngsè", back: "အနီရောင်", category: "အရောင်" },
  { front: "蓝色", pinyin: "Lánsè", back: "အပြာရောင်", category: "အရောင်" },
  { front: "爸爸", pinyin: "Bàba", back: "အဖေ", category: "မိသားစု" },
  { front: "妈妈", pinyin: "Māma", back: "အမေ", category: "မိသားစု" },
  { front: "对不起", pinyin: "Duìbuqǐ", back: "တောင်းပန်ပါတယ်", category: "နှုတ်ဆက်" },
  { front: "米饭", pinyin: "Mǐfàn", back: "ထမင်း", category: "အစား" },
  { front: "水", pinyin: "Shuǐ", back: "ရေ", category: "အစား" },
  { front: "今天", pinyin: "Jīntiān", back: "ယနေ့", category: "အချိန်" },
  { front: "学校", pinyin: "Xuéxiào", back: "ကျောင်း", category: "နေရာ" },
  { front: "眼睛", pinyin: "Yǎnjing", back: "မျက်လုံး", category: "ခန္ဓာ" },
];

const quizQuestions = [
  { question: "'你好' ၏ အဓိပ္ပာယ်ကား?", options: ["ကျေးဇူးတင်ပါတယ်", "မင်္ဂလာပါ", "ဂုဒ်ဘိုင်း", "တောင်းပန်ပါတယ်"], answer: 1 },
  { question: "'ကျေးဇူးတင်ပါတယ်' ကို တရုတ်လို?", options: ["再见", "你好", "谢谢", "对不起"], answer: 2 },
  { question: "'五' ဆိုသည်မှာ ဘာနံပါတ်?", options: ["၃", "၄", "၅", "၆"], answer: 2 },
  { question: "'红色' ၏ အဓိပ္ပာယ်?", options: ["အပြာ", "အဝါ", "အဖြူ", "အနီ"], answer: 3 },
  { question: "'Māma' ဆိုသည်မှာ?", options: ["အဖေ", "အမေ", "ကိုကြီး", "နှမလေး"], answer: 1 },
  { question: "'米饭' (Mǐfàn) ဆိုသည်မှာ?", options: ["ရေ", "ငါး", "ထမင်း", "ဟင်းသီး"], answer: 2 },
  { question: "'今天' (Jīntiān) ဆိုသည်မှာ?", options: ["မနေ့က", "ယနေ့", "မနက်ဖြန်", "ညနေ"], answer: 1 },
  { question: "'学校' (Xuéxiào) ဆိုသည်မှာ?", options: ["ဘဏ်", "ဆေးရုံ", "လေဆိပ်", "ကျောင်း"], answer: 3 },
  { question: "'蓝色' ဆိုသည်မှာ?", options: ["အနီ", "အစိမ်း", "အပြာ", "အမည်း"], answer: 2 },
  { question: "'Gēge' ဆိုသည်မှာ?", options: ["ညီလေး", "နှမလေး", "ကိုကြီး", "မနှမကြီး"], answer: 2 },
];

// ── TTS Helper ──────────────────────────────────────────────────────────────
function speakChinese(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "zh-CN";
  utter.rate = 0.82;
  utter.pitch = 1.05;
  const voices = window.speechSynthesis.getVoices();
  const zh = voices.find(v => v.lang.startsWith("zh"));
  if (zh) utter.voice = zh;
  window.speechSynthesis.speak(utter);
}

// ── Speak Button ─────────────────────────────────────────────────────────────
function SpeakBtn({ text, size = 14 }) {
  const [active, setActive] = useState(false);
  const handle = (e) => {
    e.stopPropagation();
    setActive(true);
    speakChinese(text);
    setTimeout(() => setActive(false), 1100);
  };
  return (
    <button onClick={handle} title="အသံနားထောင်ရန်" style={{
      background: active ? "rgba(200,16,46,0.22)" : "rgba(255,255,255,0.05)",
      border: `1px solid ${active ? "#c8102e" : "#3a3a4a"}`,
      borderRadius: "50%",
      width: size + 18, height: size + 18,
      display: "flex", alignItems: "center", justifyContent: "center",
      cursor: "pointer", transition: "all 0.18s", flexShrink: 0,
      transform: active ? "scale(1.18)" : "scale(1)",
    }}>
      <span style={{ fontSize: size }}>{active ? "🔊" : "🔈"}</span>
    </button>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("lessons");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [vocabCat, setVocabCat] = useState(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [known, setKnown] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [showPinyin, setShowPinyin] = useState(true);

  const currentCard = flashcards[cardIndex];

  const handleFlip = () => { if (!animating) setFlipped(f => !f); };
  const handleNext = (isKnown) => {
    if (animating) return;
    if (isKnown) setKnown(k => [...new Set([...k, cardIndex])]);
    setAnimating(true); setFlipped(false);
    setTimeout(() => { setCardIndex(i => (i + 1) % flashcards.length); setAnimating(false); }, 280);
  };
  const handleAnswer = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === quizQuestions[quizIndex].answer) setScore(s => s + 1);
  };
  const nextQuestion = () => {
    if (quizIndex < quizQuestions.length - 1) { setSelected(null); setQuizIndex(i => i + 1); }
    else setQuizDone(true);
  };
  const resetQuiz = () => { setQuizIndex(0); setSelected(null); setScore(0); setQuizDone(false); };
  const markDone = (id) => { setCompletedLessons(l => [...new Set([...l, id])]); setSelectedLesson(null); };

  const totalProgress = Math.round(
    (completedLessons.length / lessons.length) * 35 +
    (known.length / flashcards.length) * 30 +
    (quizDone ? (score / quizQuestions.length) * 35 : 0)
  );

  const C = {
    bg: "#0a0a0f", card: "#111118", border: "#2a2a35", text: "#e8e0d5",
    sub: "#9a8a7a", dim: "#6a5a4a", red: "#c8102e", gold: "#f0a500",
    head: "#f5e6c8", green: "#4caf50",
  };
  const cardStyle = (extra = {}) => ({ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: "16px 18px", ...extra });

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'Georgia', serif", overflowX: "hidden" }}>
      {/* Ambient glows */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "8%", right: "4%", width: 260, height: 260, background: "radial-gradient(circle,rgba(200,16,46,0.08) 0%,transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "12%", left: "4%", width: 190, height: 190, background: "radial-gradient(circle,rgba(212,175,55,0.06) 0%,transparent 70%)", borderRadius: "50%" }} />
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "0 16px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: "center", padding: "26px 0 14px" }}>
          <div style={{ fontSize: 38 }}>🀄</div>
          <h1 style={{ margin: "6px 0 2px", fontSize: 25, fontWeight: "bold", letterSpacing: 2, color: C.head }}>学中文</h1>
          <p style={{ margin: 0, fontSize: 11, color: C.sub, letterSpacing: 1 }}>တရုတ်စာ လေ့လာကြစို့</p>
          <div style={{ marginTop: 12, background: "#1a1a22", borderRadius: 99, height: 6, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${totalProgress}%`, background: `linear-gradient(90deg,${C.red},${C.gold})`, borderRadius: 99, transition: "width 0.5s" }} />
          </div>
          <p style={{ margin: "4px 0 0", fontSize: 11, color: C.sub }}>Progress: {totalProgress}%</p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 5, marginBottom: 18, background: "#111118", borderRadius: 14, padding: 4 }}>
          {[
            { id: "lessons", icon: "📖", label: "Lessons" },
            { id: "vocab",   icon: "📚", label: "Vocab" },
            { id: "flashcards", icon: "🃏", label: "Cards" },
            { id: "quiz",    icon: "✏️", label: "Quiz" },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: "8px 2px", borderRadius: 10, border: "none", cursor: "pointer",
              background: tab === t.id ? `linear-gradient(135deg,${C.red},#8b0000)` : "transparent",
              color: tab === t.id ? "#fff" : C.dim,
              fontFamily: "inherit", fontSize: 10, fontWeight: tab === t.id ? "bold" : "normal", transition: "all 0.2s",
            }}>
              <div style={{ fontSize: 15 }}>{t.icon}</div>
              <div>{t.label}</div>
            </button>
          ))}
        </div>

        {/* ══ LESSONS ══════════════════════════════════════ */}
        {tab === "lessons" && !selectedLesson && (
          <div style={{ display: "grid", gap: 10 }}>
            {lessons.map(l => (
              <div key={l.id} onClick={() => setSelectedLesson(l)}
                onMouseEnter={e => e.currentTarget.style.borderColor = C.red}
                onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
                style={{ ...cardStyle({ cursor: "pointer", display: "flex", alignItems: "center", gap: 13, transition: "all 0.2s" }) }}>
                <div style={{ fontSize: 30 }}>{l.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: "bold", color: C.head }}>{l.title}</div>
                  <div style={{ fontSize: 11, color: C.sub }}>{l.titleMM} · {l.content.length} words</div>
                </div>
                {completedLessons.includes(l.id)
                  ? <span style={{ background: "#1a3a1a", color: C.green, borderRadius: 99, padding: "2px 10px", fontSize: 10 }}>✓ Done</span>
                  : <span style={{ color: C.red, fontSize: 17 }}>›</span>}
              </div>
            ))}
          </div>
        )}

        {tab === "lessons" && selectedLesson && (
          <div>
            <button onClick={() => setSelectedLesson(null)} style={{ background: "none", border: "none", color: C.sub, cursor: "pointer", fontSize: 12, marginBottom: 12, padding: 0, fontFamily: "inherit" }}>← Back</button>
            <div style={{ ...cardStyle({ borderRadius: 20, padding: "20px 16px" }) }}>
              <div style={{ fontSize: 36, textAlign: "center" }}>{selectedLesson.emoji}</div>
              <h2 style={{ textAlign: "center", color: C.head, margin: "6px 0 2px", fontSize: 18 }}>{selectedLesson.title}</h2>
              <p style={{ textAlign: "center", color: C.sub, fontSize: 11, margin: "0 0 18px" }}>{selectedLesson.titleMM}</p>
              <div style={{ display: "grid", gap: 7 }}>
                {selectedLesson.content.map((item, i) => (
                  <div key={i} style={{ background: "#0d0d14", borderRadius: 11, padding: "11px 13px", display: "flex", alignItems: "center", gap: 11, borderLeft: `3px solid ${C.red}` }}>
                    <div style={{ fontSize: 24, minWidth: 42, textAlign: "center", color: C.head }}>{item.zh}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, color: C.gold, fontStyle: "italic" }}>{item.pinyin}</div>
                      <div style={{ fontSize: 12, color: C.text, marginTop: 1 }}>{item.mm}</div>
                    </div>
                    <SpeakBtn text={item.zh} size={13} />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, background: "#0d1a0d", border: "1px solid #2a4a2a", borderRadius: 11, padding: "11px 13px" }}>
                <div style={{ fontSize: 10, color: C.green, marginBottom: 3 }}>📝 မှတ်ချက်</div>
                <div style={{ fontSize: 11, color: "#c8d8c8", lineHeight: 1.6 }}>{selectedLesson.note}</div>
              </div>
              <button onClick={() => markDone(selectedLesson.id)} style={{
                width: "100%", marginTop: 16, padding: "12px", borderRadius: 11, border: "none",
                background: completedLessons.includes(selectedLesson.id) ? "#1a3a1a" : `linear-gradient(135deg,${C.red},#8b0000)`,
                color: completedLessons.includes(selectedLesson.id) ? C.green : "#fff",
                fontSize: 13, fontWeight: "bold", cursor: "pointer", fontFamily: "inherit",
              }}>
                {completedLessons.includes(selectedLesson.id) ? "✓ Completed!" : "✓ Mark as Done"}
              </button>
            </div>
          </div>
        )}

        {/* ══ VOCABULARY ══════════════════════════════════ */}
        {tab === "vocab" && !vocabCat && (
          <div>
            <p style={{ fontSize: 12, color: C.sub, marginBottom: 12 }}>စာလုံးအုပ်စုတစ်ခု ရွေးချယ်ပါ 👇</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {vocabCategories.map(cat => (
                <div key={cat.id} onClick={() => setVocabCat(cat)}
                  onMouseEnter={e => e.currentTarget.style.borderColor = C.red}
                  onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
                  style={{ ...cardStyle({ cursor: "pointer", textAlign: "center", padding: "18px 10px", transition: "all 0.2s" }) }}>
                  <div style={{ fontSize: 30, marginBottom: 7 }}>{cat.emoji}</div>
                  <div style={{ fontSize: 13, fontWeight: "bold", color: C.head }}>{cat.label}</div>
                  <div style={{ fontSize: 10, color: C.sub, marginTop: 2 }}>{cat.labelMM}</div>
                  <div style={{ fontSize: 10, color: C.dim, marginTop: 4 }}>{cat.words.length} words</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "vocab" && vocabCat && (
          <div>
            <button onClick={() => setVocabCat(null)} style={{ background: "none", border: "none", color: C.sub, cursor: "pointer", fontSize: 12, marginBottom: 12, padding: 0, fontFamily: "inherit" }}>← Back</button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 26 }}>{vocabCat.emoji}</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: "bold", color: C.head }}>{vocabCat.label}</div>
                <div style={{ fontSize: 11, color: C.sub }}>{vocabCat.labelMM}</div>
              </div>
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              {vocabCat.words.map((w, i) => (
                <div key={i} style={{ ...cardStyle({ display: "flex", alignItems: "center", gap: 12 }) }}>
                  <div style={{ fontSize: 26, minWidth: 46, textAlign: "center", color: C.head }}>{w.zh}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: C.gold, fontStyle: "italic" }}>{w.pinyin}</div>
                    <div style={{ fontSize: 13, color: C.text, marginTop: 2 }}>{w.mm}</div>
                  </div>
                  <SpeakBtn text={w.zh} size={13} />
                </div>
              ))}
            </div>
            <button onClick={() => {
              let i = 0;
              const next = () => { if (i < vocabCat.words.length) { speakChinese(vocabCat.words[i++].zh); setTimeout(next, 1700); } };
              next();
            }} style={{
              width: "100%", marginTop: 14, padding: "12px", borderRadius: 12,
              border: `1px solid ${C.red}`, background: "rgba(200,16,46,0.08)",
              color: "#f5a0a0", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            }}>
              🔊 အားလုံးကို နားထောင်မည်
            </button>
          </div>
        )}

        {/* ══ FLASHCARDS ═══════════════════════════════════ */}
        {tab === "flashcards" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 11, color: C.sub }}>{cardIndex + 1} / {flashcards.length}</span>
              <button onClick={() => setShowPinyin(p => !p)} style={{
                background: showPinyin ? "#1a1a2e" : C.card, border: `1px solid ${C.border}`,
                color: showPinyin ? C.gold : C.dim, borderRadius: 99, padding: "3px 11px",
                fontSize: 10, cursor: "pointer", fontFamily: "inherit",
              }}>{showPinyin ? "Pinyin ON" : "Pinyin OFF"}</button>
              <span style={{ fontSize: 11, color: C.green }}>✓ {known.length}</span>
            </div>

            <div onClick={handleFlip} style={{
              background: flipped ? "linear-gradient(135deg,#1a0505,#2d0808)" : C.card,
              border: `2px solid ${flipped ? C.red : C.border}`,
              borderRadius: 22, padding: "40px 18px", textAlign: "center", cursor: "pointer",
              minHeight: 200, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
              transition: "all 0.28s", transform: animating ? "scale(0.94)" : "scale(1)", gap: 7, position: "relative",
            }}>
              <div style={{ position: "absolute", top: 12, right: 12 }} onClick={e => e.stopPropagation()}>
                <SpeakBtn text={currentCard.front} size={13} />
              </div>
              <div style={{ fontSize: 10, color: C.dim, letterSpacing: 2, textTransform: "uppercase" }}>{currentCard.category}</div>
              {!flipped ? (
                <>
                  <div style={{ fontSize: 58, color: C.head, lineHeight: 1.2 }}>{currentCard.front}</div>
                  {showPinyin && <div style={{ fontSize: 16, color: C.gold, fontStyle: "italic" }}>{currentCard.pinyin}</div>}
                  <div style={{ fontSize: 10, color: "#4a4a5a", marginTop: 5 }}>tap to reveal →</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 32, color: C.head }}>{currentCard.front}</div>
                  {showPinyin && <div style={{ fontSize: 14, color: C.gold, fontStyle: "italic" }}>{currentCard.pinyin}</div>}
                  <div style={{ width: 34, height: 2, background: C.red, borderRadius: 99 }} />
                  <div style={{ fontSize: 24, color: C.text, fontWeight: "bold" }}>{currentCard.back}</div>
                </>
              )}
            </div>

            {flipped ? (
              <div style={{ display: "flex", gap: 9, marginTop: 12 }}>
                <button onClick={() => handleNext(false)} style={{ flex: 1, padding: "12px", borderRadius: 11, border: "1px solid #3a2a2a", background: "#1a1010", color: "#e07070", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>😅 Still Learning</button>
                <button onClick={() => handleNext(true)} style={{ flex: 1, padding: "12px", borderRadius: 11, border: "1px solid #2a3a2a", background: "#101a10", color: "#70e070", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>✓ Got It!</button>
              </div>
            ) : (
              <div style={{ textAlign: "center", marginTop: 12 }}>
                <button onClick={() => handleNext(false)} style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 99, padding: "6px 20px", color: C.dim, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>Skip →</button>
              </div>
            )}

            <div style={{ marginTop: 16, display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "center" }}>
              {flashcards.map((_, i) => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: known.includes(i) ? C.green : i === cardIndex ? C.red : C.border, transition: "background 0.3s" }} />
              ))}
            </div>
          </div>
        )}

        {/* ══ QUIZ ═════════════════════════════════════════ */}
        {tab === "quiz" && (
          <div>
            {!quizDone ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 9 }}>
                  <span style={{ fontSize: 11, color: C.sub }}>Question {quizIndex + 1} / {quizQuestions.length}</span>
                  <span style={{ fontSize: 11, color: C.gold }}>⭐ {score}</span>
                </div>
                <div style={{ background: "#1a1a22", borderRadius: 99, height: 4, marginBottom: 18, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${(quizIndex / quizQuestions.length) * 100}%`, background: `linear-gradient(90deg,${C.red},${C.gold})`, borderRadius: 99, transition: "width 0.4s" }} />
                </div>

                <div style={{ ...cardStyle({ borderRadius: 18, padding: "20px 16px", marginBottom: 12 }) }}>
                  <div style={{ fontSize: 16, color: C.head, lineHeight: 1.5, textAlign: "center" }}>
                    {quizQuestions[quizIndex].question}
                  </div>
                  {(() => {
                    const m = quizQuestions[quizIndex].question.match(/^'([^']+)'/);
                    return m ? (
                      <div style={{ textAlign: "center", marginTop: 10 }}>
                        <SpeakBtn text={m[1]} size={15} />
                      </div>
                    ) : null;
                  })()}
                </div>

                <div style={{ display: "grid", gap: 8 }}>
                  {quizQuestions[quizIndex].options.map((opt, i) => {
                    let bg = C.card, border = C.border, col = C.text;
                    if (selected !== null) {
                      if (i === quizQuestions[quizIndex].answer) { bg = "#101a10"; border = C.green; col = C.green; }
                      else if (i === selected) { bg = "#1a1010"; border = C.red; col = "#e07070"; }
                    }
                    return (
                      <button key={i} onClick={() => handleAnswer(i)} style={{ padding: "12px 14px", borderRadius: 11, border: `1.5px solid ${border}`, background: bg, color: col, fontSize: 13, cursor: selected !== null ? "default" : "pointer", textAlign: "left", fontFamily: "inherit", transition: "all 0.2s" }}>
                        <span style={{ color: C.dim, marginRight: 8 }}>{["A","B","C","D"][i]}.</span>{opt}
                      </button>
                    );
                  })}
                </div>

                {selected !== null && (
                  <button onClick={nextQuestion} style={{ width: "100%", marginTop: 12, padding: "12px", borderRadius: 11, border: "none", background: `linear-gradient(135deg,${C.red},#8b0000)`, color: "#fff", fontSize: 13, fontWeight: "bold", cursor: "pointer", fontFamily: "inherit" }}>
                    {quizIndex < quizQuestions.length - 1 ? "Next →" : "See Results"}
                  </button>
                )}
              </div>
            ) : (
              <div style={{ textAlign: "center" }}>
                <div style={{ ...cardStyle({ borderRadius: 22, padding: "36px 20px" }) }}>
                  <div style={{ fontSize: 52, marginBottom: 9 }}>{score >= 8 ? "🏆" : score >= 6 ? "🌟" : "💪"}</div>
                  <h2 style={{ color: C.head, margin: "0 0 4px", fontSize: 20 }}>Quiz Complete!</h2>
                  <p style={{ color: C.sub, margin: "0 0 18px" }}>စစ်ဆေးမှုပြီးပါပြီ</p>
                  <div style={{ fontSize: 44, fontWeight: "bold", color: C.gold, marginBottom: 5 }}>{score} / {quizQuestions.length}</div>
                  <div style={{ fontSize: 12, color: C.sub, marginBottom: 18 }}>
                    {score >= 8 ? "ကောင်းမွန်သောရလဒ်! 很好！" : score >= 6 ? "ကောင်းပါတယ်! 不错！" : "ဆက်ကြိုးစားပါ! 加油！"}
                  </div>
                  <div style={{ background: "#0d0d14", borderRadius: 11, padding: "11px 16px", marginBottom: 16 }}>
                    <div style={{ height: 6, background: "#1a1a22", borderRadius: 99, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${(score / quizQuestions.length) * 100}%`, background: `linear-gradient(90deg,${C.red},${C.gold})`, borderRadius: 99 }} />
                    </div>
                    <div style={{ fontSize: 11, color: C.sub, marginTop: 4 }}>Accuracy: {Math.round((score / quizQuestions.length) * 100)}%</div>
                  </div>
                  <button onClick={resetQuiz} style={{ width: "100%", padding: "12px", borderRadius: 11, border: "none", background: `linear-gradient(135deg,${C.red},#8b0000)`, color: "#fff", fontSize: 13, fontWeight: "bold", cursor: "pointer", fontFamily: "inherit" }}>
                    🔄 Try Again
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ height: 36 }} />
      </div>
    </div>
  );
}
