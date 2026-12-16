/*
 * PERSONALIZE THIS FILE FIRST.
 * Replace names, dates, messages and local image paths. Empty image paths show
 * a designed placeholder. Sample memories are deliberately generic examples.
 */
window.CONFIG = {
  projectName: "Our Little Universe",
  recipientName: "My Dearest",
  senderName: "Your Love",
  nickname: "My Love",
  heroImage: "", // Optional local image path, e.g. "assets/images/first-photo.jpg".
  locale: "en",
  occasion: {
    anniversary: {
      badge: "A little world made just for you",
      headline: "မင်းကြောင့် သာမန်နေ့ရက်လေးတွေ ပိုလှပလာတယ်။",
      intro: "အတူရှိတဲ့ အခိုက်အတန့်လေးတိုင်းကို ကိုယ်တန်ဖိုးထားတယ်။ ဒီကမ္ဘာလေးက မင်းအတွက်ပါ။"
    },
    birthday: {
      badge: "Today is all about you",
      headline: "မင်းရောက်လာလို့ ကမ္ဘာကြီး ပိုလင်းလက်လာတယ်။",
      intro: "ပျော်ရွှင်မှု၊ အံ့ဩစရာတွေနဲ့ မင်းနှစ်သက်တဲ့အရာတွေ ပြည့်နေတဲ့ နှစ်သစ်လေးဖြစ်ပါစေ။"
    }
  },
  relationshipStartDate: "2025-08-05T00:00:00", // August 5, 2025.
  anniversaryDate: "2025-08-05", // Annual anniversary countdown date.
  milestones: [
    // Add real milestones when you have a start date, for example:
    // { days: 100, label: "100 days together" },
    // { days: 365, label: "One year together" }
  ],
  theme: "lavender-dream", // lavender-dream | romantic-pink | warm-sunset
  enableMusic: false,
  musicFile: "", // Example: "assets/audio/our-song.mp3". Use audio you have permission to use.
  voiceNoteFile: "", // Optional local file, e.g. "assets/audio/voice-note.mp3".
  fontFiles: {
    primary: "fonts/MyanmarKalay.ttf",
    handwriting: "fonts/UniMyanmarWaitzar.ttf",
    typewriter: "fonts/UniMyanmarAyarTypewriter.ttf"
  },
  memories: [
    { title: "The day our paths crossed", date: "A beautiful beginning", category: "Firsts", image: "", alt: "A favorite photo from the day we met", location: "", quote: "Somehow, the world felt a little brighter.", description: "The start of a story I’m so glad we get to write together.", tint: "lavender" },
    { title: "Our first long conversation", date: "One lovely afternoon", category: "Firsts", image: "", alt: "A photo from a favorite conversation", location: "", quote: "I could have listened to you all day.", description: "One conversation turned into many, and every one felt like a little gift.", tint: "sage" },
    { title: "Laughing until it hurt", date: "A day that still makes me smile", category: "Funny", image: "", alt: "A photo from a moment that made us laugh", location: "", quote: "We really do make our own kind of fun.", description: "The kind of laughter that makes an ordinary day unforgettable.", tint: "rose" },
    { title: "A date made of little things", date: "Just us, just right", category: "Dates", image: "", alt: "A photo from a favorite day together", location: "", quote: "My favorite place is wherever you are.", description: "Good food, wandering together, and nowhere else we needed to be.", tint: "cream" },
    { title: "An ordinary day with you", date: "A quiet favorite", category: "Special", image: "", alt: "A photo from a peaceful day together", location: "", quote: "The little moments are the big ones.", description: "Nothing extraordinary happened, and somehow it became one of my favorite days.", tint: "lavender" },
    { title: "A little adventure", date: "Somewhere new together", category: "Funny", image: "", alt: "A photo from a small adventure", location: "", quote: "Let’s get a little lost again sometime.", description: "Every new place feels warmer when I get to explore it with you.", tint: "sage" },
    { title: "Still choosing you", date: "Today and all the days ahead", category: "Special", image: "", alt: "A recent favorite photo of us", location: "", quote: "My favorite story is the one we’re still making.", description: "Here’s to all the tiny moments and beautiful chapters still to come.", tint: "rose" }
  ],
  gallery: [
    // Site-published images can use paths like "assets/images/first-photo.jpg".
    { image: "", alt: "A favorite photo from the day we met", caption: "The first hello", date: "A beautiful beginning", note: "The start of my favorite story.", tint: "lavender" },
    { image: "", alt: "A favorite afternoon together", caption: "A slow afternoon", date: "One lovely day", note: "Nothing on the schedule but time with you.", tint: "sage" },
    { image: "", alt: "A moment that made us laugh", caption: "Our kind of silly", date: "A day full of laughter", note: "Still smiling when I think about it.", tint: "rose" },
    { image: "", alt: "A favorite date together", caption: "Just the two of us", date: "A little date", note: "Good food and my favorite company.", tint: "cream" },
    { image: "", alt: "A peaceful moment together", caption: "The quiet moments", date: "A simple favorite", note: "Ordinary days feel lovely beside you.", tint: "sage" },
    { image: "", alt: "A recent favorite memory together", caption: "More to come", date: "Our next chapter", note: "I can’t wait for all the memories ahead.", tint: "lavender" }
  ],
  loveNotes: [
    "မင်းရဲ့အပြုံးလေးက သာမန်နေ့ရက်တွေကို အထူးနေ့လေးတွေ ဖြစ်စေတယ်။",
    "မင်းနဲ့အတူ ရယ်မောရတာ ကိုယ်အကြိုက်ဆုံးအချိန်လေးပါ။",
    "မင်းနဲ့ စကားနည်းနည်းပြောလိုက်ရုံနဲ့ ကိုယ့်နေ့လေး ပိုကောင်းသွားတယ်။",
    "မင်းသတိမထားမိတဲ့ အသေးစိတ်လေးတွေကိုတောင် ကိုယ်ချစ်တယ်။",
    "ကိုယ့်စိတ်ကူးပေါက်ရာလေးတွေ မင်းကိုပြောပြရတာ သဘောကျတယ်။",
    "မင်းက ကိုယ့်ဘဝထဲ ပျော်ရွှင်မှုတွေ ယူဆောင်လာပေးတယ်။",
    "အတူဖန်တီးနေတဲ့ အမှတ်တရလေးတွေကို ကိုယ်မြတ်နိုးတယ်။",
    "အရေးအကြီးဆုံးက မင်းကို ကိုယ်အချစ်ဆုံးသူလို့ ခေါ်ခွင့်ရတာပါ။"
  ],
  openWhenMessages: [
    { title: "Open when you’re sad", message: "Hey, my love. အခုအချိန်မှာ မင်းဘေးမှာရှိပြီး အကြီးကြီးဖက်ပေးနိုင်ရင် ကောင်းမှာပဲ။ အမြဲပျော်နေစရာမလိုပါဘူး။ ခဏနား၊ အသက်ရှူပြီး မင်းက ဘယ်လောက်အရေးပါတဲ့သူလဲဆိုတာ သတိရပါ။ ဒီစာလေးက မင်းနေ့ကို နည်းနည်းလေးပဲဖြစ်ဖြစ် ပိုလင်းစေဖို့ မျှော်လင့်ပါတယ်။ ♡" },
    { title: "Open when you miss me", message: "အခု မင်းဘေးမှာရှိနေနိုင်ရင် အကောင်းဆုံးပဲ။ အခုတော့ ကိုယ်မင်းကို နွေးနွေးထွေးထွေးဖက်ထားတယ်လို့ စိတ်ကူးပြီး ကိုယ့်အတွက် မင်းဘယ်လောက်အဓိပ္ပာယ်ရှိလဲဆိုတာ သတိရပေးပါ။ ♡" },
    { title: "Open when you feel tired", message: "အရာအားလုံးကို ပြည့်စုံအောင်လုပ်ဖို့ မလိုဘူး၊ အချိန်တိုင်းလည်း ကြံ့ခိုင်နေစရာမလိုဘူး။ နည်းနည်းနားပြီး ကိုယ့်ကိုယ်ကို ဂရုစိုက်ပါ။ ကိုယ်က မင်းဘက်မှာ အမြဲရှိနေတယ်။ ♡" },
    { title: "Open when you need a reminder", message: "ဒီနေ့ မေ့နေရင် သတိရပါ—မင်းက တန်ဖိုးရှိတယ်၊ လူတွေက မင်းကို လေးစားတန်ဖိုးထားကြတယ်၊ မင်းရှိနေလို့ ကိုယ့်ကမ္ဘာလေး ပိုလှပတယ်။ ♡" }
  ],
  starMessages: [
    "မင်းကြောင့် ကိုယ့်သာမန်နေ့ရက်လေးတွေ အထူးဖြစ်လာတယ်။",
    "ကိုယ်အကြိုက်ဆုံး အမှတ်တရတချို့ထဲမှာ မင်းပါနေတယ်။",
    "မင်းက ကိုယ့်ဘဝရဲ့ ချိုမြိန်တဲ့အပိုင်းလေးတစ်ခုပါ။",
    "အမှတ်တရလှလှလေးတွေ အတူဆက်ဖန်တီးကြရအောင်။",
    "မင်းက ကမ္ဘာပေါ်က ပျော်ရွှင်မှုလေးတွေ အားလုံးနဲ့ ထိုက်တန်တယ်။",
    "အချိန်တစ်ခုကို ပြန်ရွေးခွင့်ရရင် မင်းနဲ့အတူ ရယ်မောခဲ့တဲ့အချိန်လေးကို ထပ်ရွေးမယ်။"
  ],
  loveLetter: [
    "ချစ်ရသူလေးရေ၊",
    "ကိုယ့်ခံစားချက်အားလုံးကို စကားလုံးတွေနဲ့ ပြောပြဖို့ အမြဲမလွယ်ပေမယ့် ဒီအင်တာနက်ထောင့်လေးကို မင်းတစ်ယောက်တည်းအတွက် ဖန်တီးချင်ခဲ့တယ်။",
    "အတူဖန်တီးခဲ့တဲ့ အမှတ်တရတိုင်း၊ ရယ်စရာစကားဝိုင်းလေးတိုင်း၊ အတူမျှဝေခဲ့တဲ့ အခိုက်အတန့်တိုင်းက မင်းထင်ထားတာထက် ပိုအဓိပ္ပာယ်ရှိတယ်။",
    "ကိုယ့်ကို ပျော်ရွှင်စေဖို့ မင်းထူးထူးခြားခြား ဘာမှလုပ်စရာမလိုဘူး။ မင်းနဲ့ စကားပြောရုံနဲ့ သာမန်နေ့လေးတစ်နေ့ကတောင် ထူးခြားသွားတတ်တယ်။",
    "ဒီကမ္ဘာလေးကို ပြန်လာတိုင်း မင်းကို တန်ဖိုးထားပြီး ဂရုစိုက်တဲ့သူတစ်ယောက် ရှိတယ်၊ မင်းဘဝထဲမှာ ရှိနေရတာကို ကံကောင်းတယ်လို့ ခံစားရတယ်ဆိုတာ သတိရပါ။",
    "ကိုယ့်ဇာတ်လမ်းလေးထဲ ပါဝင်ပေးလို့ ကျေးဇူးတင်ပါတယ်။ မဖန်တီးရသေးတဲ့ အမှတ်တရတွေနဲ့ မသွားရသေးတဲ့ နေရာတွေကို အတူမျှဝေဖို့ မျှော်လင့်နေတယ်။",
    "ဒီ website လေးက ရိုးရှင်းနေပေမယ့် အစိတ်အပိုင်းတိုင်းကို မင်းကိုစိတ်ထဲထားပြီး ဖန်တီးထားတာပါ။",
    "မင်းမှတ်ထားစေချင်တဲ့ အချက်တစ်ခုကတော့—မင်းဟာ ကိုယ့်အတွက် အများကြီးထူးခြားတဲ့သူပါ။",
    "မေတ္တာများစွာဖြင့်၊",
    "မင်းရဲ့အချစ်ဆုံးသူ ♡"
  ]
};
