/* الجزء الثاني من A1: 14 يوم (15-28) + خريطة المستويات */
(function () {
  var P2 = [
 {
  "n": 15,
  "title": "بيتي",
  "goal": "تتكلم عن بيتك وأوضتك، وتقول الحاجة فين، وتسأل عن الحمام والمفتاح.",
  "items": [
   {
    "w": "Home",
    "ar": "البيت (مكان السكن)",
    "pr": "هوم",
    "ex": "I am at home now.",
    "exAr": "أنا في البيت دلوقتي."
   },
   {
    "w": "House",
    "ar": "بيت",
    "pr": "هاوس",
    "ex": "This is my house.",
    "exAr": "ده بيتي."
   },
   {
    "w": "Room",
    "ar": "أوضة",
    "pr": "روم",
    "ex": "This is my room.",
    "exAr": "دي أوضتي."
   },
   {
    "w": "In my room",
    "ar": "في أوضتي",
    "pr": "إن ماي روم",
    "ex": "My book is in my room.",
    "exAr": "كتابي في أوضتي."
   },
   {
    "w": "Table",
    "ar": "طرابيزة",
    "pr": "تيبل",
    "ex": "This is the table.",
    "exAr": "دي الطرابيزة."
   },
   {
    "w": "Door",
    "ar": "باب",
    "pr": "دور",
    "ex": "Open the door, please.",
    "exAr": "افتح الباب لو سمحت."
   },
   {
    "w": "Close",
    "ar": "يقفل",
    "pr": "كلوز",
    "ex": "Close the door, please.",
    "exAr": "اقفل الباب لو سمحت."
   },
   {
    "w": "Key",
    "ar": "مفتاح",
    "pr": "كي",
    "ex": "Where is the key?",
    "exAr": "المفتاح فين؟"
   },
   {
    "w": "On the table",
    "ar": "على الطرابيزة",
    "pr": "أون ذا تيبل",
    "ex": "The key is on the table.",
    "exAr": "المفتاح على الطرابيزة."
   },
   {
    "w": "Under the table",
    "ar": "تحت الطرابيزة",
    "pr": "أندر ذا تيبل",
    "ex": "The key is under the table.",
    "exAr": "المفتاح تحت الطرابيزة."
   },
   {
    "w": "Bed",
    "ar": "سرير",
    "pr": "بيد",
    "ex": "My bed is here.",
    "exAr": "سريري هنا."
   },
   {
    "w": "Window",
    "ar": "شباك",
    "pr": "ويندو",
    "ex": "The window is open.",
    "exAr": "الشباك مفتوح."
   },
   {
    "w": "Open",
    "ar": "يفتح",
    "pr": "أوبن",
    "ex": "Open the window, please.",
    "exAr": "افتح الشباك لو سمحت."
   },
   {
    "w": "Chair",
    "ar": "كرسي",
    "pr": "تشير",
    "ex": "This is my chair.",
    "exAr": "ده كرسيي."
   },
   {
    "w": "Kitchen",
    "ar": "مطبخ",
    "pr": "كيتشن",
    "ex": "The kitchen is near the door.",
    "exAr": "المطبخ جنب الباب."
   },
   {
    "w": "Bathroom",
    "ar": "حمام",
    "pr": "باثروم",
    "ex": "Where is the bathroom?",
    "exAr": "الحمام فين؟"
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: This is my room. واسأل: Where is the key?",
  "write": "اكتب 3 جمل عن أوضتك: السرير فين، والشباك، والباب.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "Where is the key?",
    "qAr": "المفتاح فين؟",
    "a": "It is on the table.",
    "aAr": "هو على الطرابيزة."
   },
   {
    "q": "Is the window open?",
    "qAr": "الشباك مفتوح؟",
    "a": "Yes, it is open.",
    "aAr": "أيوه، هو مفتوح."
   },
   {
    "q": "Where is the bathroom?",
    "qAr": "الحمام فين؟",
    "a": "It is near the kitchen.",
    "aAr": "هو جنب المطبخ."
   }
  ]
 },
 {
  "n": 16,
  "title": "شغلتي",
  "goal": "تقول بتشتغل فين وإيه شغلانتك، وتسأل حد عن شغله.",
  "items": [
   {
    "w": "Work",
    "ar": "يشتغل",
    "pr": "وورك",
    "ex": "I work in Cairo.",
    "exAr": "أنا بشتغل في القاهرة."
   },
   {
    "w": "Where do you work?",
    "ar": "بتشتغل فين؟",
    "pr": "وير دو يو وورك",
    "ex": "Where do you work?",
    "exAr": "بتشتغل فين؟"
   },
   {
    "w": "Company",
    "ar": "شركة",
    "pr": "كومبني",
    "ex": "I work in a company.",
    "exAr": "أنا بشتغل في شركة."
   },
   {
    "w": "I work every day",
    "ar": "أنا بشتغل كل يوم",
    "pr": "آي وورك إفري داي",
    "ex": "I work every day.",
    "exAr": "أنا بشتغل كل يوم."
   },
   {
    "w": "Money",
    "ar": "فلوس",
    "pr": "موني",
    "ex": "I want money.",
    "exAr": "أنا عايز فلوس."
   },
   {
    "w": "Job",
    "ar": "شغلانة",
    "pr": "جوب",
    "ex": "My job is good.",
    "exAr": "شغلانتي كويسة."
   },
   {
    "w": "I like my job",
    "ar": "أنا بحب شغلتي",
    "pr": "آي لايك ماي جوب",
    "ex": "I like my job.",
    "exAr": "أنا بحب شغلتي."
   },
   {
    "w": "Free",
    "ar": "فاضي",
    "pr": "فري",
    "ex": "I am free today.",
    "exAr": "أنا فاضي النهاردة."
   },
   {
    "w": "Shop",
    "ar": "محل",
    "pr": "شوب",
    "ex": "I work in a shop.",
    "exAr": "أنا بشتغل في محل."
   },
   {
    "w": "Cook",
    "ar": "طباخ",
    "pr": "كوك",
    "ex": "My father is a cook.",
    "exAr": "بابا طباخ."
   },
   {
    "w": "Driver",
    "ar": "سواق",
    "pr": "درايفر",
    "ex": "He is a driver.",
    "exAr": "هو سواق."
   },
   {
    "w": "An engineer",
    "ar": "مهندس",
    "pr": "إن إنجينير",
    "ex": "My brother is an engineer.",
    "exAr": "أخويا مهندس."
   },
   {
    "w": "Office",
    "ar": "مكتب",
    "pr": "أوفيس",
    "ex": "I work in an office.",
    "exAr": "أنا بشتغل في مكتب."
   },
   {
    "w": "Nurse",
    "ar": "ممرضة",
    "pr": "نيرس",
    "ex": "She is a nurse.",
    "exAr": "هي ممرضة."
   },
   {
    "w": "Farmer",
    "ar": "فلاح",
    "pr": "فارمر",
    "ex": "He is a farmer.",
    "exAr": "هو فلاح."
   },
   {
    "w": "Boss",
    "ar": "المدير",
    "pr": "بوس",
    "ex": "My boss is here.",
    "exAr": "المدير هنا."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I work in a shop. واسأل: Where do you work?",
  "write": "اكتب 3 جمل: شغلانتك، مكان الشغل، وحد من عيلتك بيشتغل إيه.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "Where do you work?",
    "qAr": "بتشتغل فين؟",
    "a": "I work in a shop in Cairo.",
    "aAr": "أنا بشتغل في محل في القاهرة."
   },
   {
    "q": "Is your job good?",
    "qAr": "شغلانتك كويسة؟",
    "a": "Yes, I like my job.",
    "aAr": "أيوه، أنا بحب شغلتي."
   },
   {
    "q": "What is your job?",
    "qAr": "شغلانتك إيه؟",
    "a": "I am a teacher.",
    "aAr": "أنا مدرس."
   }
  ]
 },
 {
  "n": 17,
  "title": "يومي من الصبح",
  "goal": "تحكي يومك بالترتيب: بتصحى امتى، بتاكل إيه، وبترجع البيت امتى.",
  "items": [
   {
    "w": "Go to work",
    "ar": "يروح الشغل",
    "pr": "جو تو وورك",
    "ex": "I go to work at eight.",
    "exAr": "أنا بروح الشغل الساعة تمانية."
   },
   {
    "w": "Late",
    "ar": "متأخر",
    "pr": "ليت",
    "ex": "Sorry, I am late.",
    "exAr": "آسف، أنا متأخر."
   },
   {
    "w": "Come home",
    "ar": "يرجع البيت",
    "pr": "كم هوم",
    "ex": "I come home at six.",
    "exAr": "أنا برجع البيت الساعة ستة."
   },
   {
    "w": "Hands",
    "ar": "إيدين",
    "pr": "هاندز",
    "ex": "My hands are here.",
    "exAr": "إيديّا هنا."
   },
   {
    "w": "Face",
    "ar": "وش",
    "pr": "فيس",
    "ex": "This is my face.",
    "exAr": "ده وشي."
   },
   {
    "w": "At night",
    "ar": "بالليل",
    "pr": "آت نايت",
    "ex": "I come home at night.",
    "exAr": "برجع البيت بالليل."
   },
   {
    "w": "Eat",
    "ar": "ياكل",
    "pr": "إيت",
    "ex": "I eat bread.",
    "exAr": "أنا باكل عيش."
   },
   {
    "w": "Sleep",
    "ar": "ينام",
    "pr": "سليب",
    "ex": "I sleep at eleven.",
    "exAr": "أنا بنام الساعة حداشر."
   },
   {
    "w": "Dinner",
    "ar": "عشا",
    "pr": "دينر",
    "ex": "I eat dinner at nine.",
    "exAr": "أنا بتعشى الساعة تسعة."
   },
   {
    "w": "Lunch",
    "ar": "غدا",
    "pr": "لانش",
    "ex": "I eat lunch at two.",
    "exAr": "أنا بتغدى الساعة اتنين."
   },
   {
    "w": "Wash",
    "ar": "يغسل",
    "pr": "ووش",
    "ex": "I wash my hands.",
    "exAr": "أنا بغسل إيديا."
   },
   {
    "w": "Every morning",
    "ar": "كل صباح",
    "pr": "إفري مورنينج",
    "ex": "I wash my face every morning.",
    "exAr": "بغسل وشي كل صباح."
   },
   {
    "w": "Wake up",
    "ar": "يصحى",
    "pr": "ويك أب",
    "ex": "I wake up at seven.",
    "exAr": "أنا بصحى الساعة سبعة."
   },
   {
    "w": "Then",
    "ar": "بعد كده",
    "pr": "ذين",
    "ex": "I wake up, then I go to work.",
    "exAr": "بصحى، بعد كده بروح الشغل."
   },
   {
    "w": "Early",
    "ar": "بدري",
    "pr": "إيرلي",
    "ex": "I wake up early.",
    "exAr": "أنا بصحى بدري."
   },
   {
    "w": "Breakfast",
    "ar": "فطار",
    "pr": "بريكفاست",
    "ex": "I eat breakfast at eight.",
    "exAr": "أنا بفطر الساعة تمانية."
   },
   {
    "w": "Before",
    "ar": "قبل",
    "pr": "بيفور",
    "ex": "I wash my face before breakfast.",
    "exAr": "بغسل وشي قبل الفطار."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I wake up at seven. I go to work at eight.",
  "write": "اكتب 4 جمل عن يومك من الصبح للليل.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "What time do you wake up?",
    "qAr": "بتصحى الساعة كام؟",
    "a": "I wake up at seven every morning.",
    "aAr": "بصحى الساعة سبعة كل صباح."
   },
   {
    "q": "Do you work every day?",
    "qAr": "بتشتغل كل يوم؟",
    "a": "No, not every day.",
    "aAr": "لأ، مش كل يوم."
   },
   {
    "q": "What time do you sleep?",
    "qAr": "بتنام الساعة كام؟",
    "a": "I sleep at eleven at night.",
    "aAr": "بنام الساعة حداشر بالليل."
   }
  ]
 },
 {
  "n": 18,
  "title": "الأسبوع والمواعيد",
  "goal": "تتكلم عن أيام الأسبوع، وتحدد ميعاد، وتقول إنت فاضي امتى.",
  "items": [
   {
    "w": "Year",
    "ar": "سنة",
    "pr": "يير",
    "ex": "This year I study English.",
    "exAr": "السنة دي بذاكر إنجليزي."
   },
   {
    "w": "Meeting",
    "ar": "اجتماع",
    "pr": "ميتينج",
    "ex": "I have a meeting today.",
    "exAr": "عندي اجتماع النهاردة."
   },
   {
    "w": "Week",
    "ar": "أسبوع",
    "pr": "ويك",
    "ex": "This week I am busy.",
    "exAr": "الأسبوع ده أنا مشغول."
   },
   {
    "w": "Next week",
    "ar": "الأسبوع الجاي",
    "pr": "نيكست ويك",
    "ex": "Next week I am free.",
    "exAr": "الأسبوع الجاي أنا فاضي."
   },
   {
    "w": "Month",
    "ar": "شهر",
    "pr": "مانث",
    "ex": "Next month I am free.",
    "exAr": "الشهر الجاي أنا فاضي."
   },
   {
    "w": "Free time",
    "ar": "وقت فاضي",
    "pr": "فري تايم",
    "ex": "I have free time today.",
    "exAr": "عندي وقت فاضي النهاردة."
   },
   {
    "w": "Busy day",
    "ar": "يوم مشغول",
    "pr": "بيزي داي",
    "ex": "Today is a busy day.",
    "exAr": "النهاردة يوم مشغول."
   },
   {
    "w": "Tonight",
    "ar": "الليلة",
    "pr": "تونايت",
    "ex": "I am free tonight.",
    "exAr": "أنا فاضي الليلة."
   },
   {
    "w": "Appointment",
    "ar": "ميعاد",
    "pr": "أبوينتمنت",
    "ex": "I have an appointment at five.",
    "exAr": "عندي ميعاد الساعة خمسة."
   },
   {
    "w": "Monday",
    "ar": "الاتنين",
    "pr": "ماندي",
    "ex": "I work on Monday.",
    "exAr": "أنا بشتغل يوم الاتنين."
   },
   {
    "w": "Tuesday",
    "ar": "التلات",
    "pr": "تيوزدي",
    "ex": "I am free on Tuesday.",
    "exAr": "أنا فاضي يوم التلات."
   },
   {
    "w": "Wednesday",
    "ar": "الأربع",
    "pr": "وينزدي",
    "ex": "I have a meeting on Wednesday.",
    "exAr": "عندي اجتماع يوم الأربع."
   },
   {
    "w": "Thursday",
    "ar": "الخميس",
    "pr": "ثرزدي",
    "ex": "I work on Thursday.",
    "exAr": "أنا بشتغل يوم الخميس."
   },
   {
    "w": "Friday",
    "ar": "الجمعة",
    "pr": "فرايدي",
    "ex": "Friday is a good day.",
    "exAr": "الجمعة يوم كويس."
   },
   {
    "w": "See you on Monday",
    "ar": "أشوفك يوم الاتنين",
    "pr": "سي يو أون ماندي",
    "ex": "See you on Monday!",
    "exAr": "أشوفك يوم الاتنين!"
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I am free on Tuesday. واسأل: What time is the meeting?",
  "write": "اكتب 3 جمل: يوم فاضي، ميعاد عندك، والأسبوع الجاي.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "Are you free on Tuesday?",
    "qAr": "إنت فاضي يوم التلات؟",
    "a": "Yes, I have free time on Tuesday.",
    "aAr": "أيوه، عندي وقت فاضي يوم التلات."
   },
   {
    "q": "What time is the meeting?",
    "qAr": "الاجتماع الساعة كام؟",
    "a": "The meeting is on Wednesday at five.",
    "aAr": "الاجتماع يوم الأربع الساعة خمسة."
   },
   {
    "q": "See you next week!",
    "qAr": "أشوفك الأسبوع الجاي!",
    "a": "See you on Monday. Goodbye!",
    "aAr": "أشوفك يوم الاتنين. سلام!"
   }
  ]
 },
 {
  "n": 19,
  "title": "هدومي",
  "goal": "تشتري هدوم، وتسأل عن المقاس والسعر، وتجرب.",
  "items": [
   {
    "w": "New",
    "ar": "جديد",
    "pr": "نيو",
    "ex": "This is new.",
    "exAr": "ده جديد."
   },
   {
    "w": "Try",
    "ar": "يجرب",
    "pr": "تراي",
    "ex": "Can I try it?",
    "exAr": "أقدر أجربه؟"
   },
   {
    "w": "Size",
    "ar": "مقاس",
    "pr": "سايز",
    "ex": "What size?",
    "exAr": "مقاس إيه؟"
   },
   {
    "w": "Small",
    "ar": "صغير",
    "pr": "سمول",
    "ex": "I want a small size.",
    "exAr": "عايز مقاس صغير."
   },
   {
    "w": "Dress",
    "ar": "فستان",
    "pr": "دريس",
    "ex": "The dress is red.",
    "exAr": "الفستان أحمر."
   },
   {
    "w": "Clothes",
    "ar": "هدوم",
    "pr": "كلوذز",
    "ex": "I like my clothes.",
    "exAr": "أنا بحب هدومي."
   },
   {
    "w": "Bag",
    "ar": "شنطة",
    "pr": "باج",
    "ex": "My bag is here.",
    "exAr": "شنطتي هنا."
   },
   {
    "w": "Shoes",
    "ar": "جزمة",
    "pr": "شوز",
    "ex": "My shoes are here.",
    "exAr": "جزمتي هنا."
   },
   {
    "w": "Buy",
    "ar": "يشتري",
    "pr": "باي",
    "ex": "I want to buy shoes.",
    "exAr": "عايز أشتري جزمة."
   },
   {
    "w": "Hat",
    "ar": "كاب",
    "pr": "هات",
    "ex": "The hat is red.",
    "exAr": "الكاب أحمر."
   },
   {
    "w": "Shirt",
    "ar": "قميص",
    "pr": "شيرت",
    "ex": "This shirt is blue.",
    "exAr": "القميص ده أزرق."
   },
   {
    "w": "Big",
    "ar": "كبير",
    "pr": "بيج",
    "ex": "This shirt is big.",
    "exAr": "القميص ده كبير."
   },
   {
    "w": "Wear",
    "ar": "يلبس",
    "pr": "وير",
    "ex": "I wear a shirt at work.",
    "exAr": "أنا بلبس قميص في الشغل."
   },
   {
    "w": "Jacket",
    "ar": "جاكيت",
    "pr": "جاكيت",
    "ex": "I wear a jacket at night.",
    "exAr": "بلبس جاكيت بالليل."
   },
   {
    "w": "Trousers",
    "ar": "بنطلون",
    "pr": "تراوزرز",
    "ex": "The trousers are new.",
    "exAr": "البنطلون جديد."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: Can I try this shirt? واسأل: Do you have a small size?",
  "write": "اكتب 3 جمل: هدومك، مقاسك، وحاجة عايز تشتريها.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "Can I try this shirt?",
    "qAr": "أقدر أجرب القميص ده؟",
    "a": "Yes. What size?",
    "aAr": "أيوه. مقاس إيه؟"
   },
   {
    "q": "Do you have a small size?",
    "qAr": "عندك مقاس صغير؟",
    "a": "Yes, here it is.",
    "aAr": "أيوه، اهو."
   },
   {
    "q": "How much is this bag?",
    "qAr": "الشنطة دي بكام؟",
    "a": "It is one hundred.",
    "aAr": "بميت."
   }
  ]
 },
 {
  "n": 20,
  "title": "في المطعم",
  "goal": "تطلب أكل بأدب، وتطلب الحساب، وتتكلم مع الجرسون.",
  "items": [
   {
    "w": "I would like",
    "ar": "أنا عايز (بأسلوب مؤدب)",
    "pr": "آي وود لايك",
    "ex": "I would like water, please.",
    "exAr": "أنا عايز مية لو سمحت."
   },
   {
    "w": "Order",
    "ar": "يطلب",
    "pr": "أوردر",
    "ex": "I want to order now.",
    "exAr": "عايز أطلب دلوقتي."
   },
   {
    "w": "Bill",
    "ar": "الحساب",
    "pr": "بيل",
    "ex": "The bill, please.",
    "exAr": "الحساب لو سمحت."
   },
   {
    "w": "Restaurant",
    "ar": "مطعم",
    "pr": "ريستورانت",
    "ex": "This restaurant is good.",
    "exAr": "المطعم ده كويس."
   },
   {
    "w": "Glass",
    "ar": "كوباية",
    "pr": "جلاس",
    "ex": "This is my glass.",
    "exAr": "دي كوبايتي."
   },
   {
    "w": "Cash or card?",
    "ar": "كاش ولا كارت؟",
    "pr": "كاش أور كارد",
    "ex": "Cash or card? Cash, please.",
    "exAr": "كاش ولا كارت؟ كاش لو سمحت."
   },
   {
    "w": "Plate",
    "ar": "طبق",
    "pr": "بليت",
    "ex": "The plate is here.",
    "exAr": "الطبق هنا."
   },
   {
    "w": "Sugar",
    "ar": "سكر",
    "pr": "شوجر",
    "ex": "No sugar, please.",
    "exAr": "من غير سكر لو سمحت."
   },
   {
    "w": "Salt",
    "ar": "ملح",
    "pr": "سولت",
    "ex": "Salt, please.",
    "exAr": "ملح لو سمحت."
   },
   {
    "w": "Menu",
    "ar": "منيو",
    "pr": "مينيو",
    "ex": "The menu, please.",
    "exAr": "المنيو لو سمحت."
   },
   {
    "w": "Knife",
    "ar": "سكينة",
    "pr": "نايف",
    "ex": "The knife is here.",
    "exAr": "السكينة هنا."
   },
   {
    "w": "Waiter",
    "ar": "جرسون",
    "pr": "ويتر",
    "ex": "The waiter is here.",
    "exAr": "الجرسون هنا."
   },
   {
    "w": "Fork",
    "ar": "شوكة",
    "pr": "فورك",
    "ex": "I need a fork.",
    "exAr": "عايز شوكة."
   },
   {
    "w": "Spoon",
    "ar": "معلقة",
    "pr": "سبون",
    "ex": "I need a spoon.",
    "exAr": "عايز معلقة."
   },
   {
    "w": "Table for two",
    "ar": "طرابيزة لاتنين",
    "pr": "تيبل فور تو",
    "ex": "A table for two, please.",
    "exAr": "طرابيزة لاتنين لو سمحت."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I would like chicken and rice, please. وقول: The bill, please.",
  "write": "اكتب 3 جمل: طلبك، طلب صاحبك، والحساب.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "A table for two, please.",
    "qAr": "طرابيزة لاتنين لو سمحت.",
    "a": "Yes, come here, please.",
    "aAr": "أيوه، تعالى هنا لو سمحت."
   },
   {
    "q": "I would like chicken and rice, please.",
    "qAr": "أنا عايز فراخ ورز لو سمحت.",
    "a": "Yes, one minute.",
    "aAr": "أيوه، لحظة واحدة."
   },
   {
    "q": "The bill, please.",
    "qAr": "الحساب لو سمحت.",
    "a": "Cash or card?",
    "aAr": "كاش ولا كارت؟"
   }
  ]
 },
 {
  "n": 21,
  "title": "السفر",
  "goal": "تسأل عن المطار والطيارة والتذكرة والبوابة، وتقول إنت مسافر امتى.",
  "items": [
   {
    "w": "One way",
    "ar": "اتجاه واحد",
    "pr": "وَن وي",
    "ex": "One way, please.",
    "exAr": "اتجاه واحد لو سمحت."
   },
   {
    "w": "Leave",
    "ar": "يمشي",
    "pr": "ليف",
    "ex": "I leave on Monday.",
    "exAr": "أنا بمشي يوم الاتنين."
   },
   {
    "w": "Train",
    "ar": "قطر",
    "pr": "ترين",
    "ex": "The train is late.",
    "exAr": "القطر متأخر."
   },
   {
    "w": "Travel",
    "ar": "يسافر",
    "pr": "ترافل",
    "ex": "I travel on Monday.",
    "exAr": "أنا بسافر يوم الاتنين."
   },
   {
    "w": "Arrive",
    "ar": "يوصل",
    "pr": "أرايف",
    "ex": "I arrive at eight.",
    "exAr": "أنا بوصل الساعة تمانية."
   },
   {
    "w": "Seat",
    "ar": "كرسي (في الطيارة)",
    "pr": "سيت",
    "ex": "My seat is here.",
    "exAr": "كرسيي هنا."
   },
   {
    "w": "Window seat",
    "ar": "كرسي جنب الشباك",
    "pr": "ويندو سيت",
    "ex": "I want a window seat.",
    "exAr": "عايز كرسي جنب الشباك."
   },
   {
    "w": "Flight",
    "ar": "رحلة",
    "pr": "فلايت",
    "ex": "My flight is at eight.",
    "exAr": "رحلتي الساعة تمانية."
   },
   {
    "w": "Ticket",
    "ar": "تذكرة",
    "pr": "تيكت",
    "ex": "I have a ticket.",
    "exAr": "عندي تذكرة."
   },
   {
    "w": "Return",
    "ar": "رايح جاي",
    "pr": "ريتيرن",
    "ex": "A return ticket, please.",
    "exAr": "تذكرة رايح جاي لو سمحت."
   },
   {
    "w": "Plane",
    "ar": "طيارة",
    "pr": "بلين",
    "ex": "The plane is here.",
    "exAr": "الطيارة هنا."
   },
   {
    "w": "Gate",
    "ar": "بوابة",
    "pr": "جيت",
    "ex": "Where is the gate?",
    "exAr": "البوابة فين؟"
   },
   {
    "w": "Airport",
    "ar": "مطار",
    "pr": "إيربورت",
    "ex": "The airport is near.",
    "exAr": "المطار قريب."
   },
   {
    "w": "Luggage",
    "ar": "شنط السفر",
    "pr": "لوجج",
    "ex": "My luggage is here.",
    "exAr": "شنط السفر بتاعتي هنا."
   },
   {
    "w": "Passport",
    "ar": "باسبور",
    "pr": "باسبورت",
    "ex": "This is my passport.",
    "exAr": "ده الباسبور بتاعي."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I want a ticket to Cairo, please. واسأل: What time is my flight?",
  "write": "اكتب 3 جمل عن سفرتك: رايح فين، امتى، ومعاك إيه.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "Where is the airport?",
    "qAr": "المطار فين؟",
    "a": "It is near the station.",
    "aAr": "هو جنب المحطة."
   },
   {
    "q": "I want a ticket to Cairo, please.",
    "qAr": "عايز تذكرة للقاهرة لو سمحت.",
    "a": "One way or return?",
    "aAr": "اتجاه واحد ولا رايح جاي؟"
   },
   {
    "q": "What time is my flight?",
    "qAr": "رحلتي الساعة كام؟",
    "a": "Your flight is at eight at night.",
    "aAr": "رحلتك الساعة تمانية بالليل."
   }
  ]
 },
 {
  "n": 22,
  "title": "الفندق",
  "goal": "تحجز أوضة، وتعمل تشيك إن وتشيك أوت، وتسأل عن الواي فاي والدور.",
  "items": [
   {
    "w": "Pay",
    "ar": "يدفع",
    "pr": "باي",
    "ex": "I want to pay now.",
    "exAr": "عايز أدفع دلوقتي."
   },
   {
    "w": "Book a room",
    "ar": "يحجز أوضة",
    "pr": "بوك أ روم",
    "ex": "I want to book a room.",
    "exAr": "عايز أحجز أوضة."
   },
   {
    "w": "Night",
    "ar": "ليلة",
    "pr": "نايت",
    "ex": "One night, please.",
    "exAr": "ليلة واحدة لو سمحت."
   },
   {
    "w": "Single room",
    "ar": "أوضة فردية",
    "pr": "سنجل روم",
    "ex": "A single room, please.",
    "exAr": "أوضة فردية لو سمحت."
   },
   {
    "w": "Check in",
    "ar": "يعمل تشيك إن",
    "pr": "تشيك إن",
    "ex": "I want to check in.",
    "exAr": "عايز أعمل تشيك إن."
   },
   {
    "w": "Check out",
    "ar": "يعمل تشيك أوت",
    "pr": "تشيك أوت",
    "ex": "I check out tomorrow.",
    "exAr": "بعمل تشيك أوت بكرة."
   },
   {
    "w": "Floor",
    "ar": "دور",
    "pr": "فلور",
    "ex": "The bathroom is on this floor.",
    "exAr": "الحمام في الدور ده."
   },
   {
    "w": "Hotel",
    "ar": "فندق",
    "pr": "هوتيل",
    "ex": "This hotel is good.",
    "exAr": "الفندق ده كويس."
   },
   {
    "w": "Clean",
    "ar": "نضيف",
    "pr": "كلين",
    "ex": "The room is clean.",
    "exAr": "الأوضة نضيفة."
   },
   {
    "w": "Double room",
    "ar": "أوضة مزدوجة",
    "pr": "دابل روم",
    "ex": "A double room, please.",
    "exAr": "أوضة مزدوجة لو سمحت."
   },
   {
    "w": "Quiet",
    "ar": "هادي",
    "pr": "كوايت",
    "ex": "The hotel is quiet.",
    "exAr": "الفندق هادي."
   },
   {
    "w": "Wi-Fi",
    "ar": "واي فاي",
    "pr": "واي فاي",
    "ex": "Wi-Fi is here.",
    "exAr": "الواي فاي هنا."
   },
   {
    "w": "Elevator",
    "ar": "أسانسير",
    "pr": "إليفيتور",
    "ex": "Where is the elevator?",
    "exAr": "الأسانسير فين؟"
   },
   {
    "w": "Noisy",
    "ar": "دوشة",
    "pr": "نويزي",
    "ex": "This hotel is noisy.",
    "exAr": "الفندق ده فيه دوشة."
   },
   {
    "w": "Towel",
    "ar": "فوطة",
    "pr": "تاول",
    "ex": "I need a towel.",
    "exAr": "عايز فوطة."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I want to book a room. واسأل: Do you have Wi-Fi?",
  "write": "اكتب 3 جمل: أوضة، عدد الليالي، والدور.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "I want to book a room.",
    "qAr": "عايز أحجز أوضة.",
    "a": "Single or double?",
    "aAr": "فردية ولا مزدوجة؟"
   },
   {
    "q": "Do you have Wi-Fi in the room?",
    "qAr": "عندكم واي فاي في الأوضة؟",
    "a": "Yes, and breakfast is at eight.",
    "aAr": "أيوه، والفطار الساعة تمانية."
   },
   {
    "q": "Where is my room?",
    "qAr": "أوضتي فين؟",
    "a": "It is on this floor.",
    "aAr": "هي في الدور ده."
   }
  ]
 },
 {
  "n": 23,
  "title": "إحساسي ووصف الحاجات",
  "goal": "تقول إنت حاسس إيه، وتوصف حاجة: كبيرة ولا صغيرة، سهلة ولا صعبة.",
  "items": [
   {
    "w": "Right",
    "ar": "صح",
    "pr": "رايت",
    "ex": "Yes, you are right.",
    "exAr": "أيوه، إنت صح."
   },
   {
    "w": "Old",
    "ar": "قديم",
    "pr": "أولد",
    "ex": "This is old.",
    "exAr": "ده قديم."
   },
   {
    "w": "Young",
    "ar": "صغير في السن",
    "pr": "ينج",
    "ex": "My brother is young.",
    "exAr": "أخويا صغير."
   },
   {
    "w": "Bad",
    "ar": "وحش",
    "pr": "باد",
    "ex": "The tea is bad.",
    "exAr": "الشاي وحش."
   },
   {
    "w": "Easy",
    "ar": "سهل",
    "pr": "إيزي",
    "ex": "English is easy.",
    "exAr": "الإنجليزي سهل."
   },
   {
    "w": "Strong",
    "ar": "قوي",
    "pr": "سترونج",
    "ex": "He is strong.",
    "exAr": "هو قوي."
   },
   {
    "w": "Difficult",
    "ar": "صعب",
    "pr": "ديفيكلت",
    "ex": "This question is difficult.",
    "exAr": "السؤال ده صعب."
   },
   {
    "w": "Fast",
    "ar": "سريع",
    "pr": "فاست",
    "ex": "The train is fast.",
    "exAr": "القطر سريع."
   },
   {
    "w": "Beautiful",
    "ar": "جميل",
    "pr": "بيوتيفل",
    "ex": "This is beautiful.",
    "exAr": "ده جميل."
   },
   {
    "w": "Hot",
    "ar": "حار",
    "pr": "هوت",
    "ex": "The tea is hot.",
    "exAr": "الشاي سخن."
   },
   {
    "w": "Slow",
    "ar": "بطيء",
    "pr": "سلو",
    "ex": "The bus is slow.",
    "exAr": "الباص بطيء."
   },
   {
    "w": "Funny",
    "ar": "مضحك",
    "pr": "فاني",
    "ex": "He is funny.",
    "exAr": "هو مضحك."
   },
   {
    "w": "Afraid",
    "ar": "خايف",
    "pr": "أفريد",
    "ex": "I am afraid.",
    "exAr": "أنا خايف."
   },
   {
    "w": "Sad",
    "ar": "زعلان",
    "pr": "ساد",
    "ex": "I am sad today.",
    "exAr": "أنا زعلان النهاردة."
   },
   {
    "w": "Angry",
    "ar": "متضايق",
    "pr": "أنجري",
    "ex": "My boss is angry.",
    "exAr": "المدير متضايق."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I am happy. وقول: This question is difficult.",
  "write": "اكتب 3 جمل: إحساسك النهاردة، ووصف حاجتين عندك.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "Are you sad today?",
    "qAr": "إنت زعلان النهاردة؟",
    "a": "I am tired and my head hurts.",
    "aAr": "أنا تعبان وراسي بوجعني."
   },
   {
    "q": "Is this question difficult?",
    "qAr": "السؤال ده صعب؟",
    "a": "No, it is easy.",
    "aAr": "لأ، هو سهل."
   },
   {
    "q": "Is this tea hot?",
    "qAr": "الشاي ده سخن؟",
    "a": "Yes, it is hot.",
    "aAr": "أيوه، هو سخن."
   }
  ]
 },
 {
  "n": 24,
  "title": "الجو والفصول",
  "goal": "تتكلم عن الجو والفصول، وتسأل لو محتاج شمسية.",
  "items": [
   {
    "w": "Summer",
    "ar": "صيف",
    "pr": "سمر",
    "ex": "Summer is hot.",
    "exAr": "الصيف حر."
   },
   {
    "w": "Wind",
    "ar": "ريح",
    "pr": "ويند",
    "ex": "The wind is cold.",
    "exAr": "الريح بارد."
   },
   {
    "w": "Warm",
    "ar": "دافي",
    "pr": "وورم",
    "ex": "The water is warm.",
    "exAr": "المية دافية."
   },
   {
    "w": "Weather",
    "ar": "جو",
    "pr": "ويذر",
    "ex": "The weather is good.",
    "exAr": "الجو كويس."
   },
   {
    "w": "Dry",
    "ar": "ناشف",
    "pr": "دراي",
    "ex": "My shirt is dry.",
    "exAr": "قميصي ناشف."
   },
   {
    "w": "Rain",
    "ar": "مطر",
    "pr": "رين",
    "ex": "I like the rain.",
    "exAr": "أنا بحب المطر."
   },
   {
    "w": "Winter",
    "ar": "شتا",
    "pr": "وينتر",
    "ex": "Winter is cold.",
    "exAr": "الشتا برد."
   },
   {
    "w": "Spring",
    "ar": "ربيع",
    "pr": "سبرينج",
    "ex": "Spring is beautiful.",
    "exAr": "الربيع جميل."
   },
   {
    "w": "Sun",
    "ar": "شمس",
    "pr": "صن",
    "ex": "The sun is here.",
    "exAr": "الشمس هنا."
   },
   {
    "w": "Sky",
    "ar": "سما",
    "pr": "سكاي",
    "ex": "The sky is blue.",
    "exAr": "السما زرقا."
   },
   {
    "w": "Storm",
    "ar": "عاصفة",
    "pr": "ستورم",
    "ex": "The storm is here.",
    "exAr": "العاصفة هنا."
   },
   {
    "w": "Wet",
    "ar": "مبلول",
    "pr": "ويت",
    "ex": "My shoes are wet.",
    "exAr": "جزمتي مبلولة."
   },
   {
    "w": "Cloud",
    "ar": "سحابة",
    "pr": "كلاود",
    "ex": "I see a cloud.",
    "exAr": "أنا شايف سحابة."
   },
   {
    "w": "Autumn",
    "ar": "خريف",
    "pr": "أوتم",
    "ex": "Autumn is good.",
    "exAr": "الخريف كويس."
   },
   {
    "w": "Umbrella",
    "ar": "شمسية",
    "pr": "أمبريلا",
    "ex": "I need an umbrella.",
    "exAr": "عايز شمسية."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: The weather is good. واسأل: Do I need an umbrella?",
  "write": "اكتب 3 جمل: الجو النهاردة، والفصل اللي بتحبه.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "What is the weather like today?",
    "qAr": "الجو عامل إيه النهاردة؟",
    "a": "It is hot and sunny.",
    "aAr": "الجو حر ومشمس."
   },
   {
    "q": "Do I need an umbrella?",
    "qAr": "محتاج شمسية؟",
    "a": "Yes, I see rain today.",
    "aAr": "أيوه، أنا شايف مطر النهاردة."
   },
   {
    "q": "Is winter cold?",
    "qAr": "الشتا برد؟",
    "a": "Yes, winter is cold.",
    "aAr": "أيوه، الشتا برد."
   }
  ]
 },
 {
  "n": 25,
  "title": "هواياتي",
  "goal": "تحكي هواياتك، وتقول بتلعب وبتتفرج على إيه في وقت فراغك.",
  "items": [
   {
    "w": "Play",
    "ar": "يلعب",
    "pr": "بلاي",
    "ex": "I play football.",
    "exAr": "أنا بلعب كورة."
   },
   {
    "w": "Run",
    "ar": "يجري",
    "pr": "ران",
    "ex": "I run every morning.",
    "exAr": "أنا بجري كل صباح."
   },
   {
    "w": "Win",
    "ar": "يكسب",
    "pr": "وين",
    "ex": "I want to win.",
    "exAr": "عايز أكسب."
   },
   {
    "w": "Game",
    "ar": "لعبة",
    "pr": "جيم",
    "ex": "This game is good.",
    "exAr": "اللعبة دي كويسة."
   },
   {
    "w": "Team",
    "ar": "فريق",
    "pr": "تيم",
    "ex": "My team is good.",
    "exAr": "فريقي كويس."
   },
   {
    "w": "Draw",
    "ar": "يرسم",
    "pr": "درو",
    "ex": "I draw at night.",
    "exAr": "أنا برسم بالليل."
   },
   {
    "w": "Listen to music",
    "ar": "يسمع موسيقى",
    "pr": "ليسن تو ميوزيك",
    "ex": "I listen to music.",
    "exAr": "بسمع موسيقى."
   },
   {
    "w": "Sport",
    "ar": "رياضة",
    "pr": "سبورت",
    "ex": "I like sport.",
    "exAr": "أنا بحب الرياضة."
   },
   {
    "w": "Fun",
    "ar": "متعة",
    "pr": "فن",
    "ex": "Football is fun.",
    "exAr": "الكورة متعة."
   },
   {
    "w": "Weekend",
    "ar": "آخر الأسبوع",
    "pr": "ويك إند",
    "ex": "The weekend is good.",
    "exAr": "آخر الأسبوع كويس."
   },
   {
    "w": "Song",
    "ar": "أغنية",
    "pr": "سونج",
    "ex": "This song is beautiful.",
    "exAr": "الأغنية دي جميلة."
   },
   {
    "w": "Dance",
    "ar": "يرقص",
    "pr": "دانس",
    "ex": "I dance on Friday.",
    "exAr": "أنا برقص يوم الجمعة."
   },
   {
    "w": "Swim",
    "ar": "يعوم",
    "pr": "سويم",
    "ex": "I swim on Friday.",
    "exAr": "أنا بعوم يوم الجمعة."
   },
   {
    "w": "Hobby",
    "ar": "هواية",
    "pr": "هوبي",
    "ex": "My hobby is football.",
    "exAr": "هوايتي الكورة."
   },
   {
    "w": "Watch TV",
    "ar": "يتفرج تلفزيون",
    "pr": "ووتش تي في",
    "ex": "I watch TV at night.",
    "exAr": "بتفرج تلفزيون بالليل."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I play football and I swim.",
  "write": "اكتب 3 جمل عن هواياتك ووقت فراغك.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "What is your hobby?",
    "qAr": "هوايتك إيه؟",
    "a": "I play football and I swim.",
    "aAr": "بلعب كورة وبعوم."
   },
   {
    "q": "Do you watch TV at night?",
    "qAr": "بتتفرج تلفزيون بالليل؟",
    "a": "Yes, and I listen to music.",
    "aAr": "أيوه، وبسمع موسيقى."
   },
   {
    "q": "Do you like this song?",
    "qAr": "بتحب الأغنية دي؟",
    "a": "Yes, it is beautiful.",
    "aAr": "أيوه، هي جميلة."
   }
  ]
 },
 {
  "n": 26,
  "title": "منطقتي",
  "goal": "تتكلم عن شارعك ومنطقتك، وتسأل عن البنك والبريد والمستشفى.",
  "items": [
   {
    "w": "Area",
    "ar": "منطقة",
    "pr": "إيريا",
    "ex": "This area is quiet.",
    "exAr": "المنطقة دي هادية."
   },
   {
    "w": "Market",
    "ar": "سوق",
    "pr": "ماركت",
    "ex": "The market is here.",
    "exAr": "السوق هنا."
   },
   {
    "w": "Building",
    "ar": "عمارة",
    "pr": "بيلدينج",
    "ex": "This building is new.",
    "exAr": "العمارة دي جديدة."
   },
   {
    "w": "Centre",
    "ar": "وسط البلد",
    "pr": "سنتر",
    "ex": "I live in the centre.",
    "exAr": "أنا ساكن في وسط البلد."
   },
   {
    "w": "Address",
    "ar": "عنوان",
    "pr": "أدريس",
    "ex": "What is your address?",
    "exAr": "عنوانك إيه؟"
   },
   {
    "w": "Street",
    "ar": "شارع",
    "pr": "ستريت",
    "ex": "My street is quiet.",
    "exAr": "شارعي هادي."
   },
   {
    "w": "Police",
    "ar": "شرطة",
    "pr": "بوليس",
    "ex": "Call the police, please.",
    "exAr": "اتصل بالبوليس لو سمحت."
   },
   {
    "w": "Bank",
    "ar": "بنك",
    "pr": "بانك",
    "ex": "Where is the bank?",
    "exAr": "البنك فين؟"
   },
   {
    "w": "Park",
    "ar": "حديقة",
    "pr": "بارك",
    "ex": "The park is near.",
    "exAr": "الحديقة قريبة."
   },
   {
    "w": "Hospital",
    "ar": "مستشفى",
    "pr": "هوسبيتال",
    "ex": "The hospital is near.",
    "exAr": "المستشفى قريب."
   },
   {
    "w": "Post office",
    "ar": "مكتب بريد",
    "pr": "بوست أوفيس",
    "ex": "Where is the post office?",
    "exAr": "مكتب البريد فين؟"
   },
   {
    "w": "Corner",
    "ar": "ناصية",
    "pr": "كورنر",
    "ex": "The shop is on the corner.",
    "exAr": "المحل على الناصية."
   },
   {
    "w": "Neighbour",
    "ar": "جار",
    "pr": "نيبر",
    "ex": "My neighbour is good.",
    "exAr": "جاري كويس."
   },
   {
    "w": "Bridge",
    "ar": "كوبري",
    "pr": "بريدج",
    "ex": "The bridge is here.",
    "exAr": "الكوبري هنا."
   },
   {
    "w": "Mosque",
    "ar": "جامع",
    "pr": "مسك",
    "ex": "The mosque is near my house.",
    "exAr": "الجامع جنب بيتي."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: My street is quiet. واسأل: Where is the post office?",
  "write": "اكتب 3 جمل: منطقتك، حاجة جنبك، وعنوانك.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "Where is the post office?",
    "qAr": "مكتب البريد فين؟",
    "a": "It is on the corner, near the bank.",
    "aAr": "هو على الناصية، جنب البنك."
   },
   {
    "q": "Is your area quiet?",
    "qAr": "منطقتك هادية؟",
    "a": "Yes, my street is quiet.",
    "aAr": "أيوه، شارعي هادي."
   },
   {
    "q": "What is your address?",
    "qAr": "عنوانك إيه؟",
    "a": "Five, Street Nine, in the centre.",
    "aAr": "خمسة، شارع تسعة، في وسط البلد."
   }
  ]
 },
 {
  "n": 27,
  "title": "الصحة",
  "goal": "تقول إنت تعبان فين، وتسأل عن الصيدلية، وتفهم كلام الدكتور.",
  "items": [
   {
    "w": "Well",
    "ar": "كويس (في الصحة)",
    "pr": "ويل",
    "ex": "I am not well.",
    "exAr": "أنا مش كويس."
   },
   {
    "w": "Worse",
    "ar": "أوحش",
    "pr": "وورس",
    "ex": "I am worse today.",
    "exAr": "أنا أوحش النهاردة."
   },
   {
    "w": "Body",
    "ar": "جسم",
    "pr": "بودي",
    "ex": "My body is strong.",
    "exAr": "جسمي قوي."
   },
   {
    "w": "Rest",
    "ar": "يرتاح",
    "pr": "ريست",
    "ex": "I want to rest.",
    "exAr": "عايز أرتاح."
   },
   {
    "w": "Arm",
    "ar": "دراع",
    "pr": "آرم",
    "ex": "My arm hurts.",
    "exAr": "دراعي بيوجعني."
   },
   {
    "w": "Drink water",
    "ar": "يشرب مية",
    "pr": "درينك ووتر",
    "ex": "Drink water, please.",
    "exAr": "اشرب مية لو سمحت."
   },
   {
    "w": "Leg",
    "ar": "رجل",
    "pr": "ليج",
    "ex": "My leg hurts.",
    "exAr": "رجلي بتوجعني."
   },
   {
    "w": "Pain",
    "ar": "وجع",
    "pr": "بين",
    "ex": "I have a pain here.",
    "exAr": "عندي وجع هنا."
   },
   {
    "w": "Healthy",
    "ar": "صحي",
    "pr": "هيلثي",
    "ex": "Water is healthy.",
    "exAr": "المية صحية."
   },
   {
    "w": "Temperature",
    "ar": "حرارة",
    "pr": "تمبراتشر",
    "ex": "I have a temperature.",
    "exAr": "عندي حرارة."
   },
   {
    "w": "Sick",
    "ar": "تعبان",
    "pr": "سيك",
    "ex": "I am sick today.",
    "exAr": "أنا تعبان النهاردة."
   },
   {
    "w": "Tooth",
    "ar": "سنة (ضرس)",
    "pr": "توث",
    "ex": "My tooth hurts.",
    "exAr": "سناني بتوجعني."
   },
   {
    "w": "Cough",
    "ar": "كحة",
    "pr": "كوف",
    "ex": "I have a cough.",
    "exAr": "عندي كحة."
   },
   {
    "w": "Better",
    "ar": "أحسن",
    "pr": "بيتر",
    "ex": "I am better now.",
    "exAr": "أنا أحسن دلوقتي."
   },
   {
    "w": "Pill",
    "ar": "حبة",
    "pr": "بيل",
    "ex": "One pill, please.",
    "exAr": "حبة واحدة لو سمحت."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I have a temperature. وقول: I want to rest.",
  "write": "اكتب 3 جمل: تعبان فين، وإيه اللي هتعمله.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "Where is the pharmacy?",
    "qAr": "الصيدلية فين؟",
    "a": "It is near the hospital.",
    "aAr": "هي جنب المستشفى."
   },
   {
    "q": "I have a temperature and a cough.",
    "qAr": "عندي حرارة وكحة.",
    "a": "Rest and drink water. One pill at night.",
    "aAr": "ارتاح واشرب مية. حبة واحدة بالليل."
   },
   {
    "q": "Are you better today?",
    "qAr": "إنت أحسن النهاردة؟",
    "a": "Yes, I am better, thank you.",
    "aAr": "أيوه، أنا أحسن، شكراً."
   }
  ]
 },
 {
  "n": 28,
  "title": "خطة المستقبل",
  "goal": "تحكي خطتك: هتعمل إيه بكرة والأسبوع الجاي، وإنت جاهز ولا لأ.",
  "items": [
   {
    "w": "Will",
    "ar": "هيعمل (مستقبل)",
    "pr": "ويل",
    "ex": "I will call you tomorrow.",
    "exAr": "هكلمك بكرة."
   },
   {
    "w": "Going to",
    "ar": "ناوي يعمل حاجة",
    "pr": "جوينج تو",
    "ex": "I am going to study English.",
    "exAr": "أنا هدرس إنجليزي."
   },
   {
    "w": "Want to",
    "ar": "عايز يعمل",
    "pr": "وانت تو",
    "ex": "I want to learn English.",
    "exAr": "عايز أتعلم إنجليزي."
   },
   {
    "w": "Need to",
    "ar": "محتاج يعمل",
    "pr": "نيد تو",
    "ex": "I need to study.",
    "exAr": "محتاج أذاكر."
   },
   {
    "w": "Word",
    "ar": "كلمة",
    "pr": "وورد",
    "ex": "This word is new.",
    "exAr": "الكلمة دي جديدة."
   },
   {
    "w": "Plan",
    "ar": "خطة",
    "pr": "بلان",
    "ex": "What is your plan?",
    "exAr": "خطتك إيه؟"
   },
   {
    "w": "Learn",
    "ar": "يتعلم",
    "pr": "ليرن",
    "ex": "I learn English every day.",
    "exAr": "بتعلم إنجليزي كل يوم."
   },
   {
    "w": "Together",
    "ar": "مع بعض",
    "pr": "تو جيذر",
    "ex": "My friend and I study together.",
    "exAr": "صاحبي وأنا بنذاكر مع بعض."
   },
   {
    "w": "Test",
    "ar": "اختبار",
    "pr": "تيست",
    "ex": "The test is on Monday.",
    "exAr": "الاختبار يوم الاتنين."
   },
   {
    "w": "Remember",
    "ar": "يفتكر",
    "pr": "ريممبر",
    "ex": "I remember the word.",
    "exAr": "فاكر الكلمة."
   },
   {
    "w": "Future",
    "ar": "مستقبل",
    "pr": "فيوتشر",
    "ex": "The future is good.",
    "exAr": "المستقبل كويس."
   },
   {
    "w": "Maybe",
    "ar": "يمكن",
    "pr": "ميبي",
    "ex": "Maybe tomorrow.",
    "exAr": "يمكن بكرة."
   },
   {
    "w": "Practice",
    "ar": "يتمرن",
    "pr": "براكتس",
    "ex": "I practice English.",
    "exAr": "بتمرن إنجليزي."
   },
   {
    "w": "Ready",
    "ar": "جاهز",
    "pr": "ريدي",
    "ex": "I am ready.",
    "exAr": "أنا جاهز."
   },
   {
    "w": "Sentence",
    "ar": "جملة",
    "pr": "سنتنس",
    "ex": "This sentence is easy.",
    "exAr": "الجملة دي سهلة."
   }
  ],
  "listen": "يوتيوب: English listening for beginners. اسمع 5 دقايق وكرر وراه.",
  "speak": "قول: I am going to study English every day.",
  "write": "اكتب 4 جمل عن خطتك الأسبوع الجاي.",
  "watch": "شوف فيديو قصير عن الموضوع ده بترجمة عربي، واكتب 3 كلمات سمعتها.",
  "dialog": [
   {
    "q": "What is your plan for next week?",
    "qAr": "خطتك الأسبوع الجاي إيه؟",
    "a": "I am going to study English every day.",
    "aAr": "هدرس إنجليزي كل يوم."
   },
   {
    "q": "Will you practice today?",
    "qAr": "هتتمرن النهاردة؟",
    "a": "Yes, I practice every day.",
    "aAr": "أيوه، بتمرن كل يوم."
   },
   {
    "q": "Are you ready for the test?",
    "qAr": "إنت جاهز للاختبار؟",
    "a": "Yes, I remember every word.",
    "aAr": "أيوه، فاكر كل كلمة."
   }
  ]
 }
];
  window.PART2_DAYS = P2;
  window.PARTS = [
 {
  "id": "a1p1",
  "level": "A1",
  "name": "المستوى 1 · A1",
  "part": 1,
  "from": 1,
  "to": 14,
  "built": true,
  "title": "الأساسيات",
  "can": "تعرّف نفسك، وتسلّم وتشكر وتطلب بأدب، وتفهم الأسئلة البسيطة عن اسمك وبلادك وعيلتك."
 },
 {
  "id": "a1p2",
  "level": "A1",
  "name": "المستوى 1 · A1",
  "part": 2,
  "from": 15,
  "to": 28,
  "built": true,
  "title": "الحياة اليومية",
  "can": "تتكلم عن بيتك وشغلك ويومك وأسبوعك، وتشتري هدوم، وتطلب أكل، وتسافر، وتحجز أوضة، وتوصف شعورك والجو."
 },
 {
  "id": "a1p3",
  "level": "A1",
  "name": "المستوى 1 · A1",
  "part": 3,
  "from": 29,
  "to": 42,
  "built": false,
  "title": "الماضي والخطط",
  "can": "تحكي عن حاجة حصلت امبارح، وتخطط لحاجة بكرة، وتتعامل مع المكالمات والمواعيد والورق."
 },
 {
  "id": "a2p1",
  "level": "A2",
  "name": "المستوى 2 · A2",
  "part": 1,
  "built": false,
  "title": "الحياة برة البيت",
  "can": "تتعامل في الشغل والسوق والمطعم والسفر بجمل أطول."
 },
 {
  "id": "a2p2",
  "level": "A2",
  "name": "المستوى 2 · A2",
  "part": 2,
  "built": false,
  "title": "الحكايات",
  "can": "تحكي حكاية قصيرة عن نفسك وعن يوم حصل فيه موقف."
 },
 {
  "id": "a2p3",
  "level": "A2",
  "name": "المستوى 2 · A2",
  "part": 3,
  "built": false,
  "title": "الرأي والاختيار",
  "can": "تقول رأيك وتقارن بين حاجتين وتختار."
 },
 {
  "id": "a2p4",
  "level": "A2",
  "name": "المستوى 2 · A2",
  "part": 4,
  "built": false,
  "title": "مراجعة A2",
  "can": "تتكلم عن مواضيع يومية بثقة أكبر."
 },
 {
  "id": "b1p1",
  "level": "B1",
  "name": "المستوى 3 · B1",
  "part": 1,
  "built": false,
  "title": "الشغل والدراسة",
  "can": "تشرح شغلك ودراستك وتفهم نص واضح عن مواضيع مألوفة."
 },
 {
  "id": "b1p2",
  "level": "B1",
  "name": "المستوى 3 · B1",
  "part": 2,
  "built": false,
  "title": "السفر والمجتمع",
  "can": "تتعامل مع مواقف السفر والمشاكل البسيطة."
 },
 {
  "id": "b1p3",
  "level": "B1",
  "name": "المستوى 3 · B1",
  "part": 3,
  "built": false,
  "title": "الأخبار والرأي",
  "can": "تفهم الخبر وتقول رأيك فيه."
 },
 {
  "id": "b1p4",
  "level": "B1",
  "name": "المستوى 3 · B1",
  "part": 4,
  "built": false,
  "title": "مراجعة B1",
  "can": "تتكلم عن معظم مواضيع اليوم بطلاقة معقولة."
 },
 {
  "id": "b2p1",
  "level": "B2",
  "name": "المستوى 4 · B2",
  "part": 1,
  "built": false,
  "title": "العمل والتفاوض",
  "can": "تتفاوض وتشرح وجهة نظرك بالتفصيل."
 },
 {
  "id": "b2p2",
  "level": "B2",
  "name": "المستوى 4 · B2",
  "part": 2,
  "built": false,
  "title": "الأفكار المجردة",
  "can": "تتكلم عن أفكار مش محسوسة: وقت، تعليم، صحة."
 },
 {
  "id": "b2p3",
  "level": "B2",
  "name": "المستوى 4 · B2",
  "part": 3,
  "built": false,
  "title": "الإقناع",
  "can": "تقنع حد وتدافع عن رأيك بأمثلة."
 },
 {
  "id": "b2p4",
  "level": "B2",
  "name": "المستوى 4 · B2",
  "part": 4,
  "built": false,
  "title": "المراجعة الكبيرة",
  "can": "تتكلم بثقة عن أي موضوع يومي."
 },
 {
  "id": "c1p1",
  "level": "C1",
  "name": "المستوى 5 · C1",
  "part": 1,
  "built": false,
  "title": "التعبير الدقيق",
  "can": "تعبّر عن نفسك بسهولة ودقة في الشغل والدراسة."
 },
 {
  "id": "c1p2",
  "level": "C1",
  "name": "المستوى 5 · C1",
  "part": 2,
  "built": false,
  "title": "النصوص الطويلة",
  "can": "تفهم نص طويل وتلخصه."
 },
 {
  "id": "c1p3",
  "level": "C1",
  "name": "المستوى 5 · C1",
  "part": 3,
  "built": false,
  "title": "الأسلوب",
  "can": "تتكلم بأسلوب مناسب للموقف."
 },
 {
  "id": "c1p4",
  "level": "C1",
  "name": "المستوى 5 · C1",
  "part": 4,
  "built": false,
  "title": "مراجعة C1",
  "can": "تستخدم اللغة بمرونة في معظم المواقف."
 },
 {
  "id": "c2p1",
  "level": "C2",
  "name": "المستوى 6 · C2",
  "part": 1,
  "built": false,
  "title": "الدقة القصوى",
  "can": "تفهم كل حاجة تقريبًا بتسمعها أو تقراها."
 },
 {
  "id": "c2p2",
  "level": "C2",
  "name": "المستوى 6 · C2",
  "part": 2,
  "built": false,
  "title": "التعبيرات",
  "can": "تستخدم التعبيرات والأمثال زي أهل اللغة."
 },
 {
  "id": "c2p3",
  "level": "C2",
  "name": "المستوى 6 · C2",
  "part": 3,
  "built": false,
  "title": "الإتقان",
  "can": "تلخص وتناقش أي موضوع بسهولة تامة."
 }
];
  if (window.DATA && window.DATA.days) window.DATA.days = window.DATA.days.concat(P2);
})();
