/*
 * PERSONALIZE THIS FILE FIRST.
 * Replace names, dates, messages and local image paths. Empty image paths show
 * a designed placeholder. Sample memories are deliberately generic examples.
 */
window.CONFIG = {
  projectName: "Our Little Universe",
  recipientName: "Her Name",
  senderName: "Your Name",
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
    // Replace these clearly marked sample stories with your real memories.
    { title: "Sample memory 1 · edit me", date: "Add a date", category: "Firsts", image: "", alt: "Add a photo from the day you first met", location: "", quote: "Add a little quote", description: "This is editable sample content. Replace it with the story of the day you first met.", tint: "lavender" },
    { title: "Sample memory 2 · edit me", date: "Add a date", category: "Firsts", image: "", alt: "Add a photo from your first conversation", location: "", quote: "Add a little quote", description: "This is editable sample content. Replace it with the story of your first conversation.", tint: "sage" },
    { title: "Sample memory 3 · edit me", date: "Add a date", category: "Funny", image: "", alt: "Add a photo from a moment that made you smile", location: "", quote: "Add a little quote", description: "This is editable sample content. Replace it with a silly moment that still makes you laugh.", tint: "rose" },
    { title: "Sample memory 4 · edit me", date: "Add a date", category: "Dates", image: "", alt: "Add a photo from a favorite day together", location: "", quote: "Add a little quote", description: "This is editable sample content. Replace it with the story of your favorite day together.", tint: "cream" },
    { title: "Sample memory 5 · edit me", date: "Add a date", category: "Special", image: "", alt: "Add a photo from a special moment", location: "", quote: "Add a little quote", description: "This is editable sample content. Replace it with a moment when you realized how special this person is to you.", tint: "lavender" },
    { title: "Sample memory 6 · edit me", date: "Add a date", category: "Funny", image: "", alt: "Add a photo from a funny moment", location: "", quote: "Add a little quote", description: "This is editable sample content. Replace it with another moment that makes you both smile.", tint: "sage" },
    { title: "Sample memory 7 · edit me", date: "Add a date", category: "Special", image: "", alt: "Add a recent favorite memory photo", location: "", quote: "Add a little quote", description: "This is editable sample content. Replace it with your most recent favorite memory.", tint: "rose" }
  ],
  gallery: [
    // Add local images like "assets/images/first-photo.jpg". Empty paths render a graceful placeholder.
    { image: "", alt: "Example memory photo one", caption: "Add a caption", date: "Add a date", note: "Add a little note", tint: "lavender" },
    { image: "", alt: "Example memory photo two", caption: "Add a caption", date: "Add a date", note: "Add a little note", tint: "sage" },
    { image: "", alt: "Example memory photo three", caption: "Add a caption", date: "Add a date", note: "Add a little note", tint: "rose" },
    { image: "", alt: "Example memory photo four", caption: "Add a caption", date: "Add a date", note: "Add a little note", tint: "cream" },
    { image: "", alt: "Example memory photo five", caption: "Add a caption", date: "Add a date", note: "Add a little note", tint: "sage" },
    { image: "", alt: "Example memory photo six", caption: "Add a caption", date: "Add a date", note: "Add a little note", tint: "lavender" }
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
