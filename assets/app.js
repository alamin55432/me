        // ১. ফায়ারবেস কনফিগারেশন
        const firebaseConfig = {
            apiKey: "AIzaSyCwxTRS9qV4E_SKNcDbwZhpAbmt9lzTTB0",
            authDomain: "uthan-app.firebaseapp.com",
            databaseURL: "https://uthan-app-default-rtdb.firebaseio.com",
            projectId: "uthan-app",
            storageBucket: "uthan-app.firebasestorage.app",
            messagingSenderId: "38539464818",
            appId: "1:38539464818:web:8518def23c53c3ec5ff2eb",
            measurementId: "G-WVRJNJBVTY"
        };

        firebase.initializeApp(firebaseConfig);
        const db = firebase.firestore();
        try { db.enablePersistence({ synchronizeTabs: true }).catch(() => {}); } catch (e) {}
        const auth = firebase.auth();

        const EDITOR_EMAIL = "alamin55432@gmail.com";
        const CACHE_KEY = "boithokkhana_live_cards_v27";
        const MAX_ACTIVE_CHATS = 3;

        const PAGE_OPTIONS = [
            { value: 'all', label: 'সকল পেজ (All Pages)' },
            { value: 'feed', label: 'হোম / ফিড (Feed)' },
            { value: 'television', label: 'খোলা জানালা (Open Window)' },
            { value: 'chat', label: 'চ্যাট (Chat)' },
            { value: 'notifications', label: 'বিজ্ঞপ্তি (Notifications)' },
            { value: 'profile', label: 'প্রোফাইল (Profile)' },
            { value: 'all_members', label: 'সকল সদস্য (All Members)' }
        ];

        const DEFAULT_QURAN_LIST = [
            `“হে মুমিনগণ! তোমরা ধৈর্য ও সালাতের মাধ্যমে সাহায্য প্রার্থনা করো। নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।”\n— সূরা আল-বাকারা (২), আয়াত নং: ১৫৩`,
            `“নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে। নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে।”\n— সূরা আল-ইনশিরাহ (৯৪), আয়াত নং: ৫-৬`,
            `“তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করব। আর আমার কৃতজ্ঞতা প্রকাশ করো, অকৃতজ্ঞ হয়ো না।”\n— সূরা আল-বাকারা (২), আয়াত নং: ১৫২`,
            `“আল্লাহ কারো ওপর তার সাধ্যের অতিরিক্ত বোঝা চাপিয়ে দেন না।”\n— সূরা আল-বাকারা (২), আয়াত নং: ২৮৬`
        ];

        const DEFAULT_HADITH_LIST = [
            `“তোমাদের মধ্যে সেই ব্যক্তিই সর্বোত্তম, যে নিজে কুরআন শিক্ষা করে এবং অপরকে তা শিক্ষা দেয়।”\n— সহীহ বুখারী, হাদিস নং: ৫০২৭`,
            `“সমস্ত আমল নিয়তের ওপর নির্ভরশীল। আর প্রত্যেক ব্যক্তি তাই পাবে, যা সে নিয়ত করবে।”\n— সহীহ বুখারী, হাদিস নং: ১`,
            `“প্রকৃত মুসলিম সেই ব্যক্তি, যার জিহ্বা ও হাত থেকে অন্য মুসলিম নিরাপদ থাকে।”\n— সহীহ বুখারী, হাদিস নং: ১০`,
            `“তোমাদের কেউ প্রকৃত মুমিন হতে পারবে না, যতক্ষণ না সে নিজের জন্য যা পছন্দ করে তার ভাইয়ের জন্যও তাই পছন্দ করে।”\n— সহীহ বুখারী, হাদিস নং: ১৩`
        ];

        const hasBengaliScript = str => /[\u0980-\u09FF]/.test(String(str || ''));
        const validStory = (item, idx) => !!item && (item.mode === 'manual'
            ? !!item.text
            : hasBengaliScript(item.title) && (idx === 0 || idx === 3 || hasBengaliScript(item.text)));

        const DEFAULT_KOBITA_LIST = [
            {
                title: 'আযান',
                author: 'কায়কোবাদ',
                poem: `কে ওই শোনাল মোরে আযানের ধ্বনি।
মর্মে মর্মে সেই সুর বাজিল কি সুমধুর
আকুল হইল প্রাণ, নাচিল ধমনী।
কি মধুর আযানের ধ্বনি!

আমি তো পাগল হয়ে সে মধুর তানে,
কি যে এক আকর্ষণে ছুটে যাই মুগ্ধমনে
কি নিশীথে, কি দিবসে মসজিদের পানে।
হৃদয়ের তারে তারে, প্রাণের শোণিত-ধারে,
কি যে এক ঢেউ উঠে ভক্তির তুফানে—
কত সুধা আছে সেই মধুর আযানে।

নদী ও পাখির গানে তারই প্রতিধ্বনি।
ভ্রমরের গুঞ্জনে সেই সুর আসে কানে
কি এক আবেশে মুগ্ধ নিখিল ধরণী।
ভূধরে, সাগরে জলে নির্ঝরণী কলকলে,
আমি যেন শুনি সেই আযানের ধ্বনি।

আহা যবে সেই সুর সুমধুর স্বরে,
ভাসে দূরে সায়াহ্নের নিথর অম্বরে,
প্রাণ করে আনচান, কি মধুর সে আযান,
তারি প্রতিধ্বনি শুনি আত্মার ভিতরে।
নীরব নিঝুম ধরা, বিশ্বে যেন সবই মরা,
এতটুকু শব্দ যবে নাহি কোন স্থানে,
মুয়াযযিন উচ্চৈঃস্বরে দাঁড়ায়ে মিনার ’পরে
কি সুধা ছড়িয়ে দেয় উষার আযানে!
জাগাইতে মোহমুগ্ধ মানব সন্তানে।
আহা কি মধুর ওই আযানের ধ্বনি।`
            },
            {
                title: 'পাঞ্জেরী',
                author: 'ফররুখ আহমদ',
                poem: `রাত পোহাবার কত দেরি পাঞ্জেরী?
এখনো তোমার আসমান ভরা মেঘে?
সেতারা, হেলাল এখনো ওঠেনি জেগে?
তুমি মাস্তুলে, আমি দাঁড় টানি ভুলে;
অসীম কুয়াশা জাগে শূন্যতা ঘেরি।
রাত পোহাবার কত দেরি পাঞ্জেরী?

দীঘল রাতের শ্রান্ত সফর শেষে
কোন দরিয়ার কালো দিগন্তে আমরা পড়েছি এসে?
এ কী ঘন-সিয়া জিন্দেগানীর বা’ব
তোলে মর্সিয়া ব্যথিত দিলের তুফান-শ্রান্ত খা’ব,
অস্ফুট হয়ে ক্রমে ডুবে যায় জীবনের জয়ভেরী।
তুমি মাস্তুলে, আমি দাঁড় টানি ভুলে;
সম্মুখে শুধু অসীম কুয়াশা হেরি।
রাত পোহাবার কত দেরি পাঞ্জেরী?

বন্দরে বসে যাত্রীরা দিন গোনে,
বুঝি মৌসুমী হাওয়ায় মোদের জাহাজের ধ্বনি শোনে,
বুঝি কুয়াশায়, জোছনা-মায়ায় জাহাজের পাল দেখে।
আহা, পেরেশান মুসাফির দল
দরিয়া কিনারে জাগে তকদিরে নিরাশার ছবি এঁকে!
পথহারা এই দরিয়া-সোঁতায় ঘুরে চলেছি কোথায়?
কোন সীমাহীন দূরে?
তুমি মাস্তুলে, আমি দাঁড় টানি ভুলে;
একাকী রাতের গান জুলমাত হেরি!
রাত পোহাবার কত দেরি পাঞ্জেরী?

শুধু গাফলতে শুধু খেয়ালের ভুলে,
দরিয়া-অথই ভ্রান্তি-নিয়াছি তুলে,
আমাদেরি ভুলে পানির কিনারে মুসাফির দল বসি
দেখেছে সভয়ে অস্ত গিয়াছে তাদের সেতারা, শশী।
মোদের খেলায় ধুলায় লুটায়ে পড়ি
কেটেছে তাদের দুর্ভাগ্যের বিস্বাদ শর্বরী।
সওদাগরের দল মাঝে মোরা ওঠায়েছি আহাজারি,
ঘরে ঘরে ওঠে ক্রন্দনধ্বনি আওয়াজ শুনছি তারি।
ও কি বাতাসের হাহাকার, ও কি রোনাজারি ক্ষুধিতের!
ও কি দরিয়ার গর্জন, ও কি বেদনা মজলুমের!
ও কি ক্ষুধাতুর পাঁজরায় বাজে মৃত্যুর জয়ভেরী।

পাঞ্জেরী!
জাগো বন্দরে কৈফিয়তের তীব্র ভ্রুকুটি হেরি,
জাগো অগণন ক্ষুধিত মুখের নীরব ভ্রুকুটি হেরি!
দেখ চেয়ে দেখ সূর্য ওঠার কত দেরি, কত দেরি!!`
            },
            {
                title: 'প্রার্থনা',
                author: 'গোলাম মোস্তফা',
                poem: `অনন্ত অসীম প্রেমময় তুমি
বিচার দিনের স্বামী,
যত গুণগান হে চিরমহান
তোমারি অন্তর্যামী।

দ্যুলোক-ভূলোক সবারে ছাড়িয়া
তোমারি চরণে পড়ি লুটাইয়া
তোমারি সকাশে যাচি হে শকতি
তোমারি করুণাকামী।

সরল সঠিক পুণ্য পন্থা
মোদেরে দাও গো বলি’,
চালাও সে-পথে যে-পথে তোমার
প্রিয়জন গেছে চলি’।

যে-পথে তোমার চির-অভিশাপ
যে-পথে ভ্রান্তি, চির-পরিতাপ
হে মহাচালক, মোদের কখনো
করো না সে পথগামী॥`
            },
            {
                title: 'খেয়া-পারের তরণী',
                author: 'কাজী নজরুল ইসলাম',
                poem: `যাত্রীরা রাত্তিরে হতে এল খেয়া পার,
বজ্রেরি তূর্যে এ গর্জেছে কে আবার?
প্রলয়েরি আহ্বান ধ্বনিল কে বিষাণে!
ঝন্‌ঝা ও ঘন দেয়া স্বনিল রে ঈশানে!
নাচে পাপ-সিন্ধুতে তুঙ্গ তরঙ্গ!
মৃত্যুর মহানিশা রুদ্র উলঙ্গ!
নিঃশেষে নিশাচর গ্রাসে মহাবিশ্বে,
ত্রাসে কাঁপে তরণীর পাপী যত নিঃস্বে।
তমসাবৃতা ঘোরা ‘কিয়ামত’ রাত্রি,
খেয়া-পারে আশা নাই ডুবিল রে যাত্রী!

দমকি দমকি দেয়া হাঁকে কাঁপে দামিনী,
শিঙ্গার হুঙ্কারে থরথর যামিনী!
লঙ্ঘি এ সিন্ধুরে প্রলয়ের নৃত্যে
ওগো কার তরী ধায় নির্ভীক চিত্তে—
অবহেলি জলধির ভৈরব গর্জন
প্রলয়ের ডঙ্কার ওঙ্কার তর্জন!
পুণ্য-পথের এ যে যাত্রীরা নিষ্পাপ,
ধর্মেরি বর্মে সু-রক্ষিত দিল্ সাফ!
নহে এরা শঙ্কিত বজ্র নিপাতেও
কাণ্ডারী আহ্‌মদ তরী ভরা পাথেয়।

আবুবকর উস্‌মান উমর আলি হায়দর
দাঁড়ি যে এ তরণীর, নাই ওরে নাই ডর!
কাণ্ডারী এ তরীর পাকা মাঝি মাল্লা,
দাঁড়ি-মুখে সারি-গান—লা-শরিক আল্লাহ!
‘শাফায়ত’-পাল-বাঁধা তরণীর মাস্তুল,
‘জান্নাত্’ হতে ফেলে হুরি রাশ্ রাশ্ ফুল।
শিরে নত স্নেহ-আঁখি মঙ্গল দাত্রী,
গাও জোরে সারি-গান ও-পারের যাত্রী।
বৃথা ত্রাসে প্রলয়ের সিন্ধু ও দেয়া-ভার,
ঐ হলো পুণ্যের যাত্রীরা খেয়া পার॥`
            },
            {
                title: 'বাজিছে দামামা, বাঁধ রে আমামা',
                author: 'কাজী নজরুল ইসলাম',
                poem: `বাজিছে দামামা, বাঁধ রে আমামা
শির উঁচু করি মুসলমান!
দাওয়াত এসেছে নয়া জমানার,
ভাঙা কেল্লায় ওড়ে নিশান॥

মুখেতে কল্‌মা, হাতে তলোয়ার,
বুকে ইসলামী জোশ্ দুর্বার,
হৃদয়ে লইয়া এশ্ক্ আল্লার—
চল্ আগে চল্ বাজে বিষাণ।
ভয় নাই তোর গলায় তাবিজ
বাঁধা যে রে তোর পাক কোরান॥

নহি মোরা জীব ভোগ বিলাসের
শাহাদত ছিল কাম্য মোদের,
ভিখারির সাজে খলিফা যাদের—
শাসন করিল আধা জাহান।
তা’রা আজ প’ড়ে ঘুমায় বেহোঁশ্
বাহিরে বহিছে ঝড় তুফান॥

ঘুমাইয়া কাজা করেছি ফজর
তখনো জাগিনি যখন জোহর,
হেলা ও খেলায় কেটেছে আসর—
মাগরিবের আজ শুনি আজান।
জামাত-শামিল হও রে এশাতে
এখনো জামাতে আছে স্থান॥

শুকনো রুটিরে সম্বল ক’রে
যে ঈমান আর যে প্রাণের জোরে,
ফিরেছি জগৎ মন্থন ক’রে—
সে-শক্তি আজ ফিরিয়ে আন।
আল্লাহু আকবর রবে পুন কাঁপুক
বিশ্ব দূর বিমান॥`
            },
            {
                title: 'নোলক',
                author: 'আল মাহমুদ',
                poem: `আমার মায়ের সোনার নোলক হারিয়ে গেল শেষে
হেথায় খুঁজি হোথায় খুঁজি সারা বাংলাদেশে।

নদীর কাছে গিয়েছিলাম, আছে তোমার কাছে?
—হাত দিও না আমার শরীর ভরা বোয়াল মাছে।
বললো কেঁদে তিতাস নদী হরিণবেড়ের বাঁকে
সাদা পালক বকরা যেথায় পাখ ছড়িয়ে থাকে।

জল ছাড়িয়ে দল হারিয়ে গেলাম বনের দিক
সবুজ বনের হরিৎ টিয়ে করে রে ঝিকমিক
বনের কাছে এই মিনতি, ফিরিয়ে দেবে ভাই,
আমার মায়ের গয়না নিয়ে ঘরকে যেতে চাই।
কোথায় পাবো তোমার মায়ের হারিয়ে যাওয়া ধন
আমরা তো সব পাখপাখালি বনের সাধারণ।

সবুজ চুলে ফুল পিন্দেছি নোলক পরি না তো।
ফুলের গন্ধ চাও যদি নাও, হাত পাতো হাত পাতো—
বলে পাহাড় দেখায় তাহার আহার ভরা বুক।
হাজার হরিণ পাতার ফাঁকে বাঁকিয়ে রাখে মুখ।
এলিয়ে খোঁপা রাত্রি এলেন, ফের বাড়ালাম পা
আমার মায়ের গয়না ছাড়া ঘরকে যাবো না।`
            },
            {
                title: 'আমাদের গ্রাম',
                author: 'বন্দে আলী মিয়া',
                poem: `আমাদের ছোট গাঁয়ে ছোট ছোট ঘর,
থাকি সেথা সবে মিলে নাহি কেহ পর।
পাড়ার সকল ছেলে মোরা ভাই ভাই,
এক সাথে খেলি আর পাঠশালে যাই।

আমাদের ছোট গ্রাম মায়ের সমান,
আলো দিয়ে, বায়ু দিয়ে বাঁচাইয়াছে প্রাণ।
মাঠ ভরা ধান তার জল ভরা দিঘি,
চাঁদের কিরণ লেগে করে ঝিকিমিকি।

আম গাছ, জাম গাছ, বাঁশ ঝাড় যেন,
মিলে মিশে আছে ওরা আত্মীয় হেন।
সকালে সোনার রবি পুব দিকে ওঠে,
পাখি ডাকে, বায়ু বয়, নানা ফুল ফোটে।`
            },
            {
                title: 'তোমার সৃষ্টি যদি হয় এত সুন্দর',
                author: 'মতিউর রহমান মল্লিক',
                poem: `তোমার সৃষ্টি যদি হয় এত সুন্দর
না জানি তাহলে তুমি কত সুন্দর!
সেই কথা ভেবে ভেবে কেটে যায় লগ্ন
ভরে যায় তৃষিত এ অন্তর॥

যে পাখি পালিয়ে গেল সুদূরে
যে নদী হারিয়ে গেল তেপান্তরে
সেই পাখি সেই নদী যদি এত সুন্দর
না জানি তাহলে তুমি কত সুন্দর॥

যে তারা ছড়ায় হাসি আকাশে
যে ফুল সুরভি ঢালে বাতাসে
সেই তারা সেই ফুল যদি এত সুন্দর
না জানি তাহলে তুমি কত সুন্দর॥

যে মানুষ মানুষের বেদনায়
কেঁদেছিল আজীবন মদীনায়
সে মানুষ যদি এত সুন্দর
না জানি তাহলে তুমি কত সুন্দর॥`
            },
            {
                title: 'ইসলামের ঐ সওদা লয়ে',
                author: 'কাজী নজরুল ইসলাম',
                poem: `ইসলামের ঐ সওদা লয়ে এলো নবীন সওদাগর।
বদ্‌নসীব আয়, আয় গুনাহ্‌গার নূতন করে সওদা কর॥

জীবন ভ’রে করলি লোকসান আজ হিসাব তার খতিয়ে নে;
বিনিমূলে দেয় বিলিয়ে সে যে বেহেশ্‌তী নজর॥

কোরানের ঐ জাহাজ বোঝাই হীরা মুক্তা পান্নাতে,
লুটে নে রে, লুটে নে সব, ভরে তোল্ তোর শূন্য ঘর।

কেয়ামতের বাজারে ভাই মুনাফা যে চাও বহুৎ—
এই ব্যাপারীর হও খরিদ্দার লও রে ইহার সিল-মোহর॥

আরশ হতে পথ ভুলে এ এলো মদিনা শহর,
নামে মোবারক মোহাম্মদ—পুঁজি ‘আল্লাহু আকবর’॥`
            },
            {
                title: 'ত্রিভুবনের প্রিয় মুহাম্মদ',
                author: 'কাজী নজরুল ইসলাম',
                poem: `ত্রিভুবনের প্রিয় মুহাম্মদ এল রে দুনিয়ায়।
আয় রে সাগর আকাশ বাতাস দেখবি যদি আয়॥

ধূলির ধরা বেহেশত আজ, জয় করিল দিল রে লাজ,
আজকে খুশির ঢল নেমেছে ধূসর সাহারায়॥

দেখ আমিনা মায়ের কোলে, দোলে শিশু ইসলাম দোলে,
কচি মুখে শাহাদাতের বাণী সে শোনায়॥

আজকে যত পাপী ও তাপী, সব গুনাহের পেল মাফি,
দুনিয়া হতে বে-ইনসাফি জুলুম নিল বিদায়॥

নিখিল দরুদ পড়ে লয়ে নাম, সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম,
জিন পরি ফেরেশতা সালাম জানায় নবীর পায়॥`
            },
            {
                title: 'তোরা দেখে যা আমিনা মায়ের কোলে',
                author: 'কাজী নজরুল ইসলাম',
                poem: `তোরা দেখে যা আমিনা মায়ের কোলে।
মধু পূর্ণিমারই সেথা চাঁদ দোলে॥
যেন ঊষার কোলে রাঙা-রবি দোলে॥

কুল-মখলুকে আজি ধ্বনি ওঠে, কে এলো ঐ
কলেমা শাহাদাতের বাণী ঠোঁটে, কে এলো ঐ
খোদার জ্যোতি পেশানিতে ফোটে, কে এলো ঐ
আকাশ-গ্রহ-তারা পড়ে লুটে, কে এলো ঐ
পড়ে দরুদ ফেরেশতা, বেহেশতে সব দুয়ার খোলে॥

মানুষে মানুষের অধিকার দিল যে-জন
‘এক আল্লাহ্ ছাড়া প্রভু নাই’ কহিল যে-জন,
মানুষের লাগি’ চির-দীন বেশ ধরিল যে-জন
বাদশা ফকিরে এক শামিল করিল যে-জন
এলো ধরায় ধরা দিতে সেই সে নবী
ব্যথিত-মানবের ধ্যানের ছবি
আজি মাতিল বিশ্ব-নিখিল মুক্তি-কলোরোলে॥`
            }
        ];

        const STORY_DEFAULTS = [
            { id: 'st1', title: 'আজকের তারিখ, সময় ও নামাজ', text: '', syncHours: 1 },
            { id: 'st2', title: 'আজকের কুরআন আয়াত', text: DEFAULT_QURAN_LIST[0], syncHours: 24 },
            { id: 'st3', title: 'আজকের হাদিস', text: DEFAULT_HADITH_LIST[0], syncHours: 24 },
            { id: 'st4', title: 'কবিতা', text: '', syncHours: 24 },
            { id: 'st5', title: 'সর্বশেষ সংবাদ', text: '• দেশের সর্বশেষ গুরুত্বপূর্ণ সংবাদ ও সমসাময়িক আপডেট\n• বিশ্ব পরিস্থিতির সর্বশেষ খবরাখবর\n• দেশ ও বিদেশের খেলার মাঠের সর্বশেষ আপডেট\n— সূত্র: বাংলা সংবাদ ডেস্ক', syncHours: 3, news: [] }
        ];
        const storyOpen = {};

        let fixedStories = STORY_DEFAULTS.map(x => ({ ...x }));
        let storyIndex = 0;
        let flashcardSyncHours = 24;
        let otherUpdatedAt = 0;
        let newsUpdatedAt = 0;
        let storyBusy = false;
        let newsBusy = false;
        let popupAutoCloseTimer = null;

        // ---------- রিফ্রেশের পরও একই পেজে থাকার জন্য ----------
        const UI_KEY = 'boithokkhana_ui_state';
        const RESTORABLE_VIEWS = ['home', 'blog', 'feed', 'chat', 'television', 'notifications', 'profile', 'all_members', 'editor_panel'];
        let lastUiSaved = '';
        function loadUiState() {
            try { return JSON.parse(sessionStorage.getItem(UI_KEY) || 'null') || {}; } catch (e) { return {}; }
        }
        function saveUiState() {
            if (!RESTORABLE_VIEWS.includes(state.currentView)) return;
            const s = JSON.stringify({
                v: state.currentView,
                p: state.currentView === 'profile' ? state.viewingProfilePhone : null,
                c: state.activeChatId || null,
                ch: state.activeChannelModal ? state.activeChannelModal.id : null
            });
            if (s === lastUiSaved) return;
            lastUiSaved = s;
            try { sessionStorage.setItem(UI_KEY, s); } catch (e) {}
        }

        try {
            const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
            if (cached && Array.isArray(cached.items) && cached.items.length >= 5) {
                cached.items.forEach((item, idx) => {
                    if (validStory(item, idx)) {
                        fixedStories[idx] = { ...STORY_DEFAULTS[idx], ...item };
                    }
                });
                otherUpdatedAt = cached.otherUpdatedAt || 0;
                newsUpdatedAt = cached.newsUpdatedAt || 0;
            }
        } catch (e) {}

        function saveLocalStoriesCache() {
            try {
                localStorage.setItem(CACHE_KEY, JSON.stringify({
                    items: fixedStories,
                    otherUpdatedAt,
                    newsUpdatedAt
                }));
            } catch (e) {}
        }

        function getBangladeshDateObj() {
            const now = new Date();
            const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
            return new Date(utcMs + (6 * 3600000));
        }

        function getTodayKeyBD() {
            const d = getBangladeshDateObj();
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }

        let state = {
            currentUser: null,
            authReady: false,
            adminIds: new Set(),
            signingUp: false,
            postLimit: 15,
            postsMore: false,
            memberQuery: '',
            adminQuery: '',
            chatUserQuery: '',
            showAddChatPicker: false,
            chatPopupOpen: false,
            viewTag: '',
            users: [],
            posts: [],
            notifications: [],
            chats: [],
            activeChatId: null,
            tvSchedulesByDate: {},
            tvPlaylist: [],
            tvStartByDate: {},
            tvTickerText: '',
            tvChannels: [],
            essentialSites: [],
            driveBooks: [],
            jobAllowedPhones: [],
            activeBookCategory: null,
            activeBookViewer: null,
            flashcardIdx: 0,
            flashcardFlipped: false,
            flashcardMode: 'iman_amol',
            selectedImanIdx: null,
            selectedMuamalatIdx: null,
            flashcardSpeaking: false,
            customFlashcards: [],
            fcDraftRound: { title: '', category: 'islamic', topic: '', cards: [], loading: false },
            flashcardQuizIdx: 0,
            flashcardQuizAnswers: {},
            flashcardQuizDate: '',
            editorOpenSections: { tv: true, channels: false, sites: false, books: false, stories: false, popup: false, users: false },
            windowTab: 'books',
            activeChannelModal: null,
            editorSelectedDate: getTodayKeyBD(),
            currentView: 'home',
            activeModalPostId: null,
            activeStoryModalId: null,
            showSavedPostsModal: false,
            linkViewer: null,
            viewingProfilePhone: null,
            popupConfig: null,
            popupDismissedId: null
        };

        // ---------- চ্যাট এন্ড-টু-এন্ড এনক্রিপশন (Web Crypto AES-GCM) ----------
        const chatKeyCache = new Map();
        const decryptedMsgCache = new Map();
        const CHAT_ENC_SALT = 'boithokkhana_aes_gcm_v1_salt';

        function bytesToB64(bytes) {
            let bin = '';
            for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
            return btoa(bin);
        }

        function b64ToBytes(b64) {
            const bin = atob(b64);
            const out = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
            return out;
        }


        // ---------- End-to-End এনক্রিপশন (ECDH P-256 + AES-GCM) ----------
        // প্রাইভেট কি শুধু ব্যবহারকারীর ডিভাইসে (IndexedDB, non-extractable) থাকে; সার্ভারে শুধু পাবলিক কি যায়।
        let e2eKeyPair = null;
        const e2eSharedCache = new Map();
        function e2eDb() {
            return new Promise((res, rej) => {
                const r = indexedDB.open('boith_e2e', 1);
                r.onupgradeneeded = () => r.result.createObjectStore('k');
                r.onsuccess = () => res(r.result);
                r.onerror = () => rej(r.error);
            });
        }
        async function e2eStore(mode, fn) {
            const d = await e2eDb();
            return new Promise((res, rej) => {
                const tx = d.transaction('k', mode);
                const out = fn(tx.objectStore('k'));
                tx.oncomplete = () => res(out && out.result);
                tx.onerror = () => rej(tx.error);
            });
        }
        async function ensureE2EKey() {
            if (!window.crypto || !crypto.subtle || !window.indexedDB || !auth.currentUser) return null;
            const uid = auth.currentUser.uid;
            try {
                if (e2eKeyPair && e2eKeyPair.uid === uid) return e2eKeyPair;
                let rec = await e2eStore('readonly', st => st.get('ecdh_' + uid));
                if (!rec) {
                    const kp = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']);
                    const pubJwk = await crypto.subtle.exportKey('jwk', kp.publicKey);
                    rec = { priv: kp.privateKey, pub: { x: pubJwk.x, y: pubJwk.y } };
                    await e2eStore('readwrite', st => st.put(rec, 'ecdh_' + uid));
                }
                e2eKeyPair = { uid, priv: rec.priv, pub: rec.pub };
                const mine = state.users.find(u => u.uid === uid);
                if (!mine || !mine.e2ePub || mine.e2ePub.x !== rec.pub.x) {
                    db.collection('users').doc(uid).set({ e2ePub: rec.pub }, { merge: true }).catch(() => {});
                    if (mine) mine.e2ePub = rec.pub;
                }
                return e2eKeyPair;
            } catch (e) { return null; }
        }
        async function e2eSharedKey(otherPub) {
            const kp = await ensureE2EKey();
            if (!kp || !otherPub || !otherPub.x || !otherPub.y) return null;
            const ck = kp.pub.x + '|' + otherPub.x;
            if (e2eSharedCache.has(ck)) return e2eSharedCache.get(ck);
            const pub = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: otherPub.x, y: otherPub.y, ext: true },
                { name: 'ECDH', namedCurve: 'P-256' }, false, []);
            const key = await crypto.subtle.deriveKey({ name: 'ECDH', public: pub }, kp.priv,
                { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
            e2eSharedCache.set(ck, key);
            return key;
        }

        async function getChatCryptoKey(chatId) {
            if (!window.crypto || !crypto.subtle) return null;
            if (chatKeyCache.has(chatId)) return chatKeyCache.get(chatId);
            const raw = new TextEncoder().encode(chatId + '::' + CHAT_ENC_SALT);
            const digest = await crypto.subtle.digest('SHA-256', raw);
            const key = await crypto.subtle.importKey('raw', digest, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
            chatKeyCache.set(chatId, key);
            return key;
        }

        async function encryptChatText(chatId, plain, targetPhone) {
            try {
                const partner = state.users.find(u => u.phone === targetPhone);
                const kp = await ensureE2EKey();
                const shared = kp && partner && partner.e2ePub ? await e2eSharedKey(partner.e2ePub) : null;
                const key = shared || await getChatCryptoKey(chatId);
                if (!key) return { enc: false, text: plain };
                const iv = crypto.getRandomValues(new Uint8Array(12));
                const encoded = new TextEncoder().encode(plain);
                const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
                const out = { enc: true, iv: bytesToB64(iv), text: bytesToB64(new Uint8Array(cipher)) };
                if (shared) { out.sp = kp.pub; out.rp = { x: partner.e2ePub.x, y: partner.e2ePub.y }; }
                return out;
            } catch (e) {
                return { enc: false, text: plain };
            }
        }

        async function decryptChatMessage(chatId, m) {
            if (!m || !m.enc || !m.iv) return m?.text || '';
            const cKey = `${chatId}_${m.id}`;
            if (decryptedMsgCache.has(cKey)) return decryptedMsgCache.get(cKey);
            try {
                let key;
                if (m.sp && m.rp) {
                    const kp = await ensureE2EKey();
                    if (!kp) return '🔒 এনক্রিপ্টেড বার্তা';
                    key = await e2eSharedKey(m.sp.x === kp.pub.x ? m.rp : m.sp);
                } else {
                    key = await getChatCryptoKey(chatId);
                }
                if (!key) return '🔒 এনক্রিপ্টেড বার্তা';
                const plainBuf = await crypto.subtle.decrypt(
                    { name: 'AES-GCM', iv: b64ToBytes(m.iv) },
                    key,
                    b64ToBytes(m.text)
                );
                const text = new TextDecoder().decode(plainBuf);
                decryptedMsgCache.set(cKey, text);
                return text;
            } catch (e) {
                return '🔒 এনক্রিপ্টেড বার্তা';
            }
        }

        async function decryptChatsBatch(chats) {
            let updated = false;
            for (const c of (chats || [])) {
                for (const m of (c.messages || [])) {
                    if (m && m.enc && m.iv && !decryptedMsgCache.has(`${c.id}_${m.id}`)) {
                        await decryptChatMessage(c.id, m);
                        updated = true;
                    }
                }
            }
            if (updated) renderSoon();
        }

        function getDisplayChatMsgText(chatId, m) {
            if (!m) return '';
            if (!m.enc) return m.text || '';
            const cKey = `${chatId}_${m.id}`;
            return decryptedMsgCache.has(cKey) ? decryptedMsgCache.get(cKey) : '🔓 ডিক্রিপ্ট হচ্ছে...';
        }

        const synced = { users: {}, posts: {}, notifications: {}, stories: JSON.stringify(fixedStories) };
        const idOf = (col, o) => col === 'users' ? o.uid : o.id;
        const strip = (col, o) => {
            if (col !== 'users') return o;
            const { isEditor, email, ...r } = o;
            return r;
        };
        const byNewest = (a, b) => (b.createdAt || 0) - (a.createdAt || 0);

        function esc(v) {
            return String(v ?? '').replace(/[&<>"']/g, c => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            }[c]));
        }

        const ttlAt = days => firebase.firestore.Timestamp.fromMillis(Date.now() + days * 864e5);

        function safeUrl(u) {
            u = String(u || '');
            if (u.startsWith('data:image/')) return esc(u);
            try {
                const x = new URL(u);
                return (x.protocol === 'https:' || x.protocol === 'http:') ? esc(u) : '';
            } catch (e) { return ''; }
        }

        const bnNum = n => Number(n).toLocaleString('bn-BD', { useGrouping: false });
        const toBnDigits = str => String(str).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
        const clip = (t, n) => {
            t = String(t || '').replace(/\s+/g, ' ').trim();
            return t.length > n ? t.slice(0, n - 1) + '…' : t;
        };

        function formatCountdownBn(ms) {
            const totalSec = Math.max(0, Math.ceil(ms / 1000));
            const h = Math.floor(totalSec / 3600);
            const m = Math.floor((totalSec % 3600) / 60);
            const s = String(totalSec % 60).padStart(2, '0');
            if (h > 0) {
                return `${toBnDigits(h)}:${toBnDigits(String(m).padStart(2, '0'))}:${toBnDigits(s)}`;
            }
            return `${toBnDigits(m)}:${toBnDigits(s)}`;
        }

        function formatMediaSecBn(sec) {
            if (!isFinite(sec) || sec < 0) return '০:০০';
            const total = Math.floor(sec);
            const h = Math.floor(total / 3600);
            const m = Math.floor((total % 3600) / 60);
            const s = String(total % 60).padStart(2, '0');
            if (h > 0) {
                return `${toBnDigits(h)}:${toBnDigits(String(m).padStart(2, '0'))}:${toBnDigits(s)}`;
            }
            return `${toBnDigits(m)}:${toBnDigits(s)}`;
        }

        function showToast(msg, isError = false) {
            const old = document.getElementById('bk-toast');
            if (old) old.remove();
            const el = document.createElement('div');
            el.id = 'bk-toast';
            el.className = `fixed bottom-20 left-1/2 -translate-x-1/2 z-[100] px-4 py-2.5 rounded-xl text-xs font-semibold shadow-lg border ${
                isError
                    ? 'bg-neutral-900 text-white border-rose-500'
                    : 'bg-neutral-900 text-emerald-100 border-emerald-700'
            }`;
            el.textContent = msg;
            document.body.appendChild(el);
            setTimeout(() => { if (el.parentNode) el.remove(); }, 3600);
        }

        function showPromptModal({ title, placeholder = '', type = 'text', defaultValue = '', confirmLabel = 'সংরক্ষণ' }) {
            return new Promise(resolve => {
                const overlay = document.createElement('div');
                overlay.className = 'fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-[90] flex items-center justify-center p-4';
                overlay.innerHTML = `
                    <div class="bg-white border border-neutral-200 rounded-2xl max-w-sm w-full p-5 shadow-xl">
                        <h3 class="text-base font-bold text-neutral-900 mb-3">${esc(title)}</h3>
                        <input id="customPromptInput" type="${esc(type)}" value="${esc(defaultValue)}" placeholder="${esc(placeholder)}" class="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm mb-4">
                        <div class="flex justify-end gap-2">
                            <button type="button" id="customPromptCancel" class="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold">বাতিল</button>
                            <button type="button" id="customPromptOk" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">${esc(confirmLabel)}</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(overlay);
                const input = overlay.querySelector('#customPromptInput');
                input.focus();
                const close = val => { overlay.remove(); resolve(val); };
                overlay.querySelector('#customPromptCancel').onclick = () => close(null);
                overlay.querySelector('#customPromptOk').onclick = () => close(input.value);
                input.onkeydown = e => {
                    if (e.key === 'Enter') { e.preventDefault(); close(input.value); }
                    if (e.key === 'Escape') close(null);
                };
            });
        }

        function showConfirmModal(message, confirmLabel = 'হ্যাঁ, নিশ্চিত') {
            return new Promise(resolve => {
                const overlay = document.createElement('div');
                overlay.className = 'fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-[90] flex items-center justify-center p-4';
                overlay.innerHTML = `
                    <div class="bg-white border border-neutral-200 rounded-2xl max-w-sm w-full p-5 shadow-xl">
                        <p class="text-sm font-semibold text-neutral-800 mb-4 leading-relaxed">${esc(message)}</p>
                        <div class="flex justify-end gap-2">
                            <button type="button" id="confirmNo" class="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold">না</button>
                            <button type="button" id="confirmYes" class="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold">${esc(confirmLabel)}</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(overlay);
                const close = val => { overlay.remove(); resolve(val); };
                overlay.querySelector('#confirmNo').onclick = () => close(false);
                overlay.querySelector('#confirmYes').onclick = () => close(true);
            });
        }

        function getAutoAvatar() {
            const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#dcfce7"/><circle cx="48" cy="38" r="17" fill="#15803d"/><path d="M14 96c2-22 18-32 34-32s32 10 34 32z" fill="#15803d"/></svg>';
            return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
        }

        window.addEventListener('unhandledrejection', e => { console.warn('Unhandled:', e.reason); e.preventDefault(); });
        window.addEventListener('error', e => { if (e && e.message) console.warn('Runtime:', e.message); });

        document.addEventListener('error', e => {
            const t = e.target;
            if (!t || t.tagName !== 'IMG' || t.dataset.fb) return;
            t.dataset.fb = 1;
            if (t.alt === 'Link preview' || t.dataset.socialFav) {
                return;
            } else if (t.alt === 'Post image' || t.alt === 'Popup image') {
                if (t.parentElement) t.parentElement.style.display = 'none';
            } else {
                t.src = getAutoAvatar();
            }
        }, true);

        // ---------- ৪. অটোমেটিক Online / Offline স্ট্যাটাস লজিক (শুধু সবুজ বা গ্রে ডট) ----------
        const OFFLINE_KEY = 'boithokkhana_manual_offline';
        let manualOffline = false;
        try { manualOffline = localStorage.getItem(OFFLINE_KEY) === '1'; } catch (e) {}

        function toggleManualOffline() {
            manualOffline = !manualOffline;
            try { localStorage.setItem(OFFLINE_KEY, manualOffline ? '1' : '0'); } catch (e) {}
            updateMyPresence(!manualOffline, true);
            showToast(manualOffline ? 'আপনি এখন অফলাইন (ধূসর)' : 'আপনি এখন অনলাইন (সবুজ)');
            render();
        }

        function renderPresenceToggle() {
            const on = !manualOffline;
            return `<button type="button" onclick="toggleManualOffline()" title="${on ? 'চাপলে অফলাইন (ধূসর) হবেন' : 'চাপলে অনলাইন (সবুজ) হবেন'}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition ${on ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-neutral-100 border-neutral-300 text-neutral-600'}"><span class="w-3 h-3 rounded-full ${on ? 'bg-emerald-500' : 'bg-neutral-400'}"></span>${on ? 'অনলাইন' : 'অফলাইন'}</button>`;
        }

        function isUserOnline(u) {
            if (!u) return false;
            if (state.currentUser && u.phone === state.currentUser.phone) return !manualOffline;
            const lastSeen = Number(u.lastSeen || 0);
            return !!u.isOnline && (Date.now() - lastSeen < 3 * 60 * 1000);
        }

        async function updateMyPresence(isOnline = true, saveMode = false) {
            if (!auth.currentUser || !state.currentUser) return;
            const now = Date.now();
            if (manualOffline) isOnline = false;
            state.currentUser.isOnline = !!isOnline;
            state.currentUser.lastSeen = now;
            if (saveMode) state.currentUser.presenceMode = manualOffline ? 'offline' : 'online';
            const payload = {
                isOnline: !!isOnline,
                lastSeen: now,
                ...(saveMode ? { presenceMode: manualOffline ? 'offline' : 'online' } : {})
            };
            await db.collection('users').doc(auth.currentUser.uid).set(payload, { merge: true }).catch(() => {});
        }

        setInterval(() => {
            if (state.currentUser && document.visibilityState === 'visible' && !manualOffline) {
                updateMyPresence(true);
            }
        }, 60 * 1000);

        document.addEventListener('visibilitychange', () => {
            if (state.currentUser && document.visibilityState === 'visible' && !manualOffline) {
                updateMyPresence(true);
            }
            if (document.visibilityState === 'visible') {
                syncScreenWakeLock();
            } else if (!tvMini) {
                pauseTvPlayback(true);
            }
        });

        window.addEventListener('beforeunload', () => {
            if (auth.currentUser && state.currentUser && manualOffline) {
                db.collection('users').doc(auth.currentUser.uid).set({
                    isOnline: false,
                    lastSeen: Date.now()
                }, { merge: true }).catch(() => {});
            }
        });

        // ---------- YouTube Video ও Playlist Embed পার্সার ----------
        function extractEmbedSrcFromCode(input) {
            const raw = String(input || '').trim();
            if (!raw) return '';
            const srcMatch = raw.match(/<iframe[^>]*\ssrc=["']([^"']+)["'][^>]*>/i);
            return srcMatch && srcMatch[1] ? srcMatch[1].trim() : raw;
        }

        function extractYouTubePlaylistId(urlOrEmbed) {
            const clean = extractEmbedSrcFromCode(urlOrEmbed);
            if (!clean) return '';
            const m = clean.match(/[?&]list=([a-zA-Z0-9_-]+)/);
            return m && m[1] ? m[1] : '';
        }

        function extractYouTubeId(urlOrEmbed) {
            const clean = extractEmbedSrcFromCode(urlOrEmbed);
            if (!clean) return '';
            const patterns = [
                /(?:youtube\.com\/watch\?.*v=|youtube-nocookie\.com\/embed\/|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
                /^([a-zA-Z0-9_-]{11})$/
            ];
            for (const p of patterns) {
                const m = clean.match(p);
                if (m && m[1]) return m[1];
            }
            return '';
        }

        function buildYouTubeEmbedSrc(ytId, autoplay = false) {
            const ap = autoplay ? '&autoplay=1' : '';
            return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?rel=0&playsinline=1&modestbranding=1${ap}`;
        }

        function parseMediaUrl(urlOrEmbed) {
            const raw = String(urlOrEmbed || '').trim();
            if (!raw) return null;
            const clean = extractEmbedSrcFromCode(raw);
            const playlistId = extractYouTubePlaylistId(clean);
            const ytId = extractYouTubeId(clean);
            if (playlistId && !ytId) {
                return {
                    type: 'youtube_playlist',
                    playlistId,
                    url: `https://www.youtube.com/playlist?list=${playlistId}`,
                    embedSrc: `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlistId)}&rel=0&playsinline=1&modestbranding=1`
                };
            }
            if (ytId) {
                return {
                    type: 'youtube',
                    id: ytId,
                    playlistId,
                    url: `https://www.youtube.com/watch?v=${ytId}${playlistId ? '&list=' + playlistId : ''}`,
                    embedSrc: buildYouTubeEmbedSrc(ytId, false),
                    activeEmbedSrc: buildYouTubeEmbedSrc(ytId, true)
                };
            }
            const isFbPlugin = /(?:facebook\.com)\/plugins\/video\.php/i.test(clean);
            const isFbVideo = isFbPlugin || /(?:(?:www\.|m\.|web\.)?facebook\.com\/(?:watch\/?\?(?:.*&)?v=|[^/]+\/videos\/|reel\/|share\/[vr]\/)|fb\.watch\/)/i.test(clean);
            if (isFbVideo) {
                return {
                    type: 'facebook',
                    url: clean,
                    embedSrc: isFbPlugin
                        ? clean
                        : `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(clean)}&show_text=false&width=560`
                };
            }
            if (/\.m3u8(\?.*)?$/i.test(clean)) {
                return { type: 'hls', url: clean };
            }
            if (/\.(mp3|wav|m4a|aac|oga|flac)(\?.*)?$/i.test(clean)) {
                return { type: 'audio', url: clean };
            }
            const isImgUrl = clean.startsWith('data:image/') ||
                /\.(jpe?g|png|gif|webp|svg|bmp|avif)(\?.*)?$/i.test(clean) ||
                /(?:i\.ytimg\.com|imgur\.com|postimg\.cc|ibb\.co|googleusercontent\.com|firebasestorage\.googleapis\.com|pbs\.twimg\.com|images\.unsplash\.com)/i.test(clean);
            if (isImgUrl) {
                return { type: 'image', url: clean };
            }
            if (/^https?:\/\//i.test(clean)) {
                return { type: 'link', url: clean };
            }
            if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(clean)) {
                return { type: 'link', url: 'https://' + clean };
            }
            return { type: 'image', url: clean };
        }

        // ---------- YouTube থেকে Auto Title ও Auto Duration বের করা ----------
        let ytApiPromise = null;
        function ensureYouTubeIframeAPI() {
            if (window.YT && window.YT.Player) return Promise.resolve();
            if (ytApiPromise) return ytApiPromise;
            ytApiPromise = new Promise(resolve => {
                const prev = window.onYouTubeIframeAPIReady;
                window.onYouTubeIframeAPIReady = () => {
                    if (prev) prev();
                    resolve();
                };
                const s = document.createElement('script');
                s.src = 'https://www.youtube.com/iframe_api';
                s.async = true;
                document.head.appendChild(s);
                setTimeout(resolve, 5000);
            });
            return ytApiPromise;
        }

        function formatTvDurationBn(item) {
            if (item && item.durationSec && Number(item.durationSec) > 0) {
                const total = Math.round(Number(item.durationSec));
                const m = Math.floor(total / 60);
                const s = total % 60;
                if (s > 0) return `${bnNum(m)} মিনিট ${bnNum(s)} সেকেন্ড`;
                return `${bnNum(m)} মিনিট`;
            }
            const min = Math.max(1, Number(item?.duration) || 15);
            return `${bnNum(min)} মিনিট`;
        }

        function formatTvDurationShortBn(item) {
            if (item && item.durationSec && Number(item.durationSec) > 0) {
                const total = Math.round(Number(item.durationSec));
                const m = Math.floor(total / 60);
                const s = total % 60;
                return `${bnNum(m)}:${toBnDigits(String(s).padStart(2, '0'))}`;
            }
            const min = Math.max(1, Number(item?.duration) || 15);
            return `${bnNum(min)} মি.`;
        }

        function getTvItemMs(item) {
            if (item && item.durationSec && Number(item.durationSec) > 0) {
                return Math.max(1000, Number(item.durationSec) * 1000);
            }
            return Math.max(1, Number(item?.duration) || 15) * 60000;
        }

        function probeYouTubeDurationSeconds(ytId, playlistId = '') {
            return new Promise(async resolve => {
                await ensureYouTubeIframeAPI();
                if (!window.YT || !window.YT.Player) { resolve(null); return; }
                const holder = document.createElement('div');
                holder.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none';
                const inner = document.createElement('div');
                holder.appendChild(inner);
                document.body.appendChild(holder);
                let done = false;
                let player = null;
                const finish = val => {
                    if (done) return;
                    done = true;
                    try { if (player && player.destroy) player.destroy(); } catch (e) {}
                    if (holder.parentNode) holder.remove();
                    resolve(val);
                };
                const timer = setTimeout(() => finish(null), 7000);
                try {
                    const opts = {
                        width: '1',
                        height: '1',
                        playerVars: { autoplay: 0, controls: 0 },
                        events: {
                            onReady: e => {
                                const tryRead = (tries = 0) => {
                                    if (done) return;
                                    const sec = e.target && e.target.getDuration ? e.target.getDuration() : 0;
                                    if (sec && sec > 0) {
                                        clearTimeout(timer);
                                        finish(Math.round(sec));
                                    } else if (tries < 10) {
                                        setTimeout(() => tryRead(tries + 1), 250);
                                    }
                                };
                                tryRead(0);
                            },
                            onStateChange: e => {
                                if (done) return;
                                const sec = e.target && e.target.getDuration ? e.target.getDuration() : 0;
                                if (sec && sec > 0) {
                                    clearTimeout(timer);
                                    finish(Math.round(sec));
                                }
                            },
                            onError: () => { clearTimeout(timer); finish(null); }
                        }
                    };
                    if (ytId) opts.videoId = ytId;
                    else if (playlistId) opts.playerVars.list = playlistId;
                    player = new YT.Player(inner, opts);
                } catch (e) {
                    clearTimeout(timer);
                    finish(null);
                }
            });
        }

        async function fetchYouTubeMeta(rawInput) {
            const m = parseMediaUrl(rawInput);
            if (!m || (m.type !== 'youtube' && m.type !== 'youtube_playlist')) return null;
            let title = '';
            try {
                const targetUrl = m.type === 'youtube_playlist'
                    ? `https://www.youtube.com/playlist?list=${m.playlistId}`
                    : `https://www.youtube.com/watch?v=${m.id}`;
                const data = await fetchJson('https://noembed.com/embed?url=' + encodeURIComponent(targetUrl), 5000);
                if (data && data.title) title = data.title.trim();
            } catch (e) {}
            const durationSec = await probeYouTubeDurationSeconds(m.id || '', m.playlistId || '');
            return { title, durationSec };
        }

        function toggleTvDurationModeUI() {
            const mode = document.getElementById('tvDurationMode')?.value || 'auto';
            if (mode === 'auto') autoDetectTvVideoMeta(false);
        }

        async function autoDetectTvVideoMeta(silent = false) {
            const linkEl = document.getElementById('tvLink');
            const subEl = document.getElementById('tvSubtitle');
            const durMinEl = document.getElementById('tvDuration');
            const durSecEl = document.getElementById('tvDurationSec');
            const durMode = document.getElementById('tvDurationMode')?.value || 'auto';
            if (!linkEl || !linkEl.value.trim()) return;

            if (!silent) showToast('YouTube থেকে Subtitle ও Duration খোঁজা হচ্ছে...');
            const meta = await fetchYouTubeMeta(linkEl.value);
            if (!meta) {
                if (!silent) showToast('সঠিক YouTube ভিডিও বা প্লেলিস্ট লিংক দিন।', true);
                return;
            }
            if (subEl && meta.title) {
                subEl.value = meta.title;
            }
            if (durMode === 'auto' && meta.durationSec) {
                const m = Math.floor(meta.durationSec / 60);
                const s = meta.durationSec % 60;
                if (durMinEl) durMinEl.value = m;
                if (durSecEl) durSecEl.value = s;
            }
            if (!silent) {
                const durLabel = meta.durationSec ? ` (${bnNum(Math.floor(meta.durationSec / 60))} মি. ${bnNum(meta.durationSec % 60)} সে.)` : '';
                showToast(`শনাক্ত হয়েছে${meta.title ? ': ' + clip(meta.title, 35) : ''}${durLabel}`);
            }
        }

        function toggleCustomMediaPlay(uid) {
            const media = document.getElementById('cm-media-' + uid);
            const icon = document.getElementById('cm-icon-' + uid);
            if (!media) return;
            if (media.paused) {
                stopAllMediaExcept('post-audio', uid);
                media.play().catch(() => {});
                if (icon) icon.className = 'fa-solid fa-pause text-xs';
                syncScreenWakeLock();
                syncPostAudioDock();
            } else {
                media.pause();
                if (icon) icon.className = 'fa-solid fa-play text-xs ml-0.5';
                syncScreenWakeLock();
                syncPostAudioDock();
            }
        }

        function toggleCustomMediaMute(uid) {
            const media = document.getElementById('cm-media-' + uid);
            const icon = document.getElementById('cm-mute-' + uid);
            if (!media) return;
            media.muted = !media.muted;
            if (icon) {
                icon.className = media.muted ? 'fa-solid fa-volume-xmark text-xs' : 'fa-solid fa-volume-high text-xs';
            }
        }

        function updateCustomMediaProgress(uid) {
            const media = document.getElementById('cm-media-' + uid);
            const bar = document.getElementById('cm-bar-' + uid);
            const timeEl = document.getElementById('cm-time-' + uid);
            const icon = document.getElementById('cm-icon-' + uid);
            if (!media) return;
            const dur = media.duration || 0;
            const cur = media.currentTime || 0;
            if (bar && dur > 0) {
                bar.style.width = Math.min(100, (cur / dur) * 100) + '%';
            }
            if (timeEl) {
                timeEl.textContent = `${formatMediaSecBn(cur)} / ${formatMediaSecBn(dur)}`;
            }
            if (icon) {
                icon.className = media.paused ? 'fa-solid fa-play text-xs ml-0.5' : 'fa-solid fa-pause text-xs';
            }
        }

        function seekCustomMedia(event, uid) {
            const media = document.getElementById('cm-media-' + uid);
            const track = event.currentTarget;
            if (!media || !track || !media.duration) return;
            const rect = track.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
            media.currentTime = ratio * media.duration;
            updateCustomMediaProgress(uid);
        }

        const LINK_PREVIEW_CACHE_KEY = 'boithokkhana_link_previews_v1';
        const linkPreviewCache = new Map();
        const linkPreviewPending = new Set();
        try {
            const savedLP = JSON.parse(localStorage.getItem(LINK_PREVIEW_CACHE_KEY) || '{}');
            Object.keys(savedLP).forEach(k => linkPreviewCache.set(k, savedLP[k]));
        } catch (e) {}

        function saveLinkPreviewCache() {
            try {
                const obj = {};
                let n = 0;
                for (const [k, v] of linkPreviewCache.entries()) {
                    if (n++ > 80) break;
                    obj[k] = v;
                }
                localStorage.setItem(LINK_PREVIEW_CACHE_KEY, JSON.stringify(obj));
            } catch (e) {}
        }

        function extractFirstUrl(text) {
            const m = String(text || '').match(/(?:https?:\/\/|www\.)[^\s<>"']+/i);
            if (!m) return '';
            let u = m[0].replace(/[),.;!?]+$/, '');
            if (/^www\./i.test(u)) u = 'https://' + u;
            return u;
        }

        function resolveAbsMediaUrl(raw, baseUrl) {
            raw = String(raw || '').trim();
            if (!raw || raw.startsWith('data:image/svg')) return '';
            try {
                const abs = new URL(raw, baseUrl).href;
                return /^https?:\/\//i.test(abs) ? abs : '';
            } catch (e) { return ''; }
        }

        function extractJsonLdMeta(doc, baseUrl) {
            let ldTitle = '', ldImage = '', ldDesc = '';
            const scripts = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'));
            const visit = obj => {
                if (!obj || typeof obj !== 'object') return;
                if (Array.isArray(obj)) { obj.forEach(visit); return; }
                if (!ldTitle && (obj.headline || obj.name)) {
                    ldTitle = String(obj.headline || obj.name).replace(/\s+/g, ' ').trim();
                }
                if (!ldDesc && obj.description) {
                    ldDesc = String(obj.description).replace(/\s+/g, ' ').trim();
                }
                if (!ldImage && (obj.image || obj.thumbnailUrl)) {
                    const im = obj.image || obj.thumbnailUrl;
                    const pick = Array.isArray(im) ? im[0] : im;
                    const u = typeof pick === 'string' ? pick : (pick && (pick.url || pick.contentUrl));
                    const abs = resolveAbsMediaUrl(u, baseUrl);
                    if (abs) ldImage = abs;
                }
                if (obj['@graph']) visit(obj['@graph']);
                if (obj.mainEntity) visit(obj.mainEntity);
            };
            for (const s of scripts) {
                try { visit(JSON.parse(s.textContent || '')); } catch (e) {}
            }
            return { ldTitle, ldImage, ldDesc };
        }

        function pickMainPageImage(doc, baseUrl, ldImage = '') {
            const getMeta = sel => (doc.querySelector(sel)?.getAttribute('content') || '').trim();
            const metaCandidates = [
                getMeta('meta[property="og:image"]'),
                getMeta('meta[property="og:image:secure_url"]'),
                getMeta('meta[property="og:image:url"]'),
                getMeta('meta[name="og:image"]'),
                getMeta('meta[name="twitter:image"]'),
                getMeta('meta[name="twitter:image:src"]'),
                getMeta('meta[property="twitter:image"]'),
                getMeta('meta[itemprop="image"]'),
                getMeta('meta[name="thumbnail"]'),
                (doc.querySelector('link[rel="image_src"]')?.getAttribute('href') || '').trim(),
                ldImage
            ];
            for (const c of metaCandidates) {
                const abs = resolveAbsMediaUrl(c, baseUrl);
                if (abs) return abs;
            }
            const sources = Array.from(doc.querySelectorAll('article picture source, main picture source, picture source'));
            for (const src of sources) {
                const first = ((src.getAttribute('srcset') || src.getAttribute('data-srcset') || '').split(',')[0] || '').trim().split(/\s+/)[0];
                const abs = resolveAbsMediaUrl(first, baseUrl);
                if (abs && !/favicon|sprite|pixel|1x1|blank\.gif|logo|icon|avatar/i.test(abs)) return abs;
            }
            const imgs = Array.from(doc.querySelectorAll('article img, main img, [role="main"] img, .post img, .entry-content img, .article-body img, figure img, header img, img'));
            let fallback = '';
            for (const img of imgs) {
                const raw = (img.getAttribute('src') || img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('data-lazy-src') || img.getAttribute('data-url') || '').trim()
                    || ((img.getAttribute('srcset') || img.getAttribute('data-srcset') || '').split(',')[0] || '').trim().split(/\s+/)[0];
                const abs = resolveAbsMediaUrl(raw, baseUrl);
                if (!abs) continue;
                const w = parseInt(img.getAttribute('width') || '0', 10);
                const h = parseInt(img.getAttribute('height') || '0', 10);
                if ((w > 0 && w < 64) || (h > 0 && h < 64)) continue;
                if (/favicon|sprite|pixel|1x1|blank\.gif/i.test(abs)) continue;
                if (!fallback) fallback = abs;
                if (!/logo|icon|avatar/i.test(abs)) return abs;
            }
            return fallback;
        }

        function parseHtmlMeta(htmlStr, url) {
            const doc = new DOMParser().parseFromString(htmlStr, 'text/html');
            const getMeta = sel => (doc.querySelector(sel)?.getAttribute('content') || '').trim();
            const ld = extractJsonLdMeta(doc, url);
            const ogTitle = getMeta('meta[property="og:title"]') || getMeta('meta[name="og:title"]') || getMeta('meta[name="twitter:title"]') || getMeta('meta[property="twitter:title"]');
            const docTitle = (doc.querySelector('title')?.textContent || '').replace(/\s+/g, ' ').trim();
            const h1Title = (doc.querySelector('h1')?.textContent || '').replace(/\s+/g, ' ').trim();
            const title = ogTitle || ld.ldTitle || docTitle || h1Title;
            const image = pickMainPageImage(doc, url, ld.ldImage);
            const iconHref = (doc.querySelector('link[rel="apple-touch-icon"], link[rel="icon"], link[rel="shortcut icon"]')?.getAttribute('href') || '').trim();
            const favicon = resolveAbsMediaUrl(iconHref, url);
            const description = getMeta('meta[property="og:description"]') || getMeta('meta[name="twitter:description"]') || getMeta('meta[name="description"]') || ld.ldDesc;
            return { title, image, favicon, description };
        }

        async function fetchTextTimed(u, ms = 5500) {
            const c = new AbortController();
            const t = setTimeout(() => c.abort(), ms);
            try {
                const r = await fetch(u, { signal: c.signal });
                if (!r.ok) throw new Error(r.status);
                return await r.text();
            } finally { clearTimeout(t); }
        }

        const linkPreviewAttempted = new Set();

        function parseJinaMarkdownMeta(md, baseUrl) {
            const titleMatch = String(md || '').match(/^Title:\s*(.+)$/m);
            const title = titleMatch ? titleMatch[1].trim() : '';
            let image = '';
            const imgRe = /!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g;
            let m;
            while ((m = imgRe.exec(md || ''))) {
                const cand = m[1].trim();
                if (!/favicon|sprite|pixel|1x1|blank\.gif|logo|icon|avatar/i.test(cand)) {
                    image = cand;
                    break;
                }
                if (!image) image = cand;
            }
            return { title, image: resolveAbsMediaUrl(image, baseUrl), description: '' };
        }

        async function fetchLinkPreview(url) {
            if (!url || !/^https?:\/\//i.test(url)) return null;
            const existing = linkPreviewCache.get(url);
            if (existing && existing.title && existing.image) return existing;

            const meta = {
                title: (existing && existing.title) || '',
                image: (existing && existing.image) || '',
                favicon: (existing && existing.favicon) || '',
                description: (existing && existing.description) || ''
            };

            const tries = [
                fetchTextTimed(url, 2500).then(txt => {
                    const m = parseHtmlMeta(txt, url);
                    if (!m.title && !m.image) throw new Error('empty');
                    return m;
                }),
                fetchJson('https://api.microlink.io?url=' + encodeURIComponent(url), 4000).then(ml => {
                    if (!ml || ml.status !== 'success' || !ml.data) throw new Error('ml');
                    const m = {
                        title: (ml.data.title || '').trim(),
                        image: resolveAbsMediaUrl((ml.data.image && ml.data.image.url) || '', url),
                        description: (ml.data.description || '').trim()
                    };
                    if (!m.title && !m.image) throw new Error('empty');
                    return m;
                }),
                fetchJson('https://api.allorigins.win/get?url=' + encodeURIComponent(url), 4000).then(ao => {
                    if (!ao || !ao.contents) throw new Error('ao');
                    const m = parseHtmlMeta(ao.contents, url);
                    if (!m.title && !m.image) throw new Error('empty');
                    return m;
                }),
                fetchTextTimed('https://api.allorigins.win/raw?url=' + encodeURIComponent(url), 4000).then(txt => {
                    const m = parseHtmlMeta(txt, url);
                    if (!m.title && !m.image) throw new Error('empty');
                    return m;
                }),
                fetchTextTimed('https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(url), 4000).then(txt => {
                    const m = parseHtmlMeta(txt, url);
                    if (!m.title && !m.image) throw new Error('empty');
                    return m;
                }),
                fetchTextTimed('https://corsproxy.io/?url=' + encodeURIComponent(url), 4000).then(txt => {
                    const m = parseHtmlMeta(txt, url);
                    if (!m.title && !m.image) throw new Error('empty');
                    return m;
                }),
                fetchJson('https://jsonlink.io/api/extract?url=' + encodeURIComponent(url), 4000).then(jl => {
                    if (!jl) throw new Error('jl');
                    const m = {
                        title: String(jl.title || '').trim(),
                        image: resolveAbsMediaUrl((Array.isArray(jl.images) && jl.images[0]) || '', url),
                        description: String(jl.description || '').trim()
                    };
                    if (!m.title && !m.image) throw new Error('empty');
                    return m;
                }),
                fetchJson('https://noembed.com/embed?url=' + encodeURIComponent(url), 3500).then(ne => {
                    if (!ne || ne.error) throw new Error('ne');
                    const m = {
                        title: String(ne.title || '').trim(),
                        image: resolveAbsMediaUrl(ne.thumbnail_url || '', url),
                        description: ''
                    };
                    if (!m.title && !m.image) throw new Error('empty');
                    return m;
                }),
                fetchTextTimed('https://r.jina.ai/' + url, 4500).then(md => {
                    const m = parseJinaMarkdownMeta(md, url);
                    if (!m.title && !m.image) throw new Error('empty');
                    return m;
                })
            ];

            await new Promise(resolve => {
                let done = false;
                let remaining = tries.length;
                let graceTimer = null;
                const finish = () => {
                    if (done) return;
                    done = true;
                    if (graceTimer) clearTimeout(graceTimer);
                    clearTimeout(hardTimer);
                    resolve();
                };
                const hardTimer = setTimeout(finish, 3600);
                tries.forEach(p => {
                    p.then(item => {
                        if (item) {
                            if (!meta.title && item.title) meta.title = item.title;
                            if (!meta.image && item.image) meta.image = item.image;
                            if (!meta.favicon && item.favicon) meta.favicon = item.favicon;
                            if (!meta.description && item.description) meta.description = item.description;
                        }
                        if (meta.title && meta.image) {
                            finish();
                        } else if ((meta.title || meta.image) && !graceTimer) {
                            graceTimer = setTimeout(finish, 900);
                        }
                    }).catch(() => {}).finally(() => {
                        remaining--;
                        if (remaining <= 0) finish();
                    });
                });
            });

            if (meta.title || meta.image) {
                linkPreviewCache.set(url, meta);
                saveLinkPreviewCache();
            }
            return meta;
        }

        function ensureLinkPreview(url) {
            if (!url || linkPreviewPending.has(url) || linkPreviewAttempted.has(url)) return;
            const existing = linkPreviewCache.get(url);
            if (existing && existing.title && existing.image) return;
            linkPreviewPending.add(url);
            linkPreviewAttempted.add(url);
            fetchLinkPreview(url).then(meta => {
                linkPreviewPending.delete(url);
                if (meta && (meta.title || meta.image)) renderSoon();
            }).catch(() => { linkPreviewPending.delete(url); });
        }

        function renderPostMediaHTML(mediaUrl, keySuffix = 'feed', linkMeta = null, postId = null) {
            const resolvedPostId = postId || (String(keySuffix).startsWith('feed_') ? String(keySuffix).slice(5) : (String(keySuffix).startsWith('modal_') ? String(keySuffix).slice(6) : ''));
            const m = parseMediaUrl(mediaUrl);
            if (!m) return '';
            const safe = safeUrl(m.url);
            if (!safe) return '';
            const uid = `${keySuffix}_${Math.abs(Array.from(safe).reduce((a, c) => ((a << 5) - a) + c.charCodeAt(0), 0))}`;

            if (m.type === 'youtube' || m.type === 'youtube_playlist') {
                return `
                    <div class="mb-3.5 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-950 aspect-video relative" data-pv-slot="${uid}" data-pv-src="${esc(m.embedSrc)}" data-pv-title="ইউটিউব ভিডিও" data-pv-post-id="${esc(resolvedPostId)}">
                        <div class="w-full h-full flex items-center justify-center text-neutral-500 text-xs">ভিডিও লোড হচ্ছে...</div>
                    </div>
                `;
            }

            if (m.type === 'facebook') {
                return `
                    <div class="mb-3.5 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-950 aspect-video relative" data-pv-slot="${uid}" data-pv-src="${esc(m.embedSrc)}" data-pv-title="ফেসবুক ভিডিও" data-pv-post-id="${esc(resolvedPostId)}">
                        <div class="w-full h-full flex items-center justify-center text-neutral-500 text-xs">ভিডিও লোড হচ্ছে...</div>
                    </div>
                `;
            }

            if (m.type === 'audio') {
                return `
                    <div class="mb-3.5" data-pa-slot="${uid}" data-pa-post-id="${esc(resolvedPostId)}">
                    <div class="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5" data-pa-box="${uid}" data-pa-post-id="${esc(resolvedPostId)}">
                        <audio id="cm-media-${uid}" src="${safe}" preload="metadata"
                            ontimeupdate="updateCustomMediaProgress('${uid}')"
                            onloadedmetadata="updateCustomMediaProgress('${uid}')"
                            onended="updateCustomMediaProgress('${uid}')"></audio>
                        <div class="flex items-center gap-3">
                            <button type="button" onclick="toggleCustomMediaPlay('${uid}')" class="w-10 h-10 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center flex-shrink-0 shadow-xs transition" aria-label="Play/Pause">
                                <i id="cm-icon-${uid}" class="fa-solid fa-play text-xs ml-0.5"></i>
                            </button>
                            <div class="flex-grow min-w-0 space-y-1.5">
                                <div class="flex items-center justify-between text-[11px]">
                                    <span class="font-bold text-emerald-900 flex items-center gap-1.5"><i class="fa-solid fa-waveform-lines text-emerald-600"></i> অডিও বার্তা</span>
                                    <span id="cm-time-${uid}" class="text-neutral-600 font-semibold tabular-nums">০:০০ / ০:০০</span>
                                </div>
                                <div onclick="seekCustomMedia(event, '${uid}')" class="w-full h-2 bg-emerald-200 rounded-full overflow-hidden cursor-pointer">
                                    <div id="cm-bar-${uid}" class="h-full bg-emerald-600 w-0 transition-all duration-75"></div>
                                </div>
                            </div>
                            <button type="button" onclick="toggleCustomMediaMute('${uid}')" class="w-8 h-8 rounded-full bg-white border border-emerald-200 hover:bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0" aria-label="Mute/Unmute">
                                <i id="cm-mute-${uid}" class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                        </div>
                    </div>
                    </div>
                `;
            }

            if (m.type === 'link') {
                let host = 'ওয়েবসাইট';
                try { host = new URL(m.url).hostname.replace(/^www\./, ''); } catch (e) {}
                const googleFav = 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(host) + '&sz=128';
                const cached = (linkMeta && (linkMeta.title || linkMeta.image || linkMeta.favicon)) ? linkMeta : (linkPreviewCache.get(m.url) || null);
                if (!cached || !cached.title || !cached.image) ensureLinkPreview(m.url);
                const fav = (cached && cached.favicon) ? safeUrl(cached.favicon) : googleFav;
                const headline = (cached && cached.title) ? cached.title : host;
                const previewImg = (cached && cached.image) ? safeUrl(cached.image) : '';
                const desc = (cached && cached.description) ? clip(cached.description, 110) : '';
                return `
                    <a href="${safe}" target="_blank" rel="noopener noreferrer" class="w-full text-left mb-3.5 rounded-xl overflow-hidden border border-neutral-200 bg-white transition group block">
                        ${previewImg ? `
                            <div class="w-full aspect-video max-h-60 bg-neutral-100 overflow-hidden">
                                <img src="${previewImg}" referrerpolicy="no-referrer" alt="Link preview" data-orig="${previewImg}" data-host="${esc(host)}" onload="if(this.naturalWidth && this.naturalWidth<24) swapBrokenSocialImg(this, '${esc(fav)}', '${esc(host)}')" onerror="handleSocialImgError(this, '${esc(fav)}', '${esc(host)}')" class="w-full h-full object-cover">
                            </div>
                        ` : `
                            <div class="w-full h-24 bg-[#f0f2f5] flex items-center justify-center">
                                <img src="${fav}" data-social-fav="1" data-host="${esc(host)}" alt="" onerror="handleFaviconError(this)" class="w-12 h-12 rounded-xl border border-neutral-200 bg-white object-contain p-2">
                            </div>
                        `}
                        <div class="px-3.5 py-2.5 bg-[#f0f2f5] border-t border-neutral-200">
                            <p class="text-[11px] uppercase tracking-wide text-neutral-500 font-medium truncate">${esc(host)}</p>
                            <p class="text-sm font-bold text-neutral-900 leading-snug line-clamp-2 mt-0.5 group-hover:underline">${esc(headline)}</p>
                            ${desc ? `<p class="text-xs text-neutral-600 truncate mt-0.5">${esc(desc)}</p>` : ''}
                        </div>
                    </a>
                `;
            }

            return `
                <div class="mb-3.5 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 max-h-80 flex items-center justify-center">
                    <img src="${safe}" alt="Post image" class="w-full object-cover max-h-80">
                </div>
            `;
        }

        function timeAgo(ts, fallback) {
            if (!ts) return fallback || 'এইমাত্র';
            const s = Math.floor((Date.now() - ts) / 1000);
            if (s < 60) return 'এইমাত্র';
            if (s < 3600) return bnNum(Math.floor(s / 60)) + ' মিনিট আগে';
            if (s < 86400) return bnNum(Math.floor(s / 3600)) + ' ঘণ্টা আগে';
            if (s < 2592000) return bnNum(Math.floor(s / 86400)) + ' দিন আগে';
            return new Date(ts).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' });
        }

        function banglaDate(d = getBangladeshDateObj()) {
            const y = d.getFullYear();
            let sy = y, by = y - 593;
            if (Date.UTC(y, d.getMonth(), d.getDate()) < Date.UTC(y, 3, 14)) {
                sy = y - 1;
                by = y - 594;
            }
            let off = Math.round((Date.UTC(y, d.getMonth(), d.getDate()) - Date.UTC(sy, 3, 14)) / 864e5);
            const ny = sy + 1;
            const leap = (ny % 4 === 0 && ny % 100 !== 0) || ny % 400 === 0;
            const lens = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap ? 30 : 29, 30];
            const names = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
            let m = 0;
            while (m < 11 && off >= lens[m]) { off -= lens[m]; m++; }
            return `${bnNum(off + 1)} ${names[m]} ${bnNum(by)} বাংলা সন`;
        }

        function hijriDateBD(d = getBangladeshDateObj()) {
            const bdDay = new Date(d.getTime() - 864e5);
            const hijriMonthsBn = [
                'মুহররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি',
                'জমাদিউল আউয়াল', 'জমাদিউল সানি', 'রজব', 'শাবান',
                'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ'
            ];

            for (const cal of ['islamic-umalqura', 'islamic-civil', 'islamic']) {
                try {
                    const parts = new Intl.DateTimeFormat(`en-u-ca-${cal}`, {
                        day: 'numeric',
                        month: 'numeric',
                        year: 'numeric'
                    }).formatToParts(bdDay);
                    const dayNum = parseInt(parts.find(p => p.type === 'day')?.value || '', 10);
                    const monthNum = parseInt(parts.find(p => p.type === 'month')?.value || '', 10);
                    const yearNum = parseInt(parts.find(p => p.type === 'year')?.value || '', 10);
                    if (dayNum >= 1 && dayNum <= 30 && monthNum >= 1 && monthNum <= 12 && yearNum > 1400) {
                        return `${bnNum(dayNum)} ${hijriMonthsBn[monthNum - 1]} ${bnNum(yearNum)} হিজরি`;
                    }
                } catch (e) {}
            }

            const jd = Math.floor((Date.UTC(bdDay.getFullYear(), bdDay.getMonth(), bdDay.getDate()) / 864e5) + 2440587.5);
            let l = jd - 1948440 + 10632;
            const n = Math.floor((l - 1) / 10631);
            l = l - 10631 * n + 354;
            const j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719)) + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
            l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
            const hMonth = Math.floor((24 * l) / 709);
            const hDay = l - Math.floor((709 * hMonth) / 24);
            const hYear = 30 * n + j - 30;
            const monthBn = hijriMonthsBn[Math.max(0, Math.min(11, hMonth - 1))];
            return `${bnNum(hDay)} ${monthBn} ${bnNum(hYear)} হিজরি`;
        }

        // ---------- ৫. বর্তমান নামাজের সময় ও বিস্তারিত ফজিলত ----------

        if (!window.__waqtRotatorInterval) {
            window.__waqtPrayerIdx = 0;
            window.__waqtRotatorInterval = setInterval(() => {
                const el = document.getElementById('waqtPrayerRotator');
                if (!el) return;
                try {
                    const list = JSON.parse(el.getAttribute('data-prayers') || '[]');
                    if (list.length <= 1) return;
                    el.classList.remove('opacity-100');
                    el.classList.add('opacity-0');
                    setTimeout(() => {
                        const cur = document.getElementById('waqtPrayerRotator');
                        if (!cur) return;
                        window.__waqtPrayerIdx = ((window.__waqtPrayerIdx || 0) + 1) % list.length;
                        cur.textContent = list[window.__waqtPrayerIdx];
                        cur.classList.remove('opacity-0');
                        cur.classList.add('opacity-100');
                    }, 300);
                } catch (e) {}
            }, 4500);
        }

        window.__livePrayerState = window.__livePrayerState || {
            country: 'Bangladesh',
            city: 'Dhaka',
            labelBn: 'বাংলাদেশ',
            timings: null,
            dateKey: ''
        };

        function parsePrayerHHMM(str, fallbackMin) {
            const m = String(str || '').match(/(\d{1,2}):(\d{2})/);
            if (!m) return fallbackMin;
            return (parseInt(m[1], 10) * 60) + parseInt(m[2], 10);
        }

        function formatMinToBnTime(totalMin) {
            const mNorm = ((totalMin % 1440) + 1440) % 1440;
            const h24 = Math.floor(mNorm / 60);
            const mm = mNorm % 60;
            let period = 'রাত';
            if (h24 >= 4 && h24 < 6) period = 'ভোর';
            else if (h24 >= 6 && h24 < 12) period = 'সকাল';
            else if (h24 >= 12 && h24 < 15) period = 'দুপুর';
            else if (h24 >= 15 && h24 < 18) period = 'বিকাল';
            else if (h24 >= 18 && h24 < 20) period = 'সন্ধ্যা';
            const h12 = (h24 % 12) || 12;
            const pad = n => String(n).padStart(2, '0');
            return `${period} ${bnNum(pad(h12))}:${bnNum(pad(mm))}`;
        }

        async function initCountryWisePrayerTimes() {
            try {
                const todayKey = getTodayKeyBD();
                const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka');
                let loc = null;
                try { loc = JSON.parse(localStorage.getItem('bk_prayer_loc') || 'null'); } catch (e) {}
                if (!loc || loc.tz !== tz || (Date.now() - (loc.ts || 0)) > 6 * 3600 * 1000) {
                    const tzMap = {
                        'Asia/Dhaka': { city: 'Dhaka', country: 'Bangladesh', labelBn: 'ঢাকা, বাংলাদেশ' },
                        'Asia/Riyadh': { city: 'Riyadh', country: 'Saudi Arabia', labelBn: 'রিয়াদ, সৌদি আরব' },
                        'Asia/Dubai': { city: 'Dubai', country: 'United Arab Emirates', labelBn: 'দুবাই, সংযুক্ত আরব আমিরাত' },
                        'Asia/Qatar': { city: 'Doha', country: 'Qatar', labelBn: 'দোহা, কাতার' },
                        'Asia/Kuwait': { city: 'Kuwait City', country: 'Kuwait', labelBn: 'কুয়েত সিটি, কুয়েত' },
                        'Asia/Kolkata': { city: 'Kolkata', country: 'India', labelBn: 'কলকাতা, ভারত' },
                        'Asia/Kuala_Lumpur': { city: 'Kuala Lumpur', country: 'Malaysia', labelBn: 'কুয়ালালামপুর, মালয়েশিয়া' },
                        'Asia/Singapore': { city: 'Singapore', country: 'Singapore', labelBn: 'সিঙ্গাপুর' },
                        'Europe/London': { city: 'London', country: 'United Kingdom', labelBn: 'লন্ডন, যুক্তরাজ্য' },
                        'America/New_York': { city: 'New York', country: 'United States', labelBn: 'নিউ ইয়র্ক, যুক্তরাষ্ট্র' }
                    };
                    loc = tzMap[tz] ? { ...tzMap[tz], tz, ts: Date.now() } : { city: 'Dhaka', country: 'Bangladesh', labelBn: 'বাংলাদেশ', tz, ts: Date.now() };
                    try {
                        const geoRes = await fetch('https://ipwho.is/', { cache: 'no-store' });
                        if (geoRes.ok) {
                            const g = await geoRes.json();
                            if (g && g.success && g.country && g.city) {
                                loc = { city: g.city, country: g.country, labelBn: `${g.city}, ${g.country}`, tz, ts: Date.now() };
                            }
                        }
                    } catch (e) {}
                    try { localStorage.setItem('bk_prayer_loc', JSON.stringify(loc)); } catch (e) {}
                }
                window.__livePrayerState.country = loc.country;
                window.__livePrayerState.city = loc.city;
                window.__livePrayerState.labelBn = loc.labelBn;

                const cacheKey = `bk_prayer_timings_${todayKey}_${loc.country}_${loc.city}`;
                let cached = null;
                try { cached = JSON.parse(localStorage.getItem(cacheKey) || 'null'); } catch (e) {}
                if (cached && cached.Fajr) {
                    window.__livePrayerState.timings = cached;
                    window.__livePrayerState.dateKey = todayKey;
                    return;
                }
                // মুসলিম বাংলা (হানাফি স্কুল = 1) অনুযায়ী দেশভিত্তিক নামাজের সময় আপডেট
                const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(loc.city)}&country=${encodeURIComponent(loc.country)}&method=1&school=1`;
                const res = await fetch(url);
                if (res.ok) {
                    const data = await res.json();
                    const t = data?.data?.timings;
                    if (t && t.Fajr && t.Maghrib) {
                        window.__livePrayerState.timings = t;
                        window.__livePrayerState.dateKey = todayKey;
                        try { localStorage.setItem(cacheKey, JSON.stringify(t)); } catch (e) {}
                        if (typeof render === 'function') render();
                    }
                }
            } catch (e) {}
        }
        setTimeout(() => { initCountryWisePrayerTimes(); }, 250);

        function getCurrentNamajInfo(d = new Date()) {
            const mins = d.getHours() * 60 + d.getMinutes();
            const isFriday = d.getDay() === 5;
            const t = window.__livePrayerState?.timings;

            const fajrStart = parsePrayerHHMM(t?.Fajr, 5 * 60 + 2);
            const sunriseMin = parsePrayerHHMM(t?.Sunrise, 6 * 60 + 20);
            const fajrEnd = Math.max(fajrStart + 20, sunriseMin - 1);
            const dhuhrStart = parsePrayerHHMM(t?.Dhuhr, 12 * 60 + 5);
            const asrStart = parsePrayerHHMM(t?.Asr, 15 * 60 + 36);
            const dhuhrEnd = Math.max(dhuhrStart + 30, asrStart - 1);
            const maghribStart = parsePrayerHHMM(t?.Maghrib, 17 * 60 + 8);
            const asrEnd = Math.max(asrStart + 20, maghribStart - 3);
            const ishaStart = parsePrayerHHMM(t?.Isha, 18 * 60 + 26);
            const maghribEnd = Math.max(maghribStart + 20, ishaStart - 1);
            const ishaEnd = fajrStart - 2;
            const waqts = [
                {
                    key: 'fajr',
                    name: 'ফজর',
                    waqtPrayers: ['ফজর সুন্নত: ২ রাকাত (ফরজের আগে)', `ইশরাক (নফল): ${formatMinToBnTime(sunriseMin + 15)}–${formatMinToBnTime(sunriseMin + 70)}`],
                    endTime: formatMinToBnTime(fajrEnd),
                    timeRange: `${formatMinToBnTime(fajrStart)} – ${formatMinToBnTime(fajrEnd)}`,
                    startMin: fajrStart,
                    endMin: fajrEnd,
                    fozilot: 'রাসূলুল্লাহ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন, যে ব্যক্তি ফজরের নামাজ জামাতে আদায় করে, সে যেন পুরো রাত দাঁড়িয়ে নামাজ পড়ল। এছাড়া ফজরের সুন্নত দুনিয়া ও এর মধ্যকার সবকিছুর চেয়ে উত্তম এবং ফজর ও আসরের ফেরেশতারা এ সময় উপস্থিত হন।'
                },
                {
                    key: 'dhuhr',
                    name: isFriday ? 'জুমুআ' : 'যোহর',
                    waqtPrayers: isFriday ? ['জুমুআ সুন্নত: পূর্বে ৪ ও পরে ৪+২ রাকাত', 'নফল: ২/৪ রাকাত'] : ['যোহর সুন্নত: পূর্বে ৪ ও পরে ২ রাকাত', 'নফল: ২ রাকাত (সুন্নতের পর)'],
                    endTime: formatMinToBnTime(dhuhrEnd),
                    timeRange: `${formatMinToBnTime(dhuhrStart)} – ${formatMinToBnTime(dhuhrEnd)}`,
                    startMin: dhuhrStart,
                    endMin: dhuhrEnd,
                    fozilot: isFriday
                        ? 'জুমুআর দিনে এমন একটি বিশেষ মুহূর্ত রয়েছে, যাতে কোনো মুসলিম নামাজে দাঁড়িয়ে আল্লাহর কাছে যা চায়, আল্লাহ তা দান করেন। জুমুআর নামাজ ও খুতবা সপ্তাহের শ্রেষ্ঠ সমাবেশ এবং গুনাহ মাফের মাধ্যম।'
                        : 'যোহরের সময় আসমানের দরজাসমূহ খুলে দেওয়া হয় এবং এ সময় বান্দার নেক আমল ও দোয়া কবুলের পরিবেশ তৈরি হয়। যোহরের পূর্বে-পরে সুন্নত নামাজ নিয়মিত আদায় করলে জান্নাতে ঘর নির্মাণের সুসংবাদ রয়েছে।'
                },
                {
                    key: 'asr',
                    name: 'আসর',
                    waqtPrayers: ['আসর সুন্নত (গায়রে মুয়াক্কাদাহ): ৪ রাকাত (ফরজের আগে)'],
                    endTime: formatMinToBnTime(asrEnd),
                    timeRange: `${formatMinToBnTime(asrStart)} – ${formatMinToBnTime(asrEnd)}`,
                    startMin: asrStart,
                    endMin: asrEnd,
                    fozilot: 'কুরআনে আসরের নামাজকে "সালাতুল উসতা" (মধ্যবর্তী/অত্যন্ত গুরুত্বপূর্ণ নামাজ) হিসেবে বিশেষভাবে সংরক্ষণ করার তাগিদ দেওয়া হয়েছে। রাসূলুল্লাহ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন, যে ব্যক্তি ফজর ও আসরের নামাজ আদায় করবে, সে জান্নাতে প্রবেশ করবে।'
                },
                {
                    key: 'maghrib',
                    name: 'মাগরিব',
                    waqtPrayers: ['মাগরিব সুন্নত: ২ রাকাত (ফরজের পরে)', `আওয়াবীন (নফল): ${formatMinToBnTime(maghribStart + 15)}–${formatMinToBnTime(maghribEnd)} (৬ রাকাত)`],
                    endTime: formatMinToBnTime(maghribEnd),
                    timeRange: `${formatMinToBnTime(maghribStart)} – ${formatMinToBnTime(maghribEnd)}`,
                    startMin: maghribStart,
                    endMin: maghribEnd,
                    fozilot: 'সূর্যাস্তের পর মাগরিবের ওয়াক্ত শুরু হয়। দিনের কর্মব্যস্ততা শেষে আল্লাহর রহমত ও মাগফিরাত কামনায় মাগরিবের জামাত অন্তরে প্রশান্তি আনে এবং দিনের ত্রুটি-বিচ্যুতি ক্ষমা লাভের সুযোগ তৈরি করে।'
                },
                {
                    key: 'isha',
                    name: 'এশা',
                    waqtPrayers: ['এশা: পূর্বে ৪ নফল · পরে ২ সুন্নত, ২ নফল ও ৩ ওয়াজিব (বিতর)', `ক্বিয়ামুল লাইল (নফল): ${formatMinToBnTime(ishaStart + 120)}–${formatMinToBnTime(ishaEnd)}`],
                    endTime: formatMinToBnTime(ishaEnd),
                    timeRange: `${formatMinToBnTime(ishaStart)} – ${formatMinToBnTime(ishaEnd)}`,
                    startMin: ishaStart,
                    endMin: 24 * 60,
                    fozilot: 'রাসূলুল্লাহ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন, যে ব্যক্তি এশার নামাজ জামাতে পড়ল, সে যেন অর্ধেক রাত ইবাদতে কাটাল; আর যে ফজরও জামাতে পড়ল, সে যেন পুরো রাত ইবাদতে কাটাল। প্রশান্ত মনে ঘুমানোর আগে এশা ও বিতর আদায় করা অত্যন্ত বরকতময়।'
                }
            ];

            if (mins < 5 * 60 + 2) {
                return {
                    ...waqts[4],
                    timeRange: 'রাত ০৮:০০ – ভোর ০৫:০০ (শেষ সময়)',
                    statusLabel: 'চলমান ওয়াক্ত'
                };
            }

            for (const w of waqts) {
                if (mins >= w.startMin && mins <= w.endMin) {
                    return { ...w, statusLabel: 'চলমান ওয়াক্ত' };
                }
            }

            if (mins < 12 * 60) {
                return {
                    name: 'ইশরাক / চাশত',
                    waqtPrayers: ['ইশরাক (নফল): সকাল ০৬:৩৫–০৭:৩০', 'চাশত / দুহা (নফল): সকাল ০৯:০০–১১:৫০'],
                    endTime: 'দুপুর ১২:০৪',
                    timeRange: 'সকাল ০৬:২১ – দুপুর ১২:০৪',
                    statusLabel: 'পরবর্তী ওয়াক্ত: ' + (isFriday ? 'জুমুআ' : 'যোহর'),
                    fozilot: 'সূর্যোদয়ের কিছুক্ষণ পর চাশত/ইশরাকের নামাজ আদায় করা উত্তম। এর পরপরই যোহর/জুমুআর প্রস্তুতি, তিলাওয়াত ও জিকিরের মাধ্যমে সময় কাটানো অত্যন্ত ফজিলতপূর্ণ।'
                };
            }

            return {
                ...waqts[3],
                statusLabel: 'মাগরিবের সময়'
            };
        }

        function todayStoryRows(d = getBangladeshDateObj()) {
            const weekdaysBn = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
            const monthsBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
            const wd = weekdaysBn[d.getDay()];
            const en = `${bnNum(d.getDate())} ${monthsBn[d.getMonth()]} ${bnNum(d.getFullYear())} খ্রিস্টাব্দ`;
            const bn = banglaDate(d);
            const ar = hijriDateBD(d);
            const namaj = getCurrentNamajInfo(d);
            const rows = [
                { k: 'বার', v: wd },
                { k: 'ইংরেজি', v: en },
                { k: 'বাংলা', v: bn },
                { k: 'আরবি', v: ar }
            ];
            return { rows, namaj };
        }

        function todayStoryText() {
            const d = getBangladeshDateObj();
            const { rows, namaj } = todayStoryRows(d);
            return [
                ...rows.map(r => `${r.k}: ${r.v}`),
                ``,
                `📖 ফজিলত (${namaj.name}): ${namaj.fozilot}`
            ].join('\n');
        }

        function getCardSyncMs(idx) {
            const defHrs = [1, 24, 24, 24, 3][idx] || 1;
            const hrs = Math.max(0.25, Number(fixedStories[idx]?.syncHours) || defHrs);
            return hrs * 3600 * 1000;
        }

        // কার্ড অনুযায়ী নির্দিষ্ট সময় পর পর পরের আইটেমে যাওয়ার স্লট (২৪ ঘণ্টা হলে আগের মতোই দৈনিক)
        function storySlot(idx) {
            return Math.floor((Date.now() + 6 * 3600 * 1000) / getCardSyncMs(idx));
        }

        function liveStory(st) {
            if (st.mode === 'manual') return st;
            if (st.id === 'st1') return { ...st, text: todayStoryText() };
            if (st.id === 'st2' && !(st.text || '').trim()) {
                const daySlot = storySlot(1);
                return { ...st, title: 'আজকের কুরআন আয়াত', text: DAILY_QURAN_LIST[daySlot % DAILY_QURAN_LIST.length] };
            }
            if (st.id === 'st3' && !(st.text || '').trim()) {
                const daySlot = storySlot(2);
                return { ...st, title: 'আজকের হাদিস', text: DAILY_HADITH_LIST[daySlot % DAILY_HADITH_LIST.length] };
            }
            if (st.id === 'st4') {
                const curTxt = (st.text || '').trim();
                if (curTxt) {
                    const matched = DEFAULT_KOBITA_LIST.find(k => curTxt.includes(k.title));
                    if (matched) {
                        const fullTxt = `✒️ ${matched.title} — ${matched.author}\n\n${matched.poem}`;
                        if (fullTxt.length > curTxt.length) {
                            return { ...st, title: 'কবিতা', text: fullTxt };
                        }
                    }
                    return st;
                }
                const list = getSelectedPoetsKobitaList();
                const daySlot = storySlot(3);
                const item = list[daySlot % list.length];
                return {
                    ...st,
                    title: 'কবিতা',
                    text: `✒️ ${item.title}${item.author ? ' — ' + item.author : ''}\n\n${item.poem}`
                };
            }

            return st;
        }

        window.__lastBdDateKey = getTodayKeyBD();
        setInterval(() => {
            if (document.visibilityState === 'hidden') return;
            const curBdKey = getTodayKeyBD();
            if (window.__lastBdDateKey !== curBdKey) {
                window.__lastBdDateKey = curBdKey;
                refreshOtherStoriesEvery6Hours(true);
                render();
            }
            const nm = getCurrentNamajInfo();
            const namajEl = document.getElementById('liveNamajBadge');
            if (namajEl) {
                const txt = `${nm.name} · শেষ ${nm.endTime}`;
                const span = namajEl.querySelector('[data-namaj-text]');
                if (span && span.textContent !== txt) span.textContent = txt;
            }
            tvTick();
        }, 1000);

        async function fetchJson(url, ms = 7500) {
            const c = new AbortController();
            const t = setTimeout(() => c.abort(), ms);
            try {
                const r = await fetch(url, { signal: c.signal });
                if (!r.ok) throw new Error(r.status);
                return await r.json();
            } finally { clearTimeout(t); }
        }

        // ---------- ৭. সর্বশেষ সংবাদ ----------
        const NEWS_SOURCES = [
            { name: 'সংবাদ ১', rss: 'https://rss.app/feeds/AzwSkwalP5vGVroJ.xml' },
            { name: 'সংবাদ ২', rss: 'https://rss.app/feeds/hGJLGYwBWdMNiGh2.xml' },
            { name: 'সংবাদ ৩', rss: 'https://rss.app/feeds/TiaTp1rI7NI1FRhi.xml' },
            { name: 'সংবাদ ৪', rss: 'https://rss.app/feeds/d1beWEI7kJQ5bXkQ.xml' },
            { name: 'সংবাদ ৫', rss: 'https://rss.app/feeds/KP6v8deSrCVkoDeL.xml' }
        ];

        // শুধু দেশ-বিদেশ ও খেলাধুলা; বিনোদন/লাইফস্টাইল সংবাদ বাদ
        const ENT_URL_RE = /\/(entertainment|binodon|showbiz|celebrity|lifestyle|cinema|movie|natok|ott|dhallywood|bollywood|hollywood|tollywood|fashion)(\/|-|\.|$)/i;
        const ENT_TITLE_RE = /বিনোদন|সিনেমা|চলচ্চিত্র|ওটিটি|ওয়েব সিরিজ|অভিনেত্রী|নায়িকা|শোবিজ|টলিউড|বলিউড|হলিউড|ঢালিউড|গায়িকা|সেলিব্রিটি|টিজার|ট্রেলার|কনসার্ট|রিয়্যালিটি শো|রিয়েলিটি শো/;
        const isEntertainmentNews = i => ENT_URL_RE.test(String(i.link || '')) || ENT_TITLE_RE.test(String(i.title || ''));

        const isHttpLink = u => /^https?:\/\//i.test(extractEmbedSrcFromCode(u));
        const isManual = i => !!(fixedStories[i] && fixedStories[i].mode === 'manual');

        function parseFeedTime(p) {
            p = String(p || '').trim();
            if (/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(p)) return Date.parse(p.replace(' ', 'T') + 'Z') || 0;
            const t = Date.parse(p);
            return isNaN(t) ? 0 : Math.min(t, Date.now());
        }

        function parseFeedXml(xml, srcName) {
            const doc = new DOMParser().parseFromString(xml, 'text/xml');
            const chTitle = (doc.querySelector('channel > title, feed > title')?.textContent || '').trim();
            const nodes = Array.from(doc.querySelectorAll('item, entry')).slice(0, 12);
            return nodes.map(it => {
                const g = tag => (it.querySelector(tag)?.textContent || '').trim();
                const link = g('link') || (it.querySelector('link')?.getAttribute('href') || '').trim();
                let source = g('source') || chTitle || srcName;
                if (!source || /^rss/i.test(source)) {
                    try { source = new URL(link).hostname.replace(/^www\./, ''); } catch (e) { source = srcName; }
                }
                return {
                    title: g('title'),
                    link,
                    time: parseFeedTime(g('pubDate') || g('published') || g('updated')),
                    source: clip(source, 28)
                };
            });
        }

        async function fetchFeedItems(src) {
            const directTry = (async () => {
                const c0 = new AbortController();
                const t0 = setTimeout(() => c0.abort(), 5500);
                try {
                    const r0 = await fetch(src.rss, { signal: c0.signal });
                    if (!r0.ok) throw new Error(r0.status);
                    const items0 = parseFeedXml(await r0.text(), src.name);
                    if (!items0.length) throw new Error('empty');
                    return items0;
                } finally { clearTimeout(t0); }
            })();
            const rss2jTry = (async () => {
                const f = await fetchJson('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(src.rss), 5500);
                if (f.status && f.status !== 'ok') throw new Error('rss2json');
                const feedTitle = (f.feed && f.feed.title ? String(f.feed.title).trim() : '') || src.name;
                const items = (f.items || []).slice(0, 12).map(i => ({
                    title: i.title,
                    link: i.link,
                    time: parseFeedTime(i.pubDate),
                    source: clip(feedTitle, 28)
                }));
                if (!items.length) throw new Error('empty');
                return items;
            })();
            try {
                return await Promise.any([directTry, rss2jTry]);
            } catch (e) {}
            try {
                const ao = await fetchJson('https://api.allorigins.win/get?url=' + encodeURIComponent(src.rss), 3800);
                if (ao && ao.contents) {
                    const items = parseFeedXml(ao.contents, src.name);
                    if (items.length) return items;
                }
            } catch (e) {}
            return [];
        }

        async function pushStoriesToCloud(extra = {}) {
            try {
                await db.collection('config').doc('stories').set({
                    items: fixedStories,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
                    ...extra
                }, { merge: true });
                synced.stories = JSON.stringify(fixedStories);
                return true;
            } catch (e) {
                showToast('সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।', true);
                return false;
            }
        }

        async function refreshNewsEveryHour(force = false) {
            if (newsBusy) return false;
            if (isManual(4)) {
                if (force) showToast('সংবাদ কার্ড এখন ম্যানুয়াল মোডে আছে। অটোতে ফেরালে আপডেট হবে।', true);
                return false;
            }
            const hasNews = Array.isArray(fixedStories[4]?.news) && fixedStories[4].news.length > 0;
            if (!force && hasNews && (Date.now() - newsUpdatedAt < getCardSyncMs(4))) return false;
            newsBusy = true;
            try {
                const results = await Promise.allSettled(NEWS_SOURCES.map(fetchFeedItems));
                const now = Date.now();
                let all = [];
                results.forEach(r => {
                    if (r.status === 'fulfilled' && r.value.length) {
                        all = all.concat(r.value);
                    }
                });
                if (all.length === 0) {
                    const FALLBACK_NEWS = [
                        { name: 'বিবিসি বাংলা', rss: 'https://feeds.bbci.co.uk/bengali/rss.xml' },
                        { name: 'প্রথম আলো', rss: 'https://www.prothomalo.com/feed' },
                        { name: 'যুগান্তর', rss: 'https://www.jugantor.com/feed/rss.xml' }
                    ];
                    const fbResults = await Promise.allSettled(FALLBACK_NEWS.map(fetchFeedItems));
                    fbResults.forEach(r => {
                        if (r.status === 'fulfilled' && r.value.length) all = all.concat(r.value);
                    });
                    if (all.length === 0) {
                        try {
                            const wnRes = await fetchJson('https://bn.wikinews.org/w/api.php?action=query&list=recentchanges&rcnamespace=0&rclimit=10&format=json&origin=*', 5000);
                            const rcs = wnRes?.query?.recentchanges || [];
                            rcs.forEach(rc => {
                                if (rc.title) {
                                    all.push({
                                        title: rc.title,
                                        link: 'https://bn.wikinews.org/wiki/' + encodeURIComponent(rc.title),
                                        source: 'উইকিনিউজ বাংলা',
                                        time: rc.timestamp ? Date.parse(rc.timestamp) : Date.now()
                                    });
                                }
                            });
                        } catch (e) {}
                    }
                }
                const getNewsPriority = item => {
                    const s = (String(item.source || '') + ' ' + String(item.link || '')).toLowerCase();
                    if (/amardesh|আমার\s*দেশ/.test(s)) return 1;
                    if (/bbc|বিবিসি/.test(s)) return 2;
                    if (/prothomalo|প্রথম\s*আলো/.test(s)) return 3;
                    if (/nayadiganta|নয়া\s*দিগন্ত|নয়া\s*দিগন্ত/.test(s)) return 4;
                    if (/jugantor|যুগান্তর/.test(s)) return 5;
                    return 6;
                };
                all = all
                    .map(i => ({
                        ...i,
                        title: clip(i.title, 110),
                        prio: getNewsPriority(i)
                    }))
                    .filter(i => i.title && isHttpLink(i.link))
                    .filter(i => !isEntertainmentNews(i));
                const recentFiltered = all.filter(i => !i.time || Math.abs(now - i.time) < 7 * 24 * 3600 * 1000);
                if (recentFiltered.length > 0) all = recentFiltered;

                const seen = new Set();
                const uniqueAll = [];
                const makeKey = title => title.replace(/[\s\u200c\u200d।,.\-–:‘’“”"']/g, '').slice(0, 40);
                all.sort((a, b) => (a.prio - b.prio) || ((b.time || 0) - (a.time || 0)));
                for (const i of all) {
                    const key = makeKey(i.title);
                    if (seen.has(key)) continue;
                    seen.add(key);
                    uniqueAll.push(i);
                }

                // প্রতি সোর্স থেকে প্রাধান্য অনুযায়ী (আমার দেশ -> বিবিসি -> প্রথম আলো -> নয়া দিগন্ত -> যুগান্তর) মোট ১৫টি সংবাদ
                const picked = [];
                for (const p of [1, 2, 3, 4, 5, 6]) {
                    const tier = uniqueAll.filter(x => x.prio === p).slice(0, p <= 5 ? 3 : 15);
                    for (const x of tier) {
                        if (picked.length >= 15) break;
                        picked.push(x);
                    }
                    if (picked.length >= 15) break;
                }
                if (picked.length < 15) {
                    for (const x of uniqueAll) {
                        if (picked.length >= 15) break;
                        if (!picked.includes(x)) picked.push(x);
                    }
                }

                if (!picked.length) {
                    if (force) showToast('এই মুহূর্তে কোনো সোর্স থেকে সংবাদ আনা যায়নি।', true);
                    return false;
                }

                const news = picked.slice(0, 15).map(i => ({
                    t: i.title,
                    u: i.link,
                    s: i.source,
                    d: i.time || 0
                }));
                const text = news.map(n => `• ${n.t} (${n.s})`).join('\n')
                    + '\n— সূত্র: ' + [...new Set(news.map(n => n.s))].join(', ');
                fixedStories[4] = {
                    ...fixedStories[4],
                    id: 'st5',
                    title: 'সর্বশেষ সংবাদ',
                    syncHours: 5,
                    text,
                    news
                };
                newsUpdatedAt = Date.now();
                saveLocalStoriesCache();
                try {
                    await db.collection('config').doc('stories').set({
                        items: fixedStories,
                        newsUpdatedAt: firebase.firestore.FieldValue.serverTimestamp(),
                        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                    }, { merge: true });
                    synced.stories = JSON.stringify(fixedStories);
                    window.__pendingNewsCloudSave = false;
                } catch (errCloud) {
                    window.__pendingNewsCloudSave = true;
                }
                render();
                if (force) showToast('সর্বশেষ সংবাদ আপডেট হয়েছে!');
                return true;
            } catch (e) {
                return false;
            } finally {
                newsBusy = false;
            }
        }

        // ---------- ৬. কুরআন, হাদিস (ihadis.com) ও বই (hadithbd.com/books/) ----------
        async function fetchHtmlViaProxy(targetUrl) {
            const isYt = /youtube\.com|youtu\.be/i.test(targetUrl);
            const tries = [
                ...(isYt ? [] : [{ u: targetUrl, json: false }]),
                { u: 'https://corsproxy.io/?url=' + encodeURIComponent(targetUrl), json: false },
                { u: 'https://api.allorigins.win/raw?url=' + encodeURIComponent(targetUrl), json: false },
                { u: 'https://api.allorigins.win/get?url=' + encodeURIComponent(targetUrl), json: true },
                { u: 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(targetUrl), json: false }
            ];
            for (const p of tries) {
                try {
                    const c = new AbortController();
                    const t = setTimeout(() => c.abort(), 6500);
                    const r = await fetch(p.u, { signal: c.signal });
                    clearTimeout(t);
                    if (!r.ok) continue;
                    const txt = p.json ? ((await r.json()).contents || '') : await r.text();
                    if (txt && txt.length > 200) return txt;
                } catch (e) {}
            }
            return '';
        }

        const QURAN_HADITH_JSON_FEED = 'https://rss.app/feeds/v1.1/oBesduccZhC2cGNU.json';

        const DAILY_QURAN_LIST = [
            "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا\n\n“নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে। নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে।”\n— সূরা আল-ইনশিরাহ: ৫-৬\n\n📖 ব্যাখ্যা: প্রতিটি কঠিন পরীক্ষা ও সংকটের সাথেই আল্লাহ তাআলা মুক্তির পথ ও স্বস্তি দান করেন; তাই বিপদে ধৈর্য ধারণ ও আল্লাহর ওপর ভরসা রাখা মুমিনের কর্তব্য।",
            "وَقُل رَّبِّ زِدْنِي عِلْمًا\n\n“এবং বলুন, হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।”\n— সূরা ত্বাহা: ১১৪\n\n📖 ব্যাখ্যা: উপকারী ইলম বা জ্ঞান বৃদ্ধির জন্য আল্লাহর কাছে দোয়া করা নবিজি সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম-এর শিক্ষা, যা দুনিয়া ও আখিরাতে মর্যাদা বৃদ্ধি করে।",
            "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ\n\n“নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।”\n— সূরা আল-বাকারা: ১৫৩\n\n📖 ব্যাখ্যা: নামাজ ও সবরের মাধ্যমে আল্লাহর সাহায্য প্রার্থনা করলে আল্লাহ বান্দার পাশে থাকেন এবং হৃদয়ে প্রশান্তি দান করেন।",
            "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ\n\n“জেনে রেখো, আল্লাহর জিকিরেই অন্তরসমূহ প্রশান্তি লাভ করে।”\n— সূরা আর-রা'দ: ২৮\n\n📖 ব্যাখ্যা: দুনিয়ার অস্থিরতা ও দুশ্চিন্তা থেকে মুক্তি পেয়ে অন্তরের প্রকৃত প্রশান্তি একমাত্র আল্লাহর স্মরণ ও কুরআন তিলাওয়াতের মাধ্যমেই অর্জিত হয়।",
            "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ\n\n“যে ব্যক্তি আল্লাহর ওপর তাওয়াক্কুল (ভরসা) করে, তার জন্য তিনিই যথেষ্ট।”\n— সূরা আত-তালাক: ৩\n\n📖 ব্যাখ্যা: সাধ্যমতো চেষ্টা করার পর ফলাফলের জন্য আল্লাহর ওপর পরিপূর্ণ ভরসা করলে তিনি অসম্ভবকেও সহজ করে দেন।",
            "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ\n\n“হে আমাদের রব! আমাদেরকে দুনিয়াতে কল্যাণ দান করুন এবং আখিরাতেও কল্যাণ দান করুন, আর আমাদেরকে আগুনের আজাব থেকে রক্ষা করুন।”\n— সূরা আল-বাকারা: ২০১\n\n📖 ব্যাখ্যা: এটি কুরআনের সর্বশ্রেষ্ঠ ও সর্বাধিক পঠিত দোয়াগুলোর একটি, যাতে দুনিয়া ও আখিরাতের সকল কল্যাণ একসাথে চাওয়া হয়েছে।",
            "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ\n\n“অতএব তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করবো। এবং আমার কৃতজ্ঞতা আদায় করো, অকৃতজ্ঞ হয়ো না।”\n— সূরা আল-বাকারা: ১৫২\n\n📖 ব্যাখ্যা: বান্দা যখন আল্লাহকে ডাকে ও তাঁর নিয়ামতের শোকর আদায় করে, আল্লাহ তাআলাও সেই বান্দাকে বিশেষ রহমত ও মর্যাদার সাথে স্মরণ করেন।",
            "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا\n\n“আল্লাহ কাউকে তার সাধ্যের অতীত কোনো কাজের ভার দেন না।”\n— সূরা আল-বাকারা: ২৮৬\n\n📖 ব্যাখ্যা: শরিয়তের সকল বিধান ও জীবনের পরীক্ষাসমূহ মানুষের সহ্যক্ষমতার ভেতরেই নির্ধারিত।",
            "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ\n\n“সৎকর্ম ও তাকওয়ার কাজে তোমরা একে অপরকে সাহায্য করো, পাপ ও সীমালঙ্ঘনের কাজে সহযোগিতা করো না।”\n— সূরা আল-মায়িদাহ: ২\n\n📖 ব্যাখ্যা: ইসলাম সমাজে কল্যাণমূলক কাজে পারস্পরিক সহযোগিতা ও অন্যায় প্রতিরোধের নির্দেশ দেয়।",
            "إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ\n\n“নিশ্চয়ই তোমাদের মধ্যে আল্লাহর কাছে সেই ব্যক্তিই সর্বাধিক সম্মানিত, যে তোমাদের মধ্যে সবচেয়ে বেশি মুত্তাকি।”\n— সূরা আল-হুজুরাত: ১৩\n\n📖 ব্যাখ্যা: বংশ, বর্ণ বা সম্পদ নয়—একমাত্র তাকওয়া ও আল্লাহভীতিই মানুষের প্রকৃত মর্যাদার মাপকাঠি।"
        ];

        const DAILY_HADITH_LIST = [
            "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ\n\n“সকল কাজ নিয়তের ওপর নির্ভরশীল, আর প্রত্যেক ব্যক্তি তাই পাবে যা সে নিয়ত করেছে।”\n— সহিহ বুখারি: ১\n\n📖 ব্যাখ্যা: প্রতিটি নেক আমল ও দৈনন্দিন বৈধ কাজ একমাত্র আল্লাহর সন্তুষ্টির নিয়তে করলে তা ইবাদতে পরিণত হয়।",
            "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ\n\n“তোমাদের মধ্যে সেই ব্যক্তিই সর্বোত্তম, যে নিজে কুরআন শেখে এবং অন্যকে শেখায়।”\n— সহিহ বুখারি: ৫০২৭\n\n📖 ব্যাখ্যা: কুরআন বিশুদ্ধভাবে শেখা, বোঝা এবং অন্যের মাঝে ছড়িয়ে দেওয়া একজন মুমিনের অন্যতম সেরা আমল।",
            "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ\n\n“প্রকৃত মুসলিম সেই ব্যক্তি, যার জবান ও হাত থেকে অন্য মুসলিমরা নিরাপদ থাকে।”\n— সহিহ বুখারি: ১০\n\n📖 ব্যাখ্যা: নিজের কথা ও আচরণ দ্বারা কাউকে কষ্ট না দেওয়া এবং সমাজে শান্তি বজায় রাখা পূর্ণ ঈমানের পরিচয়।",
            "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ\n\n“তোমার ভাইয়ের মুখের দিকে তাকিয়ে মুচকি হাসাও তোমার জন্য একটি সদকা।”\n— জামে তিরমিজি: ১৯৫৬\n\n📖 ব্যাখ্যা: মানুষের সাথে হাসিমুখে ও সুন্দর আচরণে কথা বলা ইসলামে ইবাদত ও সদকা হিসেবে গণ্য হয়।",
            "مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا\n\n“যে ব্যক্তি আমার ওপর একবার দরুদ পাঠ করবে, আল্লাহ তার ওপর দশবার রহমত বর্ষণ করবেন।”\n— সহিহ মুসলিম: ৪০৮\n\n📖 ব্যাখ্যা: রাসূলুল্লাহ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম-এর প্রতি বেশি বেশি দরুদ পাঠ করলে গুনাহ মাফ হয় এবং আল্লাহর বিশেষ রহমত লাভ হয়।",
            "الدُّعَاءُ هُوَ الْعِبَادَةُ\n\n“দোয়াই হলো মূল ইবাদত।”\n— জামে তিরমিজি: ৩৩৭২\n\n📖 ব্যাখ্যা: আল্লাহর কাছে বিনয়ের সাথে চাওয়া ও নিজের অসহায়ত্ব প্রকাশ করা তাঁর প্রতি গভীর ঈমানের প্রমাণ।",
            "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ\n\n“তোমাদের কেউ প্রকৃত মুমিন হতে পারবে না, যতক্ষণ না সে নিজের জন্য যা পছন্দ করে, তার ভাইয়ের জন্যও তা পছন্দ করে।”\n— সহিহ বুখারি: ১৩\n\n📖 ব্যাখ্যা: হিংসা-বিদ্বেষ মুক্ত হয়ে অন্যের কল্যাণ কামনা করা মুমিনের হৃদয়ের অন্যতম সুন্দর গুণ।",
            "الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ\n\n“উত্তম ও সুন্দর কথা বলাও একটি সদকা।”\n— সহিহ বুখারি: ২৯৮৯\n\n📖 ব্যাখ্যা: নম্র, সত্য ও প্রেরণাদায়ক কথা মানুষের মন জয় করে এবং আল্লাহর কাছে সওয়াব এনে দেয়।",
            "مَنْ لَا يَرْحَمْ لَا يُرْحَمْ\n\n“যে ব্যক্তি (সৃষ্টির প্রতি) দয়া করে না, তার প্রতিও দয়া করা হয় না।”\n— সহিহ বুখারি: ৬০১৩\n\n📖 ব্যাখ্যা: মানুষ ও সকল প্রাণীর প্রতি সহানুভূতিশীল হলে আল্লাহর রহমত লাভ সহজ হয়।",
            "أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ\n\n“আল্লাহর কাছে সবচেয়ে প্রিয় আমল হলো তা, যা নিয়মিত করা হয়—যদিও তা পরিমাণে অল্প হয়।”\n— সহিহ বুখারি: ৬৪৬৪\n\n📖 ব্যাখ্যা: হঠাৎ বেশি আমল করে ছেড়ে দেওয়ার চেয়ে অল্প হলেও প্রতিদিন ধারাবাহিকভাবে নেক আমল করা অধিক উত্তম।"
        ];

        async function fetchDailyQuranAndHadith() {
            let ayahText = '';
            let hadithText = '';

            // ১. প্রথমে rss.app JSON ফিড থেকে দৈনিক আয়াত ও হাদিস (ব্যাখ্যাসহ) সংগ্রহ
            const jsonTries = [
                () => fetchJson(QURAN_HADITH_JSON_FEED, 4500),
                () => fetchTextTimed('https://api.allorigins.win/raw?url=' + encodeURIComponent(QURAN_HADITH_JSON_FEED), 5000).then(t => JSON.parse(t)),
                () => fetchTextTimed('https://corsproxy.io/?url=' + encodeURIComponent(QURAN_HADITH_JSON_FEED), 5000).then(t => JSON.parse(t)),
                () => fetchTextTimed('https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(QURAN_HADITH_JSON_FEED), 5000).then(t => JSON.parse(t))
            ];
            for (const fn of jsonTries) {
                try {
                    const data = await fn();
                    if (data && Array.isArray(data.items) && data.items.length) {
                        for (const it of data.items) {
                            const title = String(it.title || '').replace(/\s+/g, ' ').trim();
                            const body = it.content_html ? htmlToPoemText(it.content_html) : String(it.content_text || it.summary || '').trim();
                            if (!body || !hasBengaliScript(body)) continue;
                            const full = (title && !body.includes(title) ? `${title}\n\n` : '') + body;
                            const comb = `${title} ${body}`;
                            if (!hadithText && (/হাদিস|সহীহ|বুখারী|মুসলিম|তিরমিযী|আবু দাউদ|নাসাঈ|বর্ণনাকারী/i.test(comb))) {
                                hadithText = full;
                            } else if (!ayahText && (/আয়াত|আয়াত|সূরা|সুরা|কুরআন|কোরআন|জুজ|তাফসীর/i.test(comb))) {
                                ayahText = full;
                            }
                        }
                        if (ayahText || hadithText) break;
                    }
                } catch (e) {}
            }

            // ২. যদি কোনটি না পাওয়া যায়, সরাসরি ihadis.com থেকে ব্যাখ্যাসহ সংগ্রহ
            if (!ayahText || !hadithText) {
                try {
                    let ihHtml = await fetchHtmlViaProxy('https://ihadis.com/');
                    if (!ihHtml) ihHtml = await fetchTextTimed('https://corsproxy.io/?url=' + encodeURIComponent('https://ihadis.com/'), 6000).catch(() => '');
                    if (ihHtml) {
                        const parsed = parseIhadisDaily(ihHtml);
                        if (!ayahText && parsed.ayahText) ayahText = parsed.ayahText;
                        if (!hadithText && parsed.hadithText) hadithText = parsed.hadithText;
                    }
                } catch (e) {}
            }

            const daySlot = Math.floor((Date.now() + 6 * 3600 * 1000) / (24 * 3600 * 1000));
            if (!ayahText) ayahText = DAILY_QURAN_LIST[daySlot % DAILY_QURAN_LIST.length];
            if (!hadithText) hadithText = DAILY_HADITH_LIST[daySlot % DAILY_HADITH_LIST.length];
            return { ayahText, hadithText };
        }

        function parseIhadisDaily(htmlStr) {
            if (!htmlStr) return {};
            const doc = new DOMParser().parseFromString(htmlStr, 'text/html');
            doc.querySelectorAll('script, style, noscript').forEach(el => el.remove());
            const cleanBody = htmlToPoemText(doc.body?.innerHTML || htmlStr);
            const lines = cleanBody
                .split(/\r?\n/)
                .map(s => s.replace(/\s+/g, ' ').trim())
                .filter(Boolean);

            const startIdx = lines.findIndex(l => l.includes('আজকের হাদিস'));
            const endIdx = lines.findIndex((l, i) => i > startIdx && l.includes('শহরভিত্তিক নামাজের সময়'));
            if (startIdx === -1) return {};
            const sec = lines.slice(startIdx, endIdx > startIdx ? endIdx : startIdx + 70);

            const isArabic = s => /[\u0600-\u06FF]/.test(s) && !hasBengaliScript(s);
            const isExpLabel = l => l === 'ব্যাখ্যা' || l === 'ব্যাখ্যা:';
            const firstExp = sec.findIndex(isExpLabel);
            if (firstExp === -1) return {};

            const hadithSlice = sec.slice(0, firstExp + 2).filter(l => l !== 'আজকের হাদিস' && l !== 'আজকের আয়াত' && l !== 'আজকের আয়াত' && !l.startsWith('বিষয়সমূহ:') && !l.startsWith('বিষয়সমূহ:'));
            const hArabic = hadithSlice.find(isArabic) || '';
            const hExp = sec[firstExp + 1] || '';
            const hBangla = hadithSlice.find(l => hasBengaliScript(l) && !isExpLabel(l) && l !== hExp && !l.startsWith('বর্ণনাকারী:') && !l.startsWith('অধ্যায়:') && !l.startsWith('অধ্যায়:')) || '';
            const hRef = hadithSlice.filter(l => l !== hBangla && l !== hExp && !isExpLabel(l) && !isArabic(l)).join(' · ');

            let hadithText = '';
            if (hBangla) {
                hadithText = `${hArabic ? hArabic + '\n\n' : ''}“${hBangla}”${hRef ? '\n— ' + hRef : ''}${hExp ? '\n\n📖 ব্যাখ্যা: ' + hExp : ''}`;
            }

            const secondExp = sec.findIndex((l, i) => i > firstExp + 1 && isExpLabel(l));
            let ayahText = '';
            if (secondExp !== -1) {
                const ayahSlice = sec.slice(firstExp + 2, secondExp + 2);
                const aArabic = ayahSlice.find(isArabic) || '';
                const aExp = sec[secondExp + 1] || '';
                const aBangla = ayahSlice.find(l => hasBengaliScript(l) && !isExpLabel(l) && l !== aExp && !l.startsWith('সূরা:') && !l.startsWith('সুরা:') && !l.startsWith('জুজ:')) || '';
                const aRef = ayahSlice.filter(l => l !== aBangla && l !== aExp && !isExpLabel(l) && !isArabic(l)).join(' · ');
                if (aBangla) {
                    ayahText = `${aArabic ? aArabic + '\n\n' : ''}“${aBangla}”${aRef ? '\n— ' + aRef : ''}${aExp ? '\n\n📖 ব্যাখ্যা: ' + aExp : ''}`;
                }
            }

            return { hadithText, ayahText };
        }

        function htmlToPoemText(htmlStr) {
            const raw = String(htmlStr || '')
                .replace(/<br\s*\/?>/gi, '\n')
                .replace(/<\/(p|div|li|blockquote|h[1-6])>/gi, '\n\n')
                .replace(/<[^>]+>/g, '');
            const doc = new DOMParser().parseFromString(raw, 'text/html');
            return (doc.documentElement.textContent || '')
                .replace(/\r/g, '')
                .replace(/\n{3,}/g, '\n\n')
                .trim();
        }

        const KOBITA_JSON_FEED = 'https://rss.app/feeds/v1.1/gX9ZTeId8xDLGC0F.json';
        const ISLAMIC_POET_RE = /কায়কোবাদ|ইসমাইল হোসেন সিরাজী|কাজী নজরুল ইসলাম|নজরুল|গোলাম মোস্তফা|বন্দে আলী|আবদুল কাদির|কাজী কাদের নেওয়াজ|ফররুখ|আল মাহমুদ|মতিউর রহমান মল্লিক|আসাদ বিন হাফিজ|তালিম হোসেন|বেনজীর আহমদ|শাহাদাৎ হোসেন|সৈয়দ আলী আহসান|মুন্সী মেহেরুল্লাহ|আল্লামা ইকবাল|ইকবাল|জালালুদ্দিন রুমি|রুমি|শেখ সাদী|হাফিজ সিরাজী|উমর খৈয়াম|মহিউদ্দিন খান|মুসা আল হাফিজ|জসীমউদ্দীন|জসীমউদ্দিন|রওশন ইয়াজদানী/;
        const ISLAMIC_THEME_RE = /হামদ|নাত|নাতে রাসূল|ইসলাম|রাসূল|রাসুল|নবী|মুহাম্মদ|মোহাম্মদ|আল্লাহ|খোদা|কুরআন|আযান|আজান|নামাজ|সালাত|রোজা|রমজান|ঈদ|কাবা|মদিনা|মক্কা|তাওহীদ|জান্নাত|মুসলিম|মুমিন|সিজদা|তাসবীহ|মুনাজাত|প্রার্থনা|পাঞ্জেরী|হিজরত|কারবালা|বদর|উহুদ|শহীদ/;
        const SELECTED_POET_RE = ISLAMIC_POET_RE;

        function isIslamicKobitaItem(title, author, poem) {
            if (!title || !poem || !hasBengaliScript(poem) || poem.length < 40) return false;
            const combined = `${title} ${author || ''} ${poem}`;
            return ISLAMIC_POET_RE.test(combined) || ISLAMIC_THEME_RE.test(`${title} ${poem.slice(0, 350)}`);
        }

        function cleanOnlinePoemBody(rawText) {
            return String(rawText || '')
                .replace(/\r/g, '')
                .split('\n')
                .map(l => l.trimEnd())
                .filter(l => !/^(উইকিসোর্স|সম্পাদনা|পরিচ্ছেদ|সূচিপত্র|তথ্যসূত্র|আরও দেখুন|উৎস:|Source:)/i.test(l.trim()))
                .join('\n')
                .replace(/\n{3,}/g, '\n\n')
                .trim()
                .split('\n')
                .slice(0, 18)
                .join('\n')
                .trim();
        }

        async function fetchTextWithCors(url, timeoutMs = 4500) {
            const tries = [
                () => fetchTextTimed(url, timeoutMs),
                () => fetchTextTimed('https://api.allorigins.win/raw?url=' + encodeURIComponent(url), timeoutMs + 500),
                () => fetchTextTimed('https://corsproxy.io/?url=' + encodeURIComponent(url), timeoutMs + 500),
                () => fetchTextTimed('https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(url), timeoutMs + 500)
            ];
            for (const fn of tries) {
                try {
                    const txt = await fn();
                    if (txt && txt.trim().length > 30) return txt;
                } catch (e) {}
            }
            return '';
        }

        async function fetchRssOrAtomKobita(feedUrl) {
            const out = [];
            try {
                const r2j = await fetchJson('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(feedUrl), 4500);
                if (r2j && r2j.status === 'ok' && Array.isArray(r2j.items)) {
                    for (const it of r2j.items) {
                        const title = String(it.title || '').replace(/\s+/g, ' ').trim();
                        const author = String(it.author || '').trim();
                        const poem = cleanOnlinePoemBody(htmlToPoemText(it.content || it.description || ''));
                        if (isIslamicKobitaItem(title, author, poem)) {
                            out.push({ title, author: author || 'অনলাইন ইসলামী কবিতা', poem });
                        }
                    }
                    if (out.length) return out;
                }
            } catch (e) {}

            try {
                const raw = await fetchTextWithCors(feedUrl, 4500);
                if (!raw) return out;
                if (raw.trim().startsWith('{')) {
                    const data = JSON.parse(raw);
                    const items = Array.isArray(data.items) ? data.items : [];
                    for (const it of items) {
                        const title = String(it.title || '').replace(/\s+/g, ' ').trim();
                        const author = (Array.isArray(it.authors) && it.authors[0]?.name) ? String(it.authors[0].name).trim() : String(it.author || '').trim();
                        const poem = cleanOnlinePoemBody(it.content_html ? htmlToPoemText(it.content_html) : String(it.content_text || it.summary || ''));
                        if (isIslamicKobitaItem(title, author, poem)) {
                            out.push({ title, author: author || 'অনলাইন ইসলামী কবিতা', poem });
                        }
                    }
                    return out;
                }
                const xml = new DOMParser().parseFromString(raw, 'text/xml');
                const nodes = Array.from(xml.querySelectorAll('item, entry'));
                for (const node of nodes.slice(0, 15)) {
                    const title = (node.querySelector('title')?.textContent || '').replace(/\s+/g, ' ').trim();
                    const author = (node.querySelector('author > name, author, creator, dc\\:creator')?.textContent || '').trim();
                    const htmlBody = node.querySelector('encoded, content\\:encoded, content, description, summary')?.textContent || '';
                    const poem = cleanOnlinePoemBody(htmlToPoemText(htmlBody));
                    if (isIslamicKobitaItem(title, author, poem)) {
                        out.push({ title, author: author || 'অনলাইন ইসলামী কবিতা', poem });
                    }
                }
            } catch (e) {}
            return out;
        }

        async function fetchWikisourceIslamicKobita() {
            const queries = [
                'কাজী নজরুল ইসলাম হামদ নাত ইসলামী',
                'গোলাম মোস্তফা বিশ্বনবী প্রার্থনা',
                'কায়কোবাদ আযান মহাশ্মশান অশ্রুমালা',
                'ফররুখ আহমদ সাত সাগরের মাঝি',
                'ইসমাইল হোসেন সিরাজী অনল প্রবাহ',
                'আবদুল কাদির দিলরুবা কবিতা',
                'শেখ সাদী গুলিস্তাঁ বোস্তাঁ',
                'জালালুদ্দিন রুমি কবিতা',
                'আল্লামা ইকবাল কবিতা',
                'ইসলামী কবিতা হামদ নাত'
            ];
            const seed = Math.floor(Date.now() / (1000 * 60 * 15)) % queries.length;
            const pickedQueries = [
                queries[seed % queries.length],
                queries[(seed + 3) % queries.length],
                queries[(seed + 7) % queries.length]
            ];
            const results = [];
            await Promise.allSettled(pickedQueries.map(async (q) => {
                try {
                    const wsRes = await fetchJson('https://bn.wikisource.org/w/api.php?action=query&list=search&srsearch=' + encodeURIComponent(q) + '&format=json&origin=*&srlimit=5', 5000);
                    const wsHits = wsRes?.query?.search || [];
                    for (const h of wsHits.slice(0, 3)) {
                        try {
                            const exRes = await fetchJson('https://bn.wikisource.org/w/api.php?action=query&prop=extracts&explaintext=1&titles=' + encodeURIComponent(h.title) + '&format=json&origin=*', 4500);
                            const pg = Object.values(exRes?.query?.pages || {})[0];
                            const poem = cleanOnlinePoemBody(pg?.extract || '');
                            const authorMatch = `${h.title} ${q}`.match(ISLAMIC_POET_RE);
                            const author = authorMatch ? authorMatch[0] : 'উইকিসোর্স বাংলা';
                            if (isIslamicKobitaItem(h.title, author, poem)) {
                                results.push({ title: h.title, author, poem });
                            }
                        } catch (e) {}
                    }
                } catch (e) {}
            }));
            return results;
        }

        async function fetchSelectedPoetsKobitaFromRss() {
            const feedUrls = [
                KOBITA_JSON_FEED,
                'https://www.banglakobita.com.bd/category/islamic-poem/feed/',
                'https://www.banglakobita.com.bd/feed/',
                'https://www.kobitabangla.com/category/islamic-kobita/feed/',
                'https://www.kobitabangla.com/feed/',
                'https://islamicbangla.com/feed/'
            ];
            const settled = await Promise.allSettled([
                fetchWikisourceIslamicKobita(),
                ...feedUrls.map(u => fetchRssOrAtomKobita(u))
            ]);
            const combined = [];
            const seen = new Set();
            for (const res of settled) {
                if (res.status !== 'fulfilled' || !Array.isArray(res.value)) continue;
                for (const item of res.value) {
                    const key = String(item.title || '').replace(/[\s\u200c\u200d।,.-]/g, '').toLowerCase();
                    if (!key || seen.has(key)) continue;
                    seen.add(key);
                    combined.push(item);
                }
            }
            return combined;
        }

        function mergeSelectedKobitaLists(feedList) {
            const seen = new Set();
            const merged = [];
            for (const item of [...(feedList || []), ...DEFAULT_KOBITA_LIST]) {
                const key = String(item.title || '').replace(/[\s\u200c\u200d।,.-]/g, '').toLowerCase();
                if (!key || seen.has(key)) continue;
                seen.add(key);
                merged.push(item);
            }
            return merged;
        }

        function getSelectedPoetsKobitaList() {
            const stored = Array.isArray(fixedStories[3]?.kobitas) ? fixedStories[3].kobitas : [];
            return mergeSelectedKobitaLists(stored);
        }

        async function refreshOtherStoriesEvery6Hours(force = false) {
            if (storyBusy) return false;
            const skipAyah = isManual(1), skipHadith = isManual(2), skipKobita = isManual(3);
            if (skipAyah && skipHadith && skipKobita) {
                if (force) showToast('কার্ডগুলো এখন ম্যানুয়াল মোডে আছে।', true);
                return false;
            }
            const minSyncMs = Math.min(getCardSyncMs(1), getCardSyncMs(2), getCardSyncMs(3));
            const curDayKey = getTodayKeyBD();
            const dayChanged = window.__otherStoriesDayKey && window.__otherStoriesDayKey !== curDayKey;
            const missingExp = (!skipAyah && !String(fixedStories[1]?.text || '').includes('ব্যাখ্যা')) || (!skipHadith && !String(fixedStories[2]?.text || '').includes('ব্যাখ্যা'));
            if (!force && !missingExp && !dayChanged && (Date.now() - otherUpdatedAt < minSyncMs)) return false;
            window.__otherStoriesDayKey = curDayKey;
            storyBusy = true;
            try {
                const slot = force ? Math.floor(Date.now() / 1000) : Math.floor(Date.now() / minSyncMs);
                const next = fixedStories.map(x => ({ ...x }));
                let ok = 0;

                const dailyQH = (!skipAyah || !skipHadith) ? await fetchDailyQuranAndHadith().catch(() => ({})) : {};
                await Promise.all([
                    skipAyah ? null : (async () => {
                        const ayahPick = getCardSyncMs(1) < 24 * 3600 * 1000
                            ? DAILY_QURAN_LIST[storySlot(1) % DAILY_QURAN_LIST.length]
                            : dailyQH.ayahText;
                        if (ayahPick) {
                            next[1] = {
                                ...next[1],
                                id: 'st2',
                                title: 'আজকের কুরআন আয়াত',
                                text: ayahPick
                            };
                            ok++;
                        }
                    })(),
                    skipHadith ? null : (async () => {
                        const hadithPick = getCardSyncMs(2) < 24 * 3600 * 1000
                            ? DAILY_HADITH_LIST[storySlot(2) % DAILY_HADITH_LIST.length]
                            : dailyQH.hadithText;
                        if (hadithPick) {
                            next[2] = {
                                ...next[2],
                                id: 'st3',
                                title: 'আজকের হাদিস',
                                text: hadithPick
                            };
                            ok++;
                        }
                    })(),
                    skipKobita ? null : (async () => {
                        const feedList = await fetchSelectedPoetsKobitaFromRss().catch(() => []);
                        const list = mergeSelectedKobitaLists(feedList.length ? feedList : getSelectedPoetsKobitaList());
                        const daySlot = storySlot(3);
                        const item = list[daySlot % list.length];
                        next[3] = {
                            ...next[3],
                            id: 'st4',
                            title: 'কবিতা',
                            syncHours: Number(next[3]?.syncHours) || 24,
                            kobitas: list.slice(0, 35),
                            text: `✒️ ${item.title}${item.author ? ' — ' + item.author : ''}\n\n${item.poem}`
                        };
                        ok++;
                    })()
                ]);

                if (ok === 0) {
                    if (force) showToast('এই মুহূর্তে কুরআন/হাদিস/বই আনা যায়নি। পরে আবার চেষ্টা করুন।', true);
                    return false;
                }
                fixedStories = next;
                otherUpdatedAt = Date.now();
                saveLocalStoriesCache();
                db.collection('config').doc('stories').set({
                    items: fixedStories,
                    otherUpdatedAt: firebase.firestore.FieldValue.serverTimestamp(),
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true }).then(() => {
                    synced.stories = JSON.stringify(fixedStories);
                }).catch(() => {});
                render();
                if (force) showToast('কুরআন, হাদিস ও বই আপডেট হয়েছে!');
                return true;
            } catch (e) {
                return false;
            } finally {
                storyBusy = false;
            }
        }

        async function refreshKobitaFromEditor() {
            if (!state.currentUser?.isEditor) return;
            showToast('কবিতা আপডেট হচ্ছে...');
            const feedList = await fetchSelectedPoetsKobitaFromRss().catch(() => []);
            const list = mergeSelectedKobitaLists(feedList.length ? feedList : getSelectedPoetsKobitaList());
            const curTitle = fixedStories[3]?.text || '';
            const curIdx = list.findIndex(k => curTitle.includes(k.title));
            const nextIdx = (curIdx + 1) % list.length;
            const item = list[nextIdx];
            fixedStories[3] = {
                ...fixedStories[3],
                id: 'st4',
                title: 'কবিতা',
                syncHours: Number(fixedStories[3]?.syncHours) || 24,
                kobitas: list.slice(0, 35),
                text: `✒️ ${item.title}${item.author ? ' — ' + item.author : ''}\n\n${item.poem}`
            };
            delete fixedStories[3].mode;
            saveLocalStoriesCache();
            await pushStoriesToCloud({ otherUpdatedAt: firebase.firestore.FieldValue.serverTimestamp() });
            showToast(`নতুন কবিতা আপডেট হয়েছে: ${item.title}`);
            render();
        }

        async function saveStoryCard(i) {
            if (!state.currentUser?.isEditor) return;
            const base = fixedStories[i];
            const mode = document.getElementById('cardMode_' + i).value;
            const title = document.getElementById('cardTitle_' + i).value.trim();
            const text = document.getElementById('cardText_' + i).value.trim();
            const syncHours = Math.max(0.25, parseFloat(document.getElementById('cardSyncHours_' + i)?.value) || (i === 0 || i === 4 ? 1 : 6));

            if (mode === 'manual') {
                if (!title || !text) {
                    showToast('ম্যানুয়াল কার্ডে শিরোনাম ও লেখা দুটোই দিন!', true);
                    return;
                }
                fixedStories[i] = { id: base.id, title, text, syncHours, mode: 'manual' };
            } else {
                const defBase = STORY_DEFAULTS.find(d => d.id === base.id) || STORY_DEFAULTS[i] || base;
                fixedStories[i] = { ...defBase, syncHours };
            }
            saveLocalStoriesCache();
            await pushStoriesToCloud();
            render();
            if (mode === 'manual') {
                showToast('কার্ড সংরক্ষণ হয়েছে।');
            } else {
                showToast('কার্ড অটো মোডে ফিরেছে।');
                if (i === 4) refreshNewsEveryHour(true);
                else if (i === 1 || i === 2) refreshOtherStoriesEvery6Hours(true);
            }
        }

        async function updateStoryCard(i) {
            if (!state.currentUser?.isEditor) return;
            const base = fixedStories[i];
            const mode = document.getElementById('cardMode_' + i)?.value || (base.mode === 'manual' ? 'manual' : 'auto');
            const title = (document.getElementById('cardTitle_' + i)?.value || '').trim();
            const text = (document.getElementById('cardText_' + i)?.value || '').trim();
            const syncHours = Math.max(0.25, parseFloat(document.getElementById('cardSyncHours_' + i)?.value) || (i === 0 || i === 4 ? 1 : 6));

            if (mode === 'manual') {
                if (!title || !text) {
                    showToast('ম্যানুয়াল কার্ডে শিরোনাম ও লেখা দুটোই দিন!', true);
                    return;
                }
                fixedStories[i] = { id: base.id, title, text, syncHours, mode: 'manual' };
                saveLocalStoriesCache();
                await pushStoriesToCloud();
                render();
                showToast('স্টোরি কার্ড আপডেট হয়েছে!');
                return;
            }

            if (i === 0) {
                fixedStories[0] = { ...STORY_DEFAULTS[0], title: title || STORY_DEFAULTS[0].title, text: todayStoryText(), syncHours };
                saveLocalStoriesCache();
                await pushStoriesToCloud();
                render();
                showToast('তারিখ, সময় ও নামাজ আপডেট হয়েছে!');
                return;
            }

            if (i === 1) {
                showToast('আজকের কুরআন আয়াত (ব্যাখ্যাসহ) আনা হচ্ছে...');
                const daily = await fetchDailyQuranAndHadith().catch(() => ({}));
                if (!daily.ayahText) {
                    showToast('এই মুহূর্তে আয়াত আনা যায়নি। পরে আবার চেষ্টা করুন।', true);
                    return;
                }
                fixedStories[1] = { ...STORY_DEFAULTS[1], title: title || STORY_DEFAULTS[1].title, text: daily.ayahText, syncHours };
                otherUpdatedAt = Date.now();
                saveLocalStoriesCache();
                await pushStoriesToCloud({ otherUpdatedAt: firebase.firestore.FieldValue.serverTimestamp() });
                render();
                showToast('আজকের কুরআন আয়াত আপডেট হয়েছে!');
                return;
            }

            if (i === 2) {
                showToast('আজকের হাদিস (ব্যাখ্যাসহ) আনা হচ্ছে...');
                const daily = await fetchDailyQuranAndHadith().catch(() => ({}));
                if (!daily.hadithText) {
                    showToast('এই মুহূর্তে হাদিস আনা যায়নি। পরে আবার চেষ্টা করুন।', true);
                    return;
                }
                fixedStories[2] = { ...STORY_DEFAULTS[2], title: title || STORY_DEFAULTS[2].title, text: daily.hadithText, syncHours };
                otherUpdatedAt = Date.now();
                saveLocalStoriesCache();
                await pushStoriesToCloud({ otherUpdatedAt: firebase.firestore.FieldValue.serverTimestamp() });
                render();
                showToast('আজকের হাদিস আপডেট হয়েছে!');
                return;
            }

            if (i === 3) {
                fixedStories[3] = { ...fixedStories[3], syncHours };
                delete fixedStories[3].mode;
                await refreshKobitaFromEditor();
                return;
            }

            if (i === 4) {
                fixedStories[4] = { ...fixedStories[4], syncHours };
                delete fixedStories[4].mode;
                await refreshNewsEveryHour(true);
            }
        }

        setInterval(() => { if (document.visibilityState === 'visible') refreshNewsEveryHour(false); }, 5 * 60 * 1000);
        setInterval(() => { if (document.visibilityState === 'visible') refreshOtherStoriesEvery6Hours(false); }, 15 * 60 * 1000);

        async function saveDataToCloud() {
            if (!auth.currentUser) return;
            try {
                const batch = db.batch();
                let n = 0;
                for (const col of ['users', 'posts', 'notifications']) {
                    const cur = {};
                    state[col].forEach(o => { cur[idOf(col, o)] = strip(col, o); });
                    for (const id in cur) {
                        const j = JSON.stringify(cur[id]);
                        if (synced[col][id] !== j) {
                            batch.set(db.collection(col).doc(id), col === 'notifications' ? { ...cur[id], expireAt: cur[id].expireAt || ttlAt(30) } : cur[id]);
                            synced[col][id] = j;
                            n++;
                        }
                    }
                    for (const id in synced[col]) {
                        if (!(id in cur)) {
                            batch.delete(db.collection(col).doc(id));
                            delete synced[col][id];
                            n++;
                        }
                    }
                }
                const st = JSON.stringify(fixedStories);
                if (state.currentUser && state.currentUser.isEditor && st !== synced.stories) {
                    batch.set(db.collection('config').doc('stories'), {
                        items: fixedStories,
                        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                    }, { merge: true });
                    synced.stories = st;
                    n++;
                }
                if (n) await batch.commit();
            } catch (error) {
                console.error('Cloud Save Error:', error);
                showToast('সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।', true);
            }
        }

        const FAST_BOOT_KEY = 'boithokkhana_fast_boot_v1';
        let fastBootTimer = null;
        function saveFastBootCache() {
            clearTimeout(fastBootTimer);
            fastBootTimer = setTimeout(() => {
                try {
                    if (!auth.currentUser || !state.currentUser) return;
                    localStorage.setItem(FAST_BOOT_KEY, JSON.stringify({
                        uid: auth.currentUser.uid,
                        user: state.currentUser,
                        posts: (state.posts || []).slice(0, 15),
                        tvChannels: state.tvChannels || [],
                        essentialSites: state.essentialSites || [],
                        driveBooks: state.driveBooks || [],
                        jobAllowedPhones: state.jobAllowedPhones || []
                    }));
                } catch (e) {}
            }, 250);
        }
        function hydrateFastBootCache(uid) {
            try {
                const raw = JSON.parse(localStorage.getItem(FAST_BOOT_KEY) || 'null');
                if (!raw || raw.uid !== uid || !raw.user) return false;
                if (!state.users.some(u => u.uid === uid)) state.users.push(raw.user);
                if (!state.posts.length && Array.isArray(raw.posts)) state.posts = raw.posts;
                if (!state.tvChannels.length && Array.isArray(raw.tvChannels)) state.tvChannels = raw.tvChannels;
                if (!state.essentialSites.length && Array.isArray(raw.essentialSites)) state.essentialSites = raw.essentialSites;
                if (!state.driveBooks.length && Array.isArray(raw.driveBooks)) state.driveBooks = raw.driveBooks;
                if (!state.jobAllowedPhones.length && Array.isArray(raw.jobAllowedPhones)) state.jobAllowedPhones = raw.jobAllowedPhones;
                return applyMe();
            } catch (e) { return false; }
        }

        function applyMe() {
            setTimeout(() => {
                if (window.__pendingNewsCloudSave && state.currentUser?.isEditor) {
                    window.__pendingNewsCloudSave = false;
                    pushStoriesToCloud({ newsUpdatedAt: firebase.firestore.FieldValue.serverTimestamp() });
                }
            }, 300);
            const au = auth.currentUser;
            if (!au) return false;
            const emailMatchEditor = (au.email || '').toLowerCase() === EDITOR_EMAIL;
            state.users.forEach(u => {
                u.isEditor = state.adminIds.has(u.uid) || (emailMatchEditor && u.uid === au.uid);
            });
            let me = state.users.find(u => u.uid === au.uid);
            if (!me && emailMatchEditor) {
                me = {
                    uid: au.uid,
                    name: 'প্রধান সম্পাদক',
                    phone: '+8801700000000',
                    profession: 'সম্পাদক',
                    location: 'ঢাকা',
                    sscBatch: '2015',
                    profilePhoto: getAutoAvatar(),
                    isOnline: true,
                    lastSeen: Date.now(),
                    verified: true,
                    isEditor: true
                };
                state.users.push(me);
                db.collection('users').doc(au.uid).set(strip('users', me), { merge: true }).catch(() => {});
            }
            if (!me) return false;
            const first = !state.currentUser;
            if (first && (me.presenceMode === 'offline' || me.presenceMode === 'online')) {
                manualOffline = me.presenceMode === 'offline';
                try { localStorage.setItem(OFFLINE_KEY, manualOffline ? '1' : '0'); } catch (e) {}
            }
            state.currentUser = Object.assign({}, me, {
                email: au.email,
                isEditor: state.adminIds.has(au.uid) || emailMatchEditor
            });
            if (first) {
                state.authReady = true;
                if (state.currentView === 'login' || state.currentView === 'signup') {
                    const ui = loadUiState();
                    let v = RESTORABLE_VIEWS.includes(ui.v) ? ui.v : 'home';
                    if (v === 'profile' && !ui.p) v = 'home';
                    state.currentView = v;
                    if (v === 'profile') state.viewingProfilePhone = ui.p;
                    if (ui.c) state.activeChatId = ui.c;
                    if (ui.ch) state.activeChannelModal = { id: ui.ch };
                }
                updateMyPresence(true);
                startNotifListener(me.phone);
                startChatsListener(me.phone);
                setTimeout(() => {
                    refreshNewsEveryHour(false);
                    refreshOtherStoriesEvery6Hours(false);
                }, 250);
            }
            if (state.currentUser.isEditor && !window.__editorPhonePublished && state.currentUser.phone) {
                window.__editorPhonePublished = true;
                db.collection('config').doc('site').set({ editorPhone: state.currentUser.phone }, { merge: true }).catch(() => {});
            }
            saveFastBootCache();
            return true;
        }

        let unsubs = [], notifUnsub = null, postsUnsub = null, chatsUnsub = null;

        function stopListeners() {
            unsubs.forEach(u => u());
            unsubs = [];
            if (notifUnsub) { notifUnsub(); notifUnsub = null; }
            if (postsUnsub) { postsUnsub(); postsUnsub = null; }
            if (chatsUnsub) { chatsUnsub(); chatsUnsub = null; }
        }

        function startNotifListener(phone) {
            if (notifUnsub) notifUnsub();
            notifUnsub = db.collection('notifications').where('recipientPhone', '==', phone).onSnapshot(snap => {
                state.notifications = snap.docs.map(d => d.data()).sort(byNewest);
                synced.notifications = {};
                state.notifications.forEach(o => { synced.notifications[o.id] = JSON.stringify(o); });
                renderSoon();
            }, e => console.error(e));
        }

        function startChatsListener(phone) {
            if (chatsUnsub) chatsUnsub();
            chatsUnsub = db.collection('chats').where('participants', 'array-contains', phone).onSnapshot(snap => {
                state.chats = snap.docs.map(d => d.data()).sort((a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
                decryptChatsBatch(state.chats);
                if ((state.currentView === 'chat' || state.chatPopupOpen) && state.activeChatId) {
                    markActiveChatSeen(state.activeChatId);
                }
                trimIdleChats();
                renderSoon();
            }, e => console.error(e));
        }

        function startPostsListener() {
            if (postsUnsub) postsUnsub();
            postsUnsub = db.collection('posts').orderBy('createdAt', 'desc').limit(state.postLimit).onSnapshot(snap => {
                state.postsMore = snap.docs.length >= state.postLimit;
                state.posts = snap.docs.map(d => d.data());
                synced.posts = {};
                state.posts.forEach(o => { synced.posts[o.id] = JSON.stringify(o); });
                saveFastBootCache();
                renderSoon();
            }, e => console.error(e));
        }

        function loadMorePosts() {
            state.postLimit += 15;
            startPostsListener();
        }

        function resolveTvDayPlaylist(schedulesByDate) {
            const dayKey = getTodayKeyBD();
            if (schedulesByDate && Array.isArray(schedulesByDate[dayKey])) {
                return schedulesByDate[dayKey];
            }
            return [];
        }

        function startListeners() {
            const err = e => console.error(e);
            unsubs.push(db.collection('admins').onSnapshot(snap => {
                state.adminIds = new Set(snap.docs.map(d => d.id));
                applyMe();
                renderSoon();
            }, err));
            unsubs.push(db.collection('users').onSnapshot(snap => {
                const prevUsers = new Map(state.users.map(u => [u.uid, u]));
                let usersChanged = false;
                snap.docChanges().forEach(ch => {
                    if (usersChanged) return;
                    if (ch.type !== 'modified') { usersChanged = true; return; }
                    const o = prevUsers.get(ch.doc.id), n = ch.doc.data();
                    if (!o) { usersChanged = true; return; }
                    for (const k of new Set([...Object.keys(o), ...Object.keys(n)])) {
                        if (k === 'lastSeen' || k === 'isEditor') continue;
                        if (o[k] !== n[k] && JSON.stringify(o[k]) !== JSON.stringify(n[k])) { usersChanged = true; break; }
                    }
                });
                state.users = snap.docs.map(d => d.data());
                synced.users = {};
                state.users.forEach(o => { synced.users[o.uid] = JSON.stringify(strip('users', o)); });
                if (auth.currentUser && !applyMe() && !state.signingUp && !snap.metadata.fromCache && !snap.metadata.hasPendingWrites) {
                    auth.signOut();
                    return;
                }
                if (usersChanged) renderSoon();
            }, err));
            startPostsListener();
            unsubs.push(db.collection('config').doc('stories').onSnapshot(d => {
                if (d.exists && Number(d.data().flashcardSyncHours) > 0) flashcardSyncHours = Number(d.data().flashcardSyncHours);
                if (d.exists && Array.isArray(d.data().customFlashcards)) state.customFlashcards = d.data().customFlashcards;
                if (d.exists && Array.isArray(d.data().items)) {
                    const cloudItems = d.data().items;
                    const nTs = d.data().newsUpdatedAt || d.data().updatedAt;
                    const oTs = d.data().otherUpdatedAt || d.data().updatedAt;
                    const cloudNewsMs = (nTs && nTs.toMillis) ? nTs.toMillis() : 0;
                    const cloudOtherMs = (oTs && oTs.toMillis) ? oTs.toMillis() : 0;
                    cloudItems.forEach((item, idx) => {
                        if (idx < STORY_DEFAULTS.length && validStory(item, idx)) {
                            if (idx === 4 && newsUpdatedAt > cloudNewsMs && Array.isArray(fixedStories[4]?.news) && fixedStories[4].news.length > 0 && item.mode !== 'manual') {
                                return;
                            }
                            fixedStories[idx] = { ...STORY_DEFAULTS[idx], ...item };
                        }
                    });
                    synced.stories = JSON.stringify(fixedStories);
                    if (cloudNewsMs > newsUpdatedAt) newsUpdatedAt = cloudNewsMs;
                    if (cloudOtherMs > otherUpdatedAt) otherUpdatedAt = cloudOtherMs;
                    saveLocalStoriesCache();
                }
                renderSoon();
                refreshNewsEveryHour(false);
                refreshOtherStoriesEvery6Hours(false);
            }, err));
            unsubs.push(db.collection('config').doc('popup').onSnapshot(d => {
                state.popupConfig = d.exists ? d.data() : null;
                renderSoon();
            }, err));
            unsubs.push(db.collection('config').doc('television').onSnapshot(d => {
                const raw = d.exists ? d.data() : {};
                const rawBy = (raw && typeof raw.byDate === 'object' && raw.byDate !== null) ? { ...raw.byDate } : {};
                const dayKey = getTodayKeyBD();
                if (Array.isArray(raw.items) && raw.items.length > 0 && !Array.isArray(rawBy[dayKey])) {
                    rawBy[dayKey] = raw.items;
                }
                const byDate = pruneTvMap(rawBy);
                const startByDate = pruneTvMap((raw && typeof raw.startByDate === 'object' && raw.startByDate !== null) ? raw.startByDate : {});
                state.tvSchedulesByDate = byDate;
                state.tvStartByDate = startByDate;
                state.mainTvHidden = raw.mainTvHidden === true;
                if (!state.tvDraftDirty) {
                    state.tvDraftByDate = JSON.parse(JSON.stringify(byDate));
                    state.tvDraftStartByDate = JSON.parse(JSON.stringify(startByDate));
                }
                state.tvTickerText = String(raw.tickerText || '').trim();
                state.tvChannels = Array.isArray(raw.channels) ? raw.channels : [];
                state.essentialSites = Array.isArray(raw.essentialSites) ? raw.essentialSites : [];
                state.driveBooks = Array.isArray(raw.driveBooks) ? raw.driveBooks : [];
                state.jobAllowedPhones = Array.isArray(raw.jobAllowedPhones) ? raw.jobAllowedPhones : [];
                state.tvPlaylist = resolveTvDayPlaylist(byDate);
                renderSoon();
            }, err));
        }

        auth.onAuthStateChanged(async user => {
            stopListeners();
            if (!user) {
                try { localStorage.removeItem(FAST_BOOT_KEY); } catch (e) {}
                state.currentUser = null;
                state.notifications = [];
                state.chats = [];
                state.popupDismissedId = null;
                state.authReady = true;
                if (['chat', 'notifications', 'editor_panel'].includes(state.currentView) || (state.currentView === 'profile' && !state.viewingProfilePhone)) {
                    state.currentView = 'home';
                }
                startListeners();
                render();
                return;
            }
            state.popupDismissedId = null;
            if (hydrateFastBootCache(user.uid)) {
                render();
            } else {
                db.collection('users').doc(user.uid).get().then(doc => {
                    if (doc.exists && auth.currentUser && auth.currentUser.uid === user.uid) {
                        const uData = doc.data();
                        if (!state.users.some(u => u.uid === user.uid)) state.users.push(uData);
                        if (applyMe()) renderSoon();
                    }
                }).catch(() => {});
            }
            startListeners();
            ensureE2EKey();
            db.collection('pending').doc(user.uid).get().then(pd => {
                if (pd.exists) {
                    const d = pd.data();
                    const b = db.batch();
                    b.set(db.collection('phones').doc(d.phone.replace('+', '')), { uid: user.uid, email: user.email });
                    b.set(db.collection('users').doc(user.uid), d.profile);
                    b.delete(db.collection('pending').doc(user.uid));
                    b.commit().catch(() => {});
                }
            }).catch(() => {});
        });


        // নিজের ৩০ দিনের পুরনো বিজ্ঞপ্তি স্বয়ংক্রিয়ভাবে মুছে ফেলা
        setInterval(() => {
            if (!state.currentUser || document.visibilityState !== 'visible') return;
            const limit = Date.now() - 30 * 864e5;
            (state.notifications || []).filter(n => n.id && (n.createdAt || Date.now()) < limit)
                .slice(0, 20).forEach(n => db.collection('notifications').doc(n.id).delete().catch(() => {}));
        }, 10 * 60 * 1000);

        // ---------- চ্যাট সিস্টেম লজিক ----------
        function getChatIdForPair(p1, p2) {
            return 'chat_' + [p1, p2].sort().map(p => p.replace('+', '')).join('_');
        }

        function isChatCurrentlyActive(c) {
            return !!(c && c.status === 'active');
        }

        function getMyActiveChats() {
            return state.chats.filter(c => isChatCurrentlyActive(c));
        }

        // ---------- ৩০ মিনিট ইনঅ্যাকটিভ হলে স্বয়ংক্রিয়ভাবে কথোপকথন নিষ্ক্রিয় ও শেষ ৩টি বার্তা সংরক্ষণ ----------
        const CHAT_IDLE_MS = 30 * 60 * 1000;
        const CHAT_KEEP_LAST = 3;
        let chatTrimBusy = false;

        function chatLastActivity(c) {
            const m = (c && c.messages) || [];
            const last = m[m.length - 1];
            return Number((last && last.createdAt) || (c && (c.updatedAt || c.createdAt)) || 0);
        }

        async function trimIdleChats() {
            if (chatTrimBusy || !state.currentUser) return;
            const now = Date.now();
            const due = (state.chats || []).filter(c => {
                if (!c) return false;
                const isIdle = (now - chatLastActivity(c)) >= CHAT_IDLE_MS;
                const hasMoreThanThree = (c.messages || []).length > CHAT_KEEP_LAST;
                return isIdle && (c.status === 'active' || hasMoreThanThree);
            });
            if (!due.length) return;

            chatTrimBusy = true;
            try {
                for (const c of due) {
                    const ref = db.collection('chats').doc(c.id);
                    await db.runTransaction(async tx => {
                        const snap = await tx.get(ref);
                        if (!snap.exists) return;
                        const d = snap.data();
                        const msgs = d.messages || [];
                        if (Date.now() - chatLastActivity(d) < CHAT_IDLE_MS) return;

                        const trimmedMsgs = msgs.slice(-CHAT_KEEP_LAST);
                        tx.update(ref, {
                            messages: trimmedMsgs,
                            status: 'expired',
                            unreadFor: ''
                        });
                    }).catch(() => {});
                }
                if (state.activeChatId && due.some(c => c.id === state.activeChatId)) {
                    state.activeChatId = null;
                    renderSoon();
                }
            } finally {
                chatTrimBusy = false;
            }
        }
        setInterval(() => { if (state.currentUser) trimIdleChats(); }, 30 * 1000);

        async function markActiveChatSeen(chatId) {
            if (!state.currentUser || !chatId || document.visibilityState !== 'visible') return;
            const c = state.chats.find(x => x.id === chatId);
            if (!c || c.status !== 'active') return;
            const me = state.currentUser.phone;
            const msgs = c.messages || [];
            const last = msgs[msgs.length - 1];
            const upd = {};
            if (c.unreadFor === me) upd.unreadFor = '';
            if (last && last.senderPhone !== me && Number((c.seenAt || {})[me] || 0) < Number(last.createdAt || 0)) {
                upd.seenAt = { [me]: Date.now() };
            }
            if (Object.keys(upd).length) {
                await db.collection('chats').doc(chatId).set(upd, { merge: true }).catch(() => {});
            }
        }

        // শুধু টিক চিহ্ন: ✓ = পাঠানো, ✓✓ (নীল) = দেখেছে
        function chatTickHTML(chat, m, me) {
            if (!chat || m.senderPhone !== me) return '';
            const other = (chat.participants || []).find(p => p !== me);
            const seen = Number((chat.seenAt || {})[other] || 0) >= Number(m.createdAt || 0);
            return `<span class="${seen ? 'text-sky-300' : 'text-emerald-100'} font-bold ml-1" aria-label="${seen ? 'দেখেছে' : 'পাঠানো হয়েছে'}">${seen ? '✓✓' : '✓'}</span>`;
        }

        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible' && state.currentUser && state.activeChatId && (state.currentView === 'chat' || state.chatPopupOpen)) {
                markActiveChatSeen(state.activeChatId);
            }
        });

        async function notifyReceiverAboutWaitingChat(targetPhone, now) {
            if (!state.currentUser) return;
            const nid = 'n_wait_' + targetPhone.replace('+', '') + '_' + state.currentUser.phone.replace('+', '');
            await db.collection('notifications').doc(nid).set({
                expireAt: ttlAt(30),
                id: nid,
                recipientPhone: targetPhone,
                text: `${state.currentUser.name} আপনাকে মেসেজ করতে চাচ্ছেন।`,
                isRead: false,
                isEditorBroadcast: false,
                date: 'এইমাত্র',
                createdAt: now
            }).catch(() => {});
        }

        async function startOrOpenChatWith(targetPhone) {
            if (!state.currentUser) { requireLogin('মেসেজ পাঠাতে'); return; }
            if (targetPhone === state.currentUser.phone) return;
            const now = Date.now();
            const me = state.currentUser.phone;
            const chatId = getChatIdForPair(me, targetPhone);
            let existing = state.chats.find(c => c.id === chatId);

            if (!existing) {
                try {
                    const doc = await db.collection('chats').doc(chatId).get();
                    if (doc.exists) existing = doc.data();
                } catch (e) {}
            }

            if (existing && isChatCurrentlyActive(existing)) {
                state.activeChatId = chatId;
                state.showAddChatPicker = false;
                if (state.currentView !== 'chat') state.chatPopupOpen = true;
                await markActiveChatSeen(chatId);
                render();
                return;
            }

            const myActive = getMyActiveChats();
            if (myActive.length >= MAX_ACTIVE_CHATS) {
                showToast('আপনার ইতিমধ্যে ৩টি চ্যাট চালু আছে! নতুন চ্যাট শুরু করতে আগের একটি চ্যাট End করুন।', true);
                return;
            }

            try {
                const targetSnap = await db.collection('chats').where('participants', 'array-contains', targetPhone).get();
                const targetActiveCount = targetSnap.docs
                    .map(d => d.data())
                    .filter(c => c.id !== chatId && isChatCurrentlyActive(c)).length;
                if (targetActiveCount >= MAX_ACTIVE_CHATS) {
                    await notifyReceiverAboutWaitingChat(targetPhone, now);
                    showToast('এই ইউজার এখন অন্য ৩টি চ্যাটে ব্যস্ত (Busy) আছেন। তাঁকে জানানো হয়েছে।', true);
                    return;
                }
            } catch (e) {}

            const chatPayload = {
                id: chatId,
                participants: [me, targetPhone].sort(),
                expireAt: ttlAt(7),
                status: 'active',
                initiatorPhone: me,
                createdAt: now,
                updatedAt: now,
                unreadFor: '',
                messages: []
            };

            await db.collection('chats').doc(chatId).set(chatPayload);
            state.activeChatId = chatId;
            state.showAddChatPicker = false;
            if (state.currentView !== 'chat') state.chatPopupOpen = true;
            render();
        }

        async function handleSendChatMessage(event, chatId, inputId = 'chatMsgInput') {
            event.preventDefault();
            const input = document.getElementById(inputId);
            const text = (input ? input.value : '').trim();
            if (!text || !state.currentUser) return;

            const now = Date.now();
            const me = state.currentUser.phone;
            const c = state.chats.find(x => x.id === chatId);
            if (!c) return;
            const targetPhone = c.participants.find(p => p !== me);

            if (!isChatCurrentlyActive(c)) {
                const myActive = getMyActiveChats();
                if (myActive.length >= MAX_ACTIVE_CHATS) {
                    showToast('আপনার ইতিমধ্যে ৩টি চ্যাট চালু আছে! অন্য কারো সাথে চ্যাট করতে আগের একটি চ্যাট End করুন।', true);
                    return;
                }
                try {
                    const targetSnap = await db.collection('chats').where('participants', 'array-contains', targetPhone).get();
                    const targetActiveCount = targetSnap.docs
                        .map(d => d.data())
                        .filter(x => x.id !== chatId && isChatCurrentlyActive(x)).length;
                    if (targetActiveCount >= MAX_ACTIVE_CHATS) {
                        await notifyReceiverAboutWaitingChat(targetPhone, now);
                        showToast('রিসিভার এখন Busy (৩টি চ্যাট চালু আছে)। তাঁকে জানানো হয়েছে।', true);
                        return;
                    }
                } catch (e) {}
            }

            const encData = await encryptChatText(chatId, text, targetPhone);
            const msgId = 'm_' + now;
            if (encData.enc) decryptedMsgCache.set(`${chatId}_${msgId}`, text);
            const msgObj = {
                id: msgId,
                senderPhone: me,
                senderName: state.currentUser.name,
                text: encData.text,
                ...(encData.enc ? { enc: true, iv: encData.iv, ...(encData.sp ? { v: 2, sp: encData.sp, rp: encData.rp } : {}) } : {}),
                createdAt: now
            };

            const isNewSession = !isChatCurrentlyActive(c);
            const updatedMessages = [...(c.messages || []), msgObj];

            const updatePayload = {
                expireAt: ttlAt(7),
                status: 'active',
                messages: updatedMessages,
                updatedAt: now,
                unreadFor: targetPhone
            };
            if (isNewSession) {
                updatePayload.initiatorPhone = me;
                updatePayload.createdAt = now;
            }

            input.value = '';
            await db.collection('chats').doc(chatId).set(updatePayload, { merge: true });
        }

        async function endChatManually(chatId) {
            const c = state.chats.find(x => x.id === chatId);
            if (!c) return;
            if (!(await showConfirmModal('চ্যাটটি End করলে সম্পূর্ণ চ্যাট হিস্ট্রি সাথে সাথে মুছে যাবে। নিশ্চিত?', 'End করুন'))) return;
            await db.collection('chats').doc(chatId).delete().catch(() => {
                db.collection('chats').doc(chatId).set({
                    status: 'empty',
                    messages: [],
                    unreadFor: ''
                }, { merge: true }).catch(() => {});
            });
            if (state.activeChatId === chatId) state.activeChatId = null;
            showToast('চ্যাট বন্ধ করা হয়েছে এবং চ্যাট হিস্ট্রি ডিলিট হয়েছে।');
            render();
        }

        function requireLogin(actionText = '') {
            showToast((actionText ? actionText + ' ' : '') + 'অনুগ্রহ করে লগ ইন করুন।', true);
        }

        function openKholaJanalaTab(tab) {
            clearFlashcardTimer();
            if (tab !== 'tv') maybeAutoPopTv();
            state.windowTab = tab === 'sites' ? 'bookmarks' : tab;
            if (tab !== 'tv' && !tvMini) state.activeChannelModal = null;
            if (tab === 'books') {
                state.activeBookCategory = null;
                state.activeBookViewer = null;
            }
            if (tab === 'flashcard') {
                state.flashcardIdx = 0;
                state.flashcardFlipped = false;
            }
            switchView('television');
        }

        // ---------- নেভিগেশন বার ----------
        function renderNavbar() {
            const isLoggedIn = !!state.currentUser;
            const unreadCount = isLoggedIn ? state.notifications.filter(n => n.recipientPhone === state.currentUser.phone && !n.isRead).length : 0;
            const unreadChats = isLoggedIn ? state.chats.filter(c => isChatCurrentlyActive(c) && c.unreadFor === state.currentUser.phone).length : 0;
            const isBlogView = state.currentView === 'blog' || state.currentView === 'feed';

            return `
                <header class="bg-white border-b border-neutral-200 fixed top-0 left-0 right-0 z-40">
                    <div class="max-w-3xl mx-auto px-4 py-3 flex justify-between items-center gap-2">
                        <div class="cursor-pointer flex items-center gap-2.5 min-w-0" onclick="switchView('home')">
                            <span class="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-base flex-shrink-0">বৈ</span>
                            <span class="text-xl font-bold text-neutral-900 tracking-tight truncate">বৈঠকখানা</span>
                        </div>
                        <div class="flex items-center space-x-3 sm:space-x-3.5 flex-shrink-0">
                            ${isLoggedIn ? `
                                <button onclick="switchView('blog')" aria-label="ফিড" title="ফিড" class="w-7 h-7 relative flex items-center justify-center bg-transparent transition ${isBlogView ? 'text-emerald-600' : 'text-neutral-600 hover:text-neutral-900'}">
                                    <i class="fa-solid fa-newspaper text-xs"></i>
                                </button>
                                <button onclick="switchView('chat')" aria-label="মেসেজ" title="মেসেজ" class="w-7 h-7 relative flex items-center justify-center bg-transparent transition ${state.currentView === 'chat' ? 'text-emerald-600' : 'text-neutral-600 hover:text-neutral-900'}">
                                    <i class="fa-solid fa-comments text-xs"></i>
                                    ${unreadChats > 0 ? `<span class="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] min-w-[15px] h-[15px] px-1 rounded-full font-bold flex items-center justify-center">${bnNum(unreadChats)}</span>` : ''}
                                </button>
                                <button onclick="switchView('notifications')" aria-label="বিজ্ঞপ্তি" title="বিজ্ঞপ্তি" class="w-7 h-7 relative flex items-center justify-center bg-transparent transition ${state.currentView === 'notifications' ? 'text-emerald-600' : 'text-neutral-600 hover:text-neutral-900'}">
                                    <i class="fa-solid fa-bell text-xs"></i>
                                    ${unreadCount > 0 ? `<span class="absolute -top-1 -right-1 bg-neutral-900 text-white text-[10px] min-w-[15px] h-[15px] px-1 rounded-full font-bold flex items-center justify-center">${bnNum(unreadCount)}</span>` : ''}
                                </button>
                            ` : ''}
                            <div class="relative">
                                <button onclick="toggleSubmenu(event)" aria-label="মেনু" class="flex items-center justify-center w-9 h-9 rounded-xl border border-neutral-200 hover:bg-neutral-100 text-neutral-800 focus:outline-none relative transition">
                                    <i class="fa-solid fa-bars text-base"></i>
                                </button>
                                <div id="navSubmenu" class="absolute right-0 mt-2 w-52 bg-white text-neutral-800 rounded-2xl shadow-xl py-2 hidden border border-neutral-200 z-50">
                                    <button onclick="switchView('home')" class="w-full text-left px-4 py-2 hover:bg-emerald-50 hover:text-emerald-800 flex items-center space-x-2 text-xs font-semibold ${state.currentView === 'home' ? 'text-emerald-800 bg-emerald-50' : ''}">
                                        <i class="fa-solid fa-house text-emerald-600 w-4"></i> <span>হোম</span>
                                    </button>
                                    <button onclick="switchView('blog')" class="w-full text-left px-4 py-2 hover:bg-emerald-50 hover:text-emerald-800 flex items-center space-x-2 text-xs font-semibold ${isBlogView ? 'text-emerald-800 bg-emerald-50' : ''}">
                                        <i class="fa-regular fa-window-maximize text-emerald-600 w-4"></i> <span>খোলা জানালা</span>
                                    </button>
                                    ${isLoggedIn && state.currentUser.isEditor ? `
                                        <button onclick="switchView('editor_panel')" class="w-full text-left px-4 py-2 hover:bg-emerald-50 hover:text-emerald-800 flex items-center space-x-2 text-xs font-semibold border-t border-neutral-100 mt-1 pt-2 ${state.currentView === 'editor_panel' ? 'text-emerald-800 bg-emerald-50' : ''}">
                                            <i class="fa-solid fa-sliders text-neutral-900 w-4"></i> <span>এডিটর প্যানেল</span>
                                        </button>
                                    ` : ''}
                                    <div class="border-t border-neutral-100 my-1"></div>
                                    ${isLoggedIn ? `
                                        <button onclick="logout()" class="w-full text-left px-4 py-2 hover:bg-neutral-100 text-neutral-700 flex items-center space-x-2 text-xs font-semibold">
                                            <i class="fa-solid fa-right-from-bracket text-neutral-500 w-4"></i> <span>লগ আউট</span>
                                        </button>
                                    ` : `
                                        <button onclick="switchView('login')" class="w-full text-left px-4 py-2 hover:bg-emerald-50 text-emerald-800 flex items-center space-x-2 text-xs font-bold">
                                            <i class="fa-solid fa-right-to-bracket text-emerald-600 w-4"></i> <span>লগ ইন</span>
                                        </button>
                                    `}
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
                <div class="h-[61px]"></div>
            `;
        }

        function renderAboutUs() {
            return `
                ${renderNavbar()}
                <main class="max-w-2xl mx-auto px-4 py-6 flex-grow w-full space-y-5">
                    <div class="clean-card p-6 sm:p-8 space-y-4">
                        <div class="flex items-center gap-3">
                            <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">বৈ</span>
                            <div>
                                <h1 class="text-xl font-bold text-neutral-900">আমাদের সম্পর্কে — বৈঠকখানা</h1>
                                <p class="text-xs text-neutral-500">সহজ, পরিচ্ছন্ন ও নিরাপদ বাংলা সামাজিক ও জ্ঞানচর্চার প্ল্যাটফর্ম</p>
                            </div>
                        </div>
                        <p class="text-sm text-neutral-700 leading-relaxed">
                            <strong>বৈঠকখানা</strong> একটি সহজ, পরিচ্ছন্ন ও নিরাপদ বাংলা সামাজিক যোগাযোগ এবং জ্ঞানচর্চার প্ল্যাটফর্ম। এখানে লগ ইন ছাড়াই দৈনিক কুরআন-হাদিস-কবিতা-সংবাদ, দূরদর্শন, বই, ফ্ল্যাশকার্ড এবং প্রয়োজনীয় সকল শিক্ষামূলক সুবিধা ব্যবহার করা যায়। সদস্যরা লগ ইন করে ব্লগে পোস্ট, প্রতিক্রিয়া, মন্তব্য এবং নিরাপদ বার্তা আদান-প্রদানের মাধ্যমে পারস্পরিক সৌহার্দ্য ও জ্ঞান বিনিময় করতে পারেন।
                        </p>
                        <div class="flex flex-wrap gap-2.5 pt-2">
                            <button onclick="switchView('home')" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition">হোম</button>
                            <button onclick="switchView('blog')" class="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-xl text-xs font-bold transition">ব্লগ (বৈঠকখানা)</button>
                            ${!state.currentUser ? `<button onclick="switchView('login')" class="bg-neutral-900 hover:bg-neutral-800 text-white px-4 py-2 rounded-xl text-xs font-bold transition">লগ ইন করুন</button>` : ''}
                        </div>
                    </div>
                </main>
            `;
        }

        function renderAddChatPickerModal() {
            if (!state.currentUser || !state.showAddChatPicker) return '';
            const me = state.currentUser.phone;
            const q = (state.chatUserQuery || '').trim().toLowerCase();
            const candidateUsers = state.users.filter(u =>
                u.phone !== me && (!q || [u.name, u.phone, u.location, u.profession].join(' ').toLowerCase().includes(q))
            );
            return `
                <div class="fixed inset-0 z-[65] flex items-center justify-center p-4 bg-black/40" onclick="if(event.target===this){state.showAddChatPicker=false;render();}">
                    <div class="bg-white rounded-2xl shadow-2xl border border-emerald-200 w-full max-w-sm p-4 space-y-3">
                        <div class="flex items-center justify-between">
                            <h3 class="text-xs font-bold text-emerald-900">নতুন চ্যাটের জন্য সদস্য নির্বাচন করুন</h3>
                            <button type="button" onclick="state.showAddChatPicker = false; render();" class="text-xs text-neutral-500 hover:text-neutral-900"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <input id="chatUserQuery" type="search" autocomplete="off" value="${esc(state.chatUserQuery || '')}" oninput="state.chatUserQuery = this.value; render();" placeholder="নাম বা নম্বর লিখে খুঁজুন..." class="w-full px-3.5 py-2 rounded-xl border border-neutral-300 bg-white focus:border-emerald-600 focus:outline-none text-xs">
                        <div class="space-y-2 max-h-64 overflow-y-auto">
                            ${candidateUsers.length === 0 ? '<p class="text-center text-xs text-neutral-500 py-3">কোনো সদস্য পাওয়া যায়নি।</p>' : ''}
                            ${candidateUsers.map(u => `
                                <div class="flex items-center justify-between p-2.5 rounded-xl bg-white border border-neutral-200">
                                    <div class="flex items-center gap-2.5 min-w-0">
                                        <div class="relative flex-shrink-0">
                                            <img src="${safeUrl(u.profilePhoto)}" class="w-9 h-9 rounded-full object-cover">
                                            <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${isUserOnline(u) ? 'bg-emerald-500' : 'bg-neutral-400'} border-2 border-white"></span>
                                        </div>
                                        <div class="min-w-0">
                                            <p class="font-bold text-xs text-neutral-900 truncate">${esc(u.name)}</p>
                                            <p class="text-[11px] text-neutral-500 truncate">${esc(u.profession)} · ${esc(u.location)}</p>
                                        </div>
                                    </div>
                                    <button onclick="startOrOpenChatWith('${esc(u.phone)}')" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex-shrink-0">
                                        চ্যাট
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        // ---------- চ্যাটের জন্য গোল আইকন ও পপ-আপ চ্যাট উইন্ডো ----------
        function toggleChatPopup() {
            state.chatPopupOpen = !state.chatPopupOpen;
            if (state.chatPopupOpen && state.activeChatId) {
                markActiveChatSeen(state.activeChatId);
            }
            render();
        }

        function renderFloatingChatButton() {
            if (!state.currentUser || state.currentView === 'chat') return '';
            const me = state.currentUser.phone;
            const myActiveChats = getMyActiveChats();
            if (!myActiveChats.length && !state.chatPopupOpen) return '';
            const unreadChats = myActiveChats.filter(c => c.unreadFor === me).length;
            const activeChat = myActiveChats.find(c => c.id === state.activeChatId) || myActiveChats[0] || null;
            if (activeChat && state.activeChatId !== activeChat.id) {
                state.activeChatId = activeChat.id;
            }
            let activePartner = null;
            if (activeChat) {
                const pPhone = activeChat.participants.find(p => p !== me);
                activePartner = state.users.find(u => u.phone === pPhone) || { name: pPhone, phone: pPhone, profilePhoto: getAutoAvatar(), profession: '' };
            }

            const popupHtml = state.chatPopupOpen ? `
                <div class="fixed bottom-20 right-4 sm:right-5 z-50 w-[340px] sm:w-[370px] max-w-[calc(100vw-2rem)] bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
                    <div class="bg-emerald-600 text-white px-3.5 py-2.5 flex items-center justify-between">
                        <div class="flex items-center gap-2">
                            <i class="fa-solid fa-comments text-sm"></i>
                            <span class="font-bold text-xs">কথোপকথন</span>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <button type="button" onclick="toggleManualOffline()" title="${manualOffline ? 'অফলাইন — চাপলে অনলাইন হবেন' : 'অনলাইন — চাপলে অফলাইন হবেন'}" class="inline-flex items-center gap-1 text-[10px] bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded-lg font-bold"><span class="w-2 h-2 rounded-full ${manualOffline ? 'bg-neutral-400' : 'bg-emerald-300'}"></span>${manualOffline ? 'অফলাইন' : 'অনলাইন'}</button>
                            <button type="button" onclick="state.chatPopupOpen = false; switchView('chat');" class="text-[11px] bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded-lg font-semibold" title="পূর্ণ পেজে দেখুন">
                                <i class="fa-solid fa-expand"></i>
                            </button>
                            <button type="button" onclick="state.chatPopupOpen = false; render();" class="w-6 h-6 rounded-full hover:bg-white/20 flex items-center justify-center" aria-label="বন্ধ করুন">
                                <i class="fa-solid fa-xmark text-xs"></i>
                            </button>
                        </div>
                    </div>

                    <div class="px-3 py-2 bg-neutral-50 border-b border-neutral-200 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                        <button type="button" onclick="state.showAddChatPicker = !state.showAddChatPicker; render();" class="flex flex-col items-center gap-0.5 flex-shrink-0">
                            <div class="w-10 h-10 rounded-full border-2 border-dashed border-emerald-500 bg-emerald-50 text-emerald-700 flex items-center justify-center">
                                <i class="fa-solid fa-plus text-xs"></i>
                            </div>
                            <span class="text-[10px] font-bold text-neutral-700">নতুন</span>
                        </button>
                        ${myActiveChats.map(c => {
                            const pPhone = c.participants.find(p => p !== me);
                            const pUser = state.users.find(u => u.phone === pPhone) || { name: pPhone, profilePhoto: getAutoAvatar() };
                            const isSelected = state.activeChatId === c.id;
                            const hasUnread = c.unreadFor === me;
                            const partnerLive = isUserOnline(pUser);
                            return `
                                <button type="button" onclick="state.activeChatId = '${esc(c.id)}'; state.showAddChatPicker = false; markActiveChatSeen('${esc(c.id)}'); render();" class="flex flex-col items-center gap-0.5 flex-shrink-0 max-w-[58px]">
                                    <div class="relative">
                                        <img src="${safeUrl(pUser.profilePhoto)}" class="w-10 h-10 rounded-full object-cover ${isSelected ? 'ring-2 ring-emerald-600' : 'border border-neutral-300'}">
                                        <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${hasUnread ? 'bg-rose-500' : (partnerLive ? 'bg-emerald-500' : 'bg-neutral-400')} border-2 border-white"></span>
                                    </div>
                                    <span class="text-[10px] font-semibold text-neutral-800 truncate w-full text-center">${esc(pUser.name.split(' ')[0])}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>

                    ${activeChat && activePartner ? `
                        <div class="px-3 py-2 bg-emerald-50/60 border-b border-emerald-100 flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2 min-w-0">
                                <div class="relative flex-shrink-0">
                                    <img src="${safeUrl(activePartner.profilePhoto)}" class="w-7 h-7 rounded-full object-cover border border-emerald-300">
                                    <span class="absolute bottom-0 right-0 w-2 h-2 rounded-full ${isUserOnline(activePartner) ? 'bg-emerald-500' : 'bg-neutral-400'} border border-white"></span>
                                </div>
                                <span class="text-xs font-bold text-neutral-900 truncate">${esc(activePartner.name)}</span>
                                <i class="fa-solid fa-lock text-[10px] text-emerald-700" title="এনক্রিপ্টেড কথোপকথন"></i>
                            </div>
                            <button type="button" onclick="endChatManually('${esc(activeChat.id)}')" class="bg-neutral-900 hover:bg-rose-600 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold">End</button>
                        </div>

                        <div class="p-3 space-y-2 h-60 overflow-y-auto bg-neutral-50">
                            ${(activeChat.messages || []).length === 0 ? '<p class="text-center text-[11px] text-neutral-400 py-8">বার্তা লিখে কথোপকথন শুরু করুন...</p>' : ''}
                            ${(activeChat.messages || []).map(m => {
                                const isMe = m.senderPhone === me;
                                return `
                                    <div class="flex ${isMe ? 'justify-end' : 'justify-start'}">
                                        <div class="max-w-[80%] px-3 py-1.5 rounded-2xl text-xs leading-relaxed ${isMe ? 'bg-emerald-600 text-white rounded-br-sm' : 'bg-white border border-neutral-200 text-neutral-900 rounded-bl-sm'}">
                                            <p class="whitespace-pre-line break-words">${esc(getDisplayChatMsgText(activeChat.id, m))}</p>
                                            <span class="block text-[9px] mt-0.5 ${isMe ? 'text-emerald-100 text-right' : 'text-neutral-400'}">${timeAgo(m.createdAt)}${chatTickHTML(activeChat, m, me)}</span>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>

                        <form onsubmit="handleSendChatMessage(event, '${esc(activeChat.id)}', 'popupChatMsgInput')" class="p-2.5 bg-white border-t border-neutral-200 flex gap-1.5">
                            <input id="popupChatMsgInput" type="text" maxlength="1000" placeholder="বার্তা লিখুন..." class="flex-grow px-3 py-1.5 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-xs">
                            <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold">পাঠান</button>
                        </form>
                    ` : `
                        <div class="p-6 text-center text-xs text-neutral-500 space-y-2">
                            <p>কোনো অ্যাক্টিভ চ্যাট নেই। উপরে <strong>নতুন (+)</strong> চেপে চ্যাট শুরু করুন।</p>
                        </div>
                    `}
                </div>
            ` : '';

            return `
                ${popupHtml}
                <button type="button" onclick="toggleChatPopup()" aria-label="চ্যাট খুলুন" title="চ্যাট" class="fixed bottom-5 right-5 z-50 w-[52px] h-[52px] rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg flex items-center justify-center transition active:scale-95">
                    <i class="fa-solid ${state.chatPopupOpen ? 'fa-xmark' : 'fa-comments'} text-lg"></i>
                    ${!state.chatPopupOpen && unreadChats > 0 ? `<span class="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-neutral-900 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">${bnNum(unreadChats)}</span>` : ''}
                </button>
            `;
        }

        function toggleProfileGear(e) {
            e.stopPropagation();
            const menu = document.getElementById('profileGearMenu');
            if (menu) menu.classList.toggle('hidden');
        }

        function toggleSubmenu(e) {
            e.stopPropagation();
            const menu = document.getElementById('navSubmenu');
            if (menu) menu.classList.toggle('hidden');
        }

        window.addEventListener('click', () => {
            const menu = document.getElementById('navSubmenu');
            if (menu && !menu.classList.contains('hidden')) menu.classList.add('hidden');
            const gm = document.getElementById('profileGearMenu');
            if (gm && !gm.classList.contains('hidden')) gm.classList.add('hidden');
        });

        function renderLogin() {
            return `
                ${renderNavbar()}
                <div class="min-h-[calc(100vh-64px)] flex items-center justify-center bg-neutral-50 px-4 py-12">
                    <div class="max-w-md w-full bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
                        <div class="text-center mb-7">
                            <div class="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center font-bold text-xl mx-auto mb-3">বৈ</div>
                            <h1 class="text-3xl font-bold text-neutral-900 mb-1">বৈঠকখানা</h1>
                            <p class="text-neutral-500 text-xs">সহজ ও পরিচ্ছন্ন বাংলা সামাজিক মাধ্যম</p>
                        </div>
                        <form onsubmit="handleLogin(event)" class="space-y-4">
                            <div>
                                <label class="block text-xs font-semibold text-neutral-700 mb-1">ইমেইল বা মোবাইল নম্বর</label>
                                <input type="text" id="loginPhone" required autocomplete="username" placeholder="ইমেইল বা মোবাইল নম্বর" class="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-neutral-700 mb-1">পাসওয়ার্ড</label>
                                <input type="password" id="loginPassword" required autocomplete="current-password" placeholder="••••••••" class="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm">
                            </div>
                            <button type="submit" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition text-sm">লগ ইন করুন</button>
                        </form>
                        <div class="flex justify-between items-center mt-5 text-xs">
                            <button onclick="recoverPasswordPrompt()" class="text-neutral-600 hover:text-neutral-900 hover:underline font-medium">পাসওয়ার্ড ভুলে গেছেন?</button>
                            <button onclick="switchView('signup')" class="text-emerald-700 font-bold hover:underline">নতুন একাউন্ট খুলুন</button>
                        </div>
                    </div>
                </div>
            `;
        }

        function renderSignup() {
            return `
                ${renderNavbar()}
                <div class="min-h-[calc(100vh-64px)] flex items-center justify-center bg-neutral-50 px-4 py-10">
                    <div class="max-w-lg w-full bg-white rounded-2xl border border-neutral-200 p-7 shadow-sm">
                        <div class="text-center mb-6">
                            <h1 class="text-2xl font-bold text-neutral-900 mb-1">নতুন একাউন্ট তৈরি করুন</h1>
                            <p class="text-neutral-500 text-xs">কোনো ইমেইল ভেরিফিকেশন ছাড়াই সরাসরি যুক্ত হোন</p>
                        </div>
                        <form onsubmit="handleSignup(event)" class="space-y-3.5">
                            <div>
                                <label class="block text-xs font-semibold text-neutral-700 mb-1">পূর্ণ নাম</label>
                                <input type="text" id="signupName" required placeholder="আপনার পূর্ণ নাম" class="w-full px-3.5 py-2 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm">
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label class="block text-xs font-semibold text-neutral-700 mb-1">ইমেইল</label>
                                    <input type="email" id="signupEmail" required placeholder="example@gmail.com" class="w-full px-3.5 py-2 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm">
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-neutral-700 mb-1">পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)</label>
                                    <input type="password" id="signupPassword" required minlength="8" autocomplete="new-password" placeholder="••••••••" class="w-full px-3.5 py-2 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm">
                                </div>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label class="block text-xs font-semibold text-neutral-700 mb-1">মোবাইল (+880 এর পর ১০ ডিজিট)</label>
                                    <div class="flex">
                                        <span class="inline-flex items-center px-2.5 rounded-l-xl border border-r-0 border-neutral-300 bg-neutral-100 text-neutral-700 text-xs font-bold">+880</span>
                                        <input type="text" id="signupPhone" required pattern="1[0-9]{9}" placeholder="1712345678" maxlength="10" class="w-full px-3 py-2 rounded-r-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm">
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-neutral-700 mb-1">পেশা</label>
                                    <input type="text" id="signupProfession" required maxlength="40" placeholder="যেমন: শিক্ষক, ব্যবসায়ী, শিক্ষার্থী" class="w-full px-3.5 py-2 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm">
                                </div>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label class="block text-xs font-semibold text-neutral-700 mb-1">এসএসসি ব্যাচ</label>
                                    <input type="text" id="signupBatch" required pattern="[0-9]{4}" maxlength="4" placeholder="2015" class="w-full px-3.5 py-2 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm">
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-neutral-700 mb-1">ঠিকানা (জেলা বা এলাকা)</label>
                                    <input type="text" id="signupLocation" required placeholder="যেমন: কুমিল্লা / সিলেট / ঢাকা" class="w-full px-3.5 py-2 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm">
                                </div>
                            </div>
                            <button type="submit" id="signupSubmitBtn" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition text-sm mt-1">সাইন আপ করুন</button>
                        </form>
                        <div class="mt-4 text-center">
                            <p class="text-xs text-neutral-600">ইতিমধ্যে একাউন্ট আছে? <button onclick="switchView('login')" class="text-emerald-700 font-bold hover:underline">লগ ইন করুন</button></p>
                        </div>
                    </div>
                </div>
            `;
        }

        function renderHome() {
            const currentStory = liveStory(fixedStories[storyIndex % fixedStories.length]);
            const storyIcons = { st1: 'fa-mosque', st2: 'fa-book-quran', st3: 'fa-book-open', st4: 'fa-feather-pointed', st5: 'fa-newspaper' };
            const kholaItems = [
                { tab: 'books', label: 'বই', icon: 'fa-book' },
                { tab: 'flashcard', label: 'ফ্ল্যাশকার্ড', icon: 'fa-layer-group' },
                { tab: 'tv', label: 'দূরদর্শন', icon: 'fa-tv' },
                { tab: 'bookmarks', label: 'আমার বুকমার্ক', icon: 'fa-bookmark' }
            ];

            return `
                ${renderNavbar()}
                <main class="max-w-2xl mx-auto px-4 py-5 flex-grow w-full space-y-4">
                    <div class="clean-card p-4">
                        <div class="flex items-start gap-3 overflow-x-auto no-scrollbar py-1">
                            ${kholaItems.map(item => `
                                <button type="button" onclick="openKholaJanalaTab('${item.tab}')" class="flex flex-col items-center gap-1 flex-shrink-0 min-w-[74px] max-w-[116px] group focus:outline-none">
                                    <div class="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 overflow-hidden flex items-center justify-center shadow-xs group-hover:ring-2 group-hover:ring-emerald-400 group-focus:ring-2 group-focus:ring-emerald-500 ${state.currentView === 'television' && state.windowTab === item.tab ? 'ring-2 ring-emerald-500' : ''} group-hover:scale-105 transition">
                                        <i class="fa-solid ${item.icon} text-sm"></i>
                                    </div>
                                    <span class="text-[10px] font-bold text-neutral-800 text-center leading-tight w-full">${item.label}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="soft-green-box p-4 sm:p-5">
                        <div class="flex items-start gap-3.5 cursor-pointer" onclick="openStoryModal('${esc(currentStory.id)}')">
                            <div class="w-10 h-10 rounded-xl bg-white border border-emerald-200 text-emerald-700 flex items-center justify-center flex-shrink-0">
                                <i class="fa-solid ${storyIcons[currentStory.id] || 'fa-star'} text-base"></i>
                            </div>
                            <div class="flex-grow min-w-0">
                                <div class="flex flex-wrap items-center justify-between gap-1.5">
                                    <span class="text-xs font-bold text-emerald-900">
                                        ${esc(currentStory.title)}${currentStory.id === 'st5' && currentStory.mode !== 'manual' && newsUpdatedAt ? ' · ' + timeAgo(newsUpdatedAt) : ''}
                                    </span>
                                    ${currentStory.id === 'st1' && currentStory.mode !== 'manual' ? (() => {
                                        const nm = getCurrentNamajInfo();
                                        return `
                                        <div class="flex flex-col items-start gap-1 my-1.5 py-0.5">
                                            <span id="liveNamajBadge" class="inline-flex items-center gap-1.5 text-[11px] font-bold bg-rose-600 text-white px-2.5 py-0.5 rounded-full shadow-xs tabular-nums">
                                                <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                                                <span data-namaj-text>${esc(nm.name)} · শেষ ${esc(nm.endTime)}</span>
                                            </span>
                                            ${Array.isArray(nm.waqtPrayers) && nm.waqtPrayers.length ? (() => {
                                                const wIdx = (window.__waqtPrayerIdx || 0) % nm.waqtPrayers.length;
                                                return `
                                                <div class="h-[38px] min-h-[38px] flex items-center">
                                                    <span id="waqtPrayerRotator" data-prayers="${esc(JSON.stringify(nm.waqtPrayers))}" class="inline-block text-[10px] font-bold text-emerald-900 bg-white/85 border border-emerald-200 px-2 py-1 rounded-md leading-snug tabular-nums transition-opacity duration-300 opacity-100">${esc(nm.waqtPrayers[wIdx])}</span>
                                                </div>`;
                                            })() : ''}
                                            
                                        </div>`;
                                    })() : ''}
                                </div>
                                ${renderStoryBody(currentStory)}
                            </div>
                        </div>
                        <div class="flex items-center justify-between mt-3.5 pt-2.5 border-t border-emerald-200/70">
                            <div class="flex gap-1.5">
                                ${fixedStories.map((_, i) => `<button onclick="goStory(${i})" aria-label="কার্ড ${bnNum(i + 1)}" class="h-1.5 rounded-full transition-all ${i === storyIndex % fixedStories.length ? 'w-6 bg-emerald-700' : 'w-2 bg-emerald-300'}"></button>`).join('')}
                            </div>
                            <button onclick="nextStory()" class="bg-white hover:bg-emerald-100 text-neutral-900 border border-emerald-200 px-3.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition">
                                পরবর্তী <i class="fa-solid fa-arrow-right text-[10px]"></i>
                            </button>
                        </div>
                    </div>
                </main>
            `;
        }

        function renderBlog() {
            const visiblePosts = state.posts;
            const isLoggedIn = !!state.currentUser;
            const meOnline = isLoggedIn ? isUserOnline(state.currentUser) : false;
            const feedIdentityHtml = isLoggedIn ? `
                <div class="cursor-pointer flex items-center gap-2.5 min-w-0" onclick="viewMyProfile()">
                    <div class="relative flex-shrink-0">
                        <img src="${safeUrl(state.currentUser.profilePhoto)}" alt="${esc(state.currentUser.name)}" class="w-9 h-9 rounded-full object-cover bg-white">
                        <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${meOnline ? 'bg-emerald-500' : 'bg-neutral-400'} border-2 border-white"></span>
                    </div>
                    <div class="min-w-0">
                        <div class="text-base sm:text-lg font-bold text-neutral-900 tracking-tight truncate leading-tight">${esc(state.currentUser.name)}</div>
                        ${state.currentUser.profession ? `<span class="inline-block text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full font-medium mt-0.5">${esc(state.currentUser.profession)}</span>` : ''}
                    </div>
                </div>
            ` : `
                <div class="flex items-center gap-2.5 min-w-0">
                    <span class="w-9 h-9 rounded-full bg-neutral-200 text-neutral-700 flex items-center justify-center flex-shrink-0">
                        <i class="fa-solid fa-user text-sm"></i>
                    </span>
                    <div class="min-w-0">
                        <div class="text-base sm:text-lg font-bold text-neutral-900 tracking-tight truncate leading-tight">মুসাফির</div>
                        <span class="inline-block text-[11px] bg-neutral-100 text-neutral-700 border border-neutral-300 px-2 py-0.5 rounded-full font-medium mt-0.5">আল্লাহর সন্তুষ্টি</span>
                    </div>
                </div>
            `;

            return `
                ${renderNavbar()}
                <main class="max-w-2xl mx-auto px-4 py-5 flex-grow w-full space-y-4">
                    <div class="flex items-center justify-between gap-2">
                        ${feedIdentityHtml}
                        ${state.currentUser ? `
                        <button type="button" onclick="switchView('all_members')" class="text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-xl flex-shrink-0 transition">
                            সকল সদস্য
                        </button>` : ''}
                    </div>

                    ${state.currentUser ? renderPostComposer('feed') : `
                        <div class="clean-card px-4 py-3 flex items-center justify-between gap-3">
                            <span class="text-xs text-neutral-600 font-medium">পোস্ট, প্রতিক্রিয়া ও মন্তব্য করতে লগ ইন করুন।</span>
                            <button type="button" onclick="switchView('login')" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-xl text-xs font-bold flex-shrink-0 transition">লগ ইন</button>
                        </div>
                    `}

                    <div class="space-y-4">
                        ${visiblePosts.length === 0 ? '<p class="text-center text-neutral-500 py-10 text-sm">এখনো কোনো পোস্ট নেই।</p>' : ''}
                        ${visiblePosts.map(post => renderPostCard(post)).join('')}
                        ${state.postsMore ? '<button onclick="loadMorePosts()" class="w-full py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-800 text-xs font-bold hover:bg-emerald-50 transition">আরও পোস্ট দেখুন</button>' : ''}
                    </div>
                </main>
            `;
        }

        function renderFeed() {
            return renderBlog();
        }

        const composerLinkTimers = {};
        function onComposerLinkInput(prefix = 'feed') {
            clearTimeout(composerLinkTimers[prefix]);
            composerLinkTimers[prefix] = setTimeout(async () => {
                const cid = prefix === 'feed' ? 'postContent' : prefix + 'PostContent';
                const iid = prefix === 'feed' ? 'postImage' : prefix + 'PostImage';
                const box = document.getElementById(prefix + 'LinkPreviewBox');
                if (!box) return;
                const rawLink = (document.getElementById(iid)?.value || '').trim();
                const rawText = (document.getElementById(cid)?.value || '').trim();
                const targetUrl = rawLink || extractFirstUrl(rawText);
                if (!targetUrl) {
                    box.innerHTML = '';
                    box.classList.add('hidden');
                    return;
                }
                const m = parseMediaUrl(targetUrl);
                if (!m) {
                    box.innerHTML = '';
                    box.classList.add('hidden');
                    return;
                }
                box.classList.remove('hidden');
                if (m.type === 'link') {
                    const cached = linkPreviewCache.get(m.url) || null;
                    box.innerHTML = renderPostMediaHTML(targetUrl, 'prev_' + prefix, cached)
                        + ((!cached || !cached.title || !cached.image)
                            ? '<p class="text-[11px] text-emerald-700 font-medium mt-1"><i class="fa-solid fa-spinner fa-spin mr-1"></i> লিংক বিশ্লেষণ করে টাইটেল ও ছবি আনা হচ্ছে...</p>'
                            : '');
                    if (!cached || !cached.title || !cached.image) {
                        const meta = await fetchLinkPreview(m.url).catch(() => null);
                        const stillBox = document.getElementById(prefix + 'LinkPreviewBox');
                        if (stillBox && !stillBox.classList.contains('hidden')) {
                            stillBox.innerHTML = renderPostMediaHTML(targetUrl, 'prev_' + prefix, (meta && (meta.title || meta.image)) ? meta : cached);
                        }
                    }
                } else {
                    box.innerHTML = renderPostMediaHTML(targetUrl, 'prev_' + prefix, null);
                }
            }, 300);
        }

        function renderPostComposer(prefix = 'feed') {
            const cid = prefix === 'feed' ? 'postContent' : prefix + 'PostContent';
            const iid = prefix === 'feed' ? 'postImage' : prefix + 'PostImage';
            return `
                <div class="clean-card p-4">
                    <form onsubmit="handleCreatePost(event, '${esc(prefix)}')" class="space-y-2.5">
                        <textarea id="${cid}" rows="3" maxlength="5000" oninput="onComposerLinkInput('${esc(prefix)}')" placeholder="আপনি আজ কোন বিষয়টি নিয়ে আলোচনা করতে চাচ্ছেন?" class="w-full p-3 rounded-xl border border-neutral-200 focus:border-emerald-600 focus:outline-none text-sm resize-none"></textarea>
                        <div class="flex items-center justify-between gap-2">
                            <input type="text" id="${iid}" oninput="onComposerLinkInput('${esc(prefix)}')" placeholder="ছবি, YouTube বা যেকোনো ওয়েবসাইট/আর্টিকেলের লিংক (ঐচ্ছিক)" class="w-2/3 px-3 py-2 rounded-xl border border-neutral-200 text-xs focus:border-emerald-600 focus:outline-none">
                            <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition">পোস্ট করুন</button>
                        </div>
                        <div id="${esc(prefix)}LinkPreviewBox" class="hidden pt-1"></div>
                    </form>
                </div>
            `;
        }

        // ---------- ৭. সর্বশেষ সংবাদ ও স্টোরি পপ-আপ ----------
        function openStoryModal(id) {
            state.activeStoryModalId = id;
            render();
        }

        function closeStoryModal() {
            state.activeStoryModalId = null;
            render();
        }

        function renderStoryModal() {
            if (!state.activeStoryModalId) return '';
            const rawSt = fixedStories.find(x => x.id === state.activeStoryModalId);
            if (!rawSt) return '';
            const st = liveStory(rawSt);
            const storyIcons = { st1: 'fa-mosque', st2: 'fa-book-quran', st3: 'fa-book-open', st4: 'fa-feather-pointed', st5: 'fa-newspaper' };
            let bodyHtml = '';
            if (st.id === 'st5' && st.mode !== 'manual' && Array.isArray(st.news) && st.news.length) {
                bodyHtml = `<ul class="space-y-2.5 list-disc list-inside text-sm text-neutral-800">${st.news.slice(0, 15).map(n => {
                    const u = isHttpLink(n.u) ? safeUrl(n.u) : '';
                    const t = esc(n.t);
                    return `
                        <li class="leading-relaxed break-words">
                            ${u ? `<button type="button" onclick="openLinkViewer('${u}', '${esc(n.s)}')" class="text-left font-semibold text-neutral-900 hover:text-emerald-800 hover:underline">${t}</button>` : `<span class="font-semibold text-neutral-900">${t}</span>`}
                            <span class="text-xs text-neutral-500"> (${esc(n.s)}${n.d ? ' · ' + esc(timeAgo(n.d)) : ''})</span>
                        </li>
                    `;
                }).join('')}</ul>`;
            } else {
                bodyHtml = `<p class="text-sm font-medium text-neutral-800 leading-relaxed whitespace-pre-line break-words">${esc(st.text || '')}</p>`;
            }
            return `
                <div class="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto" onclick="if(event.target===this) closeStoryModal();">
                    <div class="bg-white border border-emerald-200 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-5 relative shadow-2xl space-y-3">
                        <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-emerald-100">
                            <div class="flex items-center gap-2.5 min-w-0">
                                <div class="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center flex-shrink-0">
                                    <i class="fa-solid ${storyIcons[st.id] || 'fa-star'} text-sm"></i>
                                </div>
                                <h3 class="text-sm font-bold text-emerald-950 truncate">${esc(st.title)}</h3>
                            </div>
                            <button type="button" onclick="closeStoryModal()" class="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center flex-shrink-0" aria-label="বন্ধ করুন">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        ${bodyHtml}
                    </div>
                </div>
            `;
        }

        function renderStoryBody(st) {
            if (st.id === 'st5' && st.mode !== 'manual' && Array.isArray(st.news) && st.news.length) {
                const list = st.news.slice(0, 3);
                return `<ul class="mt-2 space-y-1.5 list-disc list-inside text-xs sm:text-sm text-neutral-800">${list.map(n => {
                    const u = isHttpLink(n.u) ? safeUrl(n.u) : '';
                    const t = esc(n.t);
                    return `
                        <li class="leading-snug break-words">
                            ${u ? `<button type="button" onclick="event.stopPropagation(); openLinkViewer('${u}', '${esc(n.s)}')" class="text-left font-semibold text-neutral-900 hover:text-emerald-800 hover:underline">${t}</button>` : `<span class="font-semibold text-neutral-900">${t}</span>`}
                            <span class="text-[11px] text-neutral-500"> (${esc(n.s)}${n.d ? ' · ' + esc(timeAgo(n.d)) : ''})</span>
                        </li>
                    `;
                }).join('')}</ul>${st.news.length > 3 ? '<p class="text-xs font-bold text-emerald-800 mt-1 tracking-widest">...</p>' : ''}`;
            }
            const txt = String(st.text || '');
            const big = txt.length > 260 || txt.split('\n').length > 7;
            return `<p class="text-sm font-medium text-neutral-800 leading-relaxed mt-1.5 whitespace-pre-line break-words ${big ? 'story-clamp' : ''}">${esc(txt)}</p>`;
        }

        function goStory(i) {
            storyIndex = i;
            render();
        }

        function nextStory() {
            storyIndex = (storyIndex + 1) % fixedStories.length;
            render();
        }

        // ---------- হ্যাশট্যাগ ও ওয়েবসাইট/আর্টিকেল লিংক ----------
        function hashText(text) {
            const raw = String(text ?? '');
            const re = /(https?:\/\/[^\s<>"']+|#[\p{L}\p{M}\p{N}_]+)/gu;
            let out = '', last = 0, m;
            while ((m = re.exec(raw))) {
                out += esc(raw.slice(last, m.index));
                const tok = m[0];
                if (tok.startsWith('#')) {
                    out += `<span role="link" tabindex="0" onclick="openTag('${esc(tok)}')" class="tag-link">${esc(tok)}</span>`;
                } else {
                    const su = safeUrl(tok);
                    let host = tok;
                    try { host = new URL(tok).hostname.replace(/^www\./, ''); } catch (e) {}
                    out += su
                        ? `<a href="${su}" onclick="event.preventDefault(); openLinkViewer('${su}', '${esc(host)}');" class="text-emerald-700 font-semibold underline break-all hover:text-emerald-900">${esc(tok)}</a>`
                        : esc(tok);
                }
                last = m.index + tok.length;
            }
            return out + esc(raw.slice(last));
        }

        function openTag(tag) {
            state.viewTag = tag;
            switchView('tag');
        }

        function renderTagPage() {
            const tag = (state.viewTag || '').toLowerCase();
            const posts = (state.posts || []).filter(p => (String(p.content || '').match(/#[\p{L}\p{M}\p{N}_]+/gu) || []).some(t => t.toLowerCase() === tag));
            return `
                ${renderNavbar()}
                <main class="max-w-2xl mx-auto px-4 py-5 flex-grow w-full space-y-4">
                    <div class="flex items-center gap-2.5">
                        <button onclick="switchView('feed')" aria-label="ফিরে যান" class="w-8 h-8 rounded-full bg-white border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center text-neutral-700"><i class="fa-solid fa-arrow-left text-xs"></i></button>
                        <h2 class="text-lg font-bold text-emerald-800">${esc(state.viewTag)}</h2>
                        <span class="text-xs text-neutral-500">${bnNum(posts.length)}টি পোস্ট</span>
                    </div>
                    ${posts.length ? posts.map(p => renderPostCard(p)).join('') : '<div class="clean-card p-8 text-center text-neutral-500 text-sm">কোনো পোস্ট পাওয়া যায়নি।</div>'}
                    ${state.postsMore ? '<button onclick="loadMorePosts()" class="w-full py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-800 text-xs font-bold hover:bg-emerald-50 transition">আরও পুরনো পোস্ট দেখুন</button>' : ''}
                </main>`;
        }

        function renderPostCard(post, isModal = false) {
            const isAuthor = post.authorPhone === state.currentUser?.phone;
            const isAdmin = state.currentUser?.isEditor;
            const isLong = (post.content || '').length > 220;
            const displayText = isLong ? post.content.substring(0, 220) + '...' : (post.content || '');
            const authorUser = state.users.find(u => u.phone === post.authorPhone);

            if (!post.reactions) post.reactions = { 'Masaallah': [], 'Dua Roilo': [], 'Innalillah': [] };
            const mCount = post.reactions['Masaallah']?.length || 0;
            const dCount = post.reactions['Dua Roilo']?.length || 0;
            const iCount = post.reactions['Innalillah']?.length || 0;
            const totalReactions = mCount + dCount + iCount;
            const myReaction = Object.keys(post.reactions).find(key => post.reactions[key].includes(state.currentUser?.phone));

            if (!post.comments) post.comments = [];
            const commentsToShow = isModal ? post.comments : post.comments.slice(-2);

            const hasText = !!(post.content || '').trim();
            const contentUrl = (!post.image && hasText) ? extractFirstUrl(post.content) : '';
            const cardMedia = post.image || contentUrl;
            return `
                <div data-post-card="${esc(post.id)}" class="clean-card p-5 relative">
                    <div class="flex justify-between items-start mb-2.5">
                        <div class="flex items-center space-x-3 cursor-pointer" onclick="viewUserProfile('${esc(post.authorPhone)}')">
                            <div class="relative flex-shrink-0">
                                <img src="${safeUrl(post.authorAvatar || getAutoAvatar())}" class="w-10 h-10 rounded-full object-cover">
                                ${authorUser ? `<span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${isUserOnline(authorUser) ? 'bg-emerald-500' : 'bg-neutral-400'} border-2 border-white"></span>` : ''}
                            </div>
                            <div>
                                <div class="flex items-center gap-1.5 flex-wrap">
                                    <h3 class="font-bold text-neutral-900 hover:text-emerald-700 text-sm">${esc(post.authorName)}</h3>
                                </div>
                                <div class="flex items-center space-x-2 text-[11px] text-neutral-500 mt-0.5">
                                    <span class="bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded font-medium">${esc(post.authorProfession)}</span>
                                    <span>•</span>
                                    <span>${timeAgo(post.createdAt, post.date)}${post.editedAt ? ' · সম্পাদিত' : ''}</span>
                                </div>
                            </div>
                        </div>
                        ${!state.currentUser ? '' : (() => {
                            const menuKey = (isModal ? 'm_' : 'f_') + post.id;
                            const isSaved = (state.currentUser?.savedPosts || []).includes(post.id);
                            return `
                            <div class="relative">
                                <button type="button" onclick="togglePostMenu(event, '${esc(menuKey)}')" class="text-neutral-400 hover:text-neutral-800 hover:bg-neutral-100 w-8 h-8 rounded-full flex items-center justify-center" aria-label="পোস্ট মেনু">
                                    <i class="fa-solid fa-ellipsis-vertical"></i>
                                </button>
                                <div id="pm-${esc(menuKey)}" class="hidden absolute right-0 mt-1 w-40 bg-white border border-neutral-200 rounded-xl shadow-lg z-30 py-1 text-xs overflow-hidden">
                                    <button type="button" onclick="toggleSavePost('${esc(post.id)}')" class="w-full text-left px-3.5 py-2 hover:bg-emerald-50 text-emerald-800 flex items-center gap-2 font-semibold"><i class="fa-${isSaved ? 'solid' : 'regular'} fa-bookmark w-3.5"></i> ${isSaved ? 'সংরক্ষণ বাদ দিন' : 'সংরক্ষণ'}</button>
                                    ${isAuthor ? `<button type="button" onclick="editPost('${esc(post.id)}')" class="w-full text-left px-3.5 py-2 hover:bg-neutral-100 text-neutral-800 flex items-center gap-2"><i class="fa-solid fa-pen w-3.5"></i> এডিট</button>` : ''}
                                    ${isAuthor || isAdmin ? `<button type="button" onclick="deletePost('${esc(post.id)}')" class="w-full text-left px-3.5 py-2 hover:bg-rose-50 text-rose-600 flex items-center gap-2"><i class="fa-solid fa-trash w-3.5"></i> ডিলিট</button>` : ''}
                                </div>
                            </div>`;
                        })()}
                    </div>

                    ${hasText ? `
                        <div class="text-neutral-800 text-sm leading-relaxed mb-2.5 whitespace-pre-line">
                            <span>${hashText(isModal ? post.content : displayText)}</span>
                            ${isLong && !isModal ? `<button onclick="openPostModal('${esc(post.id)}')" class="text-emerald-700 font-bold ml-1 hover:underline focus:outline-none text-xs">বিস্তারিত...</button>` : ''}
                        </div>
                    ` : ''}

                    ${cardMedia ? renderPostMediaHTML(cardMedia, isModal ? 'modal_' + post.id : 'feed_' + post.id, post.linkMeta || null) : ''}

                    <div data-react-summary="${esc(post.id)}" class="flex items-center justify-between text-[11px] text-neutral-500 border-b border-neutral-100 pb-2 mb-2.5 min-h-[26px] tabular-nums">
                        <div>
                            ${totalReactions > 0 ? `<span class="font-semibold text-emerald-700">🤲 ${bnNum(totalReactions)}টি প্রতিক্রিয়া</span>` : '<span>প্রতিক্রিয়া নেই</span>'}
                        </div>
                        <div class="space-x-2">
                            ${mCount > 0 ? `<span>মাশাআল্লাহ (${bnNum(mCount)})</span>` : ''}
                            ${dCount > 0 ? `<span>সুবহানাল্লাহ (${bnNum(dCount)})</span>` : ''}
                            ${iCount > 0 ? `<span>ইন্নালিল্লাহ (${bnNum(iCount)})</span>` : ''}
                        </div>
                    </div>

                    <div data-react-bar="${esc(post.id)}" class="grid grid-cols-3 gap-2 border-b border-neutral-100 pb-3 mb-3">
                        <button type="button" onclick="toggleReaction('${esc(post.id)}', 'Masaallah')" class="h-9 px-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1 border select-none ${myReaction === 'Masaallah' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'}">
                            <i class="fa-solid fa-heart text-emerald-600"></i> <span>মাশাআল্লাহ</span>
                        </button>
                        <button type="button" onclick="toggleReaction('${esc(post.id)}', 'Dua Roilo')" class="h-9 px-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1 border select-none ${myReaction === 'Dua Roilo' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'}">
                            <i class="fa-solid fa-star-and-crescent text-amber-500"></i> <span>সুবহানাল্লাহ</span>
                        </button>
                        <button type="button" onclick="toggleReaction('${esc(post.id)}', 'Innalillah')" class="h-9 px-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1 border select-none ${myReaction === 'Innalillah' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'}">
                            <i class="fa-solid fa-cloud-moon text-black"></i> <span>ইন্নালিল্লাহ</span>
                        </button>
                    </div>

                    <div class="space-y-2.5">
                        <form onsubmit="handleComment(event, '${esc(post.id)}')" class="relative">
                            <div class="flex space-x-2">
                                <input type="text" id="comment-input-${esc(post.id)}" oninput="onMentionInput(this)" autocomplete="off" placeholder="মন্তব্য লিখুন... (@ দিয়ে ট্যাগ)" class="flex-grow px-3 py-1.5 rounded-xl border border-neutral-200 focus:border-emerald-600 focus:outline-none text-xs">
                                <button type="submit" class="bg-neutral-900 hover:bg-neutral-800 text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold transition">কমেন্ট</button>
                            </div>
                            <div class="mention-box hidden"></div>
                        </form>

                        <div data-comment-list="${esc(post.id)}" class="space-y-2 mt-2">
                            ${commentsToShow.map(c => renderCommentHTML(post, c)).join('')}
                        </div>

                        ${!isModal && post.comments.length > 2 ? `
                            <div class="text-center pt-1">
                                <button onclick="openPostModal('${esc(post.id)}')" class="text-emerald-700 font-bold text-xs hover:underline">
                                    সব কমেন্ট দেখুন (${bnNum(post.comments.length)}টি) →
                                </button>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        }

        // ---------- মন্তব্য, রিপ্লাই ও ট্যাগ ----------
        function getCommentReplies(post, c) {
            const list = [];
            if (c.ownerReply && c.ownerReply.text) {
                list.push({ id: 'legacy', authorPhone: post.authorPhone, authorName: post.authorName, text: c.ownerReply.text, legacy: true });
            }
            return list.concat(Array.isArray(c.replies) ? c.replies : []);
        }

        function mentionText(text) {
            const raw = String(text ?? '');
            if (!raw.includes('@')) return esc(raw);
            const names = [...new Set(state.users.map(u => String(u.name || '').trim()).filter(Boolean))].sort((a, b) => b.length - a.length);
            if (!names.length) return esc(raw);
            const re = new RegExp('@(' + names.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'g');
            let out = '', last = 0, m;
            while ((m = re.exec(raw))) {
                const u = state.users.find(x => String(x.name || '').trim() === m[1]);
                out += esc(raw.slice(last, m.index));
                out += u
                    ? `<span role="link" tabindex="0" onclick="viewUserProfile('${esc(u.phone)}')" class="mention-link">${esc(m[0])}</span>`
                    : esc(m[0]);
                last = m.index + m[0].length;
            }
            return out + esc(raw.slice(last));
        }

        function renderCommentHTML(post, c) {
            const me = state.currentUser?.phone || '';
            const pid = esc(post.id), cid = esc(c.id);
            const replies = getCommentReplies(post, c);
            return `
                <div class="bg-neutral-50 px-3 py-2 rounded-xl border border-neutral-100 text-xs space-y-1.5">
                    <div class="flex justify-between items-start gap-2">
                        <div class="min-w-0 break-words">
                            <span class="font-bold text-neutral-900 mr-1.5 cursor-pointer hover:text-emerald-700 hover:underline" onclick="viewUserProfile('${esc(c.authorPhone)}')">${esc(c.authorName)}</span>
                            <span class="text-neutral-700">${mentionText(c.text)}</span>${c.editedAt ? '<span class="text-[10px] text-neutral-400 ml-1">(সম্পাদিত)</span>' : ''}
                        </div>
                        <div class="flex items-center gap-2 flex-shrink-0">
                            <button type="button" onclick="toggleReplyBox('${pid}', '${cid}')" class="text-[11px] text-neutral-600 hover:underline font-semibold">রিপ্লাই</button>
                            ${state.currentUser?.isEditor ? `<button type="button" onclick="deleteComment('${pid}', '${cid}')" class="text-neutral-400 hover:text-rose-600 px-0.5" title="মন্তব্য মুছুন (অ্যাডমিন)"><i class="fa-solid fa-xmark text-xs"></i></button>` : ''}
                            ${c.authorPhone === me ? `<button type="button" onclick="editComment('${pid}', '${cid}')" class="text-neutral-400 hover:text-neutral-800 px-0.5" title="মন্তব্য এডিট করুন"><i class="fa-solid fa-pen text-[10px]"></i></button>` : ''}
                        </div>
                    </div>
                    ${replies.length ? `
                        <div class="ml-3 space-y-1">
                            ${replies.map(r => `
                                <div class="pl-2.5 border-l-2 border-neutral-300 text-[11px] flex justify-between items-start gap-2">
                                    <div class="min-w-0 break-words">
                                        <span class="font-semibold text-neutral-800 cursor-pointer hover:underline" onclick="viewUserProfile('${esc(r.authorPhone)}')">${esc(r.authorName)}</span>:
                                        <span class="text-neutral-700">${mentionText(r.text)}</span>${r.editedAt ? '<span class="text-[10px] text-neutral-400 ml-1">(সম্পাদিত)</span>' : ''}
                                    </div>
                                    ${!r.legacy && r.authorPhone === me ? `<button type="button" onclick="editReply('${pid}', '${cid}', '${esc(r.id)}')" class="text-neutral-400 hover:text-neutral-800 px-0.5 flex-shrink-0" title="রিপ্লাই এডিট করুন"><i class="fa-solid fa-pen text-[10px]"></i></button>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    <form id="reply-box-${pid}-${cid}" onsubmit="handleReplySubmit(event, '${pid}', '${cid}')" class="hidden relative ml-3 pt-1">
                        <div class="flex gap-1.5">
                            <input type="text" id="reply-input-${pid}-${cid}" oninput="onMentionInput(this)" autocomplete="off" placeholder="রিপ্লাই লিখুন... (@ দিয়ে ট্যাগ)" class="flex-grow px-2.5 py-1 rounded-lg border border-neutral-300 text-xs bg-white focus:outline-none focus:border-neutral-500">
                            <button type="submit" class="bg-neutral-800 hover:bg-neutral-700 text-white px-2.5 py-1 rounded-lg text-[11px] font-bold">পাঠান</button>
                        </div>
                        <div class="mention-box hidden"></div>
                    </form>
                </div>
            `;
        }

        function toggleReplyBox(postId, commentId) {
            if (!state.currentUser) { requireLogin('রিপ্লাই দিতে'); return; }
            const box = document.getElementById(`reply-box-${postId}-${commentId}`);
            if (!box) return;
            box.classList.toggle('hidden');
            if (!box.classList.contains('hidden')) {
                const inp = document.getElementById(`reply-input-${postId}-${commentId}`);
                if (inp) inp.focus();
            }
        }

        function onMentionInput(inp) {
            const form = inp.closest('form');
            const box = form ? form.querySelector('.mention-box') : null;
            if (!box) return;
            const pos = inp.selectionStart ?? inp.value.length;
            const m = inp.value.slice(0, pos).match(/(?:^|\s)@([^\s@]*)$/);
            if (!m) { box.classList.add('hidden'); return; }
            const q = m[1].toLowerCase();
            const list = state.users.filter(u => u.name && (!q || String(u.name).toLowerCase().includes(q))).slice(0, 5);
            if (!list.length) { box.classList.add('hidden'); return; }
            box.innerHTML = list.map(u => `<button type="button" onmousedown="pickMention(event, this, '${esc(u.uid)}')" class="mention-item">${esc(u.name)} <span class="text-[10px] text-neutral-400">${esc(u.profession || '')}</span></button>`).join('');
            box.classList.remove('hidden');
        }

        function pickMention(e, btn, uid) {
            e.preventDefault();
            const u = state.users.find(x => x.uid === uid);
            const form = btn.closest('form');
            const inp = form ? form.querySelector('input[type="text"]') : null;
            if (!u || !inp) return;
            const pos = inp.selectionStart ?? inp.value.length;
            const before = inp.value.slice(0, pos).replace(/@[^\s@]*$/, '@' + String(u.name).trim() + ' ');
            const after = inp.value.slice(pos);
            inp.value = before + after;
            inp.focus();
            try { inp.setSelectionRange(before.length, before.length); } catch (err) {}
            form.querySelector('.mention-box').classList.add('hidden');
        }

        function mentionedUsers(text) {
            const raw = String(text || '');
            if (!raw.includes('@')) return [];
            return state.users.filter(u => u.name && raw.includes('@' + String(u.name).trim()));
        }

        function pushMentionNotifications(post, text, skipPhones = []) {
            const me = state.currentUser.phone;
            const now = Date.now();
            let i = 0;
            mentionedUsers(text).forEach(u => {
                if (u.phone === me || skipPhones.includes(u.phone)) return;
                state.notifications.unshift({
                    id: 'n_' + now + '_m' + (i++),
                    recipientPhone: u.phone,
                    postId: post.id,
                    text: `${state.currentUser.name} আপনাকে মন্তব্যে ট্যাগ করেছেন।`,
                    isRead: false,
                    isEditorBroadcast: false,
                    date: 'এইমাত্র',
                    createdAt: now
                });
            });
        }

        async function handleReplySubmit(event, postId, commentId) {
            event.preventDefault();
            const post = state.posts.find(p => p.id === postId);
            if (!post || !state.currentUser) return;
            const inp = event.target.querySelector('input[type="text"]');
            const text = (inp ? inp.value : '').trim();
            if (!text) return;
            const comment = (post.comments || []).find(c => c.id === commentId);
            if (!comment) return;
            if (!Array.isArray(comment.replies)) comment.replies = [];
            comment.replies.push({
                id: 'r_' + Date.now(),
                authorPhone: state.currentUser.phone,
                authorName: state.currentUser.name,
                text,
                createdAt: Date.now()
            });

            const skip = [];
            if (comment.authorPhone !== state.currentUser.phone) {
                skip.push(comment.authorPhone);
                state.notifications.unshift({
                    id: 'n_' + Date.now(),
                    recipientPhone: comment.authorPhone,
                    postId: post.id,
                    text: `${state.currentUser.name} আপনার মন্তব্যের উত্তর দিয়েছেন।`,
                    isRead: false,
                    isEditorBroadcast: false,
                    date: 'এইমাত্র',
                    createdAt: Date.now()
                });
            }
            pushMentionNotifications(post, text, skip);
            if (inp) inp.value = '';
            render();
            await saveDataToCloud();
        }

        async function deleteComment(postId, commentId) {
            if (!state.currentUser?.isEditor) return;
            const post = state.posts.find(p => p.id === postId);
            if (!post || !(await showConfirmModal('মন্তব্যটি মুছে ফেলবেন?', 'মুছুন'))) return;
            post.comments = (post.comments || []).filter(c => c.id !== commentId);
            render();
            await saveDataToCloud();
        }

        async function editComment(postId, commentId) {
            const post = state.posts.find(p => p.id === postId);
            const c = post ? (post.comments || []).find(x => x.id === commentId) : null;
            if (!c || c.authorPhone !== state.currentUser?.phone) return;
            const v = await showPromptModal({ title: 'মন্তব্য এডিট করুন', defaultValue: c.text, confirmLabel: 'সংরক্ষণ' });
            if (v === null) return;
            const text = v.trim();
            if (!text) { showToast('মন্তব্য খালি রাখা যাবে না!', true); return; }
            if (text === c.text) return;
            c.text = text;
            c.editedAt = Date.now();
            render();
            await saveDataToCloud();
        }

        async function editReply(postId, commentId, replyId) {
            const post = state.posts.find(p => p.id === postId);
            const c = post ? (post.comments || []).find(x => x.id === commentId) : null;
            const r = c && Array.isArray(c.replies) ? c.replies.find(x => x.id === replyId) : null;
            if (!r || r.authorPhone !== state.currentUser?.phone) return;
            const v = await showPromptModal({ title: 'রিপ্লাই এডিট করুন', defaultValue: r.text, confirmLabel: 'সংরক্ষণ' });
            if (v === null) return;
            const text = v.trim();
            if (!text) { showToast('রিপ্লাই খালি রাখা যাবে না!', true); return; }
            if (text === r.text) return;
            r.text = text;
            r.editedAt = Date.now();
            render();
            await saveDataToCloud();
        }

        function updatePostReactionsDOM(postId) {
            const post = state.posts.find(p => p.id === postId);
            if (!post) return;
            const mCount = post.reactions['Masaallah']?.length || 0;
            const dCount = post.reactions['Dua Roilo']?.length || 0;
            const iCount = post.reactions['Innalillah']?.length || 0;
            const totalReactions = mCount + dCount + iCount;
            const myReaction = Object.keys(post.reactions).find(key => post.reactions[key].includes(state.currentUser?.phone));

            document.querySelectorAll(`[data-react-summary="${postId}"]`).forEach(el => {
                el.innerHTML = `
                    <div>
                        ${totalReactions > 0 ? `<span class="font-semibold text-emerald-700">🤲 ${bnNum(totalReactions)}টি প্রতিক্রিয়া</span>` : '<span>প্রতিক্রিয়া নেই</span>'}
                    </div>
                    <div class="space-x-2">
                        ${mCount > 0 ? `<span>মাশাআল্লাহ (${bnNum(mCount)})</span>` : ''}
                        ${dCount > 0 ? `<span>সুবহানাল্লাহ (${bnNum(dCount)})</span>` : ''}
                        ${iCount > 0 ? `<span>ইন্নালিল্লাহ (${bnNum(iCount)})</span>` : ''}
                    </div>
                `;
            });

            const activeCls = 'h-9 px-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1 border select-none bg-emerald-50 text-emerald-800 border-emerald-300';
            const normalCls = 'h-9 px-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1 border select-none bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100';

            document.querySelectorAll(`[data-react-bar="${postId}"]`).forEach(bar => {
                const btns = bar.querySelectorAll('button');
                if (btns[0]) btns[0].className = myReaction === 'Masaallah' ? activeCls : normalCls;
                if (btns[1]) btns[1].className = myReaction === 'Dua Roilo' ? activeCls : normalCls;
                if (btns[2]) btns[2].className = myReaction === 'Innalillah' ? activeCls : normalCls;
            });
        }

        // ---------- ৪. চ্যাট ভিউ (শুধু সবুজ/গ্রে ডট ও End বাটন) ----------
        function renderChat() {
            const me = state.currentUser.phone;
            const myActiveChats = getMyActiveChats();
            const activeChat = myActiveChats.find(c => c.id === state.activeChatId) || myActiveChats[0] || null;
            if (activeChat && state.activeChatId !== activeChat.id) {
                state.activeChatId = activeChat.id;
            }

            const q = (state.chatUserQuery || '').trim().toLowerCase();
            const candidateUsers = state.users.filter(u =>
                u.phone !== me && (!q || [u.name, u.phone, u.location, u.profession].join(' ').toLowerCase().includes(q))
            );

            let activePartner = null;
            if (activeChat) {
                const partnerPhone = activeChat.participants.find(p => p !== me);
                activePartner = state.users.find(u => u.phone === partnerPhone) || { name: partnerPhone, phone: partnerPhone, profilePhoto: getAutoAvatar(), profession: '' };
            }

            return `
                ${renderNavbar()}
                <main class="max-w-2xl mx-auto px-4 py-5 flex-grow w-full space-y-4">
                    <div class="clean-card p-4">
                        <div class="flex items-center justify-between mb-1.5">
                            <span class="text-xs font-bold text-neutral-800">কথোপকথন</span>
                            ${renderPresenceToggle()}
                        </div>
                        <p class="text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1 mb-3">
                            Inactive এর ৩০ মিনিট পর স্বয়ংক্রিয় ভাবে কথোপকথন মুছে যাবে (শেষ ৩টি বার্তা থাকবে)
                        </p>
                        <div class="flex items-center gap-3.5 overflow-x-auto no-scrollbar pb-1">
                            <button type="button" onclick="state.showAddChatPicker = !state.showAddChatPicker; render();" class="flex flex-col items-center gap-1.5 flex-shrink-0 group focus:outline-none">
                                <div class="w-14 h-14 rounded-full border-2 border-dashed ${state.showAddChatPicker ? 'border-emerald-600 bg-emerald-100 text-emerald-800' : 'border-emerald-400 bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100'} flex items-center justify-center transition">
                                    <i class="fa-solid ${state.showAddChatPicker ? 'fa-xmark' : 'fa-plus'} text-lg"></i>
                                </div>
                                <span class="text-[11px] font-bold text-neutral-800">Add Chat</span>
                            </button>

                            ${myActiveChats.map(c => {
                                const pPhone = c.participants.find(p => p !== me);
                                const pUser = state.users.find(u => u.phone === pPhone) || { name: pPhone, profilePhoto: getAutoAvatar() };
                                const isSelected = state.activeChatId === c.id;
                                const hasUnread = c.unreadFor === me;
                                const partnerLive = isUserOnline(pUser);
                                return `
                                    <button type="button" onclick="state.activeChatId = '${esc(c.id)}'; state.showAddChatPicker = false; markActiveChatSeen('${esc(c.id)}'); render();" class="flex flex-col items-center gap-1 flex-shrink-0 max-w-[74px] focus:outline-none">
                                        <div class="relative">
                                            <img src="${safeUrl(pUser.profilePhoto)}" alt="${esc(pUser.name)}" class="w-14 h-14 rounded-full object-cover ${isSelected ? 'ring-2 ring-emerald-600 ring-offset-2' : ''}">
                                            <span class="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full ${hasUnread ? 'bg-rose-500' : (partnerLive ? 'bg-emerald-500' : 'bg-neutral-400')} border-2 border-white"></span>
                                        </div>
                                        <span class="text-[11px] font-semibold text-neutral-800 truncate w-full text-center">${esc(pUser.name.split(' ')[0])}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>

                    ${activeChat && activePartner ? `
                        <div class="clean-card overflow-hidden border-emerald-200">
                            <div class="bg-emerald-50/80 px-4 py-3 border-b border-emerald-200 flex items-center justify-between gap-2">
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <div class="relative flex-shrink-0">
                                        <img src="${safeUrl(activePartner.profilePhoto)}" class="w-9 h-9 rounded-full object-cover">
                                        <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${isUserOnline(activePartner) ? 'bg-emerald-500' : 'bg-neutral-400'} border-2 border-white"></span>
                                    </div>
                                    <div class="min-w-0">
                                        <div class="flex items-center gap-1.5 flex-wrap">
                                            <h3 class="font-bold text-sm text-neutral-900 truncate">${esc(activePartner.name)}</h3>
                                            <span class="inline-flex items-center gap-1 text-[10px] bg-white border border-emerald-200 text-emerald-800 px-2 py-0.5 rounded-full font-semibold"><i class="fa-solid fa-lock text-[9px]"></i> এনক্রিপ্টেড</span>
                                        </div>
                                        <p class="text-[11px] text-neutral-600 truncate">${esc(activePartner.profession || '')} ${activePartner.location ? '· ' + esc(activePartner.location) : ''}</p>
                                    </div>
                                </div>
                                <button onclick="endChatManually('${esc(activeChat.id)}')" class="bg-neutral-900 hover:bg-rose-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition" title="চ্যাট শেষ ও হিস্ট্রি ডিলিট করুন">
                                    <span>End</span>
                                </button>
                            </div>

                            <div class="p-4 space-y-2.5 max-h-80 overflow-y-auto bg-neutral-50">
                                ${(activeChat.messages || []).length === 0 ? '<p class="text-center text-xs text-neutral-400 py-8">বার্তা লিখে কথোপকথন শুরু করুন...</p>' : ''}
                                ${(activeChat.messages || []).map(m => {
                                    const isMe = m.senderPhone === me;
                                    return `
                                        <div class="flex ${isMe ? 'justify-end' : 'justify-start'}">
                                            <div class="max-w-[78%] px-3.5 py-2 rounded-2xl text-xs leading-relaxed ${isMe ? 'bg-emerald-600 text-white rounded-br-sm' : 'bg-white border border-neutral-200 text-neutral-900 rounded-bl-sm'}">
                                                <p class="whitespace-pre-line break-words">${esc(getDisplayChatMsgText(activeChat.id, m))}</p>
                                                <span class="block text-[9px] mt-1 ${isMe ? 'text-emerald-100 text-right' : 'text-neutral-400'}">${timeAgo(m.createdAt)}${chatTickHTML(activeChat, m, me)}</span>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>

                            <form onsubmit="handleSendChatMessage(event, '${esc(activeChat.id)}')" class="p-3 bg-white border-t border-neutral-200 flex gap-2">
                                <input id="chatMsgInput" type="text" maxlength="1000" placeholder="বার্তা লিখুন..." class="flex-grow px-3.5 py-2 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-xs">
                                <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold">পাঠান</button>
                            </form>
                        </div>
                    ` : `
                        <div class="clean-card p-8 text-center text-neutral-500 text-xs space-y-2">
                            <p class="font-semibold text-neutral-700">উপরের গোল বৃত্ত থেকে অ্যাক্টিভ চ্যাটে ক্লিক করুন অথবা <strong>Add Chat (+)</strong> চেপে নতুন চ্যাট শুরু করুন।</p>
                        </div>
                    `}
                </main>
            `;
        }

        // ---------- ৮. টেলিভিশন + একদম উপরে সার্কেল আকারে Other TV Channels ----------
        const TV_DAY_MS = 24 * 3600 * 1000;
        function getAllowedTvDateKeys() {
            const todayKey = getTodayKeyBD();
            const [y, m, d] = todayKey.split('-').map(Number);
            const fmt = off => {
                const dt = new Date(Date.UTC(y, m - 1, d + off));
                return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
            };
            return [fmt(-1), todayKey, fmt(1)];
        }
        function pruneTvMap(obj) {
            const allowed = new Set(getAllowedTvDateKeys());
            const out = {};
            if (obj && typeof obj === 'object') {
                Object.keys(obj).forEach(k => {
                    if (allowed.has(k)) out[k] = obj[k];
                });
            }
            return out;
        }
        let tvOverride = null;
        let customTvOverride = null;
        let tvFrame = null;
        let tvFrameKey = '';
        let tvLastSig = '';
        const pad2 = n => String(n).padStart(2, '0');

        function bdKeyFromMs(ms) {
            const d = new Date(ms + 6 * 3600000);
            return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
        }
        function tvStartMsFor(dateKey) {
            const t = (state.tvStartByDate || {})[dateKey] || '00:00';
            const [y, m, d] = dateKey.split('-').map(Number);
            const [h, mi] = t.split(':').map(Number);
            return Date.UTC(y, m - 1, d, h || 0, mi || 0) - 6 * 3600000;
        }

        function hmToMs(dateKey, hmStr) {
            if (!hmStr || !/^\d{1,2}:\d{2}$/.test(String(hmStr).trim())) return null;
            const [y, m, d] = dateKey.split('-').map(Number);
            const [h, mi] = String(hmStr).trim().split(':').map(Number);
            return Date.UTC(y, m - 1, d, h || 0, mi || 0) - 6 * 3600000;
        }

        function formatClockBn(ms) {
            const d = new Date(ms + 6 * 3600000);
            const h24 = d.getUTCHours();
            const m = String(d.getUTCMinutes()).padStart(2, '0');
            const h12 = h24 % 12 || 12;
            const period = h24 < 6 ? 'ভোর' : h24 < 12 ? 'সকাল' : h24 < 15 ? 'দুপুর' : h24 < 18 ? 'বিকাল' : h24 < 20 ? 'সন্ধ্যা' : 'রাত';
            return `${period} ${toBnDigits(h12)}:${toBnDigits(m)}`;
        }

        function sortTvScheduleByTime(dateKey, list) {
            const dayStart = tvStartMsFor(dateKey);
            const arr = Array.isArray(list) ? [...list] : [];
            const withTime = [];
            const noTime = [];
            arr.forEach((it, idx) => {
                const ms = hmToMs(dateKey, it.startTime);
                if (ms !== null) {
                    const adj = ms < dayStart ? ms + TV_DAY_MS : ms;
                    withTime.push({ it, adj, idx });
                } else {
                    noTime.push(it);
                }
            });
            withTime.sort((a, b) => (a.adj - b.adj) || (a.idx - b.idx));
            return [...withTime.map(x => x.it), ...noTime];
        }

        function computeTvTimeline(dateKey, list) {
            const sorted = sortTvScheduleByTime(dateKey, list);
            const dayStart = tvStartMsFor(dateKey);
            let cursor = dayStart;
            return sorted.map(it => {
                const manualStart = hmToMs(dateKey, it.startTime);
                const manualEnd = hmToMs(dateKey, it.endTime);
                const sMs = manualStart !== null ? manualStart : cursor;
                let durMs = getTvItemMs(it);
                let eMs = sMs + durMs;
                if (manualEnd !== null) {
                    eMs = manualEnd > sMs ? manualEnd : (manualEnd + TV_DAY_MS);
                    durMs = Math.max(1000, eMs - sMs);
                }
                cursor = eMs;
                return { ...it, startMs: sMs, endMs: eMs, durMs };
            });
        }

        function getTvInfo(now = Date.now()) {
            const by = state.tvSchedulesByDate || {};
            let run = null, next = null;
            for (const key of [bdKeyFromMs(now - TV_DAY_MS), bdKeyFromMs(now)]) {
                const list = by[key];
                if (!Array.isArray(list) || !list.length) continue;
                const timeline = computeTvTimeline(key, list);
                const firstStart = timeline[0].startMs;
                if (now >= firstStart && now < firstStart + TV_DAY_MS) {
                    run = { key, list: timeline, start: firstStart };
                } else if (firstStart > now && (!next || firstStart < next.start)) {
                    next = { key, list: timeline, start: firstStart };
                }
            }
            if (!run) return next ? { mode: 'waiting', ...next } : { mode: 'none' };

            const timeline = run.list;
            const lastEnd = timeline[timeline.length - 1].endMs;
            const allEnded = now >= lastEnd;
            const durs = timeline.map(it => it.durMs);
            const total = Math.max(1000, durs.reduce((a, b) => a + b, 0));

            let baseInfo = null;
            if (!allEnded) {
                const found = timeline.findIndex(it => now >= it.startMs && now < it.endMs);
                if (found !== -1) {
                    const offsetMs = now - timeline[found].startMs;
                    baseInfo = {
                        mode: 'playing',
                        key: run.key,
                        list: timeline,
                        start: run.start,
                        allEnded: false,
                        idx: found,
                        nextIdx: found + 1,
                        offsetMs,
                        durMs: timeline[found].durMs,
                        remainingMs: Math.max(0, timeline[found].durMs - offsetMs),
                        override: false
                    };
                } else {
                    const upcoming = timeline.findIndex(it => now < it.startMs);
                    baseInfo = upcoming !== -1
                        ? { mode: 'waiting', key: run.key, list: timeline, start: timeline[upcoming].startMs, allEnded: false }
                        : { mode: 'ended', key: run.key, list: timeline, allEnded: true };
                }
            } else {
                baseInfo = next
                    ? { mode: 'waiting', key: next.key, list: timeline, start: next.start, allEnded: true }
                    : { mode: 'ended', key: run.key, list: timeline, allEnded: true };
            }

            if (tvOverride) {
                while (tvOverride && now >= tvOverride.until) {
                    const nextOvIdx = tvOverride.idx + 1;
                    const nextOvItem = timeline[nextOvIdx];
                    if (nextOvItem && (allEnded || now >= nextOvItem.startMs)) {
                        tvOverride = {
                            idx: nextOvIdx,
                            startedAt: tvOverride.until,
                            until: tvOverride.until + (nextOvItem.durMs || getTvItemMs(nextOvItem))
                        };
                    } else {
                        tvOverride = null;
                    }
                }
            }
            if (tvOverride && now < tvOverride.until && timeline[tvOverride.idx]) {
                const ovItem = timeline[tvOverride.idx];
                if (allEnded || now >= ovItem.startMs) {
                    const ovOffset = now - tvOverride.startedAt;
                    return {
                        mode: 'playing',
                        key: run.key,
                        list: timeline,
                        start: run.start,
                        allEnded,
                        idx: tvOverride.idx,
                        nextIdx: tvOverride.idx + 1,
                        offsetMs: ovOffset,
                        durMs: ovItem.durMs,
                        remainingMs: Math.max(0, ovItem.durMs - ovOffset),
                        override: true
                    };
                }
                tvOverride = null;
            } else {
                tvOverride = null;
            }
            return baseInfo;
        }

        function tvSig(info) {
            return [info.mode, info.key || '', info.idx ?? '', info.allEnded ? 'e' : 's', info.override ? 'o' : ''].join('|');
        }

        function playTvIndex(idx) {
            const info = getTvInfo();
            if (!info.list || !info.list[idx]) return;
            const item = info.list[idx];
            const now = Date.now();
            if (!info.allEnded && now < item.startMs) {
                showToast(`এই অনুষ্ঠানটি ${formatClockBn(item.startMs)}-এ শুরু হবে। নির্দিষ্ট সময়ের আগে দেখা যাবে না।`, true);
                return;
            }
            const dur = item.durMs || getTvItemMs(item);
            tvLivePaused = false;
            tvFrameKey = '';
            tvHlsKey = '';
            tvOverride = { idx, startedAt: now, until: now + dur };
            render();
        }

        function playArchiveTv(dateKey, idx) {
            const list = (state.tvSchedulesByDate || {})[dateKey];
            if (!Array.isArray(list) || !list[idx]) return;
            const timeline = computeTvTimeline(dateKey, list);
            const item = timeline[idx];
            const now = Date.now();
            const dur = item.durMs || getTvItemMs(item);
            tvLivePaused = false;
            tvFrameKey = '';
            tvHlsKey = '';
            state.tvArchive = { dateKey, idx, list: timeline, startedAt: now, until: now + dur };
            state.activeChannelModal = null;
            tvOverride = null;
            render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        let tvLivePaused = false;
        let tvScreenLocked = false;

        function scrollToActiveScheduleOnly() {
            const track = document.getElementById('tvScheduleTrack');
            if (!track) return;
            const target = track.querySelector('[data-tv-live="1"]') || track.querySelector('[data-tv-active="1"]');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        }
        let screenWakeLock = null;

        async function requestScreenWakeLock() {
            try {
                if ('wakeLock' in navigator && document.visibilityState === 'visible' && !screenWakeLock) {
                    screenWakeLock = await navigator.wakeLock.request('screen');
                    screenWakeLock.addEventListener('release', () => { screenWakeLock = null; });
                }
            } catch (e) {}
        }

        function releaseScreenWakeLock() {
            try {
                if (screenWakeLock) { screenWakeLock.release().catch(() => {}); screenWakeLock = null; }
            } catch (e) {}
        }

        function syncScreenWakeLock() {
            const dock = document.getElementById('tvDock');
            const tvActive = dock && dock.style.display !== 'none' && !tvLivePaused;
            const mediaPlaying = Array.from(document.querySelectorAll('[id^="cm-media-"]')).some(el => !el.paused && !el.ended);
            const postVideoActive = !!activePopVideoUid;
            if (tvActive || mediaPlaying || postVideoActive) requestScreenWakeLock();
            else releaseScreenWakeLock();
        }
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') syncScreenWakeLock();
        });

        function pauseTvPlayback(shouldRender = false) {
            if (tvLivePaused) return;
            const dock = document.getElementById('tvDock');
            const isShowing = dock && dock.style.display !== 'none';
            if (!isShowing && !tvHlsVideo && !tvFrame) return;
            tvLivePaused = true;
            if (tvHlsVideo) { try { tvHlsVideo.pause(); } catch (e) {} }
            if (tvFrame && tvFrame.contentWindow) {
                try { tvFrame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*'); } catch (e) {}
            }
            syncScreenWakeLock();
            if (shouldRender && state.currentView === 'television') renderSoon();
        }

        function toggleTvLivePause() {
            tvLivePaused = !tvLivePaused;
            if (tvLivePaused) {
                if (tvHlsVideo) { try { tvHlsVideo.pause(); } catch (e) {} }
                if (tvFrame && tvFrame.contentWindow) {
                    try { tvFrame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*'); } catch (e) {}
                }
            } else {
                stopAllMediaExcept('tv');
                // Play চাপলে বর্তমান আপডেট সময় থেকে শুরু হবে
                tvFrameKey = '';
                tvHlsKey = '';
            }
            syncScreenWakeLock();
            render();
        }

        // ফিডে অন্য ভিডিও (iframe) চালু করলে কেবল সর্বশেষ মিডিয়া চলবে
        window.addEventListener('blur', () => {
            setTimeout(() => {
                const act = document.activeElement;
                const dock = document.getElementById('tvDock');
                if (act && act.tagName === 'IFRAME' && (!dock || !dock.contains(act))) {
                    const box = act.closest('[data-pv-uid]');
                    if (box && box.dataset.pvUid) {
                        stopAllMediaExcept('post-video', box.dataset.pvUid);
                        syncScreenWakeLock();
                    } else {
                        pauseTvPlayback(true);
                    }
                }
            }, 50);
        });

        window.addEventListener('message', e => {
            try {
                if (typeof e.data !== 'string' || !e.data.includes('onStateChange')) return;
                const d = JSON.parse(e.data);
                if (d && d.event === 'onStateChange' && d.info === 1) {
                    if (!tvFrame || e.source !== tvFrame.contentWindow) {
                        const layer = document.getElementById('postVideoLayer');
                        const match = layer ? Array.from(layer.querySelectorAll('[data-pv-uid]')).find(it => {
                            const f = it.querySelector('iframe');
                            return f && f.contentWindow === e.source;
                        }) : null;
                        if (match) {
                            stopAllMediaExcept('post-video', match.dataset.pvUid);
                            syncScreenWakeLock();
                        } else {
                            pauseTvPlayback(true);
                        }
                    }
                }
            } catch (err) {}
        });

        let tvControlsTimer = null;
        function wakeTvControls() {
            const ov = document.getElementById('tvLiveControlsOverlay');
            if (!ov) return;
            ov.classList.remove('opacity-0');
            ov.classList.add('opacity-100');
            if (tvControlsTimer) clearTimeout(tvControlsTimer);
            tvControlsTimer = setTimeout(() => {
                const el = document.getElementById('tvLiveControlsOverlay');
                if (el && !tvLivePaused) {
                    el.classList.remove('opacity-100');
                    el.classList.add('opacity-0');
                }
            }, 1500);
        }

        function goLiveTv() {
            tvOverride = null;
            tvLivePaused = false;
            tvFrameKey = '';
            tvHlsKey = '';
            state.tvArchive = null;
            state.tvBrowseDate = '';
            state.activeChannelModal = null;
            const info = getTvInfo();
            if (info.mode !== 'playing') {
                if (info.mode === 'waiting' && info.start) {
                    showToast(`এখন কোনো লাইভ ভিডিও নেই। পরবর্তী অনুষ্ঠান শুরু হবে ${formatClockBn(info.start)}-এ (${formatCountdownBn(info.start - Date.now())} বাকি)।`);
                } else {
                    showToast('এখন কোনো লাইভ ভিডিও চলছে না এবং পরবর্তী কোনো অনুষ্ঠান নির্ধারিত নেই।');
                }
            }
            render();
        }

        let tvMuted = false;
        function toggleTvMute() {
            tvMuted = !tvMuted;
            if (tvHlsVideo) tvHlsVideo.muted = tvMuted;
            if (tvFrame && tvFrame.contentWindow) {
                try {
                    tvFrame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: tvMuted ? 'mute' : 'unMute', args: [] }), '*');
                } catch (e) {}
            }
            render();
        }

        function toggleTvFullscreen() {
            const wrap = document.getElementById('tvPlayerWrap');
            if (!wrap) return;
            if (document.fullscreenElement || document.webkitFullscreenElement) {
                (document.exitFullscreen || document.webkitExitFullscreen).call(document).catch(() => {});
            } else if (wrap.requestFullscreen) {
                wrap.requestFullscreen().catch(() => {});
            } else if (wrap.webkitRequestFullscreen) {
                wrap.webkitRequestFullscreen();
            } else if (tvHlsVideo && tvHlsVideo.webkitEnterFullscreen) {
                tvHlsVideo.webkitEnterFullscreen();
            }
        }

        function tvEmbedSrc(m, startSec, isLive = true) {
            if (!m) return '';
            const ctrl = isLive ? '&controls=0&disablekb=1' : '&controls=1';
            const muteParam = tvMuted ? '&mute=1' : '';
            const origParam = (window.location && window.location.origin && window.location.origin !== 'null') ? '&origin=' + encodeURIComponent(window.location.origin) : '';
            if (m.type === 'youtube_playlist') {
                return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(m.playlistId)}&autoplay=1${ctrl}${muteParam}${origParam}&enablejsapi=1&rel=0&playsinline=1&modestbranding=1&loop=1`;
            }
            const id = encodeURIComponent(m.id);
            const listParam = m.playlistId ? `&list=${encodeURIComponent(m.playlistId)}` : `&loop=1&playlist=${id}`;
            return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1${ctrl}${muteParam}${origParam}&enablejsapi=1&rel=0&playsinline=1&modestbranding=1${listParam}&start=${Math.max(0, Math.floor(startSec))}`;
        }

        // ---------- ছোট ফ্লোটিং প্লেব্যাক উইন্ডো (সকল চ্যানেলের জন্য) ----------
        let tvMini = false;
        try { tvMini = localStorage.getItem('tvMini') === '1'; } catch (e) {}
        let tvMiniPos = null;
        let tvMiniBar = null;
        let tvMinimized = false;
        function setTvMinimized(val) {
            tvMinimized = !!val;
            syncTvDock();
        }
        function getFloatingBubbleStack() {
            let stack = document.getElementById('floatingBubbleStack');
            if (!stack) {
                stack = document.createElement('div');
                stack.id = 'floatingBubbleStack';
                stack.style.cssText = 'position:fixed;bottom:82px;right:20px;z-index:66;display:flex;flex-direction:column;align-items:center;gap:10px;pointer-events:none;';
                document.body.appendChild(stack);
            }
            const hasChatBtn = !!document.querySelector('[aria-label="চ্যাট খুলুন"]');
            stack.style.bottom = hasChatBtn ? '82px' : '16px';
            return stack;
        }

        function syncTvChatBubble(show) {
            const stack = getFloatingBubbleStack();
            let btn = document.getElementById('tvChatBubble');
            if (!show) {
                if (btn) btn.style.display = 'none';
                return;
            }
            if (!btn) {
                btn = document.createElement('button');
                btn.id = 'tvChatBubble';
                btn.type = 'button';
                btn.title = 'চলমান ভিডিও খুলুন';
                btn.style.cssText = 'position:relative;pointer-events:auto;width:52px;height:52px;border-radius:9999px;background:#059669;color:#fff;border:0;box-shadow:0 8px 24px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;cursor:pointer;';
                btn.innerHTML = '<i class="fa-solid fa-tv text-lg"></i><span style="position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:9999px;background:#ef4444;border:2px solid #fff"></span>';
                btn.onclick = () => setTvMinimized(false);
                stack.appendChild(btn);
            }
            btn.style.display = 'flex';
        }
        function toggleTvMini() {
            tvMini = !tvMini;
            tvMinimized = false;
            if (tvMini) stopAllMediaExcept('tv');
            try { localStorage.setItem('tvMini', tvMini ? '1' : '0'); } catch (e) {}
            if (!tvMini) tvMiniPos = null;
            render();
            showToast(tvMini ? 'ছোট উইন্ডো চালু: অন্য পেজে গেলেও ভিডিও ছোট হয়ে চলবে।' : 'ছোট উইন্ডো বন্ধ করা হয়েছে।');
        }
        function ensureTvMiniBar(dock) {
            if (tvMiniBar) return tvMiniBar;
            const bar = document.createElement('div');
            bar.style.cssText = 'position:absolute;top:0;left:0;right:0;height:24px;display:none;align-items:center;justify-content:space-between;gap:6px;padding:0 6px;background:#064e3b;color:#fff;font-size:11px;font-weight:700;cursor:move;touch-action:none;user-select:none;z-index:2';
            bar.innerHTML = '<span id="tvMiniTitle" style="overflow:hidden;white-space:nowrap;text-overflow:ellipsis">বৈঠকখানা</span>' +
                '<span style="display:flex;gap:10px;flex-shrink:0">' +
                '<button type="button" data-act="min" title="মিনিমাইজ" style="color:#fff;background:none;border:0;cursor:pointer;font-size:13px;line-height:1">−</button>' +
                '<button type="button" data-act="open" title="বড় করুন" style="color:#fff;background:none;border:0;cursor:pointer;font-size:12px;line-height:1">⤢</button>' +
                '<button type="button" data-act="close" title="ছোট উইন্ডো বন্ধ" style="color:#fff;background:none;border:0;cursor:pointer;font-size:13px;line-height:1">✕</button></span>';
            let drag = null;
            bar.addEventListener('pointerdown', e => {
                if (e.target.closest('button')) return;
                drag = { dx: e.clientX - dock.getBoundingClientRect().left, dy: e.clientY - dock.getBoundingClientRect().top };
                try { bar.setPointerCapture(e.pointerId); } catch (x) {}
            });
            bar.addEventListener('pointermove', e => {
                if (!drag) return;
                tvMiniPos = { left: e.clientX - drag.dx, top: e.clientY - drag.dy };
                syncTvDock();
            });
            const end = () => { drag = null; };
            bar.addEventListener('pointerup', end);
            bar.addEventListener('pointercancel', end);
            bar.addEventListener('click', e => {
                const b = e.target.closest('button');
                if (!b) return;
                if (b.dataset.act === 'min') {
                    setTvMinimized(true);
                } else if (b.dataset.act === 'open') {
                    tvMinimized = false;
                    const keepCh = state.activeChannelModal;
                    state.windowTab = 'tv';
                    switchView('television');
                    if (keepCh) { state.activeChannelModal = keepCh; render(); }
                }
                else if (b.dataset.act === 'close') {
                    toggleTvMini();
                    if (state.currentView !== 'television') state.activeChannelModal = null;
                }
            });
            dock.appendChild(bar);
            tvMiniBar = bar;
            return bar;
        }

        let tvHlsVideo = null;
        let tvHlsInst = null;
        let tvHlsKey = '';

        function destroyTvHls() {
            if (tvHlsInst) { try { tvHlsInst.destroy(); } catch (e) {} tvHlsInst = null; }
            if (tvHlsVideo) { try { tvHlsVideo.pause(); tvHlsVideo.removeAttribute('src'); tvHlsVideo.load(); } catch (e) {} }
            tvHlsKey = '';
        }

        function parseCustomTvSources(rawStreamUrl) {
            const urls = String(rawStreamUrl || '').split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
            const sources = [];
            const singleVideoIds = [];
            for (const rawU of urls) {
                let u = rawU;
                const chMatch = u.match(/youtube\.com\/channel\/(UC[a-zA-Z0-9_-]+)/i);
                if (chMatch) {
                    u = 'https://www.youtube.com/playlist?list=UU' + chMatch[1].slice(2);
                }
                const m = parseMediaUrl(u);
                if (!m) continue;
                if (m.type === 'youtube') {
                    singleVideoIds.push(m.id);
                } else if (m.type === 'youtube_playlist') {
                    const sep = m.embedSrc.includes('?') ? '&' : '?';
                    sources.push({
                        mediaObj: m,
                        isHls: false,
                        key: m.playlistId || m.url,
                        src: m.embedSrc + sep + 'autoplay=1&loop=1&controls=1&enablejsapi=1' + (tvMuted ? '&mute=1' : '') + ((window.location && window.location.origin && window.location.origin !== 'null') ? '&origin=' + encodeURIComponent(window.location.origin) : '')
                    });
                } else if (m.type === 'hls') {
                    sources.push({
                        mediaObj: m,
                        isHls: true,
                        key: m.url,
                        src: m.url
                    });
                }
            }
            if (singleVideoIds.length > 0) {
                const shuffled = [...singleVideoIds];
                for (let i = shuffled.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
                }
                const firstId = shuffled[0];
                const plist = shuffled.join(',');
                sources.unshift({
                    mediaObj: { type: 'youtube', id: firstId, url: 'https://youtu.be/' + firstId },
                    isHls: false,
                    key: 'rand_' + firstId,
                    src: `https://www.youtube.com/embed/${firstId}?playlist=${plist}&autoplay=1&loop=1&shuffle=1&controls=1&rel=0&enablejsapi=1`
                });
            }
            return sources;
        }

        function pickRandomTvSourceIdx(len, prevIdx = -1) {
            if (len <= 1) return 0;
            let idx = Math.floor(Math.random() * len);
            if (idx === prevIdx) idx = (idx + 1 + Math.floor(Math.random() * (len - 1))) % len;
            return idx;
        }

        const PUBLIC_AWARENESS_ADS = [
            { title: 'পরিবেশ রক্ষা', msg: 'গাছ লাগান, প্লাস্টিক ব্যবহার কমান এবং যেখানে-সেখানে ময়লা না ফেলে নির্দিষ্ট স্থানে ফেলুন।', icon: 'fa-leaf' },
            { title: 'স্বাস্থ্য ও সচেতনতা', msg: 'প্রতিদিন পরিমিত বিশুদ্ধ পানি পান করুন, সুষম খাবার খান এবং নিয়মিত শরীরচর্চা করুন।', icon: 'fa-heart-pulse' },
            { title: 'সড়ক নিরাপত্তা', msg: 'রাস্তা পারাপারে জেব্রা ক্রসিং ও ফুটওভারব্রিজ ব্যবহার করুন; ট্রাফিক আইন মেনে চলুন।', icon: 'fa-traffic-light' },
            { title: 'শিক্ষা ও নাগরিক দায়িত্ব', msg: 'নিয়মিত পড়াশোনা করুন, রাষ্ট্রীয় সম্পদ রক্ষা করুন এবং একজন দায়িত্বশীল নাগরিক হিসেবে ভূমিকা রাখুন।', icon: 'fa-graduation-cap' },
            { title: 'হাত ধোয়া ও পরিচ্ছন্নতা', msg: 'খাবারের আগে ও টয়লেট ব্যবহারের পর সাবান দিয়ে অন্তত ২০ সেকেন্ড ভালোভাবে হাত ধুয়ে নিন।', icon: 'fa-hands-bubbles' },
            { title: 'অতিরিক্ত মোবাইল আসক্তি রোধ', msg: 'প্রয়োজন ছাড়া অতিরিক্ত মোবাইল ও স্ক্রিন ব্যবহার থেকে বিরত থাকুন; পরিবার ও বইয়ের সাথে সময় কাটান।', icon: 'fa-mobile-screen-button' },
            { title: 'অপরিচিতদের থেকে সাবধানতা', msg: 'অপরিচিত ব্যক্তির দেওয়া কোনো খাবার খাবেন না এবং ব্যক্তিগত বা পারিবারিক তথ্য শেয়ার করবেন না।', icon: 'fa-user-shield' },
            { title: 'জরুরি যোগাযোগ', msg: 'যেকোনো জরুরি প্রয়োজনে জাতীয় জরুরি সেবা ৯৯৯-এ কল করুন এবং পরিবারের জরুরি নম্বর মুখস্থ রাখুন।', icon: 'fa-phone-volume' },
            { title: 'পুষ্টিকর খাবার বনাম জাঙ্ক ফুড', msg: 'অতিরিক্ত ভাজাপোড়া ও জাঙ্ক ফুড এড়িয়ে চলুন; তাজা শাকসবজি, ফলমূল ও পুষ্টিকর খাবার গ্রহণ করুন।', icon: 'fa-apple-whole' },
            { title: 'দাঁত ও ব্যক্তিগত পরিচ্ছন্নতা: প্রতিদিন দুইবার দাঁত ব্রাশ করা, নিয়মিত গোসল করা এবং নখ ছোট রাখা', msg: 'সুস্থ থাকতে প্রতিদিন সকালে ও রাতে ঘুমানোর আগে দাঁত ব্রাশ করুন, নিয়মিত গোসল করুন এবং নখ ছোট ও পরিষ্কার রাখুন।', icon: 'fa-tooth' },
            { title: 'পানি ও বিদ্যুৎ সাশ্রয়', msg: 'কাজ শেষে পানির কল ও বৈদ্যুতিক সুইচ বন্ধ রাখুন; অপচয় রোধ করে দেশের সম্পদ বাঁচান।', icon: 'fa-faucet-drip' },
            { title: 'সততা ও শ্রদ্ধাবোধ', msg: 'সর্বদা সত্য কথা বলুন, বড়দের শ্রদ্ধা ও ছোটদের স্নেহ করুন; সততাই প্রকৃত সম্মানের ভিত্তি।', icon: 'fa-users' },
            { title: 'গুড টাচ ও ব্যাড টাচ', msg: 'ভালো স্পর্শ ও অনিরাপদ স্পর্শ সম্পর্কে সচেতন থাকুন; কেউ অস্বস্তিকরভাবে স্পর্শ করলে সাথে সাথে বাবা-মা বা শিক্ষককে জানান।', icon: 'fa-shield-heart' }
        ];

        let customAdState = { channelId: '', playingAd: false, adIdx: 0, programSec: 0, adRemainingSec: 0 };
        function getCustomClockAdState(channelId, now = Date.now()) {
            const todayKey = getTodayKeyBD();
            const midnightMs = hmToMs(todayKey, '00:00');
            const elapsedSec = midnightMs !== null ? Math.max(0, Math.floor((now - midnightMs) / 1000)) : 0;
            const cycleSec = 690; // 10 min (600s) program + 1.5 min (90s) ad
            const inCycle = elapsedSec % cycleSec;
            const playingAd = inCycle >= 600;
            const adRemainingSec = playingAd ? (cycleSec - inCycle) : 0;
            const adIdx = Math.floor(elapsedSec / cycleSec) % PUBLIC_AWARENESS_ADS.length;
            return { channelId, playingAd, adIdx, programSec: playingAd ? 0 : inCycle, adRemainingSec };
        }

        function getChannelType(ch) {
            if (!ch) return 'custom';
            if (ch.channelType === 'youtube_live' || ch.channelType === 'm3u8' || ch.channelType === 'custom') {
                return ch.channelType;
            }
            const m = parseMediaUrl(ch.streamUrl);
            if (m && m.type === 'hls') return 'm3u8';
            return 'custom';
        }

        function seededShuffle(arr, seedStr) {
            const copy = [...arr];
            let h = 2166136261;
            for (let i = 0; i < seedStr.length; i++) {
                h ^= seedStr.charCodeAt(i);
                h = Math.imul(h, 16777619);
            }
            for (let i = copy.length - 1; i > 0; i--) {
                h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
                const j = Math.abs(h) % (i + 1);
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        function build24hScheduleItems(ch, todayKey) {
            if (Array.isArray(ch.customSchedule) && ch.customSchedule.length > 0) {
                const shuffled = seededShuffle(ch.customSchedule, todayKey + '_' + ch.id);
                const out = [];
                let totalSec = 0;
                let guard = 0;
                while (totalSec < 86400 && guard < 300) {
                    const base = shuffled[guard % shuffled.length];
                    const dSec = Math.max(60, Number(base.durationSec) || 900);
                    out.push({
                        id: `cs_${ch.id}_${guard}`,
                        description: base.description || `অনুষ্ঠান ${bnNum(guard + 1)}`,
                        subtitle: base.subtitle || '',
                        link: base.link,
                        durationSec: dSec,
                        duration: Math.max(1, Math.round(dSec / 60))
                    });
                    totalSec += dSec;
                    guard++;
                }
                return out;
            }
            const urls = String(ch.streamUrl || '').split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
            const vidItems = [];
            for (const u of urls) {
                const m = parseMediaUrl(u);
                if (m && (m.type === 'youtube' || m.type === 'youtube_playlist')) {
                    vidItems.push({ link: u, durationSec: 900 });
                }
            }
            if (!vidItems.length) return [];
            const shuffled = seededShuffle(vidItems, todayKey + '_' + ch.id);
            const out = [];
            let totalSec = 0;
            let guard = 0;
            while (totalSec < 86400 && guard < 120) {
                const base = shuffled[guard % shuffled.length];
                out.push({
                    id: `cs_${ch.id}_${guard}`,
                    description: `অনুষ্ঠান ${bnNum(guard + 1)}`,
                    subtitle: '',
                    link: base.link,
                    durationSec: base.durationSec,
                    duration: Math.max(1, Math.round(base.durationSec / 60))
                });
                totalSec += base.durationSec;
                guard++;
            }
            return out;
        }

        function getCustomChannelInfo(ch, now = Date.now()) {
            if (!ch || getChannelType(ch) !== 'custom') return { mode: 'none', list: [] };
            const todayKey = getTodayKeyBD();
            const rawItems = build24hScheduleItems(ch, todayKey);
            if (!rawItems.length) return { mode: 'none', list: [] };
            let cursor = hmToMs(todayKey, '00:00');
            if (cursor === null) cursor = tvStartMsFor(todayKey);
            const timeline = rawItems.map(it => {
                const durMs = getTvItemMs(it);
                const sMs = cursor;
                const eMs = sMs + durMs;
                cursor = eMs;
                return { ...it, startMs: sMs, endMs: eMs, durMs };
            });
            let idx = timeline.findIndex(it => now >= it.startMs && now < it.endMs);
            if (idx === -1) idx = 0;
            if (customTvOverride && String(customTvOverride.chId) !== String(ch.id)) customTvOverride = null;
            while (customTvOverride && now >= customTvOverride.until) {
                const nIdx = customTvOverride.idx + 1;
                const nItem = timeline[nIdx];
                if (nItem && now >= nItem.startMs) {
                    customTvOverride = { chId: ch.id, idx: nIdx, startedAt: customTvOverride.until, until: customTvOverride.until + (nItem.durMs || getTvItemMs(nItem)) };
                } else {
                    customTvOverride = null;
                }
            }
            if (customTvOverride && now < customTvOverride.until && timeline[customTvOverride.idx]) {
                const ovItem = timeline[customTvOverride.idx];
                const ovOffset = now - customTvOverride.startedAt;
                return {
                    mode: 'playing',
                    key: todayKey,
                    list: timeline,
                    allEnded: false,
                    idx: customTvOverride.idx,
                    nextIdx: (customTvOverride.idx + 1) % timeline.length,
                    offsetMs: ovOffset,
                    durMs: ovItem.durMs,
                    remainingMs: Math.max(0, ovItem.durMs - ovOffset),
                    override: true
                };
            }
            const cur = timeline[idx];
            const offsetMs = Math.max(0, now - cur.startMs);
            return {
                mode: 'playing',
                key: todayKey,
                list: timeline,
                allEnded: false,
                idx,
                nextIdx: (idx + 1) % timeline.length,
                offsetMs,
                durMs: cur.durMs,
                remainingMs: Math.max(0, cur.durMs - offsetMs),
                override: false
            };
        }

        function playCustomChannelIndex(channelId, idx) {
            const ch = (state.tvChannels || []).find(c => String(c.id) === String(channelId) && !c.hidden);
            if (!ch) return;
            const info = getCustomChannelInfo(ch);
            if (!info.list || !info.list[idx]) return;
            const item = info.list[idx];
            const now = Date.now();
            if (now < item.startMs) {
                showToast(`এই অনুষ্ঠানটি ${formatClockBn(item.startMs)}-এ শুরু হবে।`, true);
                return;
            }
            const dur = item.durMs || getTvItemMs(item);
            state.tvArchive = null;
            tvLivePaused = false;
            tvScreenLocked = false;
            tvFrameKey = '';
            tvHlsKey = '';
            if (tvFrame) { try { tvFrame.src = 'about:blank'; } catch (e) {} }
            customTvOverride = { chId: ch.id, idx, startedAt: now, until: now + dur };
            render();
            setTimeout(() => {
                const wrap = document.getElementById('tvPlayerWrap');
                if (wrap) wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 60);
        }

        function nextCustomTvSource(channelId) {
            const ch = (state.tvChannels || []).find(c => c.id === channelId);
            const sources = ch ? parseCustomTvSources(ch.streamUrl) : [];
            state.customTvSlot = state.customTvSlot || {};
            const prev = state.customTvSlot[channelId] != null ? state.customTvSlot[channelId] : -1;
            state.customTvSlot[channelId] = pickRandomTvSourceIdx(sources.length, prev);
            render();
        }

        function getActiveTvPlayback() {
            const selCh = state.activeChannelModal
                ? ((state.tvChannels || []).find(c => !c.hidden && String(c.id) === String(state.activeChannelModal.id)) || null)
                : null;
            if (selCh) {
                const chType = getChannelType(selCh);
                if (chType === 'custom') {
                    const cInfo = getCustomChannelInfo(selCh);
                    if (cInfo.mode === 'playing' && cInfo.list[cInfo.idx]) {
                        const item = cInfo.list[cInfo.idx];
                        const m = parseMediaUrl(item.link);
                        if (m && (m.type === 'youtube' || m.type === 'youtube_playlist' || m.type === 'hls')) {
                            return {
                                title: selCh.name || 'কাস্টম টিভি',
                                mediaObj: m,
                                isHls: m.type === 'hls',
                                isLive: false,
                                isCustomBoithok: true,
                                key: `cboithok|${selCh.id}|${cInfo.idx}|${m.id || m.playlistId || m.url}|${cInfo.override && customTvOverride ? customTvOverride.startedAt : ''}`,
                                src: m.type === 'hls' ? m.url : tvEmbedSrc(m, cInfo.offsetMs / 1000, false)
                            };
                        }
                    }
                }
                const sources = parseCustomTvSources(selCh.streamUrl);
                if (sources.length > 0) {
                    state.customTvSlot = state.customTvSlot || {};
                    if (state.customTvSlot[selCh.id] == null || state.customTvSlot[selCh.id] >= sources.length) {
                        state.customTvSlot[selCh.id] = pickRandomTvSourceIdx(sources.length);
                    }
                    const slotIdx = state.customTvSlot[selCh.id];
                    const cur = sources[slotIdx] || sources[0];
                    return {
                        title: selCh.name || 'টিভি চ্যানেল',
                        mediaObj: cur.mediaObj,
                        isHls: cur.isHls,
                        isLive: false,
                        totalSources: sources.length,
                        slotIdx,
                        key: `ch|${selCh.id}|${slotIdx}|${cur.key}`,
                        src: cur.src
                    };
                }
                return null;
            }
            if (state.tvArchive) {
                const now = Date.now();
                while (state.tvArchive && now >= state.tvArchive.until) {
                    const nIdx = state.tvArchive.idx + 1;
                    const nItem = state.tvArchive.list[nIdx];
                    if (nItem) {
                        state.tvArchive = {
                            ...state.tvArchive,
                            idx: nIdx,
                            startedAt: state.tvArchive.until,
                            until: state.tvArchive.until + (nItem.durMs || getTvItemMs(nItem))
                        };
                    } else {
                        state.tvArchive = null;
                    }
                }
                if (state.tvArchive) {
                    const item = state.tvArchive.list[state.tvArchive.idx];
                    const m = parseMediaUrl(item.link);
                    if (m && (m.type === 'youtube' || m.type === 'youtube_playlist' || m.type === 'hls')) {
                        const offSec = Math.max(0, (now - state.tvArchive.startedAt) / 1000);
                        return {
                            title: item.description || 'পুরাতন অনুষ্ঠান',
                            mediaObj: m,
                            isHls: m.type === 'hls',
                            isLive: false,
                            key: `arch|${state.tvArchive.dateKey}|${state.tvArchive.idx}|${state.tvArchive.startedAt}`,
                            src: m.type === 'hls' ? m.url : tvEmbedSrc(m, offSec, false)
                        };
                    }
                }
            }
            const info = getTvInfo();
            if (!state.mainTvHidden && info.mode === 'playing') {
                const m = parseMediaUrl(info.list[info.idx].link);
                if (m && (m.type === 'youtube' || m.type === 'youtube_playlist' || m.type === 'hls')) {
                    const isLiveNow = !info.override;
                    return {
                        title: 'বৈঠকখানা',
                        mediaObj: m,
                        isHls: m.type === 'hls',
                        isLive: isLiveNow,
                        key: `main|${info.idx}|${m.id || m.playlistId || m.url}|${info.override ? tvOverride.startedAt : ''}`,
                        src: m.type === 'hls' ? m.url : tvEmbedSrc(m, info.offsetMs / 1000, isLiveNow)
                    };
                }
            }
            return null;
        }

        function syncTvDock() {
            const schedTrack = document.getElementById('tvScheduleTrack');
            const activeSched = schedTrack ? schedTrack.querySelector('[data-tv-active="1"]') : null;
            if (schedTrack && activeSched) {
                const activeKey = activeSched.textContent.trim();
                if (window.__lastTvSchedActiveKey !== activeKey) {
                    window.__lastTvSchedActiveKey = activeKey;
                    const targetLeft = Math.max(0, activeSched.offsetLeft - schedTrack.offsetLeft - 12);
                    schedTrack.scrollTo({ left: targetLeft, behavior: 'smooth' });
                }
            }
            const dock = document.getElementById('tvDock');
            if (!dock) return;
            const onTv = state.currentView === 'television';
            const slot = onTv ? document.getElementById('tvSlot') : null;
            const playback = (slot || tvMini) ? getActiveTvPlayback() : null;
            const floating = !slot && tvMini && !!playback;
            if ((!slot && !floating) || !playback) {
                dock.style.display = 'none';
                syncTvChatBubble(false);
                if (tvFrame && tvFrameKey) { tvFrame.src = 'about:blank'; tvFrameKey = ''; }
                destroyTvHls();
                return;
            }
            const bar = ensureTvMiniBar(dock);
            const titleEl = bar.querySelector('#tvMiniTitle');
            if (titleEl) titleEl.textContent = playback.title;

            if (playback.isHls) {
                if (tvFrame) { tvFrame.style.display = 'none'; if (tvFrameKey) { tvFrame.src = 'about:blank'; tvFrameKey = ''; } }
                if (!tvHlsVideo) {
                    tvHlsVideo = document.createElement('video');
                    tvHlsVideo.autoplay = true;
                    tvHlsVideo.playsInline = true;
                    tvHlsVideo.muted = tvMuted;
                    tvHlsVideo.style.cssText = 'width:100%;height:100%;object-fit:contain;background:#000;display:block;pointer-events:none';
                    dock.appendChild(tvHlsVideo);
                }
                tvHlsVideo.style.display = 'block';
                if (!tvLivePaused && playback.key !== tvHlsKey) {
                    destroyTvHls();
                    tvHlsKey = playback.key;
                    if (window.Hls && Hls.isSupported()) {
                        tvHlsInst = new Hls();
                        tvHlsInst.loadSource(playback.src);
                        tvHlsInst.attachMedia(tvHlsVideo);
                        tvHlsInst.on(Hls.Events.MANIFEST_PARSED, () => { tvHlsVideo.play().catch(() => {}); });
                    } else if (tvHlsVideo.canPlayType('application/vnd.apple.mpegurl')) {
                        tvHlsVideo.src = playback.src;
                        tvHlsVideo.play().catch(() => {});
                    }
                }
            } else {
                destroyTvHls();
                if (tvHlsVideo) tvHlsVideo.style.display = 'none';
                if (!tvFrame) {
                    tvFrame = document.createElement('iframe');
                    tvFrame.title = playback.title;
                    tvFrame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen');
                    tvFrame.setAttribute('allowfullscreen', '');
                    tvFrame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
                    tvFrame.setAttribute('frameborder', '0');
                    tvFrame.style.cssText = 'width:100%;height:100%;border:0;display:block;pointer-events:none';
                    dock.appendChild(tvFrame);
                }
                tvFrame.style.display = 'block';
                if (!tvLivePaused && playback.key !== tvFrameKey) {
                    tvFrameKey = playback.key;
                    tvFrame.src = playback.src;
                }
            }

            const activeEl = playback.isHls ? tvHlsVideo : tvFrame;
            if (activeEl) {
                activeEl.style.pointerEvents = playback.isLive ? 'none' : 'auto';
                if (playback.isHls) tvHlsVideo.controls = !playback.isLive;
            }
            if (floating) {
                if (tvMinimized) {
                    dock.dataset.pos = '';
                    dock.style.position = 'fixed';
                    dock.style.left = '-9999px';
                    dock.style.top = '-9999px';
                    dock.style.width = '1px';
                    dock.style.height = '1px';
                    dock.style.opacity = '0';
                    dock.style.pointerEvents = 'none';
                    dock.style.display = 'block';
                    syncTvChatBubble(true);
                    syncScreenWakeLock();
                    return;
                }
                syncTvChatBubble(false);
                dock.style.opacity = '1';
                dock.style.pointerEvents = 'auto';
                const w = Math.min(260, Math.round(window.innerWidth * 0.62));
                const h = Math.round(w * 9 / 16) + 24;
                if (!tvMiniPos) tvMiniPos = { left: 12, top: window.innerHeight - h - 16 };
                const left = Math.max(0, Math.min(window.innerWidth - w, tvMiniPos.left));
                const top = Math.max(0, Math.min(window.innerHeight - h, tvMiniPos.top));
                dock.dataset.pos = '';
                dock.style.position = 'fixed';
                dock.style.zIndex = '65';
                dock.style.left = Math.round(left) + 'px';
                dock.style.top = Math.round(top) + 'px';
                dock.style.width = w + 'px';
                dock.style.height = h + 'px';
                dock.style.boxShadow = '0 8px 24px rgba(0,0,0,.35)';
                bar.style.display = 'flex';
                if (activeEl) { activeEl.style.height = 'calc(100% - 24px)'; activeEl.style.marginTop = '24px'; }
                dock.style.display = 'block';
                syncScreenWakeLock();
                return;
            }
            syncTvChatBubble(false);
            dock.style.opacity = '1';
            dock.style.pointerEvents = 'auto';
            dock.style.position = 'absolute';
            dock.style.zIndex = '30';
            dock.style.boxShadow = 'none';
            bar.style.display = 'none';
            if (activeEl) { activeEl.style.height = '100%'; activeEl.style.marginTop = '0'; }
            const r = slot.getBoundingClientRect();
            if (!tvMini && !tvLivePaused && (r.bottom <= 20 || r.top >= window.innerHeight - 20)) {
                pauseTvPlayback(false);
            }
            const css = `top:${Math.round(r.top + window.scrollY)}px;left:${Math.round(r.left + window.scrollX)}px;width:${Math.round(r.width)}px;height:${Math.round(r.height)}px;display:block`;
            if (dock.dataset.pos !== css) {
                dock.dataset.pos = css;
                dock.style.top = Math.round(r.top + window.scrollY) + 'px';
                dock.style.left = Math.round(r.left + window.scrollX) + 'px';
                dock.style.width = Math.round(r.width) + 'px';
                dock.style.height = Math.round(r.height) + 'px';
            }
            dock.style.display = 'block';
            syncScreenWakeLock();
        }

        function syncCustomAdOverlayUI() {
            const adOv = document.getElementById('tvCustomAdOverlay');
            if (!adOv) return;
            if (!customAdState.playingAd) {
                adOv.classList.add('hidden');
                return;
            }
            const ad = PUBLIC_AWARENESS_ADS[customAdState.adIdx % PUBLIC_AWARENESS_ADS.length];
            const iconEl = document.getElementById('tvCustomAdIcon');
            const titleEl = document.getElementById('tvCustomAdTitle');
            const msgEl = document.getElementById('tvCustomAdMsg');
            const cdEl = document.getElementById('tvCustomAdCountdown');
            const barEl = document.getElementById('tvCustomAdProgress');
            if (iconEl) iconEl.className = `fa-solid ${ad.icon} text-2xl text-emerald-300`;
            if (titleEl) titleEl.textContent = ad.title;
            if (msgEl) msgEl.textContent = ad.msg;
            if (cdEl) cdEl.textContent = formatCountdownBn(customAdState.adRemainingSec * 1000);
            if (barEl) barEl.style.width = Math.max(0, Math.min(100, (customAdState.adRemainingSec / 90) * 100)) + '%';
            adOv.classList.remove('hidden');
        }

        function tvTick() {
            if (state.currentView !== 'television' || (state.windowTab && state.windowTab !== 'tv')) { if (tvMini) syncTvDock(); return; }
            const selCh = state.activeChannelModal
                ? ((state.tvChannels || []).find(c => !c.hidden && String(c.id) === String(state.activeChannelModal.id)) || null)
                : null;
            if (selCh && getChannelType(selCh) === 'custom') {
                const cInfo = getCustomChannelInfo(selCh);
                if (tvSig(cInfo) !== tvLastSig) { render(); return; }
                if (!tvLivePaused) {
                    const prevPlaying = customAdState.channelId === selCh.id ? customAdState.playingAd : false;
                    customAdState = getCustomClockAdState(selCh.id);
                    if (!prevPlaying && customAdState.playingAd) {
                        if (tvHlsVideo) { try { tvHlsVideo.pause(); } catch (e) {} }
                        if (tvFrame && tvFrame.contentWindow) {
                            try { tvFrame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*'); } catch (e) {}
                        }
                    } else if (prevPlaying && !customAdState.playingAd) {
                        tvFrameKey = '';
                        tvHlsKey = '';
                        syncTvDock();
                    }
                    syncCustomAdOverlayUI();
                }
                const nextOv = document.getElementById('tvNextOverlay');
                if (nextOv) {
                    if (cInfo.mode === 'playing' && !customAdState.playingAd && cInfo.list.length > 1 && cInfo.remainingMs > 0 && cInfo.remainingMs <= 3000) {
                        const nxt = cInfo.list[cInfo.nextIdx];
                        const tEl = document.getElementById('tvNextTitle');
                        const sEl = document.getElementById('tvNextSub');
                        if (tEl) tEl.textContent = nxt.description || 'পরবর্তী অনুষ্ঠান';
                        if (sEl) { sEl.textContent = nxt.subtitle || ''; sEl.style.display = nxt.subtitle ? 'block' : 'none'; }
                        nextOv.classList.remove('hidden');
                    } else {
                        nextOv.classList.add('hidden');
                    }
                }
                if (!customAdState.playingAd) syncTvDock();
                return;
            }
            if (customAdState.playingAd) {
                customAdState.playingAd = false;
                customAdState.channelId = '';
            }
            const info = getTvInfo();
            if (tvSig(info) !== tvLastSig) { render(); return; }
            const cd = document.getElementById('tvCountdown');
            if (cd && info.mode === 'waiting') cd.textContent = formatCountdownBn(info.start - Date.now());
            const nextOv = document.getElementById('tvNextOverlay');
            if (nextOv) {
                if (info.mode === 'playing' && !state.activeChannelModal && info.list.length > 1 && info.remainingMs > 0 && info.remainingMs <= 3000) {
                    const nxt = info.list[info.nextIdx];
                    const tEl = document.getElementById('tvNextTitle');
                    const sEl = document.getElementById('tvNextSub');
                    if (tEl) tEl.textContent = nxt.description || 'পরবর্তী অনুষ্ঠান';
                    if (sEl) {
                        sEl.textContent = nxt.subtitle || '';
                        sEl.style.display = nxt.subtitle ? 'block' : 'none';
                    }
                    nextOv.classList.remove('hidden');
                } else {
                    nextOv.classList.add('hidden');
                }
            }
            syncTvDock();
        }

        async function toggleMainTvHidden() {
            if (!state.currentUser?.isEditor) return;
            const next = !state.mainTvHidden;
            state.mainTvHidden = next;
            if (next && !state.activeChannelModal) state.activeChannelModal = null;
            await db.collection('config').doc('television').set({ mainTvHidden: next, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(() => {});
            tvFrameKey = ''; tvHlsKey = '';
            showToast(next ? 'বৈঠকখানা টিভি লুকানো হয়েছে।' : 'বৈঠকখানা টিভি আবার দেখানো হচ্ছে।');
            render();
        }

        function openOtherChannelModal(channelId) {
            const ch = (state.tvChannels || []).find(c => !c.hidden && String(c.id) === String(channelId));
            if (!ch) return;
            stopAllMediaExcept('tv');
            tvOverride = null;
            customTvOverride = null;
            tvLivePaused = false;
            tvScreenLocked = false;
            tvFrameKey = '';
            tvHlsKey = '';
            state.tvArchive = null;
            state.activeChannelModal = ch;
            render();
            wakeTvControls();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function renderOtherChannelPlayer(ch) {
            const chType = getChannelType(ch);
            if (chType === 'custom') {
                const cInfo = getCustomChannelInfo(ch);
                const curItem = cInfo.mode === 'playing' ? cInfo.list[cInfo.idx] : null;
                const sources = parseCustomTvSources(ch.streamUrl);
                if (curItem || sources.length > 0) {
                    customAdState = getCustomClockAdState(ch.id);
                    const ad = PUBLIC_AWARENESS_ADS[customAdState.adIdx % PUBLIC_AWARENESS_ADS.length];
                    return `
                        <div class="space-y-3">
                            <div id="tvPlayerWrap" class="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-neutral-200 select-none">
                                <div id="tvSlot" class="w-full h-full pointer-events-auto"></div>
                                <div id="tvNextOverlay" class="hidden absolute inset-0 z-40 bg-neutral-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-5 text-center pointer-events-none">
                                    <span class="text-[11px] font-bold uppercase tracking-wider bg-emerald-600 text-white px-3 py-1 rounded-full mb-2.5">পরবর্তী অনুষ্ঠান আসছে</span>
                                    <p id="tvNextTitle" class="text-base sm:text-lg font-bold text-white leading-snug max-w-md"></p>
                                    <p id="tvNextSub" class="text-xs sm:text-sm font-semibold text-emerald-300 mt-1 max-w-md"></p>
                                </div>
                                <div id="tvCustomAdOverlay" class="${customAdState.playingAd ? '' : 'hidden '}absolute inset-0 z-45 bg-gradient-to-br from-emerald-950 via-neutral-950 to-emerald-900 flex flex-col items-center justify-center p-5 text-center text-white">
                                    <span class="text-[10px] font-bold tracking-wider bg-amber-500 text-neutral-950 px-3 py-0.5 rounded-full mb-2.5">জনসচেতনতামূলক বিজ্ঞাপন · ১.৫ মিনিট</span>
                                    <div class="w-12 h-12 rounded-2xl bg-white/10 border border-emerald-400/30 flex items-center justify-center mb-2.5">
                                        <i id="tvCustomAdIcon" class="fa-solid ${ad.icon} text-2xl text-emerald-300"></i>
                                    </div>
                                    <h4 id="tvCustomAdTitle" class="text-sm sm:text-base font-bold text-white leading-snug max-w-md">${esc(ad.title)}</h4>
                                    <p id="tvCustomAdMsg" class="text-xs text-emerald-100 mt-1.5 max-w-md leading-relaxed">${esc(ad.msg)}</p>
                                    <div class="mt-3 w-48 space-y-1">
                                        <div class="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
                                            <div id="tvCustomAdProgress" class="h-full bg-emerald-400 transition-all duration-1000" style="width:${Math.max(0, Math.min(100, (customAdState.adRemainingSec / 90) * 100))}%"></div>
                                        </div>
                                        <p class="text-[11px] text-emerald-200 font-bold tabular-nums">বিরতি শেষ হতে বাকি: <span id="tvCustomAdCountdown">${formatCountdownBn(customAdState.adRemainingSec * 1000)}</span></p>
                                    </div>
                                </div>
                            </div>
                            ${curItem ? `
                                <div class="soft-green-box p-3.5 flex items-start justify-between gap-3">
                                    <div class="min-w-0 space-y-1">
                                        <p class="text-sm font-bold text-neutral-900 leading-snug">${esc(curItem.description || ch.name)}</p>
                                        ${curItem.subtitle ? `<p class="text-xs font-semibold text-emerald-800 leading-snug">${esc(curItem.subtitle)}</p>` : ''}
                                    </div>
                                    <span class="text-xs font-bold bg-white text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full flex-shrink-0 tabular-nums">${formatTvDurationBn(curItem)}</span>
                                </div>
                            ` : ''}
                        </div>`;
                }
            }
            const sources = parseCustomTvSources(ch.streamUrl);
            const hasEmbed = sources.length > 0;
            return `
                <div class="space-y-2.5">
                    ${hasEmbed ? `
                        <div id="tvSlot" class="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-neutral-200"></div>
                    ` : `
                        <div class="aspect-video w-full rounded-2xl bg-neutral-900 text-white flex flex-col items-center justify-center text-center p-4 gap-3">
                            <p class="text-xs">এই চ্যানেলের সরাসরি স্ট্রিম লিংক নিচে দেওয়া হলো:</p>
                            <a href="${safeUrl(ch.streamUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold">
                                <i class="fa-solid fa-external-link"></i> চ্যানেল ওপেন করুন
                            </a>
                        </div>
                    `}
                </div>`;
        }

        function closeOtherChannelModal() {
            tvOverride = null;
            customTvOverride = null;
            tvLivePaused = false;
            tvScreenLocked = false;
            tvFrameKey = '';
            tvHlsKey = '';
            state.activeChannelModal = null;
            render();
        }

        function getSiteFaviconUrl(url) {
            try {
                const host = new URL(url).hostname;
                return 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(host) + '&sz=128';
            } catch (e) {
                return getAutoAvatar();
            }
        }

        function clearFlashcardTimer() {
            if (window.__flashcardTimer) {
                clearTimeout(window.__flashcardTimer);
                window.__flashcardTimer = null;
            }
        }

        const IMAN_AMOL_TOPICS = [
            {
                topic: 'তাওহীদ (আল্লাহর একত্ববাদ)',
                cards: [
                    { front: '১. তাওহীদের মূল অর্থ কী?', back: 'আল্লাহ তাআলাকে তাঁর সত্তা, গুণাবলি ও ইবাদতের ক্ষেত্রে এক ও অদ্বিতীয় হিসেবে বিশ্বাস করা এবং তাঁর সাথে কাউকে শরিক না করা।', ref: 'সূরা আল-ইখলাস: ১-৪' },
                    { front: '২. তাওহীদে রুবুবিয়্যাহ কী?', back: 'মহাবিশ্বের সৃষ্টি, রিজিক, জীবন-মৃত্যু এবং সবকিছুর পরিচালনা ও নিয়ন্ত্রণের একমাত্র মালিক আল্লাহ—এই দৃঢ় বিশ্বাস।', ref: 'সূরা আল-ফাতিহা: ২' },
                    { front: '৩. তাওহীদে উলুহিয়্যাহ কী?', back: 'নামাজ, দোয়া, সিজদা, নযর, কোরবানি ও সাহায্য প্রার্থনাসহ সকল ইবাদত একমাত্র আল্লাহর জন্য নিবেদন করা।', ref: 'সূরা আল-ফাতিহা: ৫' },
                    { front: '৪. আসমা ওয়া সিফাতের তাওহীদ কী?', back: 'কুরআন ও সহিহ হাদিসে বর্ণিত আল্লাহর সুন্দর নাম ও গুণাবলিকে কোনো বিকৃতি বা উপমা ছাড়াই বিশ্বাস করা।', ref: 'সূরা আশ-শূরা: ১১' },
                    { front: '৫. কালেমা তাইয়্যিবার দাবি কী?', back: 'আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই এবং মুহাম্মদ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম তাঁর রাসূল—এই স্বীকৃতি দিয়ে একমাত্র আল্লাহর হুকুম মেনে জীবন গড়া।', ref: 'সহিহ বুখারি: ৬৯৩৭' },
                    { front: '৬. শিরক কেন সবচেয়ে বড় গুনাহ?', back: 'তাওবা ছাড়া আল্লাহ শিরক ক্ষমা করেন না; শিরক মানুষের সকল নেক আমল বিনষ্ট করে দেয় এবং জান্নাত হারাম করে।', ref: 'সূরা আন-নিসাল্লাল্লাহু আলাইহি ওয়া সাল্লাম ৪৮ · মায়িদা: ৭২' },
                    { front: '৭. লোক দেখানো আমল (রিয়া) কী?', back: 'মানুষের প্রশংসা পাওয়ার উদ্দেশ্যে ইবাদত করাকে রিয়া বা ছোট শিরক বলে, যা আমলের সওয়াব নষ্ট করে দেয়।', ref: 'মুসনাদে আহমাদ: ২৩৬৩০' },
                    { front: '৮. তাবিজ-কবচ ও গণকের ওপর ভরসার হুকুম কী?', back: 'ভাগ্য ও ভালো-মন্দের মালিক কেবল আল্লাহ; গণক, জ্যোতিষী বা তাবিজের ওপর ভরসা করা তাওহীদের পরিপন্থী।', ref: 'সুনানে আবু দাউদ: ৩৯০৪' },
                    { front: '৯. বিপদে কার কাছে সাহায্য চাইতে হবে?', back: 'মুমিন কেবল আল্লাহর কাছেই দোয়া ও সাহায্য প্রার্থনা করে; তিনি ছাড়া কারো অদৃশ্য ক্ষমতা নেই।', ref: 'জামে তিরমিজি: ২৫১৬' },
                    { front: '১০. আল্লাহর ভালোবাসা ও ভয়ের সমন্বয়', back: 'তাওহীদবাদী মুমিন একই সাথে আল্লাহর রহমতের আশা রাখে এবং তাঁর শাস্তিকে ভয় করে নেক আমল করে।', ref: 'সূরা আল-আম্বিয়া: ৯০' },
                    { front: '১১. তাওহীদের সাথে মৃত্যু হলে কী পুরস্কার?', back: 'যে ব্যক্তি মনে-প্রাণে "লা ইলাহা ইল্লাল্লাহ" বিশ্বাস করে মারা যাবে, সে অবশ্যই জান্নাতে প্রবেশ করবে।', ref: 'সহিহ মুসলিম: ২৬' }
                ]
            },
            {
                topic: 'নামাজ (সালাত)',
                cards: [
                    { front: '১. ইসলামের দ্বিতীয় রুকন কী?', back: 'দৈনিক পাঁচ ওয়াক্ত ফরজ নামাজ সময়মতো আদায় করা। এটি ইমান ও কুফরের মধ্যে প্রধান পার্থক্যকারী।', ref: 'সহিহ মুসলিম: ৮২' },
                    { front: '২. আল্লাহর কাছে সবচেয়ে প্রিয় আমল কী?', back: 'হাদিসে এসেছে, আল্লাহর কাছে সবচেয়ে প্রিয় আমলগুলোর মধ্যে প্রথম হলো সময়মতো নামাজ আদায় করা।', ref: 'সহিহ বুখারি: ৫২৭' },
                    { front: '৩. জামাতে নামাজ পড়ার সওয়াব কত গুণ?', back: 'একাকী নামাজ পড়ার চেয়ে জামাতে নামাজ পড়লে ২৭ গুণ বেশি সওয়াব পাওয়া যায়।', ref: 'সহিহ বুখারি: ৬৪৫' },
                    { front: '৪. খুশু-খুজু বা একাগ্রতা কী?', back: 'নামাজে দাঁড়িয়ে দুনিয়ার চিন্তা ঝেড়ে আল্লাহর প্রতি পূর্ণ মনোযোগ, বিনয় ও ভয় নিয়ে দাঁড়ানোই নামাজের প্রাণ।', ref: 'সূরা আল-মুমিনূন: ১-২' },
                    { front: '৫. পবিত্রতা ও অজুর গুরুত্ব কী?', back: 'পবিত্রতা ছাড়া কোনো নামাজ কবুল হয় না। উত্তমরূপে অজু করলে অঙ্গপ্রত্যঙ্গের ছোট গুনাহসমূহ ঝরে যায়।', ref: 'সহিহ মুসলিম: ২২৪ · ২৪৪' },
                    { front: '৬. রুকু ও সিজদায় ধীরস্থিরতার বিধান কী?', back: 'তাড়াহুড়ো না করে প্রতিটি রুকনে পিঠ ও অঙ্গপ্রত্যঙ্গ স্থির হওয়া ওয়াজিব; তাড়াহুড়ো করলে নামাজ পূর্ণ হয় না।', ref: 'সহিহ বুখারি: ৭৫৭' },
                    { front: '৭. বান্দা আল্লাহর সবচেয়ে নিকটবর্তী হয় কখন?', back: 'সিজদাবনত অবস্থায়। তাই সিজদায় বেশি বেশি দোয়া করা সুন্নাত।', ref: 'সহিহ মুসলিম: ৪৮২' },
                    { front: '৮. ফজর ও এশার নামাজ জামাতে পড়ার ফজিলত', back: 'এশার নামাজ জামাতে পড়লে অর্ধেক রাত এবং ফজরের নামাজ জামাতে পড়লে সারা রাত ইবাদতের সওয়াব পাওয়া যায়।', ref: 'সহিহ মুসলিম: ৬৫৬' },
                    { front: '৯. পাঁচ ওয়াক্ত নামাজ কীভাবে গুনাহ মোচন করে?', back: 'দরজার সামনে প্রবাহিত নদীতে দিনে পাঁচবার গোসল করলে যেমন ময়লা থাকে না, তেমনি পাঁচ ওয়াক্ত নামাজে গুনাহ মুছে যায়।', ref: 'সহিহ বুখারি: ৫২৮' },
                    { front: '১০. সুন্নাতে মুআক্কাদা ১২ রাকাতের ফজিলত', back: 'দিনে-রাতে ১২ রাকাত সুন্নাত নিয়মিত আদায় করলে আল্লাহ তার জন্য জান্নাতে একটি ঘর নির্মাণ করেন।', ref: 'সহিহ মুসলিম: ৭২৮' },
                    { front: '১১. কিয়ামতে সর্বপ্রথম কিসের হিসাব হবে?', back: 'কিয়ামতের দিন বান্দার সর্বপ্রথম ফরজ নামাজের হিসাব নেওয়া হবে; নামাজ ঠিক থাকলে বাকি আমলও সহজ হবে।', ref: 'জামে তিরমিজি: ৪১৩' }
                ]
            },
            {
                topic: 'রোজা (সিয়াম)',
                cards: [
                    { front: '১. রোজার মূল উদ্দেশ্য কী?', back: 'তাকওয়া বা আল্লাহভীতি অর্জন করা এবং প্রবৃত্তিকে নিয়ন্ত্রণ করে আল্লাহর আনুগত্যে অভ্যস্ত হওয়া।', ref: 'সূরা আল-বাকারা: ১৮৩' },
                    { front: '২. রোজার বিশেষ প্রতিদান কী?', back: 'আল্লাহ বলেন: "রোজা আমারই জন্য এবং আমি নিজেই এর প্রতিদান দেব।" রোজাদারের জন্য রয়েছে অসীম সওয়াব।', ref: 'সহিহ বুখারি: ১৯০৪' },
                    { front: '৩. রাইয়ান দরজা কাদের জন্য নির্ধারিত?', back: 'জান্নাতের "রাইয়ান" নামক বিশেষ দরজা দিয়ে কেবল রোজাদাররাই প্রবেশ করবেন।', ref: 'সহিহ বুখারি: ১৮৯৬' },
                    { front: '৪. ইমান ও সওয়াবের আশায় রোজার ফল কী?', back: 'যে ইমান ও সওয়াবের আশায় রমজানের রোজা রাখবে, তার পূর্বের সকল সগিরা গুনাহ ক্ষমা করে দেওয়া হবে।', ref: 'সহিহ বুখারি: ৩৮' },
                    { front: '৫. রোজা রেখে মিথ্যা ও গীবত করলে কী হয়?', back: 'মিথ্যা কথা ও অন্যায় কাজ না ছাড়লে তার ক্ষুধার্ত ও তৃষ্ণার্ত থাকায় আল্লাহর কোনো প্রয়োজন নেই।', ref: 'সহিহ বুখারি: ১৯০৩' },
                    { front: '৬. সেহরির বরকত ও সময় কী?', back: 'তোমরা সেহরি খাও, কারণ সেহরিতে বরকত রয়েছে। সুবহে সাদিকের কিছু আগে শেষ সময়ে সেহরি খাওয়া সুন্নাত।', ref: 'সহিহ বুখারি: ১৯২৩' },
                    { front: '৭. ইফতারের সুন্নাত আদব কী?', back: 'সূর্যাস্তের সাথে সাথে দেরি না করে খেজুর বা পানি দিয়ে ইফতার করা সুন্নাত এবং ইফতারের সময় দোয়া কবুল হয়।', ref: 'সহিহ বুখারি: ১৯৫৭ · তিরমিজি' },
                    { front: '৮. রোজাদারকে ইফতার করানোর সওয়াব কী?', back: 'যে কোনো রোজাদারকে ইফতার করাবে, সে ওই রোজাদারের সমান সওয়াব পাবে, অথচ রোজাদারের সওয়াব কমবে না।', ref: 'জামে তিরমিজি: ৮০৭' },
                    { front: '৯. লাইলাতুল কদরের মর্যাদা কতটুকু?', back: 'হাজার মাসের চেয়েও উত্তম; এ রাতে ইমানের সাথে ইবাদত করলে পূর্বের গুনাহ ক্ষমা করা হয়।', ref: 'সূরা আল-কদর: ৩ · বুখারি: ১৯০১' },
                    { front: '১০. রোজা কীভাবে ঢাল হিসেবে কাজ করে?', back: 'রোজা হলো জাহান্নামের আগুন ও প্রবৃত্তির তাড়না থেকে রক্ষার ঢালস্বরূপ।', ref: 'সহিহ বুখারি: ১৮৯৪' },
                    { front: '১১. শাওয়ালের ৬ রোজার ফজিলত কী?', back: 'রমজানের রোজার পর শাওয়াল মাসে ৬টি রোজা রাখলে সারা বছর রোজা রাখার সওয়াব পাওয়া যায়।', ref: 'সহিহ মুসলিম: ১১৬৪' }
                ]
            },
            {
                topic: 'হজ ও ওমরাহ',
                cards: [
                    { front: '১. হজ কার ওপর ফরজ?', back: 'শারীরিক ও আর্থিকভাবে সামর্থ্যবান প্রত্যেক প্রাপ্তবয়স্ক মুসলিমের জীবনে একবার হজ করা ফরজ।', ref: 'সূরা আলে ইমরান: ৯৭' },
                    { front: '২. মাবরূর (কবুল) হজের প্রতিদান কী?', back: 'কবুল হজের প্রতিদান একমাত্র জান্নাত এবং হাজী সদ্যোজাত শিশুর মতো নিষ্পাপ হয়ে ফিরে আসেন।', ref: 'সহিহ বুখারি: ১৫২১ · ১৭৭৩' },
                    { front: '৩. হজের ফরজ কাজ কয়টি?', back: 'হজের ফরজ ৩টি: ১. ইহরাম বাঁধা, ২. আরাফাতের ময়দানে অবস্থান (৯ জিলহজ), ৩. তাওয়াফে জিয়ারত করা।', ref: 'সহিহ বুখারি ও ফিকহ' },
                    { front: '৪. আরাফাতের দিনের গুরুত্ব কী?', back: 'নবিজি সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন: "আরাফাহ-ই হলো হজ।" এদিন আল্লাহ সবচেয়ে বেশি বান্দাকে জাহান্নাম থেকে মুক্তি দেন।', ref: 'সহিহ মুসলিম: ১৩৪৮ · তিরমিজি' },
                    { front: '৫. তালবিয়ার অর্থ ও তাৎপর্য কী?', back: '"লাব্বাইক আল্লাহুম্মা লাব্বাইক"—অর্থ: হে আল্লাহ! আমি আপনার দরবারে হাজির; আপনার কোনো শরিক নেই।', ref: 'সহিহ বুখারি: ১৫৪৯' },
                    { front: '৬. সাফা ও মারওয়া সাঈ-র শিক্ষা কী?', back: 'হযরত হাজেরা (আ.)-এর আল্লাহর ওপর অবিচল ভরসা ও চেষ্টার স্মৃতিবাহী ইবাদত হলো সাফা-মারওয়া সাঈ।', ref: 'সূরা আল-বাকারা: ১৫৮' },
                    { front: '৭. হজ ও ওমরাহর অর্থনৈতিক ও আত্মিক উপকার', back: 'হজ ও ওমরাহ পরপর আদায় করলে তা দারিদ্র্য ও গুনাহকে সেভাবে দূর করে, যেভাবে হাপর লোহার মরিচা দূর করে।', ref: 'জামে তিরমিজি: ৮১০' },
                    { front: '৮. হজের সময় কোন কাজগুলো সম্পূর্ণ নিষিদ্ধ?', back: 'অশ্লীল কথা, গুনাহের কাজ এবং ঝগড়া-বিবাদ করা হজের পবিত্রতা নষ্ট করে।', ref: 'সূরা আল-বাকারা: ১৯৭' },
                    { front: '৯. কোরবানি ও মিনার ত্যাগের শিক্ষা কী?', back: 'হযরত ইব্রাহিম (আ.)-এর অনুকরণে আল্লাহর সন্তুষ্টির জন্য প্রিয় বস্তু ও প্রবৃত্তিকে উৎসর্গ করার শিক্ষা দেয়।', ref: 'সূরা আল-হজ: ৩৭' },
                    { front: '১০. রমজানে ওমরাহ করার ফজিলত কী?', back: 'রমজান মাসে একটি ওমরাহ আদায় করা সওয়াবের দিক থেকে হজের (অথবা নবিজির সাথে হজের) সমতুল্য।', ref: 'সহিহ বুখারি: ১৮৬৩' },
                    { front: '১১. হজ থেকে ফিরে জীবনের পরিবর্তন', back: 'কবুল হজের আলামত হলো হজ পরবর্তী জীবনে গুনাহ বর্জন করে নেক আমলে আরও দৃঢ় ও বিনয়ী হওয়া।', ref: 'হিকমাহ ও তাফসির' }
                ]
            },
            {
                topic: 'যাকাত ও সদকা',
                cards: [
                    { front: '১. যাকাত কার ওপর ফরজ?', back: 'স্বাধীন মুসলিমের কাছে নিসাব পরিমাণ (সাড়ে ৭ ভরি সোনা বা সাড়ে ৫২ তোলা রুপা সমমূল্যের) সম্পদ পূর্ণ এক বছর থাকলে যাকাত ফরজ।', ref: 'সুনানে আবু দাউদ: ১৫৭৩' },
                    { front: '২. যাকাতের নির্ধারিত হার কত?', back: 'সোনা, রুপা, নগদ অর্থ ও ব্যবসার মালের ওপর ২.৫% (চল্লিশ ভাগের এক ভাগ) যাকাত আদায় করতে হয়।', ref: 'সহিহ বুখারি: ১৪৫৪' },
                    { front: '৩. যাকাত ব্যয়ের খাত কয়টি?', back: 'কুরআনে নির্ধারিত ৮টি খাত: ফকির, মিসকিন, যাকাত কর্মচারী, নওমুসলিম, দাসমুক্তি, ঋণগ্রস্ত, আল্লাহর পথ ও মুসাফির।', ref: 'সূরা আত-তাওবাহ: ৬০' },
                    { front: '৪. যাকাত আদায় করলে সম্পদের কী উপকার হয়?', back: 'যাকাত সম্পদকে পবিত্র করে, বরকত বাড়িয়ে দেয় এবং অসহায় মানুষের হক আদায় করে সমাজে ভারসাম্য আনে।', ref: 'সূরা আত-তাওবাহ: ১০৩' },
                    { front: '৫. যাকাত না দেওয়ার পরিণতি কী?', back: 'যারা সোনা-রুপা জমা করে রাখে এবং আল্লাহর পথে ব্যয় করে না, তাদের জন্য রয়েছে যন্ত্রণাদায়ক শাস্তির হুঁশিয়ারি।', ref: 'সূরা আত-তাওবাহ: ৩৪-৩৫' },
                    { front: '৬. সদকা কি সম্পদ কমায়?', back: 'কখনোই না; নবিজি সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম কসম করে বলেছেন: "সদকা দ্বারা কখনো সম্পদ কমে না, বরং আল্লাহ সম্মান বাড়িয়ে দেন।"', ref: 'সহিহ মুসলিম: ২৫৮৮' },
                    { front: '৭. গোপন দানের বিশেষ ফজিলত কী?', back: 'ডান হাত কী দান করলো বাম হাত না জানা—এমন গোপন দানকারী কিয়ামতে আরশের ছায়ায় স্থান পাবেন।', ref: 'সহিহ বুখারি: ৬৬০' },
                    { front: '৮. শ্রেষ্ঠ সদকা কোনটি?', back: 'সুস্থ অবস্থায়, দারিদ্র্যের ভয় ও ধনী হওয়ার আশা থাকা সত্ত্বেও এবং নিকটাত্মীয় অভাবী হলে তাদের দান করা শ্রেষ্ঠ সদকা।', ref: 'সহিহ বুখারি: ১৪১৯' },
                    { front: '৯. সদকা কীভাবে বিপদ দূর করে?', back: 'সদকা আল্লাহর ক্রোধ প্রশমিত করে, রোগব্যাধি ও অপমৃত্যু থেকে মানুষকে রক্ষা করে।', ref: 'জামে তিরমিজি: ৬৬৪' },
                    { front: '১০. অর্থ ছাড়া সদকা করার উপায় কী?', back: 'হাসিমুখে কথা বলা, ভালো কাজের পরামর্শ দেওয়া, পথের কষ্টদায়ক বস্তু সরানো এবং সালাম দেওয়াও সদকা।', ref: 'সহিহ মুসলিম: ১০০৯' },
                    { front: '১১. সদকায়ে জারিয়া কী?', back: 'মৃত্যুর পরও যে দানের সওয়াব চলতে থাকে—যেমন মসজিদ, মাদরাসা, পানির ব্যবস্থা বা উপকারী ইলম রেখে যাওয়া।', ref: 'সহিহ মুসলিম: ১৬৩১' }
                ]
            },
            {
                topic: 'জিকির ও কুরআন তিলাওয়াত',
                cards: [
                    { front: '১. আল্লাহর জিকিরের প্রধান উপকার কী?', back: 'একমাত্র আল্লাহর স্মরণ ও জিকিরের মাধ্যমেই মানুষের অস্থির অন্তর প্রকৃত প্রশান্তি লাভ করে।', ref: 'সূরা আর-রাদ: ২৮' },
                    { front: '২. জিকিরকারী ও অমনোযোগী মানুষের উদাহরণ', back: 'যে ব্যক্তি আল্লাহর জিকির করে এবং যে করে না—তাদের উদাহরণ জীবিত ও মৃত ব্যক্তির মতো।', ref: 'সহিহ বুখারি: ৬৪০৭' },
                    { front: '৩. কুরআনের প্রতিটি হরফ তিলাওয়াতে কত নেকি?', back: 'প্রতিটি হরফে ১টি নেকি, আর তা ১০ গুণ বাড়িয়ে দেওয়া হয় (যেমন: আলিফ-লাম-মীম = ৩০ নেকি)।', ref: 'জামে তিরমিজি: ২৯১০' },
                    { front: '৪. মানুষের মধ্যে সর্বোত্তম কারা?', back: 'তোমাদের মধ্যে সেই ব্যক্তিই সর্বোত্তম, যে নিজে পবিত্র কুরআন শেখে এবং অন্যকে শেখায়।', ref: 'সহিহ বুখারি: ৫০২৭' },
                    { front: '৫. কিয়ামতের দিন কুরআনের ভূমিকা কী হবে?', back: 'কুরআন তার পাঠকের জন্য আল্লাহর দরবারে সুপারিশকারী (শাফায়াতকারী) হয়ে উপস্থিত হবে।', ref: 'সহিহ মুসলিম: ৮০৪' },
                    { front: '৬. সুবহানাল্লাহি ওয়া বিহামদিহি-র ফজিলত', back: 'সকালে ও সন্ধ্যায় ১০০ বার পড়লে সমুদ্রের ফেনা সমান গুনাহ থাকলেও আল্লাহ ক্ষমা করে দেন।', ref: 'সহিহ বুখারি: ৬৪০৫' },
                    { front: '৭. জবানে হালকা ও মিজানে ভারী জিকির', back: '"সুবহানাল্লাহি ওয়া বিহামদিহি, সুবহানাল্লাহিল আযীম"—এ দুটি বাক্য জবানে হালকা, কিন্তু মিজানে অত্যন্ত ভারী।', ref: 'সহিহ বুখারি: ৬৪০৬' },
                    { front: '৮. সকাল-সন্ধ্যা ৩ কুল পাঠের উপকারিতা', back: 'সূরা ইখলাস, ফালাক ও নাস ৩ বার করে পড়লে সব ধরনের অনিষ্ট ও ক্ষতি থেকে নিরাপত্তার জন্য যথেষ্ট হয়।', ref: 'সুনানে আবু দাউদ: ৫০৮২' },
                    { front: '৯. ফরজ নামাজের পর আয়াতুল কুরসি', back: 'প্রতি ফরজ নামাজের পর আয়াতুল কুরসি পড়লে মৃত্যু ছাড়া জান্নাতে যাওয়ার পথে আর কোনো বাধা থাকে না।', ref: 'নাসাঈ কুবরা: ৯৯২৮' },
                    { front: '১০. সাইয়্যিদুল ইস্তেগফারের মর্যাদা কী?', back: 'সকালে দৃঢ় বিশ্বাসের সাথে পড়ে সন্ধ্যা পর্যন্ত মারা গেলে এবং সন্ধ্যায় পড়ে সকাল পর্যন্ত মারা গেলে সে জান্নাতি।', ref: 'সহিহ বুখারি: ৬৩০৬' },
                    { front: '১১. তাসবীহে ফাতিমী কী?', back: 'প্রতি ফরজ নামাজের পর সুবহানাল্লাহ ৩৩ বার, আলহামদুলিল্লাহ ৩৩ বার ও আল্লাহু আকবার ৩৪ বার পড়া।', ref: 'সহিহ মুসলিম: ৫৯৭' }
                ]
            },
            {
                topic: 'তাকওয়া ও আল্লাহর ভয়',
                cards: [
                    { front: '১. তাকওয়া কী?', back: 'তাকওয়া হলো অন্তরে আল্লাহর ভয় রেখে তাঁর আদেশ পালন করা এবং নিষিদ্ধ কাজ থেকে বিরত থাকা।', ref: 'সূরা আল-বাকারা: ১৯৭' },
                    { front: '২. আল্লাহর নিকট সবচেয়ে সম্মানিত কে?', back: 'নিশ্চয় তোমাদের মধ্যে আল্লাহর নিকট সেই ব্যক্তিই সবচেয়ে সম্মানিত, যে তোমাদের মধ্যে সবচেয়ে বেশি মুত্তাকি (তাকওয়াবান)।', ref: 'সূরা আল-হুজুরাত: ১৩' },
                    { front: '৩. তাকওয়ার দুনিয়াবি ও আখিরাতের ফল', back: 'যে আল্লাহকে ভয় করে, আল্লাহ তার জন্য সংকট থেকে উত্তরণের পথ বের করে দেন এবং ধারণাতীত উৎস থেকে রিযিক দান করেন।', ref: 'সূরা আত-তালাক: ২-৩' },
                    { front: '৪. একান্ত নির্জনেও আল্লাহকে ভয় করা', back: 'মানুষের চোখের আড়ালে একাকী অবস্থায় আল্লাহকে ভয় করে গুনাহ থেকে বেঁচে থাকা প্রকৃত মুমিনের পরিচয়।', ref: 'সূরা আল-মুলক: ১২' },
                    { front: '৫. খারাপ কাজের পর ভালো কাজ করা', back: 'নবিজি সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন: যেখানেই থাকো আল্লাহকে ভয় করো এবং মন্দ কাজ হয়ে গেলে সাথে সাথে নেক কাজ করো, তাহলে তা মন্দকে মুছে দেবে।', ref: 'জামে আত-তিরমিযী: ১৯৮৭' }
                ]
            },
            {
                topic: 'তাওবা ও ইস্তিগফার',
                cards: [
                    { front: '১. তাওবায়ে নাসূহ বা খাঁটি তাওবা কী?', back: 'গুনাহের জন্য আন্তরিক অনুতপ্ত হওয়া, তৎক্ষণাৎ গুনাহ ছেড়ে দেওয়া এবং ভবিষ্যতে আর না করার দৃঢ় সংকল্প করা।', ref: 'সূরা আত-তাহরীম: ৮' },
                    { front: '২. আল্লাহর রহমত থেকে নিরাশ না হওয়া', back: 'হে আমার বান্দারা, যারা নিজেদের ওপর জুলুম করেছ—তোমরা আল্লাহর রহমত থেকে নিরাশ হয়ো না; নিশ্চয় আল্লাহ সকল গুনাহ ক্ষমা করেন।', ref: 'সূরা আয-যুমার: ৫৩' },
                    { front: '৩. নবিজির দৈনিক ইস্তিগফার', back: 'রাসূলুল্লাহ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম প্রতিদিন ৭০ বারেরও বেশি (অন্য বর্ণনায় ১০০ বার) আল্লাহর কাছে ক্ষমা প্রার্থনা করতেন।', ref: 'সহীহ বুখারী: ৬৩০৭' },
                    { front: '৪. ইস্তিগফারের দুনিয়াবি বরকত', back: 'নিয়মিত ইস্তিগফার করলে আল্লাহ আকাশ থেকে প্রচুর বৃষ্টি বর্ষণ করেন, সম্পদ ও সন্তানে বরকত দেন এবং শক্তির ওপর শক্তি বাড়িয়ে দেন।', ref: 'সূরা নূহ: ১০-১২' },
                    { front: '৫. গুনাহের পর তাওবায় আল্লাহর আনন্দ', back: 'বান্দা যখন আন্তরিকভাবে তাওবা করে আল্লাহর দিকে ফিরে আসে, আল্লাহ তাতে মরুভূমিতে হারানো উট ফিরে পাওয়া ব্যক্তির চেয়েও বেশি খুশি হন।', ref: 'সহীহ মুসলিম: ২৭৪৭' }
                ]
            },
            {
                topic: 'সবর ও শুকরিয়া',
                cards: [
                    { front: '১. মুমিনের প্রতিটি অবস্থাই কল্যাণকর', back: 'সুখে থাকলে মুমিন শুকরিয়া আদায় করে—তাতে তার কল্যাণ হয়; আর বিপদে পড়লে সবর করে—তাতেও তার কল্যাণ হয়।', ref: 'সহীহ মুসলিম: ২৯৯৯' },
                    { front: '২. শুকরিয়া আদায়ে নেয়ামত বৃদ্ধি', back: 'যদি তোমরা কৃতজ্ঞতা প্রকাশ করো, তবে আমি অবশ্যই তোমাদের নেয়ামত আরও বাড়িয়ে দেব; আর অকৃতজ্ঞ হলে আমার শাস্তি অত্যন্ত কঠিন।', ref: 'সূরা ইব্রাহীম: ৭' },
                    { front: '৩. প্রকৃত সবর কোনটি?', back: 'নবিজি সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন: প্রকৃত সবর হলো বিপদের প্রথম আঘাতেই ধৈর্য ধারণ করা।', ref: 'সহীহ বুখারী: ১২৮৩' },
                    { front: '৪. ধৈর্যশীলদের সাথে আল্লাহর সঙ্গ', back: 'নিশ্চয় আল্লাহ ধৈর্যশীলদের সাথে আছেন এবং তাদেরকে বিনা হিসাবে অগণিত প্রতিদান দান করবেন।', ref: 'সূরা আল-বাকারা: ১৫৩ · আয-যুমার: ১০' },
                    { front: '৫. সবরের ক্ষেত্রে করণীয় দৃষ্টিভঙ্গি', back: 'দুনিয়ার বিষয়ে নিজের চেয়ে নিচের অবস্থানের মানুষদের দেখো এবং উপরের অবস্থানের দিকে তাকিয়ো না—এতে আল্লাহর নেয়ামতকে তুচ্ছ মনে হবে না।', ref: 'সহীহ মুসলিম: ২৯৬৩' }
                ]
            },
            {
                topic: 'দরুদ শরীফ ও আখিরাতের প্রস্তুতি',
                cards: [
                    { front: '১. একবার দরুদ পাঠের ফজিলত', back: 'যে ব্যক্তি আমার ওপর একবার দরুদ পড়ে, আল্লাহ তার ওপর দশটি রহমত বর্ষণ করেন, দশটি গুনাহ মাফ করেন এবং দশটি মর্যাদা বৃদ্ধি করেন।', ref: 'সুনানে নাসায়ী: ১২৯৭' },
                    { front: '২. জুমুআর দিনে বেশি দরুদ পাঠ', back: 'জুমুআর দিন ও রাতে বেশি বেশি দরুদ পাঠ করা উত্তম, কারণ তোমাদের দরুদ সরাসরি নবিজির নিকট পেশ করা হয়।', ref: 'সুনানে আবু দাউদ: ১০৪৭' },
                    { front: '৩. দুনিয়াকে পরকালের শস্যক্ষেত মনে করা', back: 'দুনিয়াতে এমনভাবে বসবাস করো, যেন তুমি একজন মুসাফির বা পথচারী; সকাল হলে সন্ধ্যার অপেক্ষা করো না।', ref: 'সহীহ বুখারী: ৬৪১৬' },
                    { front: '৪. মৃত্যুর পরও চলমান আমল (সদকায়ে জারিয়া)', back: 'মানুষ মারা গেলে সব আমল বন্ধ হয়ে যায়, তবে তিনটি ব্যতীত: সদকায়ে জারিয়া, উপকারী ইলম এবং নেক সন্তান যে তার জন্য দোয়া করে।', ref: 'সহীহ মুসলিম: ১৬৩১' },
                    { front: '৫. সবচেয়ে বুদ্ধিমান মানুষ কে?', back: 'বুদ্ধিমান সেই, যে নিজের প্রবৃত্তিকে নিয়ন্ত্রণ করে এবং মৃত্যুর পরবর্তী জীবনের জন্য আমল করে।', ref: 'জামে আত-তিরমিযী: ২৪৫৯' }
                ]
            }
        ];

        const MUAMALAT_TOPICS = [
            {
                topic: 'পিতা-মাতার সেবা ও আনুগত্য',
                cards: [
                    { front: '১. আল্লাহর ইবাদতের পর সবচেয়ে বড় নির্দেশ কী?', back: 'পিতামাতার প্রতি সদ্ব্যবহার ও সেবা করা। তাঁদের সামনে বিরক্ত হয়ে "উফ" শব্দটিও বলা নিষিদ্ধ।', ref: 'সূরা বনি ইসরাইল: ২৩' },
                    { front: '২. মায়ের মর্যাদা পিতার তুলনায় কতটুকু?', back: 'এক সাহাবি খেদমতের অধিকার জানতে চাইলে রাসূলুল্লাহ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম পরপর তিনবার মায়ের কথা এবং চতুর্থবার পিতার কথা বলেন।', ref: 'সহিহ বুখারি: ৫৯৭১' },
                    { front: '৩. পিতামাতার সন্তুষ্টি কিসের সাথে যুক্ত?', back: 'পিতামাতার সন্তুষ্টিতে আল্লাহর সন্তুষ্টি এবং পিতামাতার অসন্তুষ্টিতে আল্লাহর অসন্তুষ্টি নিহিত।', ref: 'জামে তিরমিজি: ১৮৯৯' },
                    { front: '৪. পিতামাতার জন্য নিয়মিত কোন দোয়া পড়বে?', back: '"রাব্বির হামহুমা কামা রাব্বায়ানি সাগীরা"—হে আমার রব! তাঁদের প্রতি দয়া করুন, যেমন শৈশবে তাঁরা আমাকে লালন-পালন করেছেন।', ref: 'সূরা বনি ইসরাইল: ২৪' },
                    { front: '৫. বার্ধক্যে পিতামাতার সাথে আচরণ কেমন হবে?', back: 'তাঁদের বার্ধক্য এলে ধমক না দিয়ে নম্র, সম্মানজনক ও মমতাময় কথা বলতে হবে এবং বিনয়ের ডানা বিছিয়ে দিতে হবে।', ref: 'সূরা বনি ইসরাইল: ২৩-২৪' },
                    { front: '৬. পিতামাতা বেঁচে থাকতে জান্নাত হারানোর হুঁশিয়ারি', back: 'যে ব্যক্তি পিতামাতা বা তাঁদের একজনকে বৃদ্ধাবস্থায় পেল, অথচ তাঁদের সেবা করে জান্নাত অর্জন করতে পারল না—সে হতভাগা।', ref: 'সহিহ মুসলিম: ২৫৫১' },
                    { front: '৭. পিতামাতার প্রতি নেক নজরের সওয়াব কী?', back: 'সন্তান যখন মমতা ও শ্রদ্ধার সাথে পিতামাতার দিকে তাকায়, আল্লাহ প্রতিটি দৃষ্টির বিনিময়ে একটি কবুল হজের সওয়াব দেন।', ref: 'শুআবুল ইমান (বায়হাকি)' },
                    { front: '৮. অমুসলিম পিতামাতার সাথেও আচরণ কেমন হবে?', back: 'শিরক-কুফর ছাড়া দুনিয়ার সকল বৈধ বিষয়ে অমুসলিম পিতামাতার সাথেও সদাচরণ ও সেবা অব্যাহত রাখতে হবে।', ref: 'সূরা লুকমান: ১৫' },
                    { front: '৯. পিতামাতার অবাধ্যতার পরিণতি কী?', back: 'আল্লাহর সাথে শিরক করার পরই সবচেয়ে বড় কবিরা গুনাহ হলো পিতামাতার অবাধ্যতা ও তাঁদের কষ্ট দেওয়া।', ref: 'সহিহ বুখারি: ২৬৫৪' },
                    { front: '১০. অন্যের পিতামাতাকে গালি দেওয়ার হুকুম কী?', back: 'কবিরা গুনাহ; কারণ অন্যের পিতামাতাকে গালি দিলে সে-ও ফিরে নিজের পিতামাতাকে গালি দেবে।', ref: 'সহিহ বুখারি: ৫৯৭৩' },
                    { front: '১১. পিতামাতার ইন্তেকালের পর কী করণীয়?', back: 'তাঁদের জন্য দোয়া-ইস্তেগফার ও সদকায়ে জারিয়া করা, তাঁদের ঋণ ও ওয়াদা পূরণ করা এবং তাঁদের বন্ধুদের সম্মান করা।', ref: 'সুনানে আবু দাউদ: ৫১৪২' }
                ]
            },
            {
                topic: 'স্বামী-স্ত্রীর পারস্পরিক হক ও ভালোবাসা',
                cards: [
                    { front: '১. স্বামী-স্ত্রীর সম্পর্কের মূল ভিত্তি কী?', back: 'আল্লাহ স্বামী-স্ত্রীর মাঝে ভালোবাসা (মাওয়াদ্দাহ) ও দয়া-মায়া (রহমত) সৃষ্টি করেছেন যেন তারা পরস্পরের কাছে প্রশান্তি পায়।', ref: 'সূরা আর-রূম: ২১' },
                    { front: '২. রাসূলুল্লাহ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম-এর চোখে সর্বোত্তম পুরুষ কে?', back: 'তোমাদের মধ্যে সেই ব্যক্তিই সর্বোত্তম, যে তার স্ত্রীর কাছে উত্তম আচরণের অধিকারী।', ref: 'জামে তিরমিজি: ১১৬২' },
                    { front: '৩. স্ত্রীর প্রতি স্বামীর প্রধান দায়িত্ব কী?', back: 'নিজের সামর্থ্য অনুযায়ী স্ত্রীর ভরণপোষণ, বাসস্থান ও নিরাপত্তা দেওয়া এবং তার সাথে কোমল ও সদয় আচরণ করা।', ref: 'সূরা আন-নিসাল্লাল্লাহু আলাইহি ওয়া সাল্লাম ১৯ · আবু দাউদ: ২১৪২' },
                    { front: '৪. ঘরের কাজে স্বামী-স্ত্রীর সহযোগিতা', back: 'রাসূলুল্লাহ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম নিজ হাতে ঘরের কাজ করতেন এবং পরিবারের সেবা করতেন; এতে ভালোবাসা ও বরকত বাড়ে।', ref: 'সহিহ বুখারি: ৬৭৬' },
                    { front: '৫. স্বামীর প্রতি স্ত্রীর হক ও সম্মান কী?', back: 'স্বামীর বৈধ নির্দেশ মান্য করা, তার অনুপস্থিতিতে নিজের ইজ্জত ও স্বামীর সম্পদ রক্ষা করা এবং কৃতজ্ঞ থাকা।', ref: 'সুনানে নাসাঈ: ৩২৩১' },
                    { front: '৬. একে অপরের দোষ উপেক্ষা ও ধৈর্য', back: 'কারো একটি অভ্যাস অপছন্দনীয় হলে তার অন্য ভালো গুণগুলোর দিকে তাকিয়ে ধৈর্য ও ভালোবাসা বজায় রাখা উচিত।', ref: 'সহিহ মুসলিম: ১৪৬৯' },
                    { front: '৭. পরস্পরের গোপনীয়তা রক্ষা করা', back: 'দাম্পত্য জীবনের একান্ত গোপন কথা অন্য কারো কাছে প্রকাশ করা কঠোর হারাম ও বিশ্বাসের খিয়ানত।', ref: 'সহিহ মুসলিম: ১৪৩৭' },
                    { front: '৮. পরিবারে ব্যয়ের সওয়াব কতটুকু?', back: 'আল্লাহর সন্তুষ্টির আশায় স্বামী তার পরিবারের জন্য যা ব্যয় করে—এমনকি স্ত্রীর মুখে তুলে দেওয়া এক লোকমা খাবারও—সদকা।', ref: 'সহিহ বুখারি: ৫৬' },
                    { front: '৯. মনমালিন্য হলে দ্রুত মীমাংসা করা', back: 'রাগারাগি বা অভিমান দীর্ঘায়িত না করে ভালোবাসা ও প্রজ্ঞার সাথে দ্রুত সমঝোতায় আসা সুখী দাম্পত্যের চাবিকাঠি।', ref: 'সূরা আন-নিসাল্লাল্লাহু আলাইহি ওয়া সাল্লাম ১২৮' },
                    { front: '১০. দ্বীনদারি ও ইবাদতে পরস্পরকে সাহায্য', back: 'তাহাজ্জুদ, ফজর ও নেক আমলে স্বামী-স্ত্রী একে অপরকে জাগিয়ে দেওয়া আল্লাহর রহমত লাভের মাধ্যম।', ref: 'সুনানে আবু দাউদ: ১৩০৮' },
                    { front: '১১. দুনিয়া ও জান্নাতে একসাথে থাকার দোয়া', back: 'পবিত্র জীবনযাপন ও পরস্পরের প্রতি বিশ্বস্ত থাকলে আল্লাহ নেককার স্বামী-স্ত্রীকে জান্নাতেও একত্র করবেন।', ref: 'সূরা আল-ফুরকান: ৭৪' }
                ]
            },
            {
                topic: 'হালাল উপার্জন ও আমানতদারিতা',
                cards: [
                    { front: '১. ইবাদত ও দোয়া কবুলের প্রধান শর্ত কী?', back: 'হালাল খাদ্য ও হালাল উপার্জন। হারাম উপার্জনকারীর দোয়া ও দান আল্লাহ কবুল করেন না।', ref: 'সহিহ মুসলিম: ১০১৫' },
                    { front: '২. সত্যবাদী ও আমানতদার ব্যবসায়ীর মর্যাদা', back: 'সত্যবাদী ও বিশ্বস্ত ব্যবসায়ী কিয়ামতের দিন নবিগণ, সিদ্দিকগণ ও শহিদদের সাথে থাকবেন।', ref: 'জামে তিরমিজি: ১২০৯' },
                    { front: '৩. ওজনে ও পরিমাপে কম দেওয়ার শাস্তি কী?', back: 'ওজনে ও পরিমাপে কম দানকারীদের জন্য কুরআনে কঠোর ধ্বংস (ওয়াইল)-এর হুঁশিয়ারি দেওয়া হয়েছে।', ref: 'সূরা আল-মুতাফফিফীন: ১-৩' },
                    { front: '৪. সুদ (রিবা) ও ঘুষ থেকে বেঁচে থাকা', back: 'সুদ দেওয়া, নেওয়া, লেখা ও সাক্ষী থাকা সবার ওপর অভিশাপ। ঘুষ ও প্রতারণার উপার্জন সম্পূর্ণ হারাম।', ref: 'সহিহ মুসলিম: ১৫৯৮' },
                    { front: '৫. আমানত রক্ষা না করার পরিণতি কী?', back: 'আমানতের খিয়ানত করা ও ওয়াদা ভঙ্গ করা মুনাফিকের আলামত; যার আমানতদারিতা নেই তার ইমান পূর্ণ নয়।', ref: 'সহিহ বুখারি: ৩৩' },
                    { front: '৬. শ্রমিক ও কর্মচারীর পারিশ্রমিক কখন দেবে?', back: 'শ্রমিকের গায়ের ঘাম শুকানোর আগেই তার প্রাপ্য মজুরি পরিশোধ করে দেওয়া ইসলামের নির্দেশ।', ref: 'সুনানে ইবনে মাজাহ: ২৪৪৩' },
                    { front: '৭. দায়িত্ব ও চাকরিতে ফাঁকি দেওয়ার বিধান', back: 'কর্মস্থলে নির্ধারিত সময় ও দায়িত্ব যথাযথভাবে পালন করা আমানত; কাজে ফাঁকি দেওয়া খিয়ানত।', ref: 'সূরা আন-নিসাল্লাল্লাহু আলাইহি ওয়া সাল্লাম ৫৮' },
                    { front: '৮. ভেজাল ও প্রতারণামুক্ত ব্যবসা', back: 'নবিজি সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন: "যে প্রতারণা করে, সে আমার উম্মতের অন্তর্ভুক্ত নয়।" পণ্যের ত্রুটি গোপন করা হারাম।', ref: 'সহিহ মুসলিম: ১০২' },
                    { front: '৯. ঋণ পরিশোধে সদিচ্ছা ও গুরুত্ব', back: 'সামর্থ্য থাকা সত্ত্বেও ঋণ পরিশোধে গড়িমসি করা জুলুম। সদিচ্ছা নিয়ে ঋণ নিলে আল্লাহ পরিশোধ সহজ করেন।', ref: 'সহিহ বুখারি: ২৩৮৭' },
                    { front: '১০. নিজ হাতে উপার্জনের মর্যাদা কী?', back: 'নিজ হাতের পরিশ্রমে উপার্জিত খাদ্যের চেয়ে উত্তম খাদ্য আর কিছু নেই; নবি দাউদ (আ.) নিজ হাতে উপার্জন করতেন।', ref: 'সহিহ বুখারি: ২০৭২' },
                    { front: '১১. অপচয় ও কৃপণতা থেকে বিরত থাকা', back: 'মুমিন খরচের ক্ষেত্রে অপচয়ও করে না, আবার কৃপণতাও করে না; বরং মধ্যমপন্থা অবলম্বন করে।', ref: 'সূরা আল-ফুরকান: ৬৭' }
                ]
            },
            {
                topic: 'প্রতিবেশী, আত্মীয় ও সামাজিক আখলাক',
                cards: [
                    { front: '১. প্রতিবেশীর প্রতি দায়িত্ব কতটুকু?', back: 'যার অনিষ্ট ও কষ্ট দেওয়া থেকে তার প্রতিবেশী নিরাপদ নয়, সে প্রকৃত মুমিন নয় এবং জান্নাতে যাবে না।', ref: 'সহিহ বুখারি: ৬০১৬ · মুসলিম: ৪৬' },
                    { front: '২. অভাবী প্রতিবেশীর খোঁজ নেওয়া', back: 'প্রতিবেশী ক্ষুধার্ত অবস্থায় রাত কাটালে আর সে নিজে পেট ভরে খেলে সে প্রকৃত মুমিন হতে পারে না।', ref: 'মুসনাদে আহমাদ / বায়হাকি' },
                    { front: '৩. আত্মীয়তার সম্পর্ক বজায় রাখার ফল কী?', back: 'যে চায় তার রিজিক বৃদ্ধি পাক ও আয়ু দীর্ঘ হোক, সে যেন আত্মীয়তার সম্পর্ক বজায় রাখে।', ref: 'সহিহ বুখারি: ৫৯৮৬' },
                    { front: '৪. আত্মীয়তা ছিন্ন করার পরিণতি কী?', back: 'আত্মীয়তার সম্পর্ক ছিন্নকারী জান্নাতে প্রবেশ করবে না; সম্পর্ক ছিন্নকারীর সাথেও সম্পর্ক জোড়া দেওয়া উত্তম।', ref: 'সহিহ বুখারি: ৫৯৮৪ · ৫৯৯১' },
                    { front: '৫. মেহমানের সম্মান ও আতিথেয়তা', back: 'যে আল্লাহ ও আখিরাতের প্রতি ইমান রাখে, সে যেন তার মেহমানের যথাযথ সম্মান ও আতিথেয়তা করে।', ref: 'সহিহ বুখারি: ৬০১৮' },
                    { front: '৬. সালামের প্রসার ও হাসিমুখ', back: 'পরিচিত-অপরিচিত সকলকে সালাম দেওয়া এবং ভাইয়ের সাথে হাসিমুখে সাক্ষাৎ করা ভালোবাসা ও সদকার মাধ্যম।', ref: 'সহিহ বুখারি: ১২ · তিরমিজি: ১৯৫৬' },
                    { front: '৭. প্রকৃত মুসলিমের সংজ্ঞা কী?', back: 'প্রকৃত মুসলিম সেই, যার জবান ও হাতের অনিষ্ট থেকে অন্য সকল মুসলিম নিরাপদ থাকে।', ref: 'সহিহ বুখারি: ১০' },
                    { front: '৮. গীবত ও পরনিন্দা বর্জন করা', back: 'কারো অনুপস্থিতিতে তার দোষ চর্চা করা মৃত ভাইয়ের গোশত ভক্ষণের সমতুল্য কবিরা গুনাহ।', ref: 'সূরা আল-হুজুরাত: ১২' },
                    { front: '৯. মানুষের দোষ গোপন রাখা', back: 'যে দুনিয়ায় অন্যের দোষ গোপন রাখবে, কিয়ামতের দিন আল্লাহ তাআলাও তার দোষ গোপন রাখবেন।', ref: 'সহিহ মুসলিম: ২৬৯৯' },
                    { front: '১০. রাগ নিয়ন্ত্রণ ও ক্ষমাশীলতা', back: 'প্রকৃত শক্তিশালী সে-ই, যে রাগের মুহূর্তে নিজেকে নিয়ন্ত্রণ করতে পারে এবং মানুষকে ক্ষমা করে দেয়।', ref: 'সহিহ বুখারি: ৬১১৪' },
                    { front: '১১. মানুষের কল্যাণে এগিয়ে আসা', back: 'মানুষের মধ্যে আল্লাহর কাছে সেই ব্যক্তিই সবচেয়ে প্রিয়, যে মানুষের জন্য সবচেয়ে বেশি উপকারী।', ref: 'মুজামুল আওসাত: ৫৭৮৭' }
                ]
            },
            {
                topic: 'প্রতিবেশীর হক ও সদ্ব্যবহার',
                cards: [
                    { front: '১. প্রতিবেশীর মর্যাদা কতটুকু?', back: 'জিবরীল (আ.) আমাকে প্রতিবেশীর ব্যাপারে এত বেশি তাগিদ দিয়েছেন যে, আমি ভেবেছিলাম হয়তো প্রতিবেশীকে উত্তরাধিকারী বানিয়ে দেওয়া হবে।', ref: 'সহীহ বুখারী: ৬০১৪' },
                    { front: '২. প্রতিবেশীকে কষ্ট দেওয়া মুমিনের কাজ নয়', back: 'আল্লাহর কসম, সে মুমিন নয়—যার অনিষ্ট থেকে তার প্রতিবেশী নিরাপদ নয়।', ref: 'সহীহ বুখারী: ৬০১৬' },
                    { front: '৩. ভালো রান্না করলে প্রতিবেশীকে ভাগ দেওয়া', back: 'তুমি যখন তরকারি রান্না করবে, তখন তাতে ঝোল একটু বাড়িয়ে দিও এবং তোমার প্রতিবেশীর খোঁজ নিও।', ref: 'সহীহ মুসলিম: ২৬২৫' },
                    { front: '৪. অমুসলিম প্রতিবেশীর হক', back: 'ইসলামের দৃষ্টিতে প্রতিবেশী মুসলিম হোক বা অমুসলিম—সকলের প্রতি সদ্ব্যবহার ও সাহায্য করা জরুরি।', ref: 'সূরা আন-নিসা: ৩৬' },
                    { front: '৫. প্রতিবেশীর সাথে সুসম্পর্কের পুরস্কার', back: 'যার প্রতিবেশী তার আচরণে সন্তুষ্ট থাকে, আল্লাহ তাআলাও তার ওপর সন্তুষ্ট থাকেন।', ref: 'মুসনাদে আহমদ' }
                ]
            },
            {
                topic: 'আমানতদারিতা ও ওয়াদা রক্ষা',
                cards: [
                    { front: '১. আমানত যথাযথভাবে ফিরিয়ে দেওয়া', back: 'নিশ্চয় আল্লাহ তোমাদেরকে নির্দেশ দিচ্ছেন যে, তোমরা আমানতসমূহ তার প্রাপকের নিকট পৌঁছে দাও।', ref: 'সূরা আন-নিসা: ৫৮' },
                    { front: '২. আমানত ও ইমানের সম্পর্ক', back: 'নবিজি সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন: যার মধ্যে আমানতদারিতা নেই, তার প্রকৃত ইমান নেই; আর যে ওয়াদা রক্ষা করে না, তার দ্বীন নেই।', ref: 'মুসনাদে আহমদ: ১২৩৮৩' },
                    { front: '৩. মুনাফিকের তিনটি আলামত', back: 'মুনাফিকের আলামত তিনটি: কথা বললে মিথ্যা বলে, ওয়াদা করলে ভঙ্গ করে এবং আমানত রাখলে খেয়ানত করে।', ref: 'সহীহ বুখারী: ৩৩' },
                    { front: '৪. ওয়াদা সম্পর্কে জিজ্ঞাসিত হওয়া', back: 'তোমরা ওয়াদা পূরণ করো; নিশ্চয় কিয়ামতের দিন ওয়াদা সম্পর্কে জিজ্ঞাসা করা হবে।', ref: 'সূরা বনী ইসরাঈল: ৩৪' },
                    { front: '৫. কর্মস্থলে দায়িত্ব পালনও আমানত', back: 'প্রতিটি মানুষ তার দায়িত্বের ব্যাপারে জিজ্ঞাসিত হবে; নির্ধারিত সময়ে কাজ যথাযথভাবে সম্পন্ন করা আমানতদারিতার অংশ।', ref: 'সহীহ বুখারী: ৮৯৩' }
                ]
            },
            {
                topic: 'জবান হেফাজত ও সত্যবাদিতা',
                cards: [
                    { front: '১. ভালো কথা বলা অথবা চুপ থাকা', back: 'যে ব্যক্তি আল্লাহ ও আখিরাতের প্রতি ইমান রাখে, সে যেন ভালো কথা বলে, নতুবা চুপ থাকে।', ref: 'সহীহ বুখারী: ৬০১৮' },
                    { front: '২. সত্যবাদিতার পরিণতি জান্নাত', back: 'নিশ্চয় সত্যবাদিতা পুণ্যের পথ দেখায়, আর পুণ্য জান্নাতের পথ দেখায়। মানুষ সত্য বলতে বলতে আল্লাহর কাছে সিদ্দীক হিসেবে লিখিত হয়।', ref: 'সহীহ বুখারী: ৬০৯৪' },
                    { front: '৩. জবান ও লজ্জাস্থানের জামানত', back: 'যে ব্যক্তি আমাকে তার দুই চোয়ালের মধ্যবর্তী বস্তু (জবান) ও দুই পায়ের মধ্যবর্তী বস্তুর (লজ্জাস্থান) হেফাজতের নিশ্চয়তা দেবে, আমি তার জান্নাতের জামিন হব।', ref: 'সহীহ বুখারী: ৬৪৭৪' },
                    { front: '৪. শোনা কথা যাচাই ছাড়া না বলা', back: 'একজন মানুষের মিথ্যাবাদী হওয়ার জন্য এতটুকুই যথেষ্ট যে, সে যা শোনে তা-ই যাচাই না করে বলে বেড়ায়।', ref: 'সহীহ মুসলিম: ৫' },
                    { front: '৫. নম্র ও সুন্দর ভাষায় কথা বলা', back: 'মানুষের সাথে উত্তম ও কোমল ভাষায় কথা বলো; মিষ্টি কথা বলাও একটি সদকা।', ref: 'সূরা আল-বাকারা: ৮৩ · সহীহ বুখারী: ২৯৮৯' }
                ]
            },
            {
                topic: 'হিংসা-বিদ্বেষ ও অহংকার বর্জন',
                cards: [
                    { front: '১. হিংসা নেক আমল ধ্বংস করে', back: 'তোমরা হিংসা থেকে বেঁচে থাকো; কেননা আগুন যেমন কাঠকে জ্বালিয়ে ভস্ম করে, হিংসা তেমনি নেক আমলকে ধ্বংস করে দেয়।', ref: 'সুনানে আবু দাউদ: ৪৯০৩' },
                    { front: '২. অহংকারীর জান্নাতে প্রবেশ নিষেধ', back: 'যার অন্তরে অণু পরিমাণও অহংকার থাকবে, সে জান্নাতে প্রবেশ করবে না।', ref: 'সহীহ মুসলিম: ৯১' },
                    { front: '৩. অহংকার কী?', back: 'নবিজি সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম বলেছেন: অহংকার হলো সত্যকে প্রত্যাখ্যান করা এবং মানুষকে তুচ্ছ জ্ঞান করা।', ref: 'সহীহ মুসলিম: ৯১' },
                    { front: '৪. নম্রতায় মর্যাদা বৃদ্ধি পায়', back: 'যে ব্যক্তি আল্লাহর সন্তুষ্টির জন্য বিনয়ী হয়, আল্লাহ তাআলা তার মর্যাদা অনেক বাড়িয়ে দেন।', ref: 'সহীহ মুসলিম: ২৫৮৮' },
                    { front: '৫. মুসলমানদের পরস্পরের সম্পর্ক', back: 'তোমরা পরস্পর বিদ্বেষ পোষণ করো না, হিংসা করো না, সম্পর্ক ছিন্ন করো না; বরং আল্লাহর বান্দা হিসেবে ভাই-ভাই হয়ে যাও।', ref: 'সহীহ বুখারী: ৬০৬৫' }
                ]
            }
        ];

        const NAMAJ_MEANING_CARDS = {
            topic: 'অর্থপূর্ণ নামাজ',
            cards: [
                { front: '১. নিয়ত ও তাকবীরে তাহরীমা\nاللَّهُ أَكْبَرُ', back: 'অর্থ: আল্লাহ সর্বশ্রেষ্ঠ।\n(মনে মনে নামাজের নিয়ত করে দুই হাত কান পর্যন্ত তুলে তাকবীরে তাহরীমা বলে নাভির নিচে বা বুকে হাত বাঁধতে হয়।)', ref: 'নামাজের শুরু (ফরজ)' },
                { front: '২. ছানা\nسُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ', back: 'অর্থ: হে আল্লাহ! তুমি পবিত্র, সকল প্রশংসা তোমারই। তোমার নাম মঙ্গলময়। তোমার মহিমা অতীব উচ্চ। তুমি ব্যতীত অন্য কোনো উপাস্য নাই।', ref: 'নাজাত — নামাজের দোয়া' },
                { front: '৩. তাআউয ও তাসমিয়া\nأَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝', back: 'অর্থ: বিতাড়িত শয়তান থেকে আল্লাহর আশ্রয় চাই। পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি।', ref: 'সূরা ফাতিহার পূর্বে', audioAyahs: [1] },
                { front: '৪. সূরা আল-ফাতিহা (১-৭)\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ۝ آمِين', back: 'অর্থ: পরম করুণাময় অসীম দয়ালু আল্লাহর নামে। সকল প্রশংসা জগতসমূহের প্রতিপালক আল্লাহর জন্য। যিনি পরম করুণাময় ও দয়ালু। বিচার দিনের মালিক। আমরা কেবল আপনারই ইবাদত করি ও আপনারই সাহায্য চাই। আমাদের সরল পথ দেখান—তাদের পথ, যাদের আপনি নিয়ামত দিয়েছেন; তাদের পথ নয়, যারা অভিশপ্ত ও পথভ্রষ্ট। (আমীন)', ref: 'সূরা আল-ফাতিহা: ১-৭', audioAyahs: [1, 2, 3, 4, 5, 6, 7], aminAfter: true },
                { front: '৫. ছোট সূরা (১): সূরা আল-কাওসার\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ ۝', back: 'অর্থ: পরম করুণাময় অসীম দয়ালু আল্লাহর নামে। নিশ্চয় আমি আপনাকে কাওসার (অফুরন্ত কল্যাণ ও জান্নাতের ঝরনা) দান করেছি। অতএব আপনার প্রতিপালকের উদ্দেশ্যে নামাজ পড়ুন এবং কোরবানি করুন। নিশ্চয় আপনার প্রতি বিদ্বেষপোষণকারীই নির্বংশ।', ref: 'সূরা আল-কাওসার: ১-৩', audioAyahs: [1, 6205, 6206, 6207] },
                { front: '৬. ছোট সূরা (২): সূরা আল-ইখলাস\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ۝', back: 'অর্থ: পরম করুণাময় অসীম দয়ালু আল্লাহর নামে। বলুন, তিনি আল্লাহ, এক ও অদ্বিতীয়। আল্লাহ অমুখাপেক্ষী। তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি। আর তাঁর সমতুল্য কেউ নেই।', ref: 'সূরা আল-ইখলাস: ১-৪', audioAyahs: [1, 6222, 6223, 6224, 6225] },
                { front: '৭. ছোট সূরা (৩): সূরা আল-ফালাক\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝', back: 'অর্থ: পরম করুণাময় অসীম দয়ালু আল্লাহর নামে। বলুন, আমি আশ্রয় চাই ভোরের রবের কাছে—তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে, অন্ধকার রাতের অনিষ্ট থেকে যখন তা গভীর হয়, গিঁটে ফুঁ দানকারী জাদুকরদের অনিষ্ট থেকে এবং হিংসুকের অনিষ্ট থেকে যখন সে হিংসা করে।', ref: 'সূরা আল-ফালাক: ১-৫', audioAyahs: [1, 6226, 6227, 6228, 6229, 6230] },
                { front: '৮. ছোট সূরা (৪): সূরা আন-নাস\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ ۝', back: 'অর্থ: পরম করুণাময় অসীম দয়ালু আল্লাহর নামে। বলুন, আমি মানুষের রব, মানুষের অধিপতি ও মানুষের উপাস্যের কাছে আশ্রয় চাই—আত্মগোপনকারী কুমন্ত্রণাদাতার অনিষ্ট থেকে, যে মানুষের অন্তরে কুমন্ত্রণা দেয়—জিন ও মানুষের মধ্য থেকে।', ref: 'সূরা আন-নাস: ১-৬', audioAyahs: [1, 6231, 6232, 6233, 6234, 6235, 6236] },
                { front: '৯. রুকুর তাসবীহ\nسُبْحَانَ رَبِّيَ الْعَظِيمِ', back: 'অর্থ: আমার মহান প্রতিপালকের পবিত্রতা ঘোষণা করছি (কমপক্ষে ৩ বার)।', ref: 'রুকু অবস্থায়' },
                { front: '১০. রুকু থেকে ওঠার দোয়া (কওমা)\nسَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۞ رَبَّنَا وَلَكَ الْحَمْدُ', back: 'অর্থ: যে আল্লাহর প্রশংসা করে, আল্লাহ তার কথা শোনেন। হে আমাদের প্রতিপালক! আপনারই জন্য সমস্ত প্রশংসা।', ref: 'রুকু থেকে সোজা হয়ে' },
                { front: '১১. সিজদার তাসবীহ ও দুই সিজদার মাঝের দোয়া\nسُبْحَانَ رَبِّيَ الْأَعْلَى\nرَبِّ اغْفِرْ لِي وَارْحَمْنِي', back: 'সিজদা (৩ বার) — অর্থ: আমার সুউচ্চ প্রতিপালকের পবিত্রতা ঘোষণা করছি।\nমাঝের দোয়া — অর্থ: হে আমার রব! আমাকে ক্ষমা করুন ও দয়া করুন।', ref: 'সিজদা ও জলসা' },
                { front: '১২. তাশাহুদ (আত্তাহিয়্যাতু)\nالتَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ ۞ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ ۞ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ ۞ أَشْهَدُ أَن لَّا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', back: 'অর্থ: সকল মৌখিক, শারীরিক ও আর্থিক ইবাদত আল্লাহর জন্য। হে নবি! আপনার ওপর শান্তি, রহমত ও বরকত বর্ষিত হোক। আমাদের ও নেককার বান্দাদের ওপর শান্তি বর্ষিত হোক। আমি সাক্ষ্য দিচ্ছি আল্লাহ ছাড়া কোনো উপাস্য নেই এবং মুহাম্মদ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম তাঁর বান্দা ও রাসূল।', ref: 'বৈঠকে (তাশাহুদ)' },
                { front: '১৩. দরুদ শরীফ (দরুদে ইব্রাহিম)\nاللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ ۞ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ', back: 'অর্থ: হে আল্লাহ! আপনি মুহাম্মদ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম ও তাঁর বংশধরের ওপর রহমত বর্ষণ করুন, যেমন ইব্রাহিম (আ.) ও তাঁর বংশধরের ওপর করেছেন। এবং তাঁদের ওপর বরকত দান করুন, যেমন ইব্রাহিম (আ.)-এর বংশধরের ওপর করেছেন। নিশ্চয় আপনি প্রশংসিত ও মহিমান্বিত।', ref: 'শেষ বৈঠকে দরুদ' },
                { front: '১৪. দোয়া কুনুত (বিতর নামাজ)\nاللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ ۞ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ ۞ وَنُثْنِي عَلَيْكَ الْخَيْرَ ۞ وَنُشْكُرُكَ وَلَا نَكْفُرُكَ ۞ وَنَخْلَعُ وَنَتْرُكُ مَن يَفْجُرُكَ ۞ اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ ۞ وَإِلَيْكَ نَسْعَى وَنَحْفِدُ ۞ وَنَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ ۞ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ', back: 'অর্থ: হে আল্লাহ! আমরা আপনার কাছেই সাহায্য চাই ও ক্ষমা প্রার্থনা করি। আপনার ওপরই ঈমান আনি ও ভরসা করি। আমরা আপনার কৃতজ্ঞতা আদায় করি ও অকৃতজ্ঞ হই না। হে আল্লাহ! আমরা কেবল আপনারই ইবাদত করি, আপনার জন্যই নামাজ পড়ি ও সিজদা করি এবং আপনার রহমতের আশা করি ও শাস্তিকে ভয় করি।', ref: 'বিতর নামাজের ৩য় রাকাতে' },
                { front: '১৫. দোয়ায়ে মাসূরা ও সালাম\nاللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنتَ فَاغْفِرْ لِي مَغْفِرَةً مِّنْ عِندِكَ وَارْحَمْنِي إِنَّكَ أَنتَ الْغَفُورُ الرَّحِيمُ ۞\nالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', back: 'দোয়া — অর্থ: হে আল্লাহ! আমি নিজের ওপর অনেক জুলুম করেছি; আপনি ছাড়া গুনাহ ক্ষমা করার কেউ নেই। আপনার পক্ষ থেকে আমাকে ক্ষমা করুন ও দয়া করুন। নিশ্চয় আপনি অতি ক্ষমাশীল ও পরম দয়ালু।\nসালাম (ডানে ও বামে) — অর্থ: আপনাদের ওপর আল্লাহর শান্তি ও রহমত বর্ষিত হোক।', ref: 'নামাজ সমাপ্তি' }
            ]
        };

        const NAMAJ_POR_DOA_CARDS = {
            topic: 'নামাজের পরের দোয়া',
            cards: [
                { front: '১. সালামের পর ৩ বার ইস্তিগফার\nأَسْتَغْفِرُ اللَّهَ ۞ أَسْتَغْفِرُ اللَّهَ ۞ أَسْتَغْفِرُ اللَّهَ', back: 'অর্থ: আমি আল্লাহর নিকট ক্ষমা প্রার্থনা করছি (সালাম ফেরানোর পরপরই ৩ বার)।', ref: 'সহীহ মুসলিম: ৫৯১' },
                { front: '২. শান্তি ও নিরাপত্তার দোয়া\nاللَّهُمَّ أَنتَ السَّلَامُ وَمِنكَ السَّلَامُ ۞ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ', back: 'অর্থ: হে আল্লাহ! আপনিই শান্তিময় এবং আপনার পক্ষ থেকেই শান্তি আসে। হে মহিমাময় ও মহানুভব! আপনি অত্যন্ত বরকতময়।', ref: 'সহীহ মুসলিম: ৫৯১' },
                { front: '৩. তাওহীদ ও প্রশংসার দোয়া\nلَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ ۞ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ۞ اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ وَلَا مُعْطِيَ لِمَا مَنَعْتَ وَلَا يَنفَعُ ذَا الْجَدِّ مِنكَ الْجَدُّ', back: 'অর্থ: আল্লাহ ছাড়া কোনো উপাস্য নেই, তিনি এক, তাঁর কোনো শরীক নেই। রাজত্ব ও প্রশংসা তাঁরই। হে আল্লাহ! আপনি যা দান করেন তা রোধ করার কেউ নেই, আর আপনি যা রোধ করেন তা দান করার কেউ নেই।', ref: 'সহীহ বুখারী: ৮৪৪' },
                { front: '৪. যিকির, শুকরিয়া ও সুন্দর ইবাদতের দোয়া\nاللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ', back: 'অর্থ: হে আল্লাহ! আপনার যিকির, আপনার কৃতজ্ঞতা আদায় এবং উত্তমরূপে আপনার ইবাদত করার জন্য আমাকে সাহায্য করুন।', ref: 'সুনানে আবু দাউদ: ১৫২২' },
                { front: '৫. তাসবীহে ফাতেমী (৩৩+৩৩+৩৪ বার)\nسُبْحَانَ اللَّهِ (৩৩ বার) ۞\nالْحَمْدُ لِلَّهِ (৩৩ বার) ۞\nاللَّهُ أَكْبَرُ (৩৪ বার)', back: 'অর্থ: আল্লাহ পবিত্র (৩৩ বার), সমস্ত প্রশংসা আল্লাহর (৩৩ বার), আল্লাহ সর্বশ্রেষ্ঠ (৩৪ বার)। এতে সমুদ্রের ফেনা সমান গুনাহও মাফ হয়।', ref: 'সহীহ মুসলিম: ৫৯৭' },
                { front: '৬. একশত পূর্ণ করার দোয়া\nلَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ ۞ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', back: 'অর্থ: আল্লাহ ছাড়া কোনো সত্য ইলাহ নেই, তিনি এক, তাঁর কোনো শরীক নেই। রাজত্ব ও প্রশংসা তাঁরই এবং তিনি সর্ববিষয়ে সর্বশক্তিমান।', ref: 'সহীহ মুসলিম: ৫৯৭' },
                { front: '৭. আয়াতুল কুরসি (প্রতি ফরজ নামাজের পর)\nاللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۞ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۞ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۞ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۞ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۞ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۞ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۞ وَلَا يَئُودُهُ حِفْظُهُمَا ۞ وَهُوَ الْعَلِيُّ الْعَظِيمُ', back: 'অর্থ: আল্লাহ—তিনি ব্যতীত কোনো সত্য উপাস্য নেই। তিনি চিরঞ্জীব, সর্বসত্তার ধারক। (প্রত্যেক ফরজ নামাজের পর পাঠ করলে জান্নাতে প্রবেশে মৃত্যু ছাড়া আর কোনো বাধা থাকে না।)', ref: 'সুনানে নাসায়ী কুবরা: ৯৯২৮' },
                { front: '৮. তিন কুল (সূরা ইখলাস, ফালাক ও নাস)\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ هُوَ اللَّهُ أَحَدٌ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝', back: 'অর্থ: প্রতি ফরজ নামাজের পর একবার করে এবং ফজর ও মাগরিবের পর ৩ বার করে সূরা ইখলাস, সূরা ফালাক ও সূরা নাস পাঠ করা সুন্নত।', ref: 'সুনানে আবু দাউদ: ১৫২৩' },
                { front: '৯. উপকারী জ্ঞান, হালাল রিযিক ও কবুল আমলের দোয়া (ফজরের পর)\nاللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا ۞ وَرِزْقًا طَيِّبًا ۞ وَعَمَلًا مُّتَقَبَّلًا', back: 'অর্থ: হে আল্লাহ! আমি আপনার নিকট উপকারী জ্ঞান, পবিত্র ও হালাল রিযিক এবং গ্রহণযোগ্য নেক আমল প্রার্থনা করছি।', ref: 'ফজরের পর — সুনানে ইবনে মাজাহ: ৯২৫' },
                { front: '১০. জাহান্নাম থেকে মুক্তির দোয়া (ফজর ও মাগরিবের পর ৭ বার)\nاللَّهُمَّ أَجِرْنِي مِنَ النَّارِ', back: 'অর্থ: হে আল্লাহ! আমাকে জাহান্নামের আগুন থেকে রক্ষা করুন (ফজর ও মাগরিবের নামাজের পর ৭ বার)।', ref: 'ফজর ও মাগরিবের পর — সুনানে আবু দাউদ: ৫০৭৯' },
                { front: '১১. সূরা আল-হাশরের শেষ ৩ আয়াত (ফজরের পর)\nهُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ هُوَ الرَّحْمَٰنُ الرَّحِيمُ ۝ هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ ۝ هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ وَهُوَ الْعَزِيزُ الْحَكِيمُ ۝', back: 'অর্থ: তিনিই আল্লাহ, যিনি ব্যতীত কোনো উপাস্য নেই। তিনি দৃশ্য ও অদৃশ্যের জ্ঞাতা, পরম করুণাময় ও দয়ালু...। (ফজরের পর পাঠ করলে ৭০ হাজার ফেরেশতা সন্ধ্যা পর্যন্ত রহমত ও মাগফিরাতের দোয়া করতে থাকেন।)', ref: 'ফজরের পর — জামে আত-তিরমিযী: ২৯২২' },
                { front: '১২. তাওবা ও ক্ষমা প্রার্থনার দোয়া\nرَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنتَ التَّوَّابُ الرَّحِيمُ', back: 'অর্থ: হে আমার রব! আমাকে ক্ষমা করুন এবং আমার তাওবা কবুল করুন। নিশ্চয় আপনি অতি তাওবা কবুলকারী, পরম দয়ালু।', ref: 'সুনানে আবু দাউদ: ১৫১৬' },
                { front: '১৩. চারটি অনিষ্ট থেকে আশ্রয়ের দোয়া\nاللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُبْنِ ۞ وَأَعُوذُ بِكَ أَنْ أُرَدَّ إِلَىٰ أَرْذَلِ الْعُمُرِ ۞ وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا ۞ وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ', back: 'অর্থ: হে আল্লাহ! আমি ভীরুতা, অসহায় বার্ধক্য, দুনিয়ার ফিতনা এবং কবরের আজাব থেকে আপনার আশ্রয় চাই।', ref: 'সহীহ বুখারী: ২৮২২' },
                { front: '১৪. দ্বীনের ওপর অবিচল থাকার দোয়া\nيَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ', back: 'অর্থ: হে অন্তরসমূহের পরিবর্তনকারী! আমার অন্তরকে আপনার দ্বীনের ওপর সুদৃঢ় রাখুন।', ref: 'জামে আত-তিরমিযী: ২১৪০' },
                { front: '১৫. দুনিয়া ও আখিরাতের কল্যাণের দোয়া\nرَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً ۞ وَفِي الْآخِرَةِ حَسَنَةً ۞ وَقِنَا عَذَابَ النَّارِ', back: 'অর্থ: হে আমাদের রব! আমাদের দুনিয়াতে কল্যাণ দান করুন, আখিরাতেও কল্যাণ দান করুন এবং জাহান্নামের আজাব থেকে রক্ষা করুন।', ref: 'সূরা আল-বাকারা: ২০১' }
            ]
        };
        const DOINONDIN_DOA_CARDS = {
            topic: 'দৈনন্দিন জীবনে ব্যবহৃত গুরুত্বপূর্ণ দোয়াসমূহ',
            cards: [
                { front: '১. ঘুম থেকে ওঠার দোয়া\nالْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', back: 'অর্থ: সমস্ত প্রশংসা আল্লাহর জন্য, যিনি আমাদের মৃত্যুর (ঘুমের) পর পুনরায় জীবন দান করেছেন এবং তাঁরই দিকে আমাদের প্রত্যাবর্তন।', ref: 'সহীহ বুখারী: ৬৩১২' },
                { front: '২. ঘুমানোর দোয়া\nبِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', back: 'অর্থ: হে আল্লাহ! আপনার নামেই আমি মৃত্যুবরণ করি (ঘুমাই) এবং আপনার নামেই জীবিত হই (জাগ্রত হই)।', ref: 'সহীহ বুখারী: ৬৩২৪' },
                { front: '৩. ওযুর শুরু ও শেষের দোয়া\nبِسْمِ اللَّهِ\nأَشْهَدُ أَن لَّا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ ۞ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', back: 'অর্থ: আল্লাহর নামে শুরু। আমি সাক্ষ্য দিচ্ছি আল্লাহ ছাড়া কোনো উপাস্য নেই, তাঁর কোনো শরীক নেই এবং মুহাম্মদ সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম তাঁর বান্দা ও রাসূল।', ref: 'সহীহ মুসলিম: ২৩৪' },
                { front: '৪. মসজিদে প্রবেশ ও বের হওয়ার দোয়া\nاللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ\nاللَّهُمَّ إِنِّي أَسْأَلُكَ مِن فَضْلِكَ', back: 'প্রবেশ: হে আল্লাহ! আমার জন্য আপনার রহমতের দরজাসমূহ খুলে দিন।\nবের হওয়া: হে আল্লাহ! আমি আপনার নিকট আপনার অনুগ্রহ প্রার্থনা করছি।', ref: 'সহীহ মুসলিম: ৭১৩' },
                { front: '৫. ঘর থেকে বের হওয়ার দোয়া\nبِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ ۞ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', back: 'অর্থ: আল্লাহর নামে বের হচ্ছি, আল্লাহর ওপর ভরসা করলাম। আল্লাহর সাহায্য ছাড়া কোনো উপায় ও শক্তি নেই।', ref: 'সুনানে আবু দাউদ: ৫০৯৫' },
                { front: '৬. খাওয়ার শুরু ও শেষের দোয়া\nبِسْمِ اللَّهِ\nالْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ', back: 'অর্থ: আল্লাহর নামে শুরু। সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের খাইয়েছেন, পান করিয়েছেন এবং মুসলিম বানিয়েছেন।', ref: 'সুনানে আবু দাউদ: ৩৮৫০' },
                { front: '৭. টয়লেটে প্রবেশ ও বের হওয়ার দোয়া\nاللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ\nغُفْرَانَكَ', back: 'অর্থ: হে আল্লাহ! আমি দুষ্ট পুরুষ ও নারী জিন থেকে আপনার আশ্রয় চাই। (বের হয়ে) হে আল্লাহ! আপনার ক্ষমা চাই।', ref: 'সহীহ বুখারী: ১৪২, তিরমিযী: ৭' },
                { front: '৮. সফরের দোয়া\nسُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۞ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ', back: 'অর্থ: পবিত্র সেই সত্তা, যিনি একে আমাদের বশীভূত করে দিয়েছেন, নতুবা আমরা একে বশ করতে পারতাম না। আর আমরা আমাদের রবের কাছেই ফিরে যাব।', ref: 'সহীহ মুসলিম: ১৩৪২' },
                { front: '৯. জ্ঞান বৃদ্ধির দোয়া\nرَبِّ زِدْنِي عِلْمًا', back: 'অর্থ: হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।', ref: 'সূরা ত্বাহা: ১১৪', audioAyahs: [2462] },
                { front: '১০. পিতা-মাতার জন্য দোয়া\nرَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', back: 'অর্থ: হে আমার রব! তাঁদের উভয়ের প্রতি দয়া করুন, যেভাবে তাঁরা আমাকে শৈশবে লালন-পালন করেছেন।', ref: 'সূরা বনী ইসরাঈল: ২৪', audioAyahs: [2053] },
                { front: '১১. বিপদ-আপদ থেকে রক্ষার দোয়া\nبِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', back: 'অর্থ: আল্লাহর নামে শুরু করছি, যাঁর নামের বরকতে আসমান ও জমিনের কোনো কিছুই ক্ষতি করতে পারে না; আর তিনি সর্বশ্রোতা, সর্বজ্ঞ।', ref: 'সুনানে আবু দাউদ: ৫০৮৮' },
                { front: '১২. দুনিয়া ও আখিরাতের কল্যাণের দোয়া\nرَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً ۞ وَفِي الْآخِرَةِ حَسَنَةً ۞ وَقِنَا عَذَابَ النَّارِ', back: 'অর্থ: হে আমাদের রব! আমাদের দুনিয়াতে কল্যাণ দান করুন, আখিরাতেও কল্যাণ দান করুন এবং জাহান্নামের আজাব থেকে রক্ষা করুন।', ref: 'সূরা আল-বাকারা: ২০১', audioAyahs: [208] }
            ]
        };

        function getActiveFlashcardDeck() {
            const fcHrs = Math.max(0.25, Number(flashcardSyncHours) || 24);
            const fcSlot = Math.floor((Date.now() + 6 * 3600 * 1000) / (fcHrs * 3600 * 1000));
            const key = fcHrs >= 24 ? getTodayKeyBD() : ('s' + fcSlot);
            if (state.flashcardTopicDate !== key) {
                state.flashcardTopicDate = key;
                state.flashcardIdx = 0;
                state.flashcardFlipped = false;
            }
            const parts = key.split('-').map(Number);
            const daySeed = fcHrs >= 24 ? ((parts[0] || 2026) * 372 + (parts[1] || 1) * 31 + (parts[2] || 1)) : fcSlot;
            const mode = state.flashcardMode || 'iman_amol';
            if (mode === 'muamalat') {
                const tIdx = (state.selectedMuamalatIdx !== null && state.selectedMuamalatIdx !== undefined)
                    ? Math.max(0, Math.min(MUAMALAT_TOPICS.length - 1, state.selectedMuamalatIdx))
                    : (daySeed % MUAMALAT_TOPICS.length);
                const picked = MUAMALAT_TOPICS[tIdx];
                return { category: 'মুআমালাত ও মুআশারাত', topicIdx: tIdx, ...picked };
            }
            if (mode === 'namaj') {
                return { category: 'অর্থসহ নামাজ (ফিক্সড)', ...NAMAJ_MEANING_CARDS };
            }
            if (mode === 'namaj_por_doa') {
                return { category: 'নামাজের পরের দোয়া', ...NAMAJ_POR_DOA_CARDS };
            }
            if (mode === 'doinondin_doa') {
                return { category: 'দৈনন্দিন জীবনে ব্যবহৃত দোয়া', ...DOINONDIN_DOA_CARDS };
            }
            if (mode.startsWith('custom_')) {
                const cid = mode.slice(7);
                const found = (state.customFlashcards || []).find(c => String(c.id) === cid);
                if (found && Array.isArray(found.cards) && found.cards.length > 0) {
                    return { category: found.title || 'কাস্টম রাউন্ড', topic: found.topic || found.title, cards: found.cards };
                }
            }
            const tIdx = (state.selectedImanIdx !== null && state.selectedImanIdx !== undefined)
                ? Math.max(0, Math.min(IMAN_AMOL_TOPICS.length - 1, state.selectedImanIdx))
                : (daySeed % IMAN_AMOL_TOPICS.length);
            const picked = IMAN_AMOL_TOPICS[tIdx];
            return { category: 'ইমান ও আমল', topicIdx: tIdx, ...picked };
        }

        setInterval(() => {
            if (state.currentView === 'television' && state.windowTab === 'flashcard' && (state.flashcardMode || 'iman_amol') !== 'quiz') {
                const before = state.flashcardTopicDate;
                getActiveFlashcardDeck();
                if (before !== state.flashcardTopicDate) render();
            }
        }, 60 * 1000);

        async function saveFlashcardSync() {
            if (!state.currentUser?.isEditor) return;
            const v = Math.max(0.25, parseFloat(document.getElementById('flashcardSyncInput')?.value) || 24);
            flashcardSyncHours = v;
            await db.collection('config').doc('stories').set({ flashcardSyncHours: v }, { merge: true }).catch(() => {});
            state.flashcardTopicDate = '';
            showToast('ফ্ল্যাশকার্ড প্রতি ' + bnNum(v) + ' ঘণ্টা পর পর বদলাবে।');
            render();
        }

        let flashcardSpeechGen = 0;
        let flashcardPauseTimer = null;
        window._activeFcUtter = null;
        window._fcAudio = null;

        try {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.getVoices();
                window.speechSynthesis.onvoiceschanged = () => { try { window.speechSynthesis.getVoices(); } catch (e) {} };
            }
        } catch (e) {}

        function syncFlashcardPlayBtnUI() {
            const btn = document.getElementById('fcPlayBtn');
            const ic = document.getElementById('fcPlayIcon');
            if (!btn || !ic) return;
            const playing = !!state.flashcardSpeaking;
            btn.setAttribute('aria-label', playing ? 'সাউন্ড বন্ধ করুন' : 'সাউন্ড চালু করুন');
            btn.className = 'w-8 h-8 rounded-full flex items-center justify-center transition ' + (playing ? 'bg-emerald-600 text-white shadow-xs' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200');
            ic.className = 'fa-solid ' + (playing ? 'fa-pause' : 'fa-play') + ' text-xs' + (playing ? '' : ' ml-0.5');
        }

        function stopFlashcardVoice() {
            flashcardSpeechGen++;
            if (flashcardPauseTimer) {
                clearTimeout(flashcardPauseTimer);
                flashcardPauseTimer = null;
            }
            if (window._fcAudio) {
                try {
                    window._fcAudio.pause();
                    window._fcAudio.src = '';
                } catch (e) {}
                window._fcAudio = null;
            }
            window._activeFcUtter = null;
            state.flashcardSpeaking = false;
            try {
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
            } catch (e) {}
            syncFlashcardPlayBtnUI();
        }

        function pickMaleVoiceForLang(langPrefix) {
            const voices = (window.speechSynthesis && window.speechSynthesis.getVoices()) || [];
            const femaleRe = /female|woman|girl|zira|samantha|victoria|tanisha|kalpana|nabanita|laila|mariam|salma|noura|zeina|rana|hala/i;
            const maleRe = /male|man|maged|tarik|naayf|hamed|pradeep|bashkar|hemant|david|mark|alex|daniel|rishi|majed/i;
            const matched = voices.filter(v => new RegExp('^' + langPrefix, 'i').test(v.lang));
            if (!matched.length) return null;
            return matched.find(v => maleRe.test(v.name) && !femaleRe.test(v.name)) || matched.find(v => !femaleRe.test(v.name)) || matched[0];
        }

        function splitChunkLen(str, maxLen) {
            const words = String(str || '').trim().split(/\s+/).filter(Boolean);
            const out = [];
            let cur = '';
            for (const w of words) {
                if ((cur + ' ' + w).trim().length > maxLen && cur) {
                    out.push(cur.trim());
                    cur = w;
                } else {
                    cur = (cur + ' ' + w).trim();
                }
            }
            if (cur) out.push(cur.trim());
            return out;
        }

        function buildFlashcardSpeechQueue(rawText) {
            const text = String(rawText || '').trim();
            if (!text) return [];
            const queue = [];
            const arBlockRe = /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\s\u061B\u060C\u061F\u06D4·•.\n]*)/g;
            let lastIdx = 0;
            let m;
            const pushBengali = (str) => {
                const cleaned = String(str || '').replace(/[·•\n]+/g, '। ').replace(/\s+/g, ' ').trim();
                if (cleaned) {
                    for (const part of splitChunkLen(cleaned, 170)) {
                        queue.push({ lang: 'bn-BD', text: part, pauseMs: 220 });
                    }
                }
            };
            const pushArabic = (str) => {
                // ওয়াকফ (Waqf) চিহ্ন ও বিরতি অনুযায়ী ভাগ করা
                const parts = String(str || '').split(/([۝۞ۖۗۘۙۚۛۜ،؛·•.\n]+)/);
                let buf = '';
                const applyWaqfSukoon = (phrase) => {
                    let s = String(phrase || '').trim();
                    if (!s) return s;
                    // ওয়াকফের স্থানে শব্দের শেষ হরকত (যবর/যের/পেশ/তানভীন) বাদ দিয়ে সাকিন (ْ) বসানো, যাতে TTS থামার সময় শুদ্ধ ওয়াকফ করে
                    // তানভীন ফাতহা + আলিফ (ًا) থাকলে মাদ্দ আল-ইওয়াদ (ا)
                    s = s.replace(/\u064B\u0627$/u, '\u0627').replace(/\u0627\u064B$/u, '\u0627');
                    // গোল তা (ة) শেষে থাকলে হরকতসহ 'هْ' (হা সাকিন)
                    s = s.replace(/\u0629[\u064B-\u0652\u0670]*$/u, '\u0647\u0652');
                    // শেষ অক্ষরের হরকত (ফাতহা/দাম্মা/কাসরা/তানভীন) সরিয়ে সাকিন (ْ)
                    s = s.replace(/[\u064B\u064C\u064D\u064E\u064F\u0650]+$/u, '\u0652');
                    // যদি শাদ্দা (ّ) এর পর হরকত সরানোর পর সাকিন থাকে, তা প্রমিতভাবে রাখা
                    s = s.replace(/\u0651\u0652$/u, '\u0651\u0652');
                    return s;
                };
                const emitAr = (txt, pauseMs) => {
                    const clean = txt.replace(/[۝۞ۖۗۘۙۚۛۜ]/g, '').replace(/\s+/g, ' ').trim();
                    if (!clean) return;
                    const waqfClean = applyWaqfSukoon(clean);
                    const chunks = splitChunkLen(waqfClean, 140);
                    chunks.forEach((ch, ci) => {
                        const chWaqf = ci === chunks.length - 1 ? ch : applyWaqfSukoon(ch);
                        queue.push({ lang: 'ar-SA', text: chWaqf, pauseMs: ci === chunks.length - 1 ? pauseMs : 220 });
                    });
                };
                for (let i = 0; i < parts.length; i++) {
                    const p = parts[i];
                    if (!p) continue;
                    if (/^[۝۞ۖۗۘۙۚۛۜ،؛·•.\n]+$/.test(p)) {
                        if (buf.trim()) {
                            const isMajor = /[۝۞ۘۚ.\n]/.test(p);
                            emitAr(buf, isMajor ? 520 : 280);
                        }
                        buf = '';
                    } else {
                        buf += p;
                    }
                }
                if (buf.trim()) emitAr(buf, 420);
            };
            while ((m = arBlockRe.exec(text)) !== null) {
                if (m.index > lastIdx) pushBengali(text.slice(lastIdx, m.index));
                pushArabic(m[1]);
                lastIdx = m.index + m[0].length;
            }
            if (lastIdx < text.length) pushBengali(text.slice(lastIdx));
            return queue;
        }

        function playTtsAudioFallback(text, langCode, onDone) {
            try {
                if (window._fcAudio) {
                    window._fcAudio.pause();
                    window._fcAudio.src = '';
                }
                const audio = new Audio('https://translate.google.com/translate_tts?ie=UTF-8&tl=' + encodeURIComponent(langCode) + '&client=tw-ob&q=' + encodeURIComponent(text));
                audio.referrerPolicy = 'no-referrer';
                audio.preservesPitch = false;
                audio.mozPreservesPitch = false;
                audio.webkitPreservesPitch = false;
                audio.playbackRate = langCode === 'ar' ? 0.86 : 0.92;
                window._fcAudio = audio;
                let done = false;
                const finish = () => { if (!done) { done = true; onDone(); } };
                audio.onended = finish;
                audio.onerror = finish;
                audio.play().catch(finish);
            } catch (e) {
                onDone();
            }
        }

        function speakFlashcardText(playAll = true) {
            if (state.currentView !== 'television' || state.windowTab !== 'flashcard' || (state.flashcardMode || 'iman_amol') === 'quiz') return;
            try {
                stopAllMediaExcept('flashcard');
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                const deck = getActiveFlashcardDeck();
                const len = Math.max(1, deck.cards.length);
                const idx = Math.max(0, Math.min(len - 1, state.flashcardIdx || 0));
                const card = deck.cards[idx];
                if (!card) return;
                const rawText = state.flashcardFlipped ? card.back : card.front;
                const queue = buildFlashcardSpeechQueue(rawText);
                const gen = ++flashcardSpeechGen;
                state.flashcardSpeaking = true;
                syncFlashcardPlayBtnUI();

                const playQuranAyahList = (ayahs, aminAfter, onDone) => {
                    let ai = 0;
                    const playNextAyah = () => {
                        if (gen !== flashcardSpeechGen || !state.flashcardSpeaking) return;
                        if (ai >= ayahs.length) {
                            if (aminAfter) {
                                playTtsAudioFallback('آمِين', 'ar', onDone);
                            } else {
                                onDone();
                            }
                            return;
                        }
                        const aNum = ayahs[ai++];
                        try {
                            if (window._fcAudio) { window._fcAudio.pause(); window._fcAudio.src = ''; }
                            const audio = new Audio(`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${aNum}.mp3`);
                            audio.preservesPitch = true;
                            audio.playbackRate = 1.0;
                            window._fcAudio = audio;
                            let done = false;
                            const next = () => {
                                if (done) return;
                                done = true;
                                flashcardPauseTimer = setTimeout(playNextAyah, 250);
                            };
                            audio.onended = next;
                            audio.onerror = () => {
                                if (done) return;
                                done = true;
                                // যদি ইন্টারনেট না থাকে তবে সাধারণ TTS-এ চলবে
                                onDone(true);
                            };
                            audio.play().catch(() => { if (!done) { done = true; onDone(true); } });
                        } catch (e) { onDone(true); }
                    };
                    playNextAyah();
                };

                const advanceCard = () => {
                    if (gen !== flashcardSpeechGen || !state.flashcardSpeaking) return;
                    if (!playAll) {
                        state.flashcardSpeaking = false;
                        syncFlashcardPlayBtnUI();
                        return;
                    }
                    if (!state.flashcardFlipped) {
                        flashcardPauseTimer = setTimeout(() => {
                            if (gen !== flashcardSpeechGen || !state.flashcardSpeaking) return;
                            state.flashcardFlipped = true;
                            render();
                            speakCurrentCardFace(gen, playAll);
                        }, 550);
                    } else if (idx + 1 < len) {
                        flashcardPauseTimer = setTimeout(() => {
                            if (gen !== flashcardSpeechGen || !state.flashcardSpeaking) return;
                            state.flashcardIdx = idx + 1;
                            state.flashcardFlipped = false;
                            render();
                            speakCurrentCardFace(gen, playAll);
                        }, 750);
                    } else {
                        state.flashcardSpeaking = false;
                        syncFlashcardPlayBtnUI();
                    }
                };

                if (!queue.length) {
                    advanceCard();
                    return;
                }

                const speakNext = (qIdx) => {
                    if (gen !== flashcardSpeechGen || !state.flashcardSpeaking) return;
                    if (qIdx >= queue.length) {
                        advanceCard();
                        return;
                    }
                    const seg = queue[qIdx];
                    const prefix = seg.lang.startsWith('ar') ? 'ar' : 'bn';
                    const hasSpeech = ('speechSynthesis' in window);
                    const voice = hasSpeech ? pickMaleVoiceForLang(prefix) : null;

                    const goNext = () => {
                        if (gen !== flashcardSpeechGen || !state.flashcardSpeaking) return;
                        flashcardPauseTimer = setTimeout(() => speakNext(qIdx + 1), seg.pauseMs || 250);
                    };

                    // আরবি বা বাংলার ভয়েস না থাকলে সরাসরি অনলাইন অডিও ফলব্যাক ব্যবহার করা হবে
                    if (!hasSpeech || (prefix === 'ar' && !voice)) {
                        playTtsAudioFallback(seg.text, prefix, goNext);
                        return;
                    }

                    const utter = new SpeechSynthesisUtterance(seg.text);
                    window._activeFcUtter = utter;
                    if (voice) utter.voice = voice;
                    utter.lang = (voice && voice.lang) || seg.lang;
                    utter.pitch = 0.78;
                    utter.rate = prefix === 'ar' ? 0.84 : 0.94;
                    let settled = false;
                    const settle = () => {
                        if (settled) return;
                        settled = true;
                        goNext();
                    };
                    utter.onend = settle;
                    utter.onerror = () => {
                        if (settled) return;
                        settled = true;
                        playTtsAudioFallback(seg.text, prefix, goNext);
                    };
                    window.speechSynthesis.speak(utter);
                };
                speakNext(0);
            } catch (e) {
                state.flashcardSpeaking = false;
                syncFlashcardPlayBtnUI();
            }
        }

        function speakCurrentCardFace(expectedGen, playAll) {
            if (expectedGen !== flashcardSpeechGen || !state.flashcardSpeaking) return;
            speakFlashcardText(playAll);
        }

        function toggleFlashcardVoice() {
            if (state.flashcardSpeaking) {
                stopFlashcardVoice();
            } else {
                speakFlashcardText(true);
            }
        }

        function selectFlashcardTopic(tIdx) {
            clearFlashcardTimer();
            stopFlashcardVoice();
            const mode = state.flashcardMode || 'iman_amol';
            if (mode === 'muamalat') state.selectedMuamalatIdx = tIdx;
            else state.selectedImanIdx = tIdx;
            state.flashcardIdx = 0;
            state.flashcardFlipped = false;
            render();
        }

        function setFlashcardMode(mode) {
            clearFlashcardTimer();
            stopFlashcardVoice();
            state.flashcardMode = mode;
            state.flashcardIdx = 0;
            state.flashcardFlipped = false;
            render();
        }

        function handleFlashcardTap(event) {
            clearFlashcardTimer();
            const wasPlaying = !!state.flashcardSpeaking;
            stopFlashcardVoice();
            const deck = getActiveFlashcardDeck();
            const len = Math.max(1, deck.cards.length);
            const idx = Math.max(0, Math.min(len - 1, state.flashcardIdx || 0));
            let isLeft = false;
            if (event && event.currentTarget && typeof event.clientX === 'number') {
                const rect = event.currentTarget.getBoundingClientRect();
                isLeft = (event.clientX - rect.left) < (rect.width / 2);
            }
            if (isLeft) {
                if (state.flashcardFlipped) {
                    state.flashcardFlipped = false;
                } else {
                    state.flashcardIdx = (idx - 1 + len) % len;
                    state.flashcardFlipped = false;
                }
            } else {
                if (!state.flashcardFlipped) {
                    state.flashcardFlipped = true;
                } else {
                    state.flashcardIdx = (idx + 1) % len;
                    state.flashcardFlipped = false;
                }
            }
            render();
            if (wasPlaying) setTimeout(() => speakFlashcardText(true), 80);
        }

        function flipFlashcard() {
            handleFlashcardTap(null);
        }

        function setFlashcardIdx(idx) {
            clearFlashcardTimer();
            const wasPlaying = !!state.flashcardSpeaking;
            stopFlashcardVoice();
            const deck = getActiveFlashcardDeck();
            const len = Math.max(1, deck.cards.length);
            state.flashcardIdx = Math.max(0, Math.min(len - 1, idx));
            state.flashcardFlipped = false;
            render();
            if (wasPlaying) setTimeout(() => speakFlashcardText(true), 80);
        }

        window.__pdfThumbCache = window.__pdfThumbCache || {};

        function getDriveFileId(rawUrl) {
            const u = String(rawUrl || '').trim();
            const m1 = u.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
            if (m1) return m1[1];
            const m2 = u.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([a-zA-Z0-9_-]+)/i);
            if (m2) return m2[1];
            return '';
        }

        function getBookFirstPageThumb(b) {
            if (!b) return '';
            if (b.coverUrl) return b.coverUrl;
            if (window.__pdfThumbCache[b.id]) return window.__pdfThumbCache[b.id];
            const did = getDriveFileId(b.url);
            if (did) return 'https://drive.google.com/thumbnail?id=' + did + '&sz=w400';
            if (/\.pdf(\?|#|$)/i.test(String(b.url || ''))) {
                hydratePdfFirstPageThumb(b.id, b.url);
            }
            return '';
        }

        function hydratePdfFirstPageThumb(bookId, pdfUrl) {
            if (window.__pdfThumbCache[bookId] !== undefined) return;
            window.__pdfThumbCache[bookId] = '';
            const run = () => {
                if (!window.pdfjsLib) return;
                try {
                    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
                    window.pdfjsLib.getDocument({ url: pdfUrl, withCredentials: false }).promise
                        .then(pdf => pdf.getPage(1))
                        .then(page => {
                            const vp = page.getViewport({ scale: 0.5 });
                            const canvas = document.createElement('canvas');
                            canvas.width = vp.width;
                            canvas.height = vp.height;
                            return page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise.then(() => {
                                const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
                                window.__pdfThumbCache[bookId] = dataUrl;
                                const img = document.querySelector(`img[data-book-thumb="${bookId}"]`);
                                if (img) { img.src = dataUrl; img.classList.remove('hidden'); }
                            });
                        }).catch(() => {});
                } catch (e) {}
            };
            if (window.pdfjsLib) { run(); return; }
            const src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
            if (!document.querySelector(`script[src="${src}"]`)) {
                const s = document.createElement('script');
                s.src = src;
                s.onload = run;
                document.head.appendChild(s);
            }
        }

        function toGoogleDriveEmbedUrl(rawUrl) {
            const u = String(rawUrl || '').trim();
            if (!u) return '';
            const mFile = u.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
            if (mFile) return 'https://drive.google.com/file/d/' + mFile[1] + '/preview';
            const mOpen = u.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([a-zA-Z0-9_-]+)/i);
            if (mOpen) return 'https://drive.google.com/file/d/' + mOpen[1] + '/preview';
            const mFolder = u.match(/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([a-zA-Z0-9_-]+)/i);
            if (mFolder) return 'https://drive.google.com/embeddedfolderview?id=' + mFolder[1] + '#list';
            const mDocs = u.match(/docs\.google\.com\/(document|spreadsheets|presentation)\/d\/([a-zA-Z0-9_-]+)/i);
            if (mDocs) return 'https://docs.google.com/' + mDocs[1] + '/d/' + mDocs[2] + '/preview';
            return u;
        }

        function getBookProgress(bookId) {
            try {
                const raw = localStorage.getItem('bookProgress_' + bookId);
                return raw ? JSON.parse(raw) : { page: 1, cfi: '' };
            } catch (e) { return { page: 1, cfi: '' }; }
        }

        function saveBookProgress(bookId, patch) {
            try {
                const cur = getBookProgress(bookId);
                localStorage.setItem('bookProgress_' + bookId, JSON.stringify({ ...cur, ...patch, updatedAt: Date.now() }));
            } catch (e) {}
        }

        function detectBookKind(rawUrl) {
            const u = String(rawUrl || '').trim();
            if (/\.epub(\?|#|$)/i.test(u)) return 'epub';
            if (/\.pdf(\?|#|$)/i.test(u)) return 'pdf';
            if (/drive\.google\.com|docs\.google\.com/i.test(u)) return 'drive';
            return 'webpage';
        }

        function buildPdfPageUrl(rawUrl, pageNum) {
            const base = String(rawUrl || '').split('#')[0];
            return base + '#page=' + Math.max(1, parseInt(pageNum, 10) || 1);
        }

        function selectExtractedBookItem(targetUrl) {
            const v = state.activeBookViewer;
            if (!v || !v.extracted) return;
            const item = v.extracted.find(x => x.url === targetUrl) || v.extracted[0];
            if (!item) return;
            const prog = getBookProgress(v.id);
            const page = Math.max(1, parseInt(prog.page, 10) || 1);
            saveBookProgress(v.id, { selectedUrl: item.url });
            v.activeKind = item.kind;
            v.selectedUrl = item.url;
            v.page = page;
            v.embedUrl = item.kind === 'drive' ? toGoogleDriveEmbedUrl(item.url) : buildPdfPageUrl(item.url, page);
            render();
        }

        window.__pdfReaderDoc = null;
        window.__pdfReaderBlobUrl = '';

        function openDriveBookBelow(bookId) {
            const b = (state.driveBooks || []).find(x => x.id === bookId);
            if (!b) return;
            const isLocal = !!(b.isUploadedPdf || b.dataUrl);
            const kind = isLocal ? 'pdf' : detectBookKind(b.url);
            const prog = getBookProgress(b.id);
            const page = Math.max(1, parseInt(prog.page, 10) || 1);
            const did = getDriveFileId(b.url);
            const downloadUrl = b.dataUrl || (did ? 'https://drive.google.com/uc?export=download&id=' + did : b.url);
            state.activeBookViewer = {
                id: b.id,
                title: b.title,
                kind,
                page,
                embedUrl: kind === 'drive' ? toGoogleDriveEmbedUrl(b.url) : buildPdfPageUrl(b.url, page),
                rawUrl: b.url,
                downloadUrl,
                fileName: b.fileName || (b.title + '.pdf')
            };
            render();
        }

        function closeDriveBookViewer() {
            window.__activeEpubRendition = null;
            state.activeBookViewer = null;
            render();
        }

        function renderTelevision() {
            const info = getTvInfo();
            tvLastSig = tvSig(info);
            const extraChannels = (state.tvChannels || []).filter(ch => !ch.hidden && (ch.name || '').trim() !== 'বৈঠকখানা');
            if (state.mainTvHidden && !state.activeChannelModal && extraChannels.length) state.activeChannelModal = extraChannels[0];
            const totalChannelsCount = (state.mainTvHidden ? 0 : 1) + extraChannels.length;
            const rawTab = state.windowTab || 'books';
            const tab = rawTab === 'sites' ? 'bookmarks' : rawTab;
            let main = '';

            if (tab === 'tv') {
                if (state.tvArchive) {
                    const item = state.tvArchive.list[state.tvArchive.idx] || {};
                    const m = parseMediaUrl(item.link);
                    const titleText = item.description || 'পুরাতন অনুষ্ঠান';
                    const subText = item.subtitle || '';
                    main = `
                        <div class="space-y-3">
                            ${m && (m.type === 'youtube' || m.type === 'youtube_playlist' || m.type === 'hls')
                                ? `<div id="tvPlayerWrap" class="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-neutral-200 select-none">
                                        <div id="tvSlot" class="w-full h-full"></div>
                                   </div>`
                                : '<div class="aspect-video rounded-2xl bg-neutral-900 text-neutral-400 flex items-center justify-center text-xs p-4 text-center">সঠিক YouTube বা .m3u8 লিংক পাওয়া যায়নি।</div>'}
                            <div class="soft-green-box p-3.5 flex items-start justify-between gap-3">
                                <div class="min-w-0 space-y-1">
                                    <p class="text-sm font-bold text-neutral-900 leading-snug">${esc(titleText)}</p>
                                    ${subText ? `<p class="text-xs font-semibold text-emerald-800 leading-snug">${esc(subText)}</p>` : ''}
                                </div>
                                <span class="text-xs font-bold bg-white text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full flex-shrink-0 tabular-nums">${formatTvDurationBn(item)}</span>
                            </div>
                        </div>`;
                } else if (info.mode === 'playing') {
                    const item = info.list[info.idx];
                    const m = parseMediaUrl(item.link);
                    const titleText = item.description || 'বৈঠকখানা অনুষ্ঠান';
                    const subText = item.subtitle || '';
                    const isLiveStream = !info.override;
                    main = `
                        <div class="space-y-3">
                            ${m && (m.type === 'youtube' || m.type === 'youtube_playlist' || m.type === 'hls')
                                ? `<div id="tvPlayerWrap" class="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-neutral-200 select-none">
                                        <div id="tvSlot" class="w-full h-full ${isLiveStream ? 'pointer-events-none' : ''}"></div>
                                        ${isLiveStream ? `<div class="absolute inset-0 z-35 pointer-events-auto" onpointerdown="wakeTvControls()" ontouchstart="wakeTvControls()" onclick="wakeTvControls()" oncontextmenu="return false;"></div>` : ''}
                                        ${isLiveStream && tvLivePaused ? `
                                            <div class="absolute inset-0 z-38 bg-neutral-950/75 flex flex-col items-center justify-center gap-2.5 text-white p-4 text-center">
                                                <button type="button" onclick="toggleTvLivePause()" class="w-14 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-xl transition">
                                                    <i class="fa-solid fa-play text-xl ml-0.5"></i>
                                                </button>
                                                <p class="text-xs font-semibold text-neutral-200">বিরতি (Paused) — Play চাপলে বর্তমান লাইভ সময় থেকে চলবে</p>
                                            </div>
                                        ` : ''}
                                        ${isLiveStream ? `
                                            <div id="tvLiveControlsOverlay" class="absolute inset-0 z-40 pointer-events-none transition-opacity duration-300 opacity-100">
                                                <div class="absolute bottom-2.5 left-2.5 pointer-events-auto flex items-center gap-1.5">
                                                    <button type="button" onclick="event.stopPropagation(); toggleTvLivePause(); wakeTvControls();" title="${tvLivePaused ? 'চালু করুন' : 'বিরতি দিন'}" class="w-9 h-9 rounded-xl bg-black/75 hover:bg-emerald-600 text-white border border-white/25 flex items-center justify-center shadow-lg transition">
                                                        <i class="fa-solid ${tvLivePaused ? 'fa-play ml-0.5' : 'fa-pause'} text-sm"></i>
                                                    </button>
                                                </div>
                                                <div class="absolute bottom-2.5 right-2.5 pointer-events-auto flex items-center gap-1.5">
                                                    <button type="button" onclick="event.stopPropagation(); toggleTvMute(); wakeTvControls();" title="${tvMuted ? 'আনমিউট করুন' : 'মিউট করুন'}" class="w-9 h-9 rounded-xl bg-black/75 hover:bg-emerald-600 text-white border border-white/25 flex items-center justify-center shadow-lg transition">
                                                        <i class="fa-solid ${tvMuted ? 'fa-volume-xmark' : 'fa-volume-high'} text-sm"></i>
                                                    </button>
                                                    <button type="button" onclick="event.stopPropagation(); toggleTvFullscreen(); wakeTvControls();" title="ফুলস্ক্রিন" class="w-9 h-9 rounded-xl bg-black/75 hover:bg-emerald-600 text-white border border-white/25 flex items-center justify-center shadow-lg transition">
                                                        <i class="fa-solid fa-expand text-sm"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        ` : ''}
                                        <div id="tvNextOverlay" class="hidden absolute inset-0 z-40 bg-neutral-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-5 text-center pointer-events-none">
                                            <span class="text-[11px] font-bold uppercase tracking-wider bg-emerald-600 text-white px-3 py-1 rounded-full mb-2.5">পরবর্তী অনুষ্ঠান আসছে</span>
                                            <p id="tvNextTitle" class="text-base sm:text-lg font-bold text-white leading-snug max-w-md"></p>
                                            <p id="tvNextSub" class="text-xs sm:text-sm font-semibold text-emerald-300 mt-1 max-w-md"></p>
                                        </div>
                                   </div>`
                                : '<div class="aspect-video rounded-2xl bg-neutral-900 text-neutral-400 flex items-center justify-center text-xs p-4 text-center">সঠিক YouTube বা .m3u8 লিংক পাওয়া যায়নি।</div>'}
                            <div class="soft-green-box p-3.5 flex items-start justify-between gap-3">
                                <div class="min-w-0 space-y-1">
                                    <p class="text-sm font-bold text-neutral-900 leading-snug">${esc(titleText)}</p>
                                    ${subText ? `<p class="text-xs font-semibold text-emerald-800 leading-snug">${esc(subText)}</p>` : ''}
                                </div>
                                <span class="text-xs font-bold bg-white text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full flex-shrink-0 tabular-nums">${formatTvDurationBn(item)}</span>
                            </div>
                        </div>`;
                } else if (info.mode === 'waiting') {
                    main = `
                        <div class="aspect-video w-full rounded-2xl bg-neutral-900 text-white flex flex-col items-center justify-center text-center p-4 gap-2">
                            <i class="fa-regular fa-window-maximize text-2xl text-emerald-400"></i>
                            <p class="text-xs">পরবর্তী অনুষ্ঠান শুরু হতে বাকি</p>
                            <p class="text-2xl font-bold tabular-nums" id="tvCountdown">${formatCountdownBn(info.start - Date.now())}</p>
                        </div>`;
                } else if (info.mode === 'ended') {
                    main = `
                        <div class="aspect-video w-full rounded-2xl bg-neutral-900 text-white flex flex-col items-center justify-center text-center p-4 gap-2">
                            <i class="fa-solid fa-tv text-2xl text-neutral-400"></i>
                            <p class="text-sm font-bold">আজকের অনুষ্ঠান শেষ হয়েছে</p>
                            <p class="text-xs text-neutral-400">পরবর্তী কোনো অনুষ্ঠান নির্ধারিত নেই। পাশের অনুষ্ঠানমালা থেকে পুরাতন ভিডিও দেখতে পারেন।</p>
                        </div>`;
                } else {
                    main = '<div class="py-10 text-center text-neutral-500 text-sm">এখন কোনো অনুষ্ঠান চালু নেই।</div>';
                }
            }

            const selCh = tab === 'tv' && state.activeChannelModal
                ? ((state.tvChannels || []).find(c => !c.hidden && String(c.id) === String(state.activeChannelModal.id)) || null)
                : null;
            if (tab === 'tv' && !selCh && state.mainTvHidden) {
                main = '<div class="py-10 text-center text-neutral-500 text-sm">এখন কোনো টিভি চ্যানেল চালু নেই।</div>';
            }
            const selChType = selCh ? getChannelType(selCh) : 'boithok';
            const customInfo = (selCh && selChType === 'custom') ? getCustomChannelInfo(selCh) : null;
            if (selCh) {
                if (selChType === 'custom' && customInfo) tvLastSig = tvSig(customInfo);
                main = renderOtherChannelPlayer(selCh);
            }
            const list = (tab !== 'tv' || (!selCh && state.mainTvHidden))
                ? []
                : (selCh
                    ? (customInfo && customInfo.mode !== 'none' ? customInfo.list : [])
                    : (info.mode === 'none' ? [] : (info.list || [])));
            const myBookmarks = state.currentUser?.bookmarks || [];
            const sites = state.essentialSites || [];

            const driveBooks = state.driveBooks || [];
            const dailyTopic = getActiveFlashcardDeck();
            const fcMode = state.flashcardMode || 'iman_amol';
            const tabMeta = {
                books: { title: 'বই', icon: 'fa-book' },
                flashcard: { title: 'ফ্ল্যাশকার্ড', icon: 'fa-layer-group' },
                tv: { title: 'দূরদর্শন', icon: 'fa-tv' },
                bookmarks: { title: 'আমার বুকমার্ক', icon: 'fa-bookmark' }
            }[tab] || { title: 'বই', icon: 'fa-book' };

            const subCountLabel = tab === 'tv'
                ? `${bnNum(totalChannelsCount)}টি চ্যানেল`
                : tab === 'books'
                    ? `${bnNum(driveBooks.length)}টি বই`
                    : tab === 'flashcard'
                        ? `${bnNum(dailyTopic.cards.length)}টি কার্ড`
                        : `${bnNum(sites.length + myBookmarks.length)}টি লিংক`;

            return `
                ${renderNavbar()}
                <main class="max-w-5xl mx-auto px-4 py-6 flex-grow w-full space-y-5">
                    <div class="clean-card p-4 space-y-3">
                        <div class="flex items-center justify-between gap-2.5 flex-wrap">
                            <div class="flex items-center gap-2.5">
                                <button type="button" onclick="switchView('home')" aria-label="হোমে ফিরুন" class="w-8 h-8 rounded-full bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-900 flex items-center justify-center transition">
                                    <i class="fa-solid fa-arrow-left text-xs"></i>
                                </button>
                                <h2 class="text-sm sm:text-base font-bold text-emerald-950 flex items-center gap-2">
                                    <i class="fa-solid ${tabMeta.icon} text-emerald-700"></i> ${tabMeta.title}
                                </h2>
                            </div>
                            <span class="text-xs text-emerald-900 font-bold bg-white/80 border border-emerald-200 px-2.5 py-1 rounded-full">${subCountLabel}</span>
                        </div>

                        ${tab === 'tv' ? `
                            <div class="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
                                ${state.mainTvHidden ? '' : `
                                <button type="button" onclick="closeOtherChannelModal(); window.scrollTo({top: 0, behavior: 'smooth'});" class="flex flex-col items-center gap-1 flex-shrink-0 min-w-[74px] max-w-[116px] group focus:outline-none">
                                    <div class="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 ${!selCh ? 'ring-2 ring-emerald-500' : ''} overflow-hidden shadow-xs group-hover:scale-105 transition flex items-center justify-center font-bold text-sm">
                                        বৈ
                                    </div>
                                    <span class="text-[10px] font-bold text-emerald-950 w-full text-center whitespace-normal break-words leading-snug">বৈঠকখানা</span>
                                </button>
                                `}
                                ${extraChannels.map(ch => `
                                    <button type="button" onclick="openOtherChannelModal('${esc(ch.id)}')" class="flex flex-col items-center gap-1 flex-shrink-0 min-w-[74px] max-w-[116px] group focus:outline-none">
                                        <div class="w-11 h-11 rounded-full ${selCh && selCh.id === ch.id ? 'ring-2 ring-emerald-500' : ''} bg-white overflow-hidden shadow-xs group-hover:scale-105 transition flex items-center justify-center">
                                            <img src="${safeUrl(ch.logoUrl || getAutoAvatar())}" alt="${esc(ch.name)}" class="w-full h-full object-cover">
                                        </div>
                                        <span class="text-[10px] font-bold text-neutral-900 w-full text-center whitespace-normal break-words leading-snug">${esc(ch.name)}</span>
                                    </button>
                                `).join('')}
                            </div>
                        ` : ''}

                        ${tab === 'flashcard' ? `
                            <div class="flex items-start gap-3 overflow-x-auto no-scrollbar py-1">
                                ${[
                                    { id: 'iman_amol', label: 'ইমান ও আমল', sub: '১১টি কার্ড', icon: 'fa-heart' },
                                    { id: 'muamalat', label: 'মুআমালাত ও মুআশারাত', sub: '১১টি কার্ড', icon: 'fa-users' },
                                    { id: 'namaj', label: 'অর্থসহ নামাজ', sub: '১৫টি কার্ড (ফিক্সড)', icon: 'fa-book' },
                                    { id: 'namaj_por_doa', label: 'নামাজের পরের দোয়া', sub: '১৫টি দোয়া', icon: 'fa-sun' },
                                    { id: 'doinondin_doa', label: 'দৈনন্দিন দোয়া', sub: '১২টি কার্ড', icon: 'fa-leaf' },
                                    ...(state.customFlashcards || []).map(cf => ({
                                        id: 'custom_' + cf.id,
                                        label: cf.title || 'নতুন রাউন্ড',
                                        sub: bnNum((cf.cards || []).length) + 'টি কার্ড',
                                        icon: cf.category === 'general' ? 'fa-circle-dot' : 'fa-bookmark'
                                    }))
                                ].map(fc => `
                                    <button type="button" onclick="setFlashcardMode('${fc.id}')" class="flex flex-col items-center gap-1 flex-shrink-0 min-w-[74px] max-w-[116px] group focus:outline-none">
                                        <div class="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 ${fcMode === fc.id ? 'ring-2 ring-emerald-500' : ''} overflow-hidden shadow-xs group-hover:scale-105 transition flex items-center justify-center">
                                            <i class="fa-solid ${fc.icon} text-sm"></i>
                                        </div>
                                        <span class="text-[10px] font-bold text-neutral-900 text-center leading-snug whitespace-normal break-words w-full">${fc.label}</span>
                                    </button>
                                `).join('')}
                            </div>
                        ` : ''}

                        ${tab === 'books' ? `
                            ${driveBooks.length === 0 ? `
                                <p class="text-xs text-neutral-500 py-2">এখনো কোনো PDF বই যুক্ত করা হয়নি।</p>
                            ` : `
                                <div class="flex flex-wrap items-start gap-3 py-1">
                                    ${driveBooks.map(b => {
                                        const isSelected = state.activeBookViewer && state.activeBookViewer.id === b.id;
                                        const thumb = getBookFirstPageThumb(b);
                                        return `
                                            <button type="button" onclick="openDriveBookBelow('${esc(b.id)}')" class="flex flex-col items-center gap-1 min-w-[74px] max-w-[116px] group focus:outline-none">
                                                <div class="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 ${isSelected ? 'ring-2 ring-emerald-500' : ''} overflow-hidden shadow-xs group-hover:scale-105 transition flex items-center justify-center relative">
                                                    <i class="fa-solid fa-file-pdf text-sm"></i>
                                                    <img data-book-thumb="${esc(b.id)}" src="${thumb ? safeUrl(thumb) : ''}" alt="${esc(b.title)}" onerror="this.classList.add('hidden')" class="${thumb ? '' : 'hidden'} absolute inset-0 w-full h-full object-cover">
                                                </div>
                                                <span class="text-[10px] font-bold text-neutral-900 w-full text-center whitespace-normal break-words leading-snug">${esc(b.title)}</span>
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                            `}
                        ` : ''}

                        ${tab === 'bookmarks' ? `
                            <div class="space-y-3">
                                ${(sites.length > 0 || myBookmarks.length > 0) ? `
                                    <div class="flex flex-wrap items-center gap-4 py-1">
                                        ${sites.map(s => {
                                            const logo = s.logoUrl || getSiteFaviconUrl(s.url);
                                            let sHost = '';
                                            try { sHost = new URL(s.url).hostname.replace(/^www\./, ''); } catch (e) {}
                                            const su = safeUrl(s.url);
                                            return `
                                                <button type="button" onclick="openLinkViewer('${su}', '${esc(s.name)}')" class="flex flex-col items-center gap-1 min-w-[74px] max-w-[116px] group focus:outline-none">
                                                    <div class="w-11 h-11 rounded-full bg-emerald-50 overflow-hidden shadow-xs group-hover:scale-105 group-focus:ring-2 group-focus:ring-emerald-500 transition flex items-center justify-center p-1">
                                                        <img src="${safeUrl(logo)}" data-social-fav="1" data-host="${esc(sHost)}" onerror="handleFaviconError(this)" alt="${esc(s.name)}" class="w-full h-full object-cover rounded-full">
                                                    </div>
                                                    <span class="text-[10px] font-bold text-neutral-900 truncate w-full text-center">${esc(s.name)}</span>
                                                </button>
                                            `;
                                        }).join('')}
                                        ${(sites.length > 0 && myBookmarks.length > 0) ? `<span class="w-1.5 h-1.5 rounded-full bg-neutral-400/40 flex-shrink-0" aria-hidden="true"></span>` : ''}
                                        ${myBookmarks.map(b => {
                                            const su = safeUrl(b.url);
                                            const logo = b.photoUrl || getSiteFaviconUrl(b.url);
                                            return `
                                                <button type="button" onclick="openLinkViewer('${su}', '${esc(b.name)}')" class="flex flex-col items-center gap-1 min-w-[74px] max-w-[116px] group focus:outline-none">
                                                    <div class="w-11 h-11 rounded-full bg-emerald-50 overflow-hidden shadow-xs group-hover:scale-105 group-focus:ring-2 group-focus:ring-emerald-500 transition flex items-center justify-center p-1">
                                                        <img src="${safeUrl(logo)}" alt="${esc(b.name)}" class="w-full h-full object-cover rounded-full">
                                                    </div>
                                                    <span class="text-[10px] font-bold text-neutral-900 truncate w-full text-center">${esc(b.name)}</span>
                                                </button>
                                            `;
                                        }).join('')}
                                    </div>
                                ` : ''}
                                ${state.currentUser ? `
                                    <div class="flex items-center gap-2.5 pt-1">
                                        <button type="button" onclick="openBookmarkActionModal('add')" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-200">
                                            <i class="fa-solid fa-plus text-[11px]"></i> যোগ করুন
                                        </button>
                                        <button type="button" onclick="openBookmarkActionModal('delete')" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200">
                                            <i class="fa-solid fa-trash-can text-[11px]"></i> মুছুন
                                        </button>
                                    </div>
                                ` : ''}
                            </div>
                        ` : ''}
                    </div>

                    ${tab === 'tv' ? `
                        ${(() => {
                            const tk = getTodayKeyBD();
                            const hasAnyGuide = list.length > 0 || Object.keys(state.tvSchedulesByDate || {}).some(d => d < tk && (state.tvSchedulesByDate[d] || []).length > 0);
                            return `
                        <div class="grid grid-cols-1 ${hasAnyGuide ? 'lg:grid-cols-12' : ''} gap-4 items-start">
                            <div class="clean-card p-5 space-y-4 ${hasAnyGuide ? 'lg:col-span-8' : ''}">`;
                        })()}
                                <div class="flex items-center justify-between gap-2 flex-wrap">
                                    <div class="flex items-center gap-2 min-w-0">
                                        <h2 class="text-lg font-bold text-neutral-900 flex items-center gap-2 truncate">
                                            <i class="fa-regular fa-window-maximize text-emerald-600"></i> ${selCh ? esc(selCh.name) : state.tvArchive ? esc(state.tvArchive.list[state.tvArchive.idx]?.description || 'পুরাতন অনুষ্ঠান') : 'বৈঠকখানা'}
                                        </h2>

                                    </div>
                                    <div class="flex items-center gap-2">
                                        ${(() => {
                                            if (selCh && (selChType === 'youtube_live' || selChType === 'm3u8')) return '';
                                            const isBoithokLive = !selCh && !state.tvArchive && !info.override && info.mode === 'playing';
                                            const isCustomLive = !!selCh && selChType === 'custom' && (!customInfo || (!customInfo.override && customInfo.mode === 'playing'));
                                            const isCurrentlyLive = selCh ? isCustomLive : isBoithokLive;
                                            const liveOnClick = selCh ? `customTvOverride = null; tvLivePaused = false; tvFrameKey = ''; tvHlsKey = ''; render();` : 'goLiveTv()';
                                            return `
                                                <button type="button" onclick="${liveOnClick}" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition ${isCurrentlyLive ? 'bg-rose-600 text-white shadow-xs' : 'bg-neutral-200 hover:bg-rose-600 text-neutral-700 hover:text-white'}">
                                                    <span class="w-1.5 h-1.5 rounded-full ${isCurrentlyLive ? 'bg-white animate-pulse' : 'bg-neutral-500'}"></span> LIVE
                                                </button>
                                            `;
                                        })()}
                                    </div>
                                </div>
                                ${main}
                            </div>

                            ${(() => {
                                const todayKey = getTodayKeyBD();
                                const allowedSet = new Set(getAllowedTvDateKeys());
                                const pastDates = selCh ? [] : Object.keys(state.tvSchedulesByDate || {})
                                    .filter(d => allowedSet.has(d) && d < todayKey && Array.isArray(state.tvSchedulesByDate[d]) && state.tvSchedulesByDate[d].length > 0)
                                    .sort()
                                    .reverse();
                                const browseDate = (!selCh && state.tvBrowseDate && pastDates.includes(state.tvBrowseDate)) ? state.tvBrowseDate : '';
                                const shownList = browseDate
                                    ? computeTvTimeline(browseDate, state.tvSchedulesByDate[browseDate])
                                    : list;
                                if (!shownList.length && !pastDates.length) return '';
                                const activeInfo = selCh ? (customInfo || { mode: 'none', idx: -1, allEnded: false }) : info;
                                return `
                                <div class="clean-card p-4 space-y-2.5 lg:col-span-4">
                                    <div class="flex items-center justify-between gap-2 flex-wrap">
                                        <h3 class="text-xs font-bold text-neutral-800">অনুষ্ঠানমালা</h3>
                                        <div class="flex items-center gap-1.5">
                                            ${!selCh ? `
                                            <select aria-label="তারিখ সাবমেনু" onchange="state.tvBrowseDate = this.value; render();" class="px-2 py-0.5 rounded-lg border border-neutral-300 bg-white text-[10px] font-bold text-neutral-800 focus:outline-none focus:border-emerald-600">
                                                <option value="" ${!browseDate ? 'selected' : ''}>আজ (${esc(todayKey)})</option>
                                                ${pastDates.map(d => `<option value="${esc(d)}" ${browseDate === d ? 'selected' : ''}>গতকাল (${esc(d)})</option>`).join('')}
                                            </select>` : ''}

                                        </div>
                                    </div>
                                    <div id="tvScheduleTrack" class="flex items-stretch gap-2.5 overflow-x-auto pb-2">
                                        ${shownList.map((item, idx) => {
                                            const isArchivePlaying = !!(browseDate && state.tvArchive && state.tvArchive.dateKey === browseDate && state.tvArchive.idx === idx);
                                            const isLivePlaying = !browseDate && !state.tvArchive && activeInfo.mode === 'playing' && idx === activeInfo.idx;
                                            const isPlaying = isArchivePlaying || isLivePlaying;
                                            const isNowLiveSlot = !browseDate && activeInfo.mode === 'playing' && Date.now() >= item.startMs && Date.now() < item.endMs;
                                            const isLocked = !browseDate && !activeInfo.allEnded && Date.now() < item.startMs;
                                            const isPastToday = !browseDate && !isPlaying && (activeInfo.allEnded || Date.now() >= item.endMs);
                                            const titleLabel = item.description || item.subtitle || 'অনুষ্ঠান';
                                            const clickFn = selCh
                                                ? `playCustomChannelIndex('${esc(selCh.id)}', ${idx})`
                                                : (browseDate ? `playArchiveTv('${esc(browseDate)}', ${idx})` : `state.tvArchive = null; playTvIndex(${idx})`);
                                            return `
                                                <button type="button" ${isPlaying ? 'data-tv-active="1"' : ''} ${isNowLiveSlot ? 'data-tv-live="1"' : ''} onclick="${clickFn}" class="flex-shrink-0 w-52 px-3 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition ${isPlaying ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-bold' : isLocked ? 'bg-neutral-50 border-neutral-200 text-neutral-400 cursor-not-allowed' : 'bg-white border-neutral-200 hover:border-emerald-400 text-neutral-800'}">
                                                    <div class="min-w-0">
                                                        <span class="block text-xs font-semibold truncate">${isLocked ? '<i class="fa-solid fa-lock text-[10px] mr-1"></i>' : ''}${bnNum(idx + 1)}. ${esc(titleLabel)}</span>
                                                        <span class="block text-[10px] mt-0.5 tabular-nums ${isPlaying ? 'text-emerald-700' : 'text-neutral-500'}">${formatClockBn(item.startMs)} – ${formatClockBn(item.endMs)}${(browseDate || isPastToday) ? ' · ▶ দেখুন' : ''}</span>
                                                    </div>
                                                    <span class="text-[11px] font-bold flex-shrink-0 tabular-nums px-2 py-0.5 rounded-full ${isPlaying ? 'bg-emerald-600 text-white' : 'bg-neutral-100 text-neutral-600'}">${formatTvDurationShortBn(item)}</span>
                                                </button>`;
                                        }).join('')}
                                    </div>
                                </div>`;
                            })()}
                        </div>
                    ` : ''}

                    ${tab === 'books' && state.activeBookViewer ? (() => {
                        const bv = state.activeBookViewer;
                        const dlHref = bv.downloadUrl || bv.rawUrl || '';
                        const isPdf = bv.kind === 'pdf' || /\.pdf(\?|#|$)/i.test(String(bv.rawUrl || ''));
                        const curPage = Math.max(1, parseInt(bv.page, 10) || 1);
                        const totalPages = Math.max(0, parseInt(bv.totalPages, 10) || 0);
                        return `
                        <div class="clean-card p-3 sm:p-4 bg-white">
                            <div class="border border-neutral-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                                <div class="px-3.5 py-2.5 bg-white text-neutral-900 border-b border-neutral-200 flex items-center justify-between gap-2 flex-wrap">
                                    <div class="flex items-center gap-2 min-w-0">
                                        <i class="fa-solid fa-file-pdf text-emerald-600 text-sm flex-shrink-0"></i>
                                        <span class="text-xs font-bold whitespace-normal break-words leading-snug">${esc(bv.title)}</span>
                                        ${bv.cachedOffline ? '<span class="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full flex-shrink-0">অফলাইন সেভ</span>' : ''}
                                    </div>
                                    <div class="flex items-center gap-1.5 flex-shrink-0 flex-wrap">
                                        ${dlHref ? `
                                            <a href="${safeUrl(dlHref)}" download="${esc(bv.fileName || 'book.pdf')}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded-lg">
                                                <i class="fa-solid fa-download text-[10px]"></i> ডাউনলোড
                                            </a>
                                        ` : ''}
                                        <button type="button" onclick="closeDriveBookViewer()" class="text-xs text-neutral-500 hover:text-neutral-900 px-2 py-1 rounded-lg border border-neutral-200 bg-white"><i class="fa-solid fa-xmark"></i></button>
                                    </div>
                                </div>
                                ${isPdf ? `
                                    <div id="bkPdfToolbar" class="px-3 py-2 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between gap-2 flex-wrap text-xs">
                                        <div class="flex items-center gap-1.5">
                                            <button type="button" onclick="window.bkPdfChangePage(-1)" class="px-2.5 py-1 rounded-lg bg-white border border-neutral-300 hover:bg-neutral-100 font-bold text-neutral-800">‹ পূর্ববর্তী</button>
                                            <span class="inline-flex items-center gap-1 px-2 text-[11px] font-bold text-neutral-700">
                                                পৃষ্ঠা
                                                <input id="bkPdfPageInput" type="number" min="1" ${totalPages ? `max="${totalPages}"` : ''} value="${curPage}" onchange="window.bkPdfGoToPage(this.value)" class="w-14 px-1.5 py-0.5 text-center border border-neutral-300 rounded bg-white text-neutral-900 font-bold" />
                                                <span id="bkPdfTotalLabel">${totalPages ? '/ ' + totalPages : ''}</span>
                                            </span>
                                            <button type="button" onclick="window.bkPdfChangePage(1)" class="px-2.5 py-1 rounded-lg bg-white border border-neutral-300 hover:bg-neutral-100 font-bold text-neutral-800">পরবর্তী ›</button>
                                        </div>
                                        <div class="flex items-center gap-1.5">
                                            <button type="button" onclick="window.bkPdfZoom(-0.2)" class="px-2 py-1 rounded-lg bg-white border border-neutral-300 font-bold text-neutral-800">−</button>
                                            <span id="bkPdfZoomLabel" class="text-[11px] font-bold text-neutral-600 tabular-nums">১০০%</span>
                                            <button type="button" onclick="window.bkPdfZoom(0.2)" class="px-2 py-1 rounded-lg bg-white border border-neutral-300 font-bold text-neutral-800">+</button>
                                        </div>
                                    </div>
                                    <div id="bkPdfStatus" class="hidden px-4 py-2 text-xs font-medium text-emerald-800 bg-emerald-50 border-b border-emerald-200 text-center"></div>
                                    <div id="bkPdfCanvasWrap" class="w-full overflow-auto bg-neutral-100 flex flex-col items-center p-2 sm:p-4" style="min-height: 520px; max-height: 78vh;">
                                        <canvas id="bkPdfCanvas" class="bg-white shadow-sm rounded-sm max-w-full"></canvas>
                                        <iframe id="pdfBookIframe" src="" title="${esc(bv.title)}" class="hidden w-full border-0 bg-white block" style="height: 74vh; min-height: 500px;" allow="autoplay; fullscreen"></iframe>
                                    </div>
                                ` : `
                                    <div class="relative w-full bg-white">
                                        <iframe id="pdfBookIframe" src="${safeUrl(bv.embedUrl)}" title="${esc(bv.title)}" class="w-full border-0 bg-white block" style="height: 76vh; min-height: 520px;" allow="autoplay; fullscreen"></iframe>
                                    </div>
                                `}
                            </div>
                        </div>
                    `; })() : ''}

                    ${tab === 'flashcard' ? `
                        <div class="space-y-3 py-1">
                            <div class="text-center space-y-0.5">
                                ${(fcMode === 'iman_amol' || fcMode === 'muamalat') ? '<span class="text-[11px] font-bold text-emerald-700 block">আজকের বিষয়</span>' : ''}
                                <h3 class="text-base sm:text-lg font-bold text-neutral-900">${esc(dailyTopic.topic)}</h3>
                            </div>
                            ${(() => {
                                const len = Math.max(1, dailyTopic.cards.length);
                                const idx = Math.max(0, Math.min(len - 1, state.flashcardIdx || 0));
                                const card = dailyTopic.cards[idx];
                                const flipped = !!state.flashcardFlipped;
                                return `
                                    <div onclick="handleFlashcardTap(event)" class="clean-card fc-animate cursor-pointer select-none rounded-2xl p-6 sm:p-8 min-h-[210px] flex flex-col items-center justify-center text-center transition-all duration-300 ease-out hover:shadow-md active:scale-[0.99] ${flipped ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white'}">
                                        ${!flipped ? `
                                            <p class="text-base sm:text-lg font-bold text-neutral-900 leading-relaxed whitespace-pre-line">${esc(card.front)}</p>
                                        ` : `
                                            <p class="text-sm sm:text-base font-medium text-neutral-900 leading-relaxed whitespace-pre-line text-left w-full max-w-xl">${esc(card.back)}</p>
                                            <span class="mt-3 text-[11px] font-bold text-emerald-800">${esc(card.ref)}</span>
                                        `}
                                    </div>
                                    <div class="flex items-center justify-center gap-2 pt-1 flex-wrap">
                                        ${dailyTopic.cards.map((_, i) => `
                                            <button type="button" onclick="setFlashcardIdx(${i})" aria-label="কার্ড ${bnNum(i + 1)}" class="h-2.5 rounded-full transition-all duration-300 ${idx === i ? 'w-6 bg-emerald-600' : 'w-2.5 bg-emerald-200 hover:bg-emerald-400'}"></button>
                                        `).join('')}
                                        <button id="fcPlayBtn" type="button" onclick="toggleFlashcardVoice()" aria-label="${state.flashcardSpeaking ? 'সাউন্ড বন্ধ করুন' : 'সাউন্ড চালু করুন'}" class="w-8 h-8 rounded-full flex items-center justify-center transition ${state.flashcardSpeaking ? 'bg-emerald-600 text-white shadow-xs' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'}">
                                            <i id="fcPlayIcon" class="fa-solid ${state.flashcardSpeaking ? 'fa-pause' : 'fa-play'} text-xs ${state.flashcardSpeaking ? '' : 'ml-0.5'}"></i>
                                        </button>
                                    </div>
                                    ${(fcMode === 'iman_amol' || fcMode === 'muamalat') ? (() => {
                                        const topicList = fcMode === 'muamalat' ? MUAMALAT_TOPICS : IMAN_AMOL_TOPICS;
                                        const activeTIdx = dailyTopic.topicIdx ?? 0;
                                        return `
                                            <div class="pt-3 flex items-center justify-center gap-2 flex-wrap">
                                                ${topicList.map((tp, ti) => `
                                                    <button type="button" onclick="selectFlashcardTopic(${ti})" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border transition ${activeTIdx === ti ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs' : 'bg-white hover:bg-emerald-50 text-neutral-800 border-neutral-200'}">
                                                        <span class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${activeTIdx === ti ? 'bg-white text-emerald-700' : 'bg-emerald-50 text-emerald-700'}">${bnNum(ti + 1)}</span>
                                                        <span>${esc(tp.topic)}</span>
                                                    </button>
                                                `).join('')}
                                            </div>
                                        `;
                                    })() : ''}
                                `;
                            })()}
                        </div>
                    ` : ''}
                </main>
            `;
        }

        function renderNotifications() {
            const userNotifs = state.notifications.filter(n => n.recipientPhone === state.currentUser.phone);
            return `
                ${renderNavbar()}
                <main class="max-w-2xl mx-auto px-4 py-6 flex-grow w-full">
                    <div class="flex justify-between items-center mb-5">
                        <h2 class="text-xl font-bold text-neutral-900">বিজ্ঞপ্তি</h2>
                        ${userNotifs.length > 0 ? `
                            <button onclick="clearAllNotifications()" class="text-xs bg-neutral-900 text-white px-3 py-1.5 rounded-xl font-semibold hover:bg-neutral-800 transition">সব মুছে ফেলুন</button>
                        ` : ''}
                    </div>

                    <div class="space-y-2.5">
                        ${userNotifs.length === 0 ? '<div class="clean-card p-8 text-center text-neutral-500 text-sm">কোনো বিজ্ঞপ্তি নেই।</div>' : ''}
                        ${userNotifs.map(n => `
                            <div class="p-4 rounded-2xl border ${n.isRead ? 'bg-white border-neutral-200 opacity-80' : 'bg-emerald-50/50 border-emerald-300'} flex justify-between items-center">
                                <div class="flex items-center space-x-3 cursor-pointer flex-grow" onclick="${n.postId ? `markAsReadAndOpen('${esc(n.id)}', '${esc(n.postId)}')` : `markAsRead('${esc(n.id)}')`}">
                                    <div class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
                                        <i class="fa-solid fa-bell text-xs"></i>
                                    </div>
                                    <div>
                                        <p class="text-xs font-medium text-neutral-900">${esc(n.text)}</p>
                                        <span class="text-[10px] text-neutral-400">${timeAgo(n.createdAt, n.date)}</span>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-2 flex-shrink-0 ml-2">
                                    ${!n.isRead ? `<button onclick="markAsRead('${esc(n.id)}')" class="text-[11px] bg-emerald-600 text-white px-2.5 py-1 rounded-lg font-semibold hover:bg-emerald-700 transition">পড়া হয়েছে</button>` : '<span class="text-[10px] text-neutral-400">পঠিত</span>'}
                                    <button onclick="deleteNotification('${esc(n.id)}')" class="text-neutral-400 hover:text-neutral-900 p-1.5" title="মুছে ফেলুন"><i class="fa-solid fa-xmark"></i></button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </main>
            `;
        }

        // ---------- প্রোফাইল (শুধু সবুজ বা গ্রে ডট) ----------
        function renderProfile(targetPhone = null) {
            if (!state.currentUser) return renderBlog();
            const lookupPhone = targetPhone || state.currentUser?.phone;
            const user = state.users.find(u => u.phone === lookupPhone) || state.currentUser;
            if (!user) return renderFeed();
            const userPosts = state.posts.filter(p => p.authorPhone === user.phone);
            const pq = (state.profileQuery || '').trim().toLowerCase();
            const shownPosts = pq ? userPosts.filter(p => String(p.content || '').toLowerCase().includes(pq)) : userPosts;
            const isOwnProfile = !!(state.currentUser && user.phone === state.currentUser.phone);
            const currentEmail = isOwnProfile ? (auth.currentUser?.email || state.currentUser.email || '') : '';
            const meOnline = isUserOnline(isOwnProfile ? state.currentUser : user);

            return `
                ${renderNavbar()}
                <main class="max-w-2xl mx-auto px-4 py-6 flex-grow w-full space-y-5">
                    <div class="clean-card p-6 text-center relative">
                        <div class="relative inline-block cursor-pointer group" onclick="openProfilePhotoModal('${safeUrl(user.profilePhoto)}', '${esc(user.name)}')" title="বড় করে দেখুন">
                            <img src="${safeUrl(user.profilePhoto)}" class="w-24 h-24 rounded-full mx-auto object-cover mb-3 bg-neutral-100 group-hover:scale-105 transition">
                            <span class="absolute bottom-3.5 right-1 w-4 h-4 rounded-full ${meOnline ? 'bg-emerald-500' : 'bg-neutral-400'} border-2 border-white"></span>
                        </div>
                        <div class="flex items-center justify-center gap-2 flex-wrap">
                            <h2 class="text-xl font-bold text-neutral-900">${esc(user.name)}</h2>
                        </div>
                        ${state.currentUser ? `<p class="text-xs text-neutral-500 mt-1">মোবাইল: ${esc(user.phone)}</p>` : ''}
                        ${isOwnProfile && currentEmail ? `
                            <p class="text-xs text-neutral-700 mt-1 font-medium">
                                ইমেইল: <span class="text-emerald-800 font-semibold">${esc(currentEmail)}</span>
                            </p>
                        ` : ''}
                        <div class="flex items-center justify-center gap-1.5 mt-2 flex-wrap">
                            <span class="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-3 py-0.5 rounded-full font-semibold">${esc(user.profession)}</span>
                            ${isOwnProfile ? `
                                <button type="button" onclick="openSavedPostsModal()" aria-label="সংরক্ষিত পোস্ট" title="সংরক্ষিত পোস্ট (${bnNum((state.currentUser.savedPosts || []).length)}/৩)" class="w-7 h-7 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center justify-center transition">
                                    <i class="fa-solid fa-bookmark text-xs"></i>
                                </button>
                                <div class="relative">
                                    <button type="button" onclick="toggleProfileGear(event)" aria-label="প্রোফাইল সেটিংস" title="প্রোফাইল সেটিংস" class="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center transition">
                                        <i class="fa-solid fa-gear text-xs"></i>
                                    </button>
                                    <div id="profileGearMenu" class="hidden absolute right-0 mt-1 w-44 bg-white border border-neutral-200 rounded-xl shadow-lg z-20 py-1 text-xs text-left overflow-hidden">
                                        <button type="button" onclick="openEditProfileModal()" class="w-full text-left px-3.5 py-2 hover:bg-neutral-100 text-neutral-800 flex items-center gap-2"><i class="fa-solid fa-pen-to-square w-3.5"></i> প্রোফাইল এডিট</button>
                                        <button type="button" onclick="promptChangePassword()" class="w-full text-left px-3.5 py-2 hover:bg-neutral-100 text-neutral-800 flex items-center gap-2"><i class="fa-solid fa-key w-3.5"></i> পাসওয়ার্ড পরিবর্তন</button>
                                    </div>
                                </div>
                            ` : `
                                ${state.currentUser ? `<button type="button" onclick="startOrOpenChatWith('${esc(user.phone)}')" class="inline-flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs px-3 py-0.5 rounded-full font-semibold transition">
                                    <i class="fa-solid fa-comments text-[10px]"></i> কথোপকথন
                                </button>` : ''}
                            `}
                        </div>

                        <div class="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-neutral-100 text-center text-xs">
                            <div class="bg-neutral-50 p-2.5 rounded-xl">
                                <span class="block text-[10px] text-neutral-400 font-semibold">ঠিকানা</span>
                                <span class="font-bold text-neutral-900">${esc(user.location)}</span>
                            </div>
                            <div class="bg-neutral-50 p-2.5 rounded-xl">
                                <span class="block text-[10px] text-neutral-400 font-semibold">এসএসসি ব্যাচ</span>
                                <span class="font-bold text-neutral-900">${esc(user.sscBatch)}</span>
                            </div>
                            <div class="bg-neutral-50 p-2.5 rounded-xl">
                                <span class="block text-[10px] text-neutral-400 font-semibold">পোস্ট</span>
                                <span class="font-bold text-neutral-900">${bnNum(userPosts.length)}টি</span>
                            </div>
                        </div>

                        ${state.currentUser?.isEditor && !isOwnProfile ? `
                            <div class="mt-4 pt-4 border-t border-neutral-100 bg-neutral-100 p-3 rounded-xl text-xs text-neutral-800 flex justify-between items-center">
                                <span><strong>অ্যাডমিন নিয়ন্ত্রণ</strong></span>
                                <button onclick="adminDeleteUser('${esc(user.phone)}')" class="bg-neutral-900 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-rose-600 transition">ইউজার ডিলিট</button>
                            </div>
                        ` : ''}
                    </div>

                    ${isOwnProfile ? renderPostComposer('profile') : ''}
                    <h3 class="text-base font-bold text-neutral-900">${isOwnProfile ? 'আপনার পোস্টসমূহ' : `${esc(user.name)}-এর পোস্টসমূহ`} (${bnNum(userPosts.length)})</h3>
                    <input id="profilePostSearch" type="search" value="${esc(state.profileQuery || '')}" oninput="state.profileQuery = this.value; render()" placeholder="এই প্রোফাইলের পোস্টে খুঁজুন" class="w-full px-4 py-2.5 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm bg-white">
                    <div class="space-y-4">
                        ${shownPosts.length === 0 ? `<p class="text-center text-neutral-500 py-6 clean-card text-sm">${pq ? 'কোনো পোস্ট মেলেনি।' : 'কোনো পোস্ট নেই।'}</p>` : ''}
                        ${shownPosts.map(post => renderPostCard(post)).join('')}
                    </div>
                </main>
            `;
        }

        function renderAllMembers() {
            if (!state.currentUser) return renderBlog();
            const q = (state.memberQuery || '').trim().toLowerCase();
            const visibleUsers = state.users.filter(u =>
                !q || [u.name, u.location, u.sscBatch, u.profession].join(' ').toLowerCase().includes(q)
            );

            return `
                ${renderNavbar()}
                <main class="max-w-2xl mx-auto px-4 py-6 flex-grow w-full">
                    <h2 class="text-xl font-bold mb-4 text-neutral-900">সকল সদস্য (${bnNum(visibleUsers.length)})</h2>
                    <input id="memberSearch" type="search" value="${esc(state.memberQuery || '')}" oninput="state.memberQuery = this.value; render()" placeholder="নাম, ঠিকানা, পেশা বা ব্যাচ দিয়ে খুঁজুন" class="w-full mb-4 px-4 py-2.5 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm bg-white">
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        ${visibleUsers.map(u => `
                            <div class="clean-card p-3.5 flex items-center justify-between gap-2">
                                <div class="flex items-center space-x-3 cursor-pointer min-w-0" onclick="viewUserProfile('${esc(u.phone)}')">
                                    <div class="relative flex-shrink-0">
                                        <img src="${safeUrl(u.profilePhoto)}" class="w-11 h-11 rounded-full object-cover">
                                        <span class="absolute bottom-0 right-0 w-3 h-3 rounded-full ${isUserOnline(u) ? 'bg-emerald-500' : 'bg-neutral-400'} border-2 border-white"></span>
                                    </div>
                                    <div class="min-w-0">
                                        <div class="flex items-center gap-1.5 flex-wrap">
                                            <h4 class="font-bold text-sm text-neutral-900 truncate">${esc(u.name)}</h4>
                                        </div>
                                        <span class="text-[11px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-medium">${esc(u.profession)}</span>
                                        <p class="text-[11px] text-neutral-500 mt-0.5 truncate">ব্যাচ: ${esc(u.sscBatch)} | ${esc(u.location)}</p>
                                    </div>
                                </div>
                                <div class="flex flex-col gap-1 flex-shrink-0">
                                    <button onclick="viewUserProfile('${esc(u.phone)}')" class="bg-neutral-100 text-neutral-900 hover:bg-emerald-600 hover:text-white px-3 py-1 rounded-xl text-xs font-semibold transition">প্রোফাইল</button>
                                    ${state.currentUser && u.phone !== state.currentUser.phone ? `<button onclick="startOrOpenChatWith('${esc(u.phone)}')" class="bg-emerald-50 text-emerald-800 hover:bg-emerald-600 hover:text-white border border-emerald-200 px-3 py-1 rounded-xl text-xs font-semibold transition">চ্যাট</button>` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </main>
            `;
        }

        // ---------- এডিটর প্যানেল ----------
        function renderEditorPanel() {
            if (!state.currentUser?.isEditor) return renderFeed();
            const reactCount = p => Object.values(p.reactions || {}).reduce((a, r) => a + r.length, 0);
            const q = (state.adminQuery || '').trim().toLowerCase();
            const shownUsers = state.users.filter(u =>
                !q || [u.name, u.phone, u.sscBatch, u.location].join(' ').toLowerCase().includes(q)
            );
            const pop = state.popupConfig || { image: '', text: '', duration: 8, targetPage: 'all', active: false };
            const allowedKeys = getAllowedTvDateKeys();
            const selectedDate = allowedKeys.includes(state.editorSelectedDate) ? state.editorSelectedDate : getTodayKeyBD();
            state.editorSelectedDate = selectedDate;
            const draftByDate = state.tvDraftByDate || pruneTvMap(state.tvSchedulesByDate || {});
            const draftStartByDate = state.tvDraftStartByDate || pruneTvMap(state.tvStartByDate || {});
            const dateVideos = draftByDate[selectedDate] || [];
            const channels = state.tvChannels || [];

            return `
                ${renderNavbar()}
                <main class="max-w-3xl mx-auto px-4 py-6 flex-grow w-full space-y-5">
                    <h2 class="text-xl font-bold text-neutral-900 flex items-center gap-2">
                        <i class="fa-solid fa-sliders text-emerald-700"></i> এডিটর ও অ্যাডমিন প্যানেল
                    </h2>

                    <div class="grid grid-cols-3 gap-3">
                        <div class="clean-card p-4 text-center">
                            <div class="text-2xl font-bold text-neutral-900">${bnNum(state.users.length)}</div>
                            <div class="text-xs text-neutral-500">মোট সদস্য</div>
                        </div>
                        <div class="soft-green-box p-4 text-center">
                            <div class="text-2xl font-bold text-emerald-800">${bnNum(state.posts.length)}</div>
                            <div class="text-xs text-emerald-700">মোট পোস্ট</div>
                        </div>
                        <div class="clean-card p-4 text-center">
                            <div class="text-2xl font-bold text-neutral-900">${bnNum(state.posts.reduce((a, p) => a + reactCount(p), 0))}</div>
                            <div class="text-xs text-neutral-500">মোট প্রতিক্রিয়া</div>
                        </div>
                    </div>

                    ${(() => {
                        const pendingUsers = state.users.filter(u => u.verified === false);
                        return `
                        <div class="clean-card p-4 space-y-2.5 ${pendingUsers.length ? 'ring-2 ring-amber-300' : ''}">
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2"><i class="fa-solid fa-user-check text-amber-600"></i> যাচাইয়ের অপেক্ষায় আইডি</h3>
                                <span class="text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full">${bnNum(pendingUsers.length)}টি</span>
                            </div>
                            ${pendingUsers.length === 0 ? '<p class="text-xs text-neutral-500">এখন কোনো আইডি অপেক্ষায় নেই।</p>' : pendingUsers.map(u => `
                                <div class="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2.5">
                                    <div class="flex items-start gap-3">
                                        <img src="${safeUrl(u.profilePhoto)}" alt="${esc(u.name)}" class="w-11 h-11 rounded-full object-cover bg-white border border-neutral-200 flex-shrink-0">
                                        <div class="min-w-0 flex-grow space-y-0.5">
                                            <p class="text-xs sm:text-sm font-bold text-neutral-900">${esc(u.name)}</p>
                                            <p class="text-[11px] text-neutral-700"><span class="font-semibold">মোবাইল:</span> ${esc(u.phone || 'নেই')}</p>
                                            <p class="text-[11px] text-neutral-700"><span class="font-semibold">পেশা:</span> ${esc(u.profession || 'নেই')}</p>
                                            <p class="text-[11px] text-neutral-700"><span class="font-semibold">ঠিকানা:</span> ${esc(u.location || 'নেই')} · <span class="font-semibold">এসএসসি:</span> ${esc(u.sscBatch || 'নেই')}</p>
                                            ${u.email ? `<p class="text-[11px] text-neutral-600"><span class="font-semibold">ইমেইল:</span> ${esc(u.email)}</p>` : ''}
                                        </div>
                                    </div>
                                    <div class="flex items-center justify-end gap-2 pt-1 border-t border-neutral-200/70">
                                        <button type="button" onclick="verifyMember('${esc(u.uid)}')" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">অ্যাপ্রুভ</button>
                                        <button type="button" onclick="deletePendingMember('${esc(u.uid)}')" class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold">ডিলিট</button>
                                    </div>
                                </div>`).join('')}
                        </div>`;
                    })()}

                    <div class="clean-card p-4 space-y-3">
                        <div class="flex items-center justify-between gap-2 flex-wrap">
                            <div>
                                <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2"><i class="fa-solid fa-tv text-emerald-700"></i> বৈঠকখানা টিভি</h3>
                                <p class="text-[11px] text-neutral-500">${state.mainTvHidden ? 'এখন সবার কাছ থেকে লুকানো আছে' : 'এখন সবাই দেখতে পাচ্ছে'}</p>
                            </div>
                            <button type="button" onclick="toggleMainTvHidden()" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${state.mainTvHidden ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-amber-800 border-amber-300'}">${state.mainTvHidden ? 'দেখান' : 'লুকান'}</button>
                        </div>
                        <div class="flex items-center justify-between gap-2 flex-wrap border-t border-neutral-100 pt-3">
                            <div>
                                <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2"><i class="fa-solid fa-layer-group text-emerald-700"></i> ফ্ল্যাশকার্ড অটো-আপডেট</h3>
                                <p class="text-[11px] text-neutral-500">কত ঘণ্টা পর পর নতুন বিষয় আসবে (২৪ = প্রতিদিন)</p>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <input id="flashcardSyncInput" type="number" min="0.25" step="0.25" value="${esc(String(flashcardSyncHours))}" class="w-20 px-2 py-1.5 rounded-lg border border-neutral-300 text-xs text-center">
                                <button type="button" onclick="saveFlashcardSync()" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">সেভ</button>
                            </div>
                        </div>
                        <div class="border-t border-neutral-100 pt-3 space-y-3">
                            <div class="flex items-center justify-between gap-2 flex-wrap">
                                <div>
                                    <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2"><i class="fa-solid fa-wand-magic-sparkles text-emerald-700"></i> ফ্ল্যাশকার্ড নতুন রাউন্ড (ইন্টারনেট থেকে কার্ড)</h3>
                                    <p class="text-[11px] text-neutral-500">ইসলামিক ও সাধারণ সাইট থেকে তথ্য নিয়ে নতুন রাউন্ডের কার্ড তৈরি করুন</p>
                                </div>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                <input id="fcGenTitle" type="text" value="${esc(state.fcDraftRound?.title || '')}" oninput="if(state.fcDraftRound) state.fcDraftRound.title = this.value" placeholder="রাউন্ডের নাম (যেমন: সীরাত / বিজ্ঞান)" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                <select id="fcGenCat" onchange="if(state.fcDraftRound) state.fcDraftRound.category = this.value" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                    <option value="islamic" ${state.fcDraftRound?.category !== 'general' ? 'selected' : ''}>ইসলামিক সাইট (কুরআন/হাদিস/উইকি)</option>
                                    <option value="general" ${state.fcDraftRound?.category === 'general' ? 'selected' : ''}>সাধারণ সাইট (বিজ্ঞান/ইতিহাস/উইকি)</option>
                                </select>
                                <input id="fcGenTopic" type="text" value="${esc(state.fcDraftRound?.topic || '')}" oninput="if(state.fcDraftRound) state.fcDraftRound.topic = this.value" placeholder="বিষয় লিখুন (যেমন: সূরা মূলক, রমজান, সৌরজগৎ)" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                            </div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <button type="button" onclick="generateFlashcardRoundFromInternet()" ${state.fcDraftRound?.loading ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold inline-flex items-center gap-1.5">
                                    <i class="fa-solid ${state.fcDraftRound?.loading ? 'fa-spinner fa-spin' : 'fa-globe'}"></i> ${state.fcDraftRound?.loading ? 'তথ্য আনা হচ্ছে...' : 'ইন্টারনেট থেকে কার্ড বানান'}
                                </button>
                                <button type="button" onclick="addManualDraftFlashcard()" class="px-3 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">+ ম্যানুয়াল কার্ড</button>
                                ${(state.fcDraftRound?.cards || []).length > 0 ? `<button type="button" onclick="saveCustomFlashcardRound()" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">নতুন রাউন্ড সেভ করুন (${bnNum(state.fcDraftRound.cards.length)}টি)</button>` : ''}
                            </div>
                            ${(state.fcDraftRound?.cards || []).length > 0 ? `
                                <div class="space-y-2 max-h-72 overflow-y-auto pr-1">
                                    ${state.fcDraftRound.cards.map((c, ci) => `
                                        <div class="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                                            <div class="flex items-center justify-between gap-2">
                                                <span class="text-[11px] font-bold text-emerald-800">কার্ড ${bnNum(ci + 1)}</span>
                                                <button type="button" onclick="removeDraftFlashcard(${ci})" class="text-[11px] font-bold text-rose-600 hover:underline">মুছুন</button>
                                            </div>
                                            <input type="text" value="${esc(c.front)}" oninput="state.fcDraftRound.cards[${ci}].front = this.value" placeholder="সামনের লেখা / প্রশ্ন / আরবি" class="w-full px-2.5 py-1.5 rounded-lg border border-neutral-300 text-xs bg-white">
                                            <textarea rows="2" oninput="state.fcDraftRound.cards[${ci}].back = this.value" placeholder="পিছনের উত্তর / অর্থ" class="w-full px-2.5 py-1.5 rounded-lg border border-neutral-300 text-xs bg-white">${esc(c.back)}</textarea>
                                            <input type="text" value="${esc(c.ref || '')}" oninput="state.fcDraftRound.cards[${ci}].ref = this.value" placeholder="তথ্যসূত্র" class="w-full px-2.5 py-1 rounded-lg border border-neutral-200 text-[11px] bg-white">
                                        </div>
                                    `).join('')}
                                </div>
                            ` : ''}
                            ${(state.customFlashcards || []).length > 0 ? `
                                <div class="pt-2 border-t border-neutral-100 space-y-1.5">
                                    <p class="text-[11px] font-bold text-neutral-700">সেভ করা রাউন্ডসমূহ:</p>
                                    <div class="flex flex-wrap gap-2">
                                        ${state.customFlashcards.map(cf => `
                                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 text-[11px] font-bold">
                                                ${esc(cf.title)} (${bnNum((cf.cards || []).length)})
                                                <button type="button" onclick="deleteCustomFlashcardRound('${esc(cf.id)}')" class="text-rose-600 hover:text-rose-800 ml-1" title="মুছুন">×</button>
                                            </span>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </div>

                    <!-- ১. টেলিভিশন শিডিউল -->
                    ${(() => {
                        const timeline = computeTvTimeline(selectedDate, dateVideos);
                        const totalDurMin = Math.round(timeline.reduce((a, x) => a + (x.durMs || 0), 0) / 60000);
                        const nowMs = Date.now();
                        const [yestKey, todayKey, tomKey] = getAllowedTvDateKeys();
                        return `
                        <details ${state.editorOpenSections?.tv !== false ? 'open' : ''} ontoggle="if(state.editorOpenSections) state.editorOpenSections.tv = this.open" class="clean-card border-emerald-200 overflow-hidden group">
                            <summary class="px-5 py-3.5 flex items-center justify-between gap-2 cursor-pointer select-none bg-emerald-50/40 hover:bg-emerald-50 transition">
                                <span class="font-bold text-neutral-900 text-sm flex items-center gap-2">
                                    <i class="fa-solid fa-tv text-emerald-600"></i> ১. টেলিভিশন শিডিউল
                                </span>
                                <div class="flex items-center gap-2">
                                    <span class="text-[11px] bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full font-bold tabular-nums">${bnNum(dateVideos.length)}টি · ${bnNum(totalDurMin)} মি.</span>
                                    ${state.tvDraftDirty ? '<span class="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>' : ''}
                                    <i class="fa-solid fa-chevron-down text-xs text-neutral-500 group-open:rotate-180 transition"></i>
                                </div>
                            </summary>
                            <div class="p-5 space-y-4 border-t border-neutral-100">
                                <div class="flex items-center justify-between flex-wrap gap-2">
                                    <div class="flex items-center gap-1.5 flex-wrap">
                                        <button type="button" onclick="state.editorSelectedDate='${yestKey}';render();" class="px-2.5 py-1.5 rounded-lg text-xs font-bold border ${selectedDate === yestKey ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-neutral-700 border-neutral-300 hover:bg-emerald-50'}">গতকাল (${esc(yestKey)})</button>
                                        <button type="button" onclick="state.editorSelectedDate='${todayKey}';render();" class="px-2.5 py-1.5 rounded-lg text-xs font-bold border ${selectedDate === todayKey ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-neutral-700 border-neutral-300 hover:bg-emerald-50'}">আজ (${esc(todayKey)})</button>
                                        <button type="button" onclick="state.editorSelectedDate='${tomKey}';render();" class="px-2.5 py-1.5 rounded-lg text-xs font-bold border ${selectedDate === tomKey ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-neutral-700 border-neutral-300 hover:bg-emerald-50'}">আগামীকাল (${esc(tomKey)})</button>
                                    </div>
                                    <button type="button" onclick="publishTvSchedule()" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-xs transition ${state.tvDraftDirty ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse' : 'bg-emerald-600 hover:bg-emerald-700 text-white'}">
                                        <i class="fa-solid fa-cloud-arrow-up"></i> Publish করুন
                                    </button>
                                </div>

                                <div class="bg-neutral-50 p-3 rounded-xl border border-neutral-200 flex items-center justify-between gap-2 flex-wrap">
                                    <div class="flex items-center gap-2">
                                        <label class="text-[11px] font-bold text-neutral-700">শুরুর সময়:</label>
                                        <input type="time" id="tvStartTime" value="${esc(draftStartByDate[selectedDate] || '00:00')}" class="px-2.5 py-1 rounded-lg border border-neutral-300 text-xs bg-white tabular-nums">
                                        <button type="button" onclick="handleSaveTvStart()" class="bg-neutral-900 hover:bg-neutral-800 text-white px-3 py-1 rounded-lg text-xs font-bold">সেট</button>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <button type="button" onclick="copyPreviousTvSchedule('${esc(selectedDate)}')" class="text-[11px] font-bold text-emerald-800 hover:underline">আগের দিনের কপি</button>
                                        ${dateVideos.length > 0 ? `<button type="button" onclick="clearTvDaySchedule('${esc(selectedDate)}')" class="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-2.5 py-1 rounded-lg text-xs font-bold">সব মুছুন</button>` : ''}
                                    </div>
                                </div>

                                <form onsubmit="handleAddTvVideo(event)" class="space-y-3 bg-neutral-50 p-4 rounded-xl border border-neutral-200">
                                    <div class="flex gap-2">
                                        <textarea id="tvLink" rows="2" oninput="clearTimeout(window._tvMetaTimer); window._tvMetaTimer = setTimeout(() => autoDetectTvVideoMeta(true), 600);" onchange="autoDetectTvVideoMeta(true)" required placeholder="YouTube Video / Playlist লিংক বা Embed Code" class="flex-grow px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none"></textarea>
                                        <button type="button" onclick="autoDetectTvVideoMeta(false)" class="bg-neutral-900 hover:bg-neutral-800 text-white px-3 py-2 rounded-xl text-xs font-bold flex-shrink-0">Auto তথ্য</button>
                                    </div>
                                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        <input type="text" id="tvDesc" required placeholder="অনুষ্ঠানের শিরোনাম" class="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                        <input type="text" id="tvSubtitle" placeholder="ভিডিওর Subtitle (Auto)" class="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                    </div>
                                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                        <select id="tvDurationMode" onchange="toggleTvDurationModeUI()" class="w-full px-2.5 py-2 rounded-xl border border-neutral-300 text-xs bg-white">
                                            <option value="auto" selected>Auto Duration</option>
                                            <option value="manual">Manual</option>
                                        </select>
                                        <div class="grid grid-cols-2 gap-1">
                                            <input type="number" id="tvDuration" min="0" max="600" value="15" required placeholder="মি." class="w-full px-2 py-2 rounded-xl border border-neutral-300 text-xs bg-white tabular-nums">
                                            <input type="number" id="tvDurationSec" min="0" max="59" value="0" placeholder="সে." class="w-full px-2 py-2 rounded-xl border border-neutral-300 text-xs bg-white tabular-nums">
                                        </div>
                                        <input type="time" id="tvItemStart" title="Start Time" class="w-full px-2.5 py-2 rounded-xl border border-neutral-300 text-xs bg-white tabular-nums">
                                        <input type="time" id="tvItemEnd" title="End Time" class="w-full px-2.5 py-2 rounded-xl border border-neutral-300 text-xs bg-white tabular-nums">
                                    </div>
                                    <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold">অনুষ্ঠান যোগ করুন</button>
                                </form>

                                ${timeline.length > 0 ? `
                                    <div class="overflow-x-auto rounded-xl border border-neutral-200">
                                        <table class="w-full text-left border-collapse text-xs">
                                            <thead>
                                                <tr class="bg-neutral-100 text-neutral-700 border-b border-neutral-200 text-[11px]">
                                                    <th class="py-2 px-3 font-bold">#</th>
                                                    <th class="py-2 px-3 font-bold">সময়</th>
                                                    <th class="py-2 px-3 font-bold">অনুষ্ঠান</th>
                                                    <th class="py-2 px-3 font-bold text-right">অ্যাকশন</th>
                                                </tr>
                                            </thead>
                                            <tbody class="divide-y divide-neutral-100 bg-white">
                                                ${timeline.map((item, idx) => {
                                                    const isLive = nowMs >= item.startMs && nowMs < item.endMs;
                                                    return `
                                                    <tr class="${isLive ? 'bg-emerald-50/70' : ''}">
                                                        <td class="py-2 px-3 font-bold tabular-nums">${bnNum(idx + 1)}</td>
                                                        <td class="py-2 px-3 whitespace-nowrap tabular-nums">
                                                            <span class="font-bold text-neutral-900">${formatClockBn(item.startMs)} – ${formatClockBn(item.endMs)}</span>
                                                            ${isLive ? '<span class="ml-1 bg-rose-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">LIVE</span>' : ''}
                                                        </td>
                                                        <td class="py-2 px-3 max-w-[220px] truncate font-semibold text-neutral-900">${esc(item.description)}</td>
                                                        <td class="py-2 px-3 whitespace-nowrap text-right">
                                                            <div class="inline-flex items-center gap-1">
                                                                ${idx > 0 ? `<button type="button" onclick="moveTvVideo('${esc(selectedDate)}', ${idx}, -1)" class="w-6 h-6 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center"><i class="fa-solid fa-arrow-up text-[10px]"></i></button>` : ''}
                                                                ${idx < timeline.length - 1 ? `<button type="button" onclick="moveTvVideo('${esc(selectedDate)}', ${idx}, 1)" class="w-6 h-6 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center"><i class="fa-solid fa-arrow-down text-[10px]"></i></button>` : ''}
                                                                <button type="button" onclick="openEditTvVideoModal('${esc(selectedDate)}', ${idx})" class="w-6 h-6 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 flex items-center justify-center"><i class="fa-solid fa-pen text-[10px]"></i></button>
                                                                <button type="button" onclick="deleteTvVideo('${esc(selectedDate)}', ${idx})" class="w-6 h-6 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center"><i class="fa-solid fa-trash text-[10px]"></i></button>
                                                            </div>
                                                        </td>
                                                    </tr>`;
                                                }).join('')}
                                            </tbody>
                                        </table>
                                    </div>
                                ` : '<p class="text-center py-4 text-xs text-neutral-500">এই তারিখের জন্য কোনো অনুষ্ঠান নেই।</p>'}
                            </div>
                        </details>`;
                    })()}

                    <!-- ২. অন্যান্য টিভি চ্যানেল -->
                    <details ${state.editorOpenSections?.channels ? 'open' : ''} ontoggle="if(state.editorOpenSections) state.editorOpenSections.channels = this.open" class="clean-card overflow-hidden group">
                        <summary class="px-5 py-3.5 flex items-center justify-between gap-2 cursor-pointer select-none hover:bg-neutral-50 transition">
                            <span class="font-bold text-neutral-900 text-sm flex items-center gap-2">
                                <i class="fa-solid fa-circle-plus text-emerald-600"></i> ২. অন্যান্য টিভি চ্যানেল
                            </span>
                            <div class="flex items-center gap-2">
                                <span class="text-[11px] bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">${bnNum(channels.length)}টি</span>
                                <i class="fa-solid fa-chevron-down text-xs text-neutral-500 group-open:rotate-180 transition"></i>
                            </div>
                        </summary>
                        <div class="p-5 space-y-3 border-t border-neutral-100">
                            <form onsubmit="handleAddOtherChannel(event)" class="space-y-2.5 bg-neutral-50 p-3.5 rounded-xl border border-neutral-200">
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                    <select id="otherChannelType" onchange="onOtherChannelTypeChange()" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white font-bold text-neutral-800 focus:border-emerald-600 focus:outline-none">
                                        <option value="custom" selected>Custom (বৈঠকখানা টিভির মতো)</option>
                                        <option value="youtube_live">YouTube Live</option>
                                        <option value="m3u8">M3U8 (HLS)</option>
                                    </select>
                                    <input type="text" id="otherChannelName" required placeholder="নতুন চ্যানেলের নাম" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                    <input type="url" id="otherChannelLogo" placeholder="লোগো ছবির লিংক (ঐচ্ছিক)" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                </div>
                                <div class="flex gap-2 items-start">
                                    <textarea id="otherChannelUrl" rows="2" required placeholder="এক বা একাধিক YouTube ভিডিও বা প্লেলিস্ট লিংক (প্লেলিস্ট দিলে অটো ২৪ ঘণ্টার এলোমেলো অনুষ্ঠানমালা তৈরি হবে, টাইটেল লাগবে না)" class="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none"></textarea>
                                    <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex-shrink-0">যোগ</button>
                                </div>
                            </form>
                            ${channels.length > 0 ? `
                                <div class="flex flex-wrap gap-2">
                                    ${channels.map((ch, idx) => {
                                        const ct = getChannelType(ch);
                                        const ctLabel = ct === 'youtube_live' ? 'YT Live' : ct === 'm3u8' ? 'M3U8' : 'Custom';
                                        return `
                                        <div class="flex items-center gap-1.5 ${ch.hidden ? 'bg-neutral-100 border-neutral-300 opacity-80' : 'bg-white border-neutral-200'} border px-3 py-1.5 rounded-full">
                                            <img src="${safeUrl(ch.logoUrl || getAutoAvatar())}" alt="${esc(ch.name)}" class="w-6 h-6 rounded-full object-cover border border-emerald-300">
                                            <span class="text-xs font-bold text-neutral-900">${esc(ch.name)}</span>
                                            <span class="text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-0.5 rounded-full">${ctLabel}</span>
                                            ${ch.hidden ? `<span class="text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded-full">লুকানো</span>` : ''}
                                            ${idx > 0 ? `<button type="button" onclick="moveOtherChannel(${idx}, -1)" title="সামনে নিন" class="text-neutral-600 hover:text-neutral-900 text-[10px] px-0.5"><i class="fa-solid fa-arrow-left"></i></button>` : ''}
                                            ${idx < channels.length - 1 ? `<button type="button" onclick="moveOtherChannel(${idx}, 1)" title="পিছনে নিন" class="text-neutral-600 hover:text-neutral-900 text-[10px] px-0.5"><i class="fa-solid fa-arrow-right"></i></button>` : ''}
                                            <button type="button" onclick="toggleOtherChannelHidden('${esc(ch.id)}')" title="${ch.hidden ? 'দেখান' : 'লুকান'}" class="${ch.hidden ? 'text-amber-700' : 'text-neutral-600 hover:text-neutral-900'} text-xs px-1"><i class="fa-solid ${ch.hidden ? 'fa-eye-slash' : 'fa-eye'}"></i></button>
                                            <button type="button" onclick="editOtherChannel('${esc(ch.id)}')" class="text-emerald-700 text-xs px-1"><i class="fa-solid fa-pen"></i></button>
                                            <button type="button" onclick="deleteOtherChannel('${esc(ch.id)}')" class="text-rose-600 text-xs px-1"><i class="fa-solid fa-xmark"></i></button>
                                        </div>`;
                                    }).join('')}
                                </div>
                            ` : ''}
                        </div>
                    </details>

                    <!-- ৩. প্রয়োজনীয় সাইট -->
                    <details ${state.editorOpenSections?.sites ? 'open' : ''} ontoggle="if(state.editorOpenSections) state.editorOpenSections.sites = this.open" class="clean-card overflow-hidden group">
                        <summary class="px-5 py-3.5 flex items-center justify-between gap-2 cursor-pointer select-none hover:bg-neutral-50 transition">
                            <span class="font-bold text-neutral-900 text-sm flex items-center gap-2">
                                <i class="fa-solid fa-globe text-emerald-600"></i> ৩. প্রয়োজনীয় সাইট (বুকমার্ক)
                            </span>
                            <div class="flex items-center gap-2">
                                <span class="text-[11px] bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">${bnNum((state.essentialSites || []).length)}টি</span>
                                <i class="fa-solid fa-chevron-down text-xs text-neutral-500 group-open:rotate-180 transition"></i>
                            </div>
                        </summary>
                        <div class="p-5 space-y-3 border-t border-neutral-100">
                            <form onsubmit="handleAddEssentialSite(event)" class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-neutral-50 p-3.5 rounded-xl border border-neutral-200">
                                <input type="text" id="essentialSiteName" required placeholder="সাইটের নাম" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                <input type="url" id="essentialSiteLogo" placeholder="লোগো লিংক (ঐচ্ছিক)" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                <div class="flex gap-2">
                                    <input type="url" id="essentialSiteUrl" required placeholder="https://example.com" class="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                    <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex-shrink-0">যোগ</button>
                                </div>
                            </form>
                            ${(state.essentialSites || []).length > 0 ? `
                                <div class="flex flex-wrap gap-2">
                                    ${(state.essentialSites || []).map((s, idx, arr) => `
                                        <div class="flex items-center gap-1.5 bg-white border border-neutral-200 px-3 py-1.5 rounded-full">
                                            <img src="${safeUrl(s.logoUrl || getSiteFaviconUrl(s.url))}" alt="${esc(s.name)}" class="w-6 h-6 rounded-full object-cover border border-emerald-300">
                                            <span class="text-xs font-bold text-neutral-900">${esc(s.name)}</span>
                                            ${idx > 0 ? `<button type="button" onclick="moveEssentialSite(${idx}, -1)" title="সামনে নিন" class="text-neutral-600 hover:text-neutral-900 text-[10px] px-0.5"><i class="fa-solid fa-arrow-left"></i></button>` : ''}
                                            ${idx < arr.length - 1 ? `<button type="button" onclick="moveEssentialSite(${idx}, 1)" title="পিছনে নিন" class="text-neutral-600 hover:text-neutral-900 text-[10px] px-0.5"><i class="fa-solid fa-arrow-right"></i></button>` : ''}
                                            <button type="button" onclick="editEssentialSite('${esc(s.id)}')" class="text-emerald-700 text-xs px-1"><i class="fa-solid fa-pen"></i></button>
                                            <button type="button" onclick="deleteEssentialSite('${esc(s.id)}')" class="text-rose-600 text-xs px-1"><i class="fa-solid fa-xmark"></i></button>
                                        </div>
                                    `).join('')}
                                </div>
                            ` : ''}
                        </div>
                    </details>

                    <!-- ৪. বই (PDF / Google Drive) -->
                    <details ${state.editorOpenSections?.books ? 'open' : ''} ontoggle="if(state.editorOpenSections) state.editorOpenSections.books = this.open" class="clean-card overflow-hidden group">
                        <summary class="px-5 py-3.5 flex items-center justify-between gap-2 cursor-pointer select-none hover:bg-neutral-50 transition">
                            <span class="font-bold text-neutral-900 text-sm flex items-center gap-2">
                                <i class="fa-solid fa-book text-emerald-600"></i> ৪. বই (PDF / Google Drive)
                            </span>
                            <div class="flex items-center gap-2">
                                <span class="text-[11px] bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">${bnNum((state.driveBooks || []).length)}টি</span>
                                <i class="fa-solid fa-chevron-down text-xs text-neutral-500 group-open:rotate-180 transition"></i>
                            </div>
                        </summary>
                        <div class="p-5 space-y-3 border-t border-neutral-100">
                            <form onsubmit="handleAddDriveBook(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-neutral-50 p-3.5 rounded-xl border border-neutral-200">
                                <input type="text" id="driveBookTitle" required placeholder="বইয়ের নাম" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                <div class="flex gap-2">
                                    <input type="url" id="driveBookUrl" required placeholder="Google Drive / PDF লিংক" class="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                    <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex-shrink-0">যোগ</button>
                                </div>
                            </form>
                            ${(state.driveBooks || []).length > 0 ? `
                                <div class="space-y-1.5 max-h-48 overflow-y-auto">
                                    ${(state.driveBooks || []).map((b, idx, arr) => `
                                        <div class="flex items-center justify-between gap-2 bg-white border border-neutral-200 px-3 py-2 rounded-xl text-xs">
                                            <span class="font-bold text-neutral-900 truncate">${esc(b.title)}</span>
                                            <div class="inline-flex items-center gap-1 flex-shrink-0">
                                                ${idx > 0 ? `<button type="button" onclick="moveDriveBook(${idx}, -1)" title="উপরে নিন" class="w-6 h-6 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center"><i class="fa-solid fa-arrow-up text-[10px]"></i></button>` : ''}
                                                ${idx < arr.length - 1 ? `<button type="button" onclick="moveDriveBook(${idx}, 1)" title="নিচে নিন" class="w-6 h-6 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center"><i class="fa-solid fa-arrow-down text-[10px]"></i></button>` : ''}
                                                <button type="button" onclick="deleteDriveBook('${esc(b.id)}')" class="text-rose-600 hover:text-rose-800 px-1.5"><i class="fa-solid fa-trash-can"></i></button>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            ` : ''}
                        </div>
                    </details>

                    <!-- ৫. স্টোরি কার্ড (সংবাদ, কুরআন, হাদিস, কবিতা) -->
                    <details ${state.editorOpenSections?.stories ? 'open' : ''} ontoggle="if(state.editorOpenSections) state.editorOpenSections.stories = this.open" class="clean-card overflow-hidden group">
                        <summary class="px-5 py-3.5 flex items-center justify-between gap-2 cursor-pointer select-none hover:bg-neutral-50 transition">
                            <span class="font-bold text-neutral-900 text-sm flex items-center gap-2">
                                <i class="fa-solid fa-wand-magic-sparkles text-emerald-600"></i> ৫. স্টোরি কার্ড (সংবাদ, কুরআন, হাদিস, কবিতা)
                            </span>
                            <div class="flex items-center gap-2">
                                <span class="text-[11px] bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">${bnNum(fixedStories.length)}টি</span>
                                <i class="fa-solid fa-chevron-down text-xs text-neutral-500 group-open:rotate-180 transition"></i>
                            </div>
                        </summary>
                        <div class="p-5 space-y-3 border-t border-neutral-100">
                            <p class="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">কুরআন, হাদিস ও কবিতা প্রতি ২৪ ঘণ্টা পরপর এবং সংবাদ প্রতি ৫ ঘণ্টা পরপর স্বয়ংক্রিয়ভাবে আপডেট হয়।</p>
                            <p class="text-[11px] text-neutral-500">
                                সংবাদ Sync: ${newsUpdatedAt ? timeAgo(newsUpdatedAt) : 'এখনো হয়নি'} · কুরআন ও হাদিস Sync: ${otherUpdatedAt ? timeAgo(otherUpdatedAt) : 'এখনো হয়নি'}
                            </p>
                            ${fixedStories.map((st, i) => {
                                const ls = liveStory(st);
                                const manual = st.mode === 'manual';
                                const syncHrs = (st.id === 'news' ? 5 : (['quran', 'hadith', 'poem'].includes(st.id) ? 24 : (st.syncHours || 1)));
                                return `
                                <div class="rounded-xl border ${manual ? 'border-amber-300 bg-amber-50/50' : 'border-neutral-200 bg-neutral-50'} p-3 space-y-2">
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="text-xs font-bold text-neutral-900">কার্ড ${bnNum(i + 1)}: ${esc(ls.title)}</span>
                                        <div class="inline-flex items-center gap-1.5">
                                            ${i > 0 ? `<button type="button" onclick="moveStoryCard(${i}, -1)" title="উপরে নিন" class="w-6 h-6 rounded-lg bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-700 flex items-center justify-center"><i class="fa-solid fa-arrow-up text-[10px]"></i></button>` : ''}
                                            ${i < fixedStories.length - 1 ? `<button type="button" onclick="moveStoryCard(${i}, 1)" title="নিচে নিন" class="w-6 h-6 rounded-lg bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-700 flex items-center justify-center"><i class="fa-solid fa-arrow-down text-[10px]"></i></button>` : ''}
                                            <span class="text-[11px] px-2 py-0.5 rounded-full font-bold ${manual ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${manual ? 'ম্যানুয়াল' : 'অটো'}</span>
                                        </div>
                                    </div>
                                    <input id="cardTitle_${i}" maxlength="80" value="${esc(ls.title)}" placeholder="শিরোনাম" class="w-full px-3 py-1.5 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                    <textarea id="cardText_${i}" rows="4" maxlength="2500" placeholder="কার্ডের লেখা" class="w-full p-2.5 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">${esc(ls.text)}</textarea>
                                    <div class="flex items-center justify-between gap-2 flex-wrap">
                                        <div class="flex items-center gap-2">
                                            <select id="cardMode_${i}" class="p-1.5 rounded-lg border border-neutral-300 text-xs bg-white font-semibold">
                                                <option value="auto" ${manual ? '' : 'selected'}>অটো</option>
                                                <option value="manual" ${manual ? 'selected' : ''}>ম্যানুয়াল</option>
                                            </select>
                                            <input id="cardSyncHours_${i}" type="number" step="0.25" min="0.25" max="72" value="${esc(syncHrs)}" title="Sync ঘণ্টা" class="w-14 px-2 py-1 rounded-lg border border-neutral-300 text-xs font-bold text-emerald-800 bg-white tabular-nums">
                                        </div>
                                        <div class="flex items-center gap-1.5">
                                            <button type="button" onclick="updateStoryCard(${i})" class="bg-neutral-900 hover:bg-neutral-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold">আপডেট</button>
                                            <button type="button" onclick="saveStoryCard(${i})" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold">সেভ</button>
                                        </div>
                                    </div>
                                </div>`;
                            }).join('')}
                        </div>
                    </details>

                    <!-- ৬. পপআপ ও বিজ্ঞপ্তি -->
                    <details ${state.editorOpenSections?.popup ? 'open' : ''} ontoggle="if(state.editorOpenSections) state.editorOpenSections.popup = this.open" class="clean-card overflow-hidden group">
                        <summary class="px-5 py-3.5 flex items-center justify-between gap-2 cursor-pointer select-none hover:bg-neutral-50 transition">
                            <span class="font-bold text-neutral-900 text-sm flex items-center gap-2">
                                <i class="fa-solid fa-bullhorn text-emerald-600"></i> ৬. পপআপ ও বিজ্ঞপ্তি
                            </span>
                            <div class="flex items-center gap-2">
                                <span class="text-[11px] px-2.5 py-0.5 rounded-full font-bold ${pop.active ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-500'}">${pop.active ? 'পপআপ চালু' : 'বন্ধ'}</span>
                                <i class="fa-solid fa-chevron-down text-xs text-neutral-500 group-open:rotate-180 transition"></i>
                            </div>
                        </summary>
                        <div class="p-5 space-y-5 border-t border-neutral-100">
                            <form onsubmit="handleSavePopupConfig(event)" class="space-y-3">
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <select id="popupTargetPage" class="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs bg-white">
                                        ${PAGE_OPTIONS.map(opt => `<option value="${opt.value}" ${(pop.targetPage || 'all') === opt.value ? 'selected' : ''}>${opt.label}</option>`).join('')}
                                    </select>
                                    <input type="number" id="popupDuration" min="3" max="60" value="${esc(pop.duration || 8)}" placeholder="সময় (সেকেন্ড)" class="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs">
                                </div>
                                <input type="url" id="popupImage" value="${esc(pop.image || '')}" placeholder="ছবির লিংক (ঐচ্ছিক)" class="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs">
                                <textarea id="popupText" rows="2" placeholder="পপআপের লেখা..." class="w-full p-2.5 rounded-xl border border-neutral-300 text-xs">${esc(pop.text || '')}</textarea>
                                <div class="flex items-center justify-between flex-wrap gap-2">
                                    <label class="inline-flex items-center gap-2 cursor-pointer text-xs font-bold text-neutral-800">
                                        <input type="checkbox" id="popupActive" ${pop.active ? 'checked' : ''} class="w-4 h-4 accent-emerald-600 rounded">
                                        <span>পপআপ চালু রাখুন</span>
                                    </label>
                                    <div class="flex gap-2">
                                        ${pop.active ? `<button type="button" onclick="previewPopupNow()" class="bg-neutral-100 hover:bg-neutral-200 text-neutral-800 px-3 py-1.5 rounded-xl text-xs font-bold">প্রিভিউ</button>` : ''}
                                        <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-xl text-xs font-bold">সেভ</button>
                                    </div>
                                </div>
                            </form>
                            <form onsubmit="handleEditorBroadcast(event)" class="space-y-2.5 pt-4 border-t border-neutral-100">
                                <h4 class="text-xs font-bold text-neutral-800">সদস্যদের বিজ্ঞপ্তি পাঠান</h4>
                                <select id="broadcastTarget" class="w-full p-2 rounded-xl border border-neutral-300 text-xs bg-white">
                                    <option value="ALL">সকল সদস্য</option>
                                    ${state.users.map(u => `<option value="${esc(u.phone)}">${esc(u.name)} (${esc(u.phone)})</option>`).join('')}
                                </select>
                                <div class="flex gap-2">
                                    <input type="text" id="broadcastText" placeholder="বিজ্ঞপ্তির বার্তা লিখুন..." class="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs">
                                    <button type="submit" class="bg-neutral-900 hover:bg-neutral-800 text-white px-4 py-2 rounded-xl text-xs font-bold flex-shrink-0">পাঠান</button>
                                </div>
                            </form>
                        </div>
                    </details>

                    <!-- ৭. সদস্য তালিকা -->
                    <details ${state.editorOpenSections?.users ? 'open' : ''} ontoggle="if(state.editorOpenSections) state.editorOpenSections.users = this.open" class="clean-card overflow-hidden group">
                        <summary class="px-5 py-3.5 flex items-center justify-between gap-2 cursor-pointer select-none hover:bg-neutral-50 transition">
                            <span class="font-bold text-neutral-900 text-sm flex items-center gap-2">
                                <i class="fa-solid fa-users text-emerald-600"></i> ৭. সদস্য তালিকা
                            </span>
                            <div class="flex items-center gap-2">
                                <span class="text-[11px] bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">${bnNum(shownUsers.length)} জন</span>
                                <i class="fa-solid fa-chevron-down text-xs text-neutral-500 group-open:rotate-180 transition"></i>
                            </div>
                        </summary>
                        <div class="p-5 space-y-3 border-t border-neutral-100">
                            <input id="adminSearch" type="search" value="${esc(state.adminQuery || '')}" oninput="state.adminQuery = this.value; const pos = this.selectionStart; render(); const el = document.getElementById('adminSearch'); if(el){ el.focus(); el.setSelectionRange(pos, pos); }" placeholder="নাম বা নম্বর দিয়ে খুঁজুন" class="w-full px-4 py-2 rounded-xl border border-neutral-300 text-xs focus:border-emerald-600 focus:outline-none">
                            ${shownUsers.map(u => `
                                <div class="flex items-center justify-between gap-2 p-2.5 bg-neutral-50 rounded-xl border border-neutral-100">
                                    <div class="flex items-center gap-2.5 min-w-0 cursor-pointer" onclick="viewUserProfile('${esc(u.phone)}')">
                                        <div class="relative flex-shrink-0">
                                            <img src="${safeUrl(u.profilePhoto)}" class="w-8 h-8 rounded-full object-cover">
                                            <span class="absolute bottom-0 right-0 w-2 h-2 rounded-full ${isUserOnline(u) ? 'bg-emerald-500' : 'bg-neutral-400'} border border-white"></span>
                                        </div>
                                        <div class="min-w-0">
                                            <p class="font-bold text-xs text-neutral-900 truncate">${esc(u.name)}</p>
                                            <p class="text-[10px] text-neutral-500 truncate">${esc(u.phone)} · ব্যাচ ${esc(u.sscBatch)}</p>
                                        </div>
                                    </div>
                                    <button onclick="adminDeleteUser('${esc(u.phone)}')" class="text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-rose-200 flex-shrink-0">ডিলিট</button>
                                </div>
                            `).join('')}
                        </div>
                    </details>
                </main>
            `;
        }

        async function resolveCustomTvLinks(rawInput) {
            const parts = String(rawInput || '').split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
            const resolved = [];
            for (const u of parts) {
                if (/youtube\.com\/@|youtube\.com\/c\/|youtube\.com\/user\//i.test(u) && !/channel\/UC/i.test(u)) {
                    let found = false;
                    try {
                        let pageHtml = await fetchHtmlViaProxy(u);
                        if (!pageHtml && /\/(videos|streams|shorts|featured)(\?.*)?$/i.test(u)) {
                            pageHtml = await fetchHtmlViaProxy(u.replace(/\/(videos|streams|shorts|featured)(\?.*)?$/i, ''));
                        }
                        if (pageHtml) {
                            const m = pageHtml.match(/"(?:channelId|externalId|browseId)"\s*:\s*"(UC[a-zA-Z0-9_-]+)"/)
                                || pageHtml.match(/<meta[^>]+itemprop="channelId"[^>]+content="(UC[a-zA-Z0-9_-]+)"/i)
                                || pageHtml.match(/channel_id=(UC[a-zA-Z0-9_-]+)/)
                                || pageHtml.match(/channel\/(UC[a-zA-Z0-9_-]+)/);
                            if (m && m[1]) {
                                resolved.push('https://www.youtube.com/playlist?list=UU' + m[1].slice(2));
                                found = true;
                            } else {
                                const vidMatches = [...pageHtml.matchAll(/"videoId"\s*:\s*"([a-zA-Z0-9_-]{11})"/g)].map(x => x[1]);
                                const uniqVids = [...new Set(vidMatches)].slice(0, 15);
                                if (uniqVids.length) {
                                    uniqVids.forEach(id => resolved.push('https://www.youtube.com/watch?v=' + id));
                                    found = true;
                                }
                            }
                        }
                        if (!found) {
                            const jinaCtrl = new AbortController();
                            const jinaTimer = setTimeout(() => jinaCtrl.abort(), 9000);
                            const jr = await fetch('https://r.jina.ai/' + u, { signal: jinaCtrl.signal }).catch(() => null);
                            clearTimeout(jinaTimer);
                            if (jr && jr.ok) {
                                const jTxt = await jr.text();
                                const jm = jTxt.match(/channel\/(UC[a-zA-Z0-9_-]+)/);
                                const jVids = [...new Set([...jTxt.matchAll(/(?:watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/g)].map(x => x[1]))].slice(0, 15);
                                if (jVids.length) {
                                    jVids.forEach(id => resolved.push('https://www.youtube.com/watch?v=' + id));
                                    found = true;
                                } else if (jm && jm[1]) {
                                    resolved.push('https://www.youtube.com/playlist?list=UU' + jm[1].slice(2));
                                    found = true;
                                }
                            }
                        }
                    } catch (e) {}
                    if (found) continue;
                }
                const chMatch = u.match(/youtube\.com\/channel\/(UC[a-zA-Z0-9_-]+)/i);
                if (chMatch) {
                    resolved.push('https://www.youtube.com/playlist?list=UU' + chMatch[1].slice(2));
                    continue;
                }
                resolved.push(u);
            }
            return resolved.join('\n');
        }

        function onOtherChannelTypeChange() {
            const type = document.getElementById('otherChannelType')?.value || 'custom';
            const inp = document.getElementById('otherChannelUrl');
            if (!inp) return;
            if (type === 'youtube_live') {
                inp.placeholder = 'YouTube Live ভিডিও বা চ্যানেল লাইভ লিংক দিন';
            } else if (type === 'm3u8') {
                inp.placeholder = 'সরাসরি .m3u8 স্ট্রিম লিংক দিন';
            } else {
                inp.placeholder = 'এক বা একাধিক YouTube ভিডিও বা প্লেলিস্ট লিংক (প্লেলিস্ট দিলে অটো ২৪ ঘণ্টার এলোমেলো অনুষ্ঠানমালা তৈরি হবে, টাইটেল লাগবে না)';
            }
        }

        async function fetchYouTubePlaylistVideos(playlistId) {
            const feedUrls = ['https://www.youtube.com/feeds/videos.xml?playlist_id=' + encodeURIComponent(playlistId)];
            if (String(playlistId || '').startsWith('UU')) {
                feedUrls.push('https://www.youtube.com/feeds/videos.xml?channel_id=UC' + encodeURIComponent(playlistId.slice(2)));
            }
            const items = [];
            for (const feedUrl of feedUrls) {
                if (items.length) break;
                try {
                    const f = await fetchJson('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(feedUrl), 5500);
                    if (f && Array.isArray(f.items) && f.items.length) {
                        f.items.forEach((it, i) => {
                            const vid = extractYouTubeId(it.link || '');
                            if (vid) {
                                items.push({ link: 'https://www.youtube.com/watch?v=' + vid, description: (it.title || '').trim() || `অনুষ্ঠান ${bnNum(i + 1)}`, durationSec: 900 });
                            }
                        });
                        if (items.length) break;
                    }
                } catch (e) {}
                try {
                    const xml = await fetchHtmlViaProxy(feedUrl);
                    if (xml) {
                        const doc = new DOMParser().parseFromString(xml, 'text/xml');
                        const entries = Array.from(doc.querySelectorAll('entry'));
                        entries.forEach((ent, i) => {
                            const vid = (ent.getElementsByTagName('yt:videoId')[0]?.textContent || '').trim()
                                || extractYouTubeId(ent.querySelector('link')?.getAttribute('href') || '');
                            const title = (ent.querySelector('title')?.textContent || '').trim() || `অনুষ্ঠান ${bnNum(i + 1)}`;
                            if (vid) {
                                items.push({ link: 'https://www.youtube.com/watch?v=' + vid, description: title, durationSec: 900 });
                            }
                        });
                    }
                } catch (e) {}
            }
            return items;
        }

        async function buildCustomChannelSchedule(streamUrl) {
            const parts = String(streamUrl || '').split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
            const collected = [];
            for (const u of parts) {
                const m = parseMediaUrl(u);
                if (!m) continue;
                if (m.type === 'youtube_playlist' || m.playlistId) {
                    const plVideos = await fetchYouTubePlaylistVideos(m.playlistId);
                    if (plVideos.length > 0) {
                        collected.push(...plVideos);
                    } else {
                        collected.push({ link: u, description: 'প্লেলিস্ট অনুষ্ঠান', durationSec: 1800 });
                    }
                } else if (m.type === 'youtube') {
                    collected.push({ link: 'https://www.youtube.com/watch?v=' + m.id, description: `অনুষ্ঠান ${bnNum(collected.length + 1)}`, durationSec: 900 });
                }
            }
            const shuffled = seededShuffle(collected, String(Date.now()));
            // Auto-detect real video duration & title for YouTube videos (in batches of 4)
            const toProbe = shuffled.slice(0, 30);
            for (let i = 0; i < toProbe.length; i += 5) {
                const batch = toProbe.slice(i, i + 5);
                await Promise.all(batch.map(async item => {
                    const m = parseMediaUrl(item.link);
                    if (m && m.type === 'youtube' && m.id) {
                        const [sec, noemb] = await Promise.all([
                            probeYouTubeDurationSeconds(m.id).catch(() => null),
                            /^অনুষ্ঠান\s/.test(item.description || '') ? fetchJson('https://noembed.com/embed?url=' + encodeURIComponent(item.link), 4500).catch(() => null) : Promise.resolve(null)
                        ]);
                        if (sec && sec > 0) item.durationSec = sec;
                        if (noemb && noemb.title) item.description = noemb.title.trim();
                    }
                }));
            }
            return shuffled;
        }

        async function handleAddOtherChannel(event) {
            event.preventDefault();
            if (!state.currentUser?.isEditor) return;
            const channelType = document.getElementById('otherChannelType')?.value || 'custom';
            const name = (document.getElementById('otherChannelName')?.value || '').trim();
            const logoUrl = (document.getElementById('otherChannelLogo')?.value || '').trim() || getAutoAvatar(name);
            const rawStream = (document.getElementById('otherChannelUrl')?.value || '').trim();
            if (!name || !rawStream) return;
            showToast('চ্যানেল সেটআপ হচ্ছে...');
            const streamUrl = channelType === 'm3u8' ? rawStream : await resolveCustomTvLinks(rawStream);
            const customSchedule = channelType === 'custom' ? await buildCustomChannelSchedule(streamUrl) : [];

            const nextChannels = [...(state.tvChannels || []), {
                id: 'ch_' + Date.now(),
                name,
                channelType,
                logoUrl,
                streamUrl,
                ...(customSchedule.length ? { customSchedule } : {})
            }];

            try {
                await db.collection('config').doc('television').set({
                    channels: nextChannels,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true });
                state.tvChannels = nextChannels;
                document.getElementById('otherChannelName').value = '';
                document.getElementById('otherChannelLogo').value = '';
                document.getElementById('otherChannelUrl').value = '';
                showToast('নতুন টিভি চ্যানেল যুক্ত হয়েছে!');
                render();
            } catch (e) {
                showToast('চ্যানেল যুক্ত করা যায়নি।', true);
            }
        }

        async function moveOtherChannel(idx, dir) {
            if (!state.currentUser?.isEditor) return;
            const list = [...(state.tvChannels || [])];
            const t = idx + dir;
            if (t < 0 || t >= list.length) return;
            [list[idx], list[t]] = [list[t], list[idx]];
            state.tvChannels = list;
            render();
            await db.collection('config').doc('television').set({ channels: list, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(() => {});
        }

        async function moveEssentialSite(idx, dir) {
            if (!state.currentUser?.isEditor) return;
            const list = [...(state.essentialSites || [])];
            const t = idx + dir;
            if (t < 0 || t >= list.length) return;
            [list[idx], list[t]] = [list[t], list[idx]];
            state.essentialSites = list;
            render();
            await db.collection('config').doc('television').set({ essentialSites: list, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(() => {});
        }

        async function moveDriveBook(idx, dir) {
            if (!state.currentUser?.isEditor) return;
            const list = [...(state.driveBooks || [])];
            const t = idx + dir;
            if (t < 0 || t >= list.length) return;
            [list[idx], list[t]] = [list[t], list[idx]];
            state.driveBooks = list;
            render();
            await db.collection('config').doc('television').set({ driveBooks: list, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(() => {});
        }

        async function moveStoryCard(idx, dir) {
            if (!state.currentUser?.isEditor) return;
            const t = idx + dir;
            if (t < 0 || t >= fixedStories.length) return;
            [fixedStories[idx], fixedStories[t]] = [fixedStories[t], fixedStories[idx]];
            saveLocalStoriesCache();
            render();
            await pushStoriesToCloud();
        }

        async function toggleOtherChannelHidden(channelId) {
            if (!state.currentUser?.isEditor) return;
            const nextChannels = (state.tvChannels || []).map(c =>
                String(c.id) === String(channelId) ? { ...c, hidden: !c.hidden } : c
            );
            state.tvChannels = nextChannels;
            if (state.activeChannelModal && String(state.activeChannelModal.id) === String(channelId)) {
                const updated = nextChannels.find(c => String(c.id) === String(channelId));
                if (updated && updated.hidden) state.activeChannelModal = null;
            }
            render();
            try {
                await db.collection('config').doc('television').set({
                    channels: nextChannels,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true });
                const target = nextChannels.find(c => String(c.id) === String(channelId));
                showToast(target?.hidden ? 'চ্যানেলটি লুকানো হয়েছে।' : 'চ্যানেলটি সবার জন্য দৃশ্যমান করা হয়েছে।');
            } catch (e) {
                showToast('চ্যানেল আপডেট করা যায়নি।', true);
            }
        }

        async function deleteOtherChannel(channelId) {
            if (!state.currentUser?.isEditor) return;
            const nextChannels = (state.tvChannels || []).filter(c => c.id !== channelId);
            try {
                await db.collection('config').doc('television').set({
                    channels: nextChannels,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true });
                state.tvChannels = nextChannels;
                showToast('চ্যানেল মুছে ফেলা হয়েছে।');
                render();
            } catch (e) {
                showToast('চ্যানেল মুছে ফেলা যায়নি।', true);
            }
        }

        function ensureTvDraft() {
            if (!state.tvDraftByDate) state.tvDraftByDate = pruneTvMap(JSON.parse(JSON.stringify(state.tvSchedulesByDate || {})));
            if (!state.tvDraftStartByDate) state.tvDraftStartByDate = pruneTvMap(JSON.parse(JSON.stringify(state.tvStartByDate || {})));
        }

        async function publishTvSchedule() {
            if (!state.currentUser?.isEditor) return;
            ensureTvDraft();
            const rawByDate = pruneTvMap(state.tvDraftByDate);
            const byDate = {};
            Object.keys(rawByDate).forEach(k => { byDate[k] = sortTvScheduleByTime(k, rawByDate[k]); });
            const startByDate = pruneTvMap(state.tvDraftStartByDate);
            try {
                await saveTvSchedulesToCloud(byDate, startByDate);
                state.tvSchedulesByDate = byDate;
                state.tvStartByDate = startByDate;
                state.tvDraftByDate = JSON.parse(JSON.stringify(byDate));
                state.tvDraftStartByDate = JSON.parse(JSON.stringify(startByDate));
                state.tvDraftDirty = false;
                state.tvPlaylist = resolveTvDayPlaylist(byDate);
                showToast('টেলিভিশন শিডিউল সফলভাবে Publish হয়েছে!');
                render();
            } catch (e) {
                showToast('Publish করা যায়নি। আবার চেষ্টা করুন।', true);
            }
        }

        async function handleSaveTvStart() {
            if (!state.currentUser?.isEditor) return;
            ensureTvDraft();
            const dateKey = state.editorSelectedDate || getTodayKeyBD();
            const t = (document.getElementById('tvStartTime')?.value || '00:00').trim();
            state.tvDraftStartByDate = pruneTvMap({ ...state.tvDraftStartByDate, [dateKey]: t });
            state.tvDraftDirty = true;
            await saveTvSchedulesToCloud(state.tvDraftByDate, state.tvDraftStartByDate).then(() => { state.tvStartByDate = state.tvDraftStartByDate; state.tvDraftDirty = false; }).catch(() => {});
            showToast(`${dateKey} তারিখের শুরুর সময় আপডেট ও পাবলিশ হয়েছে।`);
            render();
        }

        async function saveTvSchedulesToCloud(byDate, startByDate = state.tvStartByDate || {}) {
            const cleanBy = pruneTvMap(byDate);
            const cleanStart = pruneTvMap(startByDate);
            const dayKey = getTodayKeyBD();
            const todayItems = Array.isArray(cleanBy[dayKey]) ? cleanBy[dayKey] : [];
            await db.collection('config').doc('television').set({
                byDate: cleanBy,
                startByDate: cleanStart,
                channels: state.tvChannels || [],
                items: todayItems,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
        }

        async function handleAddTvVideo(event) {
            event.preventDefault();
            if (!state.currentUser?.isEditor) return;
            ensureTvDraft();
            const dateKey = state.editorSelectedDate || getTodayKeyBD();
            const durMode = document.getElementById('tvDurationMode')?.value || 'auto';
            const manualMin = Math.max(0, parseInt(document.getElementById('tvDuration').value, 10) || 0);
            const manualSec = Math.max(0, Math.min(59, parseInt(document.getElementById('tvDurationSec')?.value, 10) || 0));
            let totalSec = (manualMin * 60) + manualSec;
            const description = document.getElementById('tvDesc').value.trim();
            let subtitle = (document.getElementById('tvSubtitle')?.value || '').trim();
            const rawLinkOrEmbed = document.getElementById('tvLink').value.trim();
            if (!rawLinkOrEmbed || !dateKey) return;

            if (!description) {
                showToast('অনুষ্ঠানের Title (ম্যানুয়াল) লিখুন।', true);
                return;
            }

            if (!subtitle || durMode === 'auto') {
                const meta = await fetchYouTubeMeta(rawLinkOrEmbed);
                if (meta) {
                    if (!subtitle && meta.title) subtitle = meta.title;
                    if (durMode === 'auto' && meta.durationSec) totalSec = meta.durationSec;
                }
            }

            if (totalSec <= 0) totalSec = 15 * 60;
            const duration = Math.max(1, Math.round(totalSec / 60));

            const startTime = (document.getElementById('tvItemStart')?.value || '').trim();
            const endTime = (document.getElementById('tvItemEnd')?.value || '').trim();
            const normalizedLink = extractEmbedSrcFromCode(rawLinkOrEmbed);
            const listForDate = Array.isArray(state.tvDraftByDate[dateKey]) ? [...state.tvDraftByDate[dateKey]] : [];
            listForDate.push({
                id: 'tv_' + Date.now(),
                dateKey,
                description,
                subtitle,
                duration,
                durationSec: totalSec,
                ...(startTime ? { startTime } : {}),
                ...(endTime ? { endTime } : {}),
                link: normalizedLink
            });
            state.tvDraftByDate = pruneTvMap({ ...state.tvDraftByDate, [dateKey]: sortTvScheduleByTime(dateKey, listForDate) });
            state.tvDraftDirty = true;
            state.editorSelectedDate = dateKey;
            document.getElementById('tvDesc').value = '';
            if (document.getElementById('tvSubtitle')) document.getElementById('tvSubtitle').value = '';
            document.getElementById('tvLink').value = '';
            await saveTvSchedulesToCloud(state.tvDraftByDate, state.tvDraftStartByDate).then(() => { state.tvSchedulesByDate = state.tvDraftByDate; state.tvStartByDate = state.tvDraftStartByDate; state.tvDraftDirty = false; state.tvPlaylist = resolveTvDayPlaylist(state.tvDraftByDate); }).catch(() => {});
            showToast('অনুষ্ঠান যুক্ত ও পাবলিশ হয়েছে!');
            render();
        }

        async function deleteTvVideo(dateKey, idx) {
            if (!state.currentUser?.isEditor) return;
            ensureTvDraft();
            const listForDate = Array.isArray(state.tvDraftByDate[dateKey]) ? state.tvDraftByDate[dateKey].filter((_, i) => i !== idx) : [];
            state.tvDraftByDate = pruneTvMap({ ...state.tvDraftByDate, [dateKey]: listForDate });
            state.tvDraftDirty = true;
            await saveTvSchedulesToCloud(state.tvDraftByDate, state.tvDraftStartByDate).then(() => { state.tvSchedulesByDate = state.tvDraftByDate; state.tvDraftDirty = false; state.tvPlaylist = resolveTvDayPlaylist(state.tvDraftByDate); }).catch(() => {});
            showToast('মুছে ফেলা ও পাবলিশ হয়েছে।');
            render();
        }

        async function moveTvVideo(dateKey, idx, dir) {
            if (!state.currentUser?.isEditor) return;
            ensureTvDraft();
            const list = Array.isArray(state.tvDraftByDate[dateKey]) ? [...state.tvDraftByDate[dateKey]] : [];
            const target = idx + dir;
            if (target < 0 || target >= list.length) return;
            [list[idx], list[target]] = [list[target], list[idx]];
            state.tvDraftByDate = pruneTvMap({ ...state.tvDraftByDate, [dateKey]: list });
            state.tvDraftDirty = true;
            render();
            await saveTvSchedulesToCloud(state.tvDraftByDate, state.tvDraftStartByDate).then(() => { state.tvSchedulesByDate = state.tvDraftByDate; state.tvDraftDirty = false; state.tvPlaylist = resolveTvDayPlaylist(state.tvDraftByDate); }).catch(() => {});
        }

        async function clearTvDaySchedule(dateKey) {
            if (!state.currentUser?.isEditor) return;
            if (!(await showConfirmModal(`${dateKey} তারিখের সব অনুষ্ঠান মুছে ফেলবেন?`, 'সব মুছুন'))) return;
            ensureTvDraft();
            state.tvDraftByDate = pruneTvMap({ ...state.tvDraftByDate, [dateKey]: [] });
            state.tvDraftDirty = true;
            showToast('ড্রাফট থেকে মুছে ফেলা হয়েছে (Publish করুন)।');
            render();
        }

        async function copyPreviousTvSchedule(dateKey) {
            if (!state.currentUser?.isEditor) return;
            ensureTvDraft();
            const [y, m, d] = dateKey.split('-').map(Number);
            const dt = new Date(Date.UTC(y, m - 1, d - 1));
            const prevKey = `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
            const prevList = state.tvDraftByDate[prevKey] || (state.tvSchedulesByDate || {})[prevKey];
            if (!Array.isArray(prevList) || !prevList.length) {
                showToast(`${prevKey} তারিখে কোনো শিডিউল পাওয়া যায়নি।`, true);
                return;
            }
            state.tvDraftByDate = pruneTvMap({ ...state.tvDraftByDate, [dateKey]: prevList.map((it, i) => ({ ...it, id: 'tv_' + Date.now() + '_' + i, dateKey })) });
            state.tvDraftDirty = true;
            showToast(`${prevKey} তারিখের শিডিউল ড্রাফটে কপি হয়েছে (Publish করুন)!`);
            render();
        }

        function openEditTvVideoModal(dateKey, idx) {
            if (!state.currentUser?.isEditor) return;
            ensureTvDraft();
            const list = state.tvDraftByDate[dateKey] || [];
            const item = list[idx];
            if (!item) return;
            const old = document.getElementById('editTvModal');
            if (old) old.remove();
            const totalSec = item.durationSec || (Number(item.duration || 15) * 60);
            const mins = Math.floor(totalSec / 60);
            const secs = totalSec % 60;
            const div = document.createElement('div');
            div.id = 'editTvModal';
            div.className = 'fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-[65] flex items-center justify-center p-4';
            div.onclick = e => { if (e.target === div) div.remove(); };
            div.innerHTML = `
                <div class="bg-white border border-neutral-200 rounded-2xl max-w-md w-full p-5 shadow-xl space-y-3">
                    <div class="flex items-center justify-between">
                        <h3 class="text-sm font-bold text-neutral-900">অনুষ্ঠান এডিট করুন</h3>
                        <button type="button" onclick="document.getElementById('editTvModal').remove()" class="w-7 h-7 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center"><i class="fa-solid fa-xmark text-xs"></i></button>
                    </div>
                    <form onsubmit="saveEditedTvVideo(event, '${esc(dateKey)}', ${idx})" class="space-y-2.5 text-xs">
                        <div>
                            <label class="block font-semibold text-neutral-700 mb-1">অনুষ্ঠানের Title</label>
                            <input type="text" id="edTvTitle" value="${esc(item.description || '')}" required class="w-full px-3 py-2 rounded-xl border border-neutral-300">
                        </div>
                        <div>
                            <label class="block font-semibold text-neutral-700 mb-1">Subtitle</label>
                            <input type="text" id="edTvSub" value="${esc(item.subtitle || '')}" class="w-full px-3 py-2 rounded-xl border border-neutral-300">
                        </div>
                        <div>
                            <label class="block font-semibold text-neutral-700 mb-1">YouTube লিংক</label>
                            <input type="text" id="edTvLink" value="${esc(item.link || '')}" required class="w-full px-3 py-2 rounded-xl border border-neutral-300">
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <div>
                                <label class="block font-semibold text-neutral-700 mb-1">মিনিট</label>
                                <input type="number" id="edTvMin" min="0" max="600" value="${mins}" class="w-full px-3 py-2 rounded-xl border border-neutral-300">
                            </div>
                            <div>
                                <label class="block font-semibold text-neutral-700 mb-1">সেকেন্ড</label>
                                <input type="number" id="edTvSec" min="0" max="59" value="${secs}" class="w-full px-3 py-2 rounded-xl border border-neutral-300">
                            </div>
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <div>
                                <label class="block font-semibold text-neutral-700 mb-1">Start Time (ঐচ্ছিক)</label>
                                <input type="time" id="edTvStart" value="${esc(item.startTime || '')}" class="w-full px-3 py-2 rounded-xl border border-neutral-300">
                            </div>
                            <div>
                                <label class="block font-semibold text-neutral-700 mb-1">End Time (ঐচ্ছিক)</label>
                                <input type="time" id="edTvEnd" value="${esc(item.endTime || '')}" class="w-full px-3 py-2 rounded-xl border border-neutral-300">
                            </div>
                        </div>
                        <button type="submit" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-xl font-bold">আপডেট করুন</button>
                    </form>
                </div>`;
            document.body.appendChild(div);
        }

        async function saveEditedTvVideo(event, dateKey, idx) {
            event.preventDefault();
            if (!state.currentUser?.isEditor) return;
            ensureTvDraft();
            const byDate = { ...state.tvDraftByDate };
            const list = Array.isArray(byDate[dateKey]) ? [...byDate[dateKey]] : [];
            if (!list[idx]) return;
            const m = Math.max(0, parseInt(document.getElementById('edTvMin').value, 10) || 0);
            const s = Math.max(0, Math.min(59, parseInt(document.getElementById('edTvSec').value, 10) || 0));
            const totalSec = Math.max(1, m * 60 + s);
            const startTime = document.getElementById('edTvStart').value.trim();
            const endTime = document.getElementById('edTvEnd').value.trim();
            const updated = {
                ...list[idx],
                description: document.getElementById('edTvTitle').value.trim(),
                subtitle: document.getElementById('edTvSub').value.trim(),
                link: extractEmbedSrcFromCode(document.getElementById('edTvLink').value.trim()),
                duration: Math.max(1, Math.round(totalSec / 60)),
                durationSec: totalSec
            };
            if (startTime) updated.startTime = startTime; else delete updated.startTime;
            if (endTime) updated.endTime = endTime; else delete updated.endTime;
            list[idx] = updated;
            byDate[dateKey] = sortTvScheduleByTime(dateKey, list);
            state.tvDraftByDate = pruneTvMap(byDate);
            state.tvDraftDirty = true;
            const modal = document.getElementById('editTvModal');
            if (modal) modal.remove();
            await saveTvSchedulesToCloud(state.tvDraftByDate, state.tvDraftStartByDate).then(() => { state.tvSchedulesByDate = state.tvDraftByDate; state.tvDraftDirty = false; state.tvPlaylist = resolveTvDayPlaylist(state.tvDraftByDate); }).catch(() => {});
            showToast('আপডেট ও পাবলিশ হয়েছে!');
            render();
        }

        async function editOtherChannel(channelId) {
            if (!state.currentUser?.isEditor) return;
            const ch = (state.tvChannels || []).find(c => c.id === channelId);
            if (!ch) return;
            const name = await showPromptModal({ title: 'চ্যানেলের নাম', defaultValue: ch.name, confirmLabel: 'পরবর্তী' });
            if (name === null || !name.trim()) return;
            const logoUrl = await showPromptModal({ title: 'লোগো ছবির লিংক', defaultValue: ch.logoUrl || '', confirmLabel: 'পরবর্তী' });
            if (logoUrl === null) return;
            const rawStream = await showPromptModal({ title: 'YouTube / Stream লিংক', defaultValue: ch.streamUrl || '', confirmLabel: 'আপডেট' });
            if (rawStream === null || !rawStream.trim()) return;
            const chType = getChannelType(ch);
            showToast('চ্যানেল আপডেট হচ্ছে...');
            const streamUrl = chType === 'm3u8' ? rawStream.trim() : await resolveCustomTvLinks(rawStream.trim());
            const customSchedule = chType === 'custom' ? await buildCustomChannelSchedule(streamUrl) : (ch.customSchedule || []);
            const nextChannels = (state.tvChannels || []).map(c => c.id === channelId ? { ...c, name: name.trim(), logoUrl: logoUrl.trim() || getAutoAvatar(name.trim()), streamUrl, ...(chType === 'custom' ? { customSchedule } : {}) } : c);
            try {
                await db.collection('config').doc('television').set({ channels: nextChannels, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
                state.tvChannels = nextChannels;
                showToast('চ্যানেল আপডেট হয়েছে!');
                render();
            } catch (e) { showToast('আপডেট করা যায়নি।', true); }
        }

        async function handleAddEssentialSite(event) {
            event.preventDefault();
            if (!state.currentUser?.isEditor) return;
            const name = (document.getElementById('essentialSiteName')?.value || '').trim();
            let logoUrl = (document.getElementById('essentialSiteLogo')?.value || '').trim();
            const url = (document.getElementById('essentialSiteUrl')?.value || '').trim();
            if (!name || !url) return;
            if (!logoUrl) {
                const prev = await fetchLinkPreview(url).catch(() => null);
                logoUrl = (prev && prev.favicon) ? prev.favicon : getSiteFaviconUrl(url);
            }
            const nextSites = [...(state.essentialSites || []), { id: 'site_' + Date.now(), name, logoUrl, url }];
            try {
                await db.collection('config').doc('television').set({ essentialSites: nextSites, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
                state.essentialSites = nextSites;
                document.getElementById('essentialSiteName').value = '';
                document.getElementById('essentialSiteLogo').value = '';
                document.getElementById('essentialSiteUrl').value = '';
                showToast('প্রয়োজনীয় সাইট যুক্ত হয়েছে!');
                render();
            } catch (e) { showToast('সাইট যুক্ত করা যায়নি।', true); }
        }

        async function editEssentialSite(siteId) {
            if (!state.currentUser?.isEditor) return;
            const s = (state.essentialSites || []).find(x => x.id === siteId);
            if (!s) return;
            const name = await showPromptModal({ title: 'সাইটের নাম', defaultValue: s.name, confirmLabel: 'পরবর্তী' });
            if (name === null || !name.trim()) return;
            const url = await showPromptModal({ title: 'সাইটের লিংক', defaultValue: s.url, confirmLabel: 'পরবর্তী' });
            if (url === null || !url.trim()) return;
            const logoUrl = await showPromptModal({ title: 'লোগো লিংক (খালি রাখলে অটো)', defaultValue: s.logoUrl || '', confirmLabel: 'আপডেট' });
            if (logoUrl === null) return;
            const finalLogo = logoUrl.trim() || getSiteFaviconUrl(url.trim());
            const nextSites = (state.essentialSites || []).map(x => x.id === siteId ? { ...x, name: name.trim(), url: url.trim(), logoUrl: finalLogo } : x);
            try {
                await db.collection('config').doc('television').set({ essentialSites: nextSites, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
                state.essentialSites = nextSites;
                showToast('সাইট আপডেট হয়েছে!');
                render();
            } catch (e) { showToast('আপডেট করা যায়নি।', true); }
        }

        async function deleteEssentialSite(siteId) {
            if (!state.currentUser?.isEditor) return;
            const nextSites = (state.essentialSites || []).filter(x => x.id !== siteId);
            try {
                await db.collection('config').doc('television').set({ essentialSites: nextSites, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
                state.essentialSites = nextSites;
                showToast('সাইট মুছে ফেলা হয়েছে।');
                render();
            } catch (e) { showToast('মুছে ফেলা যায়নি।', true); }
        }

        async function handleAddDriveBook(event) {
            event.preventDefault();
            if (!state.currentUser?.isEditor) return;
            const title = (document.getElementById('driveBookTitle')?.value || '').trim();
            const url = (document.getElementById('driveBookUrl')?.value || '').trim();
            if (!title || !url) return;
            const isPdfOrDrive = /\.pdf(\?|#|$)/i.test(url) || /drive\.google\.com|docs\.google\.com/i.test(url);
            if (!isPdfOrDrive) {
                showToast('কেবল PDF বা Google Drive লিংক দিন।', true);
                return;
            }
            const nextBooks = [...(state.driveBooks || []), { id: 'book_' + Date.now(), title, url, addedAt: Date.now() }];
            try {
                await db.collection('config').doc('television').set({ driveBooks: nextBooks, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
                state.driveBooks = nextBooks;
                document.getElementById('driveBookTitle').value = '';
                document.getElementById('driveBookUrl').value = '';
                showToast('বই যুক্ত হয়েছে!');
                render();
            } catch (e) { showToast('বই যুক্ত করা যায়নি।', true); }
        }

        async function deleteDriveBook(bookId) {
            if (!state.currentUser?.isEditor) return;
            const nextBooks = (state.driveBooks || []).filter(b => b.id !== bookId);
            try {
                await db.collection('config').doc('television').set({ driveBooks: nextBooks, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
                state.driveBooks = nextBooks;
                showToast('বই মুছে ফেলা হয়েছে।');
                render();
            } catch (e) { showToast('মুছে ফেলা যায়নি।', true); }
        }

        function openBookmarkActionModal(mode) {
            if (!state.currentUser) return;
            if (mode === 'delete' && !(state.currentUser.bookmarks || []).length) {
                showToast('মুছে ফেলার মতো কোনো বুকমার্ক নেই।', true);
                return;
            }
            state.bookmarkAction = mode;
            render();
        }

        function closeBookmarkActionModal() {
            state.bookmarkAction = '';
            render();
        }

        function renderBookmarkActionModal() {
            if (!state.currentUser || !state.bookmarkAction) return '';
            const myBookmarks = state.currentUser.bookmarks || [];
            if (state.bookmarkAction === 'add') {
                return `
                    <div class="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-[65] flex items-center justify-center p-4" onclick="if(event.target===this) closeBookmarkActionModal();">
                        <div class="bg-white border border-neutral-200 rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-3.5">
                            <div class="flex items-center justify-between pb-2 border-b border-neutral-100">
                                <h3 class="text-sm font-bold text-neutral-900">নতুন বুকমার্ক যোগ করুন (${bnNum(myBookmarks.length)}/৫)</h3>
                                <button type="button" onclick="closeBookmarkActionModal()" class="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center"><i class="fa-solid fa-xmark text-xs"></i></button>
                            </div>
                            ${myBookmarks.length < 5 ? `
                                <form onsubmit="handleAddBookmark(event)" class="space-y-2.5">
                                    <input type="text" id="bookmarkName" required maxlength="40" placeholder="সাইটের নাম" class="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                    <input type="url" id="bookmarkUrl" required placeholder="https://example.com" class="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs bg-white focus:border-emerald-600 focus:outline-none">
                                    <button type="submit" class="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 py-2.5 rounded-xl text-xs font-bold transition">যোগ করুন</button>
                                </form>
                            ` : '<p class="text-xs text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2.5 rounded-xl font-semibold">সর্বোচ্চ ৫টি বুকমার্ক পূর্ণ হয়েছে। নতুন যোগ করতে আগের একটি বাদ দিন।</p>'}
                        </div>
                    </div>`;
            }
            if (state.bookmarkAction === 'delete') {
                return `
                    <div class="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-[65] flex items-center justify-center p-4" onclick="if(event.target===this) closeBookmarkActionModal();">
                        <div class="bg-white border border-neutral-200 rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-3.5">
                            <div class="flex items-center justify-between pb-2 border-b border-neutral-100">
                                <h3 class="text-sm font-bold text-neutral-900">মুছে ফেলতে বুকমার্ক সিলেক্ট করুন</h3>
                                <button type="button" onclick="closeBookmarkActionModal()" class="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center"><i class="fa-solid fa-xmark text-xs"></i></button>
                            </div>
                            <div class="flex flex-wrap gap-2 max-h-56 overflow-y-auto">
                                ${myBookmarks.map(b => `
                                    <label class="cursor-pointer select-none">
                                        <input type="checkbox" class="bm-del-cb peer sr-only" value="${esc(b.id)}">
                                        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-700 text-xs font-semibold transition peer-checked:bg-rose-50 peer-checked:border-rose-400 peer-checked:text-rose-700 hover:border-neutral-300">
                                            <i class="fa-regular fa-circle-xmark text-[11px] opacity-60"></i>
                                            <span class="truncate max-w-[140px]">${esc(b.name)}</span>
                                        </span>
                                    </label>
                                `).join('')}
                            </div>
                            <div class="flex justify-end gap-2 pt-2 border-t border-neutral-100">
                                <button type="button" onclick="closeBookmarkActionModal()" class="px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold">বাতিল</button>
                                <button type="button" onclick="deleteSelectedBookmarks()" class="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition">মুছুন</button>
                            </div>
                        </div>
                    </div>`;
            }
            return '';
        }

        async function handleAddBookmark(event) {
            event.preventDefault();
            if (!state.currentUser) return;
            const cur = state.currentUser.bookmarks || [];
            if (cur.length >= 5) {
                showToast('সর্বোচ্চ ৫টি বুকমার্ক যোগ করা যাবে!', true);
                return;
            }
            const name = (document.getElementById('bookmarkName')?.value || '').trim();
            const url = (document.getElementById('bookmarkUrl')?.value || '').trim();
            if (!name || !url) return;
            const preview = await fetchLinkPreview(url).catch(() => null);
            const photoUrl = (preview && preview.image) ? preview.image : getSiteFaviconUrl(url);
            const next = [...cur, { id: 'bm_' + Date.now(), name: name || (preview && preview.title) || url, url, photoUrl }];
            state.currentUser.bookmarks = next;
            const u = state.users.find(x => x.phone === state.currentUser.phone);
            if (u) u.bookmarks = next;
            state.bookmarkAction = '';
            await saveDataToCloud();
            showToast('বুকমার্ক সংরক্ষণ হয়েছে!');
            render();
        }

        async function deleteSelectedBookmarks() {
            if (!state.currentUser) return;
            const ids = Array.from(document.querySelectorAll('.bm-del-cb:checked')).map(el => el.value);
            if (!ids.length) {
                showToast('মুছে ফেলার জন্য বুকমার্ক সিলেক্ট করুন।', true);
                return;
            }
            const next = (state.currentUser.bookmarks || []).filter(x => !ids.includes(x.id));
            state.currentUser.bookmarks = next;
            const u = state.users.find(x => x.phone === state.currentUser.phone);
            if (u) u.bookmarks = next;
            await saveDataToCloud();
            state.bookmarkAction = '';
            showToast(`${bnNum(ids.length)}টি বুকমার্ক মুছে ফেলা হয়েছে।`);
            render();
        }

        // ---------- পেজ ভিত্তিক পপআপ ----------
        function renderWelcomePopup() {
            if (!state.currentUser) return '';
            const pop = state.popupConfig;
            if (!pop || !pop.active) return '';
            const targetPage = pop.targetPage || 'all';
            if (targetPage !== 'all' && targetPage !== state.currentView) return '';

            const popId = pop.updatedAt || 'default_popup';
            if (state.popupDismissedId === popId) return '';
            const displayText = [pop.title, pop.text].filter(Boolean).join('\n').trim();
            if (!pop.image && !displayText) return '';
            const durationSec = Math.max(3, Math.min(60, Number(pop.duration) || 8));

            return `
                <div id="welcomePopupOverlay" data-popup-id="${esc(popId)}" data-popup-sec="${durationSec}" class="fixed inset-0 bg-neutral-900/55 backdrop-blur-xs z-[70] flex items-center justify-center p-4">
                    <div class="bg-white border border-neutral-200 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl relative">
                        <button type="button" onclick="dismissWelcomePopup('${esc(popId)}')" aria-label="বন্ধ করুন" class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 hover:bg-neutral-100 text-neutral-900 border border-neutral-200 flex items-center justify-center shadow-sm transition">
                            <i class="fa-solid fa-xmark text-sm"></i>
                        </button>
                        ${pop.image ? `
                            <div class="w-full max-h-72 bg-neutral-100 overflow-hidden">
                                <img src="${safeUrl(pop.image)}" alt="Popup image" class="w-full max-h-72 object-cover">
                            </div>
                        ` : ''}
                        ${displayText ? `
                            <div class="p-5 ${!pop.image ? 'pt-11' : ''}">
                                <p class="text-sm text-neutral-900 leading-relaxed whitespace-pre-line">${esc(displayText)}</p>
                            </div>
                        ` : ''}
                        <div class="h-1 bg-neutral-100 w-full overflow-hidden">
                            <div class="h-full bg-emerald-600" style="animation: popupShrink ${durationSec}s linear forwards;"></div>
                        </div>
                    </div>
                </div>
            `;
        }

        function schedulePopupAutoDismiss() {
            if (popupAutoCloseTimer) {
                clearTimeout(popupAutoCloseTimer);
                popupAutoCloseTimer = null;
            }
            const overlay = document.getElementById('welcomePopupOverlay');
            if (!overlay) return;
            const popId = overlay.getAttribute('data-popup-id');
            const sec = Number(overlay.getAttribute('data-popup-sec')) || 8;
            popupAutoCloseTimer = setTimeout(() => {
                dismissWelcomePopup(popId);
            }, sec * 1000);
        }

        function dismissWelcomePopup(popId) {
            if (popupAutoCloseTimer) {
                clearTimeout(popupAutoCloseTimer);
                popupAutoCloseTimer = null;
            }
            state.popupDismissedId = popId;
            const overlay = document.getElementById('welcomePopupOverlay');
            if (overlay) overlay.remove();
        }

        function previewPopupNow() {
            state.popupDismissedId = null;
            const tp = state.popupConfig?.targetPage;
            if (tp && tp !== 'all') state.currentView = tp;
            render();
        }

        async function handleSavePopupConfig(event) {
            event.preventDefault();
            if (!state.currentUser?.isEditor) return;
            const targetPage = document.getElementById('popupTargetPage')?.value || 'all';
            const image = document.getElementById('popupImage').value.trim();
            const text = document.getElementById('popupText').value.trim();
            const duration = Math.max(3, Math.min(60, parseInt(document.getElementById('popupDuration').value, 10) || 8));
            const active = document.getElementById('popupActive').checked;

            if (active && !text && !image) {
                showToast('পপআপ চালু করতে ছবি অথবা আপনার বার্তা লিখুন!', true);
                return;
            }

            const payload = {
                title: '',
                targetPage,
                image,
                text,
                duration,
                active,
                updatedAt: 'pop_' + Date.now()
            };

            try {
                await db.collection('config').doc('popup').set(payload);
                state.popupConfig = payload;
                state.popupDismissedId = null;
                showToast(active ? 'পেজ ভিত্তিক পপআপ সেভ ও চালু হয়েছে!' : 'পপআপ উইন্ডো বন্ধ করা হয়েছে।');
                render();
            } catch (e) {
                showToast('পপআপ সেভ করা যায়নি। আবার চেষ্টা করুন।', true);
            }
        }

        function renderPostModal() {
            if (!state.activeModalPostId) return '';
            const post = state.posts.find(p => p.id === state.activeModalPostId);
            if (!post) return '';

            return `
                <div class="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto" onclick="if(event.target===this) closePostModal();">
                    <div class="bg-white border border-neutral-200 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 relative shadow-xl">
                        <button onclick="closePostModal()" class="absolute top-4 right-4 text-neutral-500 hover:text-neutral-900 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center font-bold">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                        <h3 class="text-base font-bold text-neutral-900 mb-3">সম্পূর্ণ পোস্ট</h3>
                        ${renderPostCard(post, true)}
                    </div>
                </div>
            `;
        }

        function openSavedPostsModal() {
            state.showSavedPostsModal = true;
            render();
        }

        function closeSavedPostsModal() {
            state.showSavedPostsModal = false;
            render();
        }

        async function toggleSavePost(postId) {
            if (!state.currentUser) return;
            const cur = [...(state.currentUser.savedPosts || [])];
            const idx = cur.indexOf(postId);
            if (idx !== -1) {
                cur.splice(idx, 1);
                showToast('সংরক্ষিত তালিকা থেকে বাদ দেওয়া হয়েছে।');
            } else {
                if (cur.length >= 3) {
                    showToast('সর্বোচ্চ ৩টি পোস্ট সংরক্ষণ করা যাবে! নতুন পোস্ট সংরক্ষণ করতে আগের একটি বাদ দিন।', true);
                    return;
                }
                cur.push(postId);
                showToast('পোস্টটি সংরক্ষণ করা হয়েছে!');
            }
            state.currentUser.savedPosts = cur;
            const u = state.users.find(x => x.phone === state.currentUser.phone);
            if (u) u.savedPosts = cur;
            await saveDataToCloud();
            render();
        }

        function renderSavedPostsModal() {
            if (!state.showSavedPostsModal || !state.currentUser) return '';
            const savedIds = state.currentUser.savedPosts || [];
            return `
                <div class="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto" onclick="if(event.target===this) closeSavedPostsModal();">
                    <div class="bg-white border border-neutral-200 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-5 relative shadow-2xl space-y-3">
                        <div class="flex items-center justify-between pb-2.5 border-b border-neutral-100">
                            <h3 class="text-sm font-bold text-neutral-900 flex items-center gap-2">
                                <i class="fa-solid fa-bookmark text-emerald-600"></i> সংরক্ষিত পোস্ট (${bnNum(savedIds.length)}/৩)
                            </h3>
                            <button type="button" onclick="closeSavedPostsModal()" class="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        ${savedIds.length === 0 ? '<p class="text-center text-xs text-neutral-500 py-8">কোনো পোস্ট সংরক্ষণ করা হয়নি।</p>' : `
                            <div class="space-y-2.5">
                                ${savedIds.map(pid => {
                                    const p = state.posts.find(x => x.id === pid);
                                    if (!p) {
                                        return `
                                            <div class="p-3 rounded-xl border border-neutral-200 bg-neutral-50 flex items-center justify-between gap-2 text-xs">
                                                <span class="text-neutral-500">পোস্টটি লোড করা যায়নি বা মুছে ফেলা হয়েছে।</span>
                                                <button type="button" onclick="toggleSavePost('${esc(pid)}')" class="text-rose-600 font-bold hover:underline">বাদ দিন</button>
                                            </div>`;
                                    }
                                    return `
                                        <div class="p-3.5 rounded-xl border border-neutral-200 bg-neutral-50 space-y-2">
                                            <div class="flex items-center justify-between gap-2">
                                                <div class="flex items-center gap-2 min-w-0">
                                                    <img src="${safeUrl(p.authorAvatar || getAutoAvatar())}" class="w-7 h-7 rounded-full object-cover">
                                                    <span class="text-xs font-bold text-neutral-900 truncate">${esc(p.authorName)}</span>
                                                </div>
                                                <div class="flex items-center gap-2 flex-shrink-0">
                                                    <button type="button" onclick="closeSavedPostsModal(); openPostModal('${esc(p.id)}');" class="text-xs font-bold text-emerald-700 hover:underline">দেখুন</button>
                                                    <button type="button" onclick="toggleSavePost('${esc(p.id)}')" class="text-xs font-bold text-rose-600 hover:underline">বাদ দিন</button>
                                                </div>
                                            </div>
                                            <p class="text-xs text-neutral-700 line-clamp-3">${esc(clip(p.content || p.image || '', 150))}</p>
                                        </div>`;
                                }).join('')}
                            </div>
                        `}
                    </div>
                </div>
            `;
        }

        function getSiteGlobeIcon() {
            const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
            return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
        }

        function handleFaviconError(imgEl) {
            if (!imgEl) return;
            const host = imgEl.dataset.host || '';
            if (!imgEl.dataset.ddg && host && host !== 'ওয়েবসাইট') {
                imgEl.dataset.ddg = '1';
                imgEl.src = 'https://icons.duckduckgo.com/ip3/' + encodeURIComponent(host) + '.ico';
                return;
            }
            imgEl.onerror = null;
            imgEl.src = getSiteGlobeIcon();
        }

        function handleSocialImgError(imgEl, favUrl, host = '') {
            if (!imgEl) return;
            if (!imgEl.dataset.wsrv && imgEl.dataset.orig && /^https?:\/\//i.test(imgEl.dataset.orig)) {
                imgEl.dataset.wsrv = '1';
                imgEl.src = 'https://wsrv.nl/?url=' + encodeURIComponent(imgEl.dataset.orig) + '&w=800&output=webp';
                return;
            }
            swapBrokenSocialImg(imgEl, favUrl, host || imgEl.dataset.host || '');
        }

        function swapBrokenSocialImg(imgEl, favUrl, host = '') {
            const box = imgEl && imgEl.parentElement;
            if (!box) return;
            box.className = 'w-full h-24 bg-[#f0f2f5] flex items-center justify-center';
            box.innerHTML = `<img src="${esc(favUrl)}" data-social-fav="1" data-host="${esc(host)}" alt="" onerror="handleFaviconError(this)" class="w-12 h-12 rounded-2xl border border-emerald-200 bg-white object-contain p-2 shadow-xs">`;
        }

        function openProfilePhotoModal(url, name = '') {
            const old = document.getElementById('profilePhotoLightbox');
            if (old) old.remove();
            const safe = safeUrl(url) || getAutoAvatar();
            const div = document.createElement('div');
            div.id = 'profilePhotoLightbox';
            div.className = 'fixed inset-0 bg-neutral-950/80 backdrop-blur-xs z-[75] flex items-center justify-center p-4';
            div.onclick = e => { if (e.target === div) div.remove(); };
            div.innerHTML = `
                <div class="relative max-w-md w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-neutral-200">
                    <div class="px-4 py-2.5 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
                        <span class="text-xs font-bold text-neutral-900 truncate">${esc(name || 'প্রোফাইল ছবি')}</span>
                        <button type="button" onclick="document.getElementById('profilePhotoLightbox').remove()" class="w-7 h-7 rounded-full bg-neutral-200 hover:bg-neutral-300 text-neutral-700 flex items-center justify-center"><i class="fa-solid fa-xmark text-xs"></i></button>
                    </div>
                    <div class="bg-neutral-950 flex items-center justify-center p-2">
                        <img src="${safe}" alt="${esc(name)}" class="max-h-[75vh] w-auto object-contain rounded-xl">
                    </div>
                </div>`;
            document.body.appendChild(div);
        }

        function openLinkViewer(url) {
            const safe = safeUrl(url);
            if (!safe) return;
            window.open(safe, '_blank', 'noopener,noreferrer');
        }

        function handleProfilePhotoFileSelect(input) {
            const file = input && input.files && input.files[0];
            if (!file) return;
            if (!file.type.startsWith('image/')) {
                showToast('অনুগ্রহ করে একটি সঠিক ছবি নির্বাচন করুন।', true);
                return;
            }
            const reader = new FileReader();
            reader.onload = ev => {
                const img = new Image();
                img.onload = () => {
                    const maxDim = 280;
                    let w = img.width, h = img.height;
                    if (w > h && w > maxDim) { h = Math.round(h * maxDim / w); w = maxDim; }
                    else if (h >= w && h > maxDim) { w = Math.round(w * maxDim / h); h = maxDim; }
                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
                    window._pendingProfilePhotoData = dataUrl;
                    window._pendingProfilePhotoDelete = false;
                    const prev = document.getElementById('editPhotoPreview');
                    if (prev) prev.src = dataUrl;
                    const delBtn = document.getElementById('deleteProfilePhotoBtn');
                    if (delBtn) delBtn.classList.remove('hidden');
                };
                img.src = ev.target.result;
            };
            reader.readAsDataURL(file);
        }

        function markDeleteProfilePhoto() {
            window._pendingProfilePhotoData = null;
            window._pendingProfilePhotoDelete = true;
            const prev = document.getElementById('editPhotoPreview');
            if (prev) prev.src = getAutoAvatar();
            const delBtn = document.getElementById('deleteProfilePhotoBtn');
            if (delBtn) delBtn.classList.add('hidden');
            const inp = document.getElementById('editPhotoFile');
            if (inp) inp.value = '';
        }

        function hasCustomProfilePhoto(u) {
            const p = String((u && u.profilePhoto) || '');
            return !!p && p !== getAutoAvatar() && !p.startsWith('data:image/svg+xml');
        }

        function renderEditProfileModal() {
            const curEmail = auth.currentUser?.email || state.currentUser.email || '';
            window._pendingProfilePhotoData = null;
            window._pendingProfilePhotoDelete = false;
            const canDeletePhoto = hasCustomProfilePhoto(state.currentUser);
            return `
                <div id="editProfileModal" onclick="if(event.target===this) closeEditProfileModal();" class="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <div class="bg-white border border-neutral-200 rounded-2xl max-w-md w-full p-6 relative shadow-xl my-auto">
                        <button onclick="closeEditProfileModal()" class="absolute top-4 right-4 text-neutral-500 hover:text-neutral-900 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center font-bold">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                        <h3 class="text-base font-bold text-neutral-900 mb-4">প্রোফাইল এডিট করুন</h3>
                        <form onsubmit="handleUpdateProfile(event)" class="space-y-3">
                            <div class="flex items-center gap-3.5 bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                                <img id="editPhotoPreview" src="${safeUrl(state.currentUser.profilePhoto)}" alt="Preview" class="w-14 h-14 rounded-full object-cover border-2 border-emerald-500 bg-white flex-shrink-0">
                                <div class="min-w-0">
                                    <div class="flex items-center gap-2 flex-wrap">
                                        <label for="editPhotoFile" class="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition">
                                            <i class="fa-solid fa-camera"></i> ${canDeletePhoto ? 'পরিবর্তন করুন' : 'ছবি দিন'}
                                        </label>
                                        <button type="button" id="deleteProfilePhotoBtn" onclick="markDeleteProfilePhoto()" class="${canDeletePhoto ? '' : 'hidden '}inline-flex items-center gap-1 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-3 py-1.5 rounded-xl text-xs font-bold transition">
                                            <i class="fa-solid fa-trash text-[11px]"></i> মুছুন
                                        </button>
                                    </div>
                                    <input type="file" id="editPhotoFile" accept="image/*" onchange="handleProfilePhotoFileSelect(this)" class="hidden">
                                    <p class="text-[10px] text-neutral-500 mt-1">ডিভাইস বা গ্যালারি থেকে ছবি পরিবর্তন বা মুছতে পারবেন</p>
                                </div>
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-neutral-700 mb-1">পূর্ণ নাম</label>
                                <input type="text" id="editName" value="${esc(state.currentUser.name)}" required class="w-full p-2.5 rounded-xl border border-neutral-300 text-sm">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-neutral-700 mb-1">ইমেইল</label>
                                <input type="email" id="editEmail" value="${esc(curEmail)}" required class="w-full p-2.5 rounded-xl border border-neutral-300 text-sm">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-neutral-700 mb-1">পেশা</label>
                                <input type="text" id="editProfession" value="${esc(state.currentUser.profession)}" required maxlength="40" class="w-full p-2.5 rounded-xl border border-neutral-300 text-sm">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-neutral-700 mb-1">ঠিকানা (জেলা বা এলাকা)</label>
                                <input type="text" id="editLocation" value="${esc(state.currentUser.location)}" required class="w-full p-2.5 rounded-xl border border-neutral-300 text-sm">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-neutral-700 mb-1">এসএসসি ব্যাচ</label>
                                <input type="text" id="editBatch" value="${esc(state.currentUser.sscBatch)}" required pattern="[0-9]{4}" maxlength="4" class="w-full p-2.5 rounded-xl border border-neutral-300 text-sm">
                            </div>
                            <button type="submit" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl font-bold text-sm">সংরক্ষণ করুন</button>
                        </form>
                    </div>
                </div>
            `;
        }

        function maybeAutoPopTv() {
            if (state.currentView === 'television' && state.windowTab === 'tv' && !tvLivePaused && getActiveTvPlayback()) {
                tvMini = true;
                tvMinimized = false;
                stopAllMediaExcept('tv');
                try { localStorage.setItem('tvMini', '1'); } catch (e) {}
            }
        }

        function switchView(view) {
            if (!state.currentUser && ['all_members', 'profile', 'chat', 'notifications', 'editor_panel'].includes(view)) {
                showToast('সদস্যদের প্রোফাইল দেখতে অনুগ্রহ করে লগইন করুন।', true);
                view = 'login';
            }
            if (view === 'about') view = 'home';
            stopFlashcardVoice();
            if (view !== 'television') maybeAutoPopTv();
            clearFlashcardTimer();
            state.profileQuery = '';
            state.currentView = view;
            state.activeModalPostId = null;
            state.viewingProfilePhone = null;
            if (!tvMini && view !== 'television') {
                state.activeChannelModal = null;
            }
            render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        async function handleSignup(event) {
            event.preventDefault();
            const btn = document.getElementById('signupSubmitBtn');
            const name = document.getElementById('signupName').value.trim();
            const email = document.getElementById('signupEmail').value.trim().toLowerCase();
            const password = document.getElementById('signupPassword').value;
            const rawPhone = document.getElementById('signupPhone').value.trim();
            const profession = document.getElementById('signupProfession').value.trim();
            const location = document.getElementById('signupLocation').value.trim();
            const sscBatch = document.getElementById('signupBatch').value.trim();

            if (!email) { showToast('ইমেইল আবশ্যক!', true); return; }
            if (!profession) { showToast('আপনার পেশা লিখুন!', true); return; }
            if (password.length < 8 || !/[A-Za-z\u0980-\u09FF]/.test(password) || !/\d/.test(password)) { showToast('পাসওয়ার্ড কমপক্ষে ৮ অক্ষর এবং অক্ষর + সংখ্যা মিলিয়ে দিন!', true); return; }
            if (!/^1[0-9]{9}$/.test(rawPhone)) { showToast('মোবাইল নম্বর 1 দিয়ে শুরু ১০ ডিজিটের হতে হবে!', true); return; }
            if (!/^[0-9]{4}$/.test(sscBatch)) { showToast('এসএসসি ব্যাচ ৪ ডিজিটের হতে হবে!', true); return; }

            if (btn) { btn.disabled = true; btn.textContent = 'একাউন্ট তৈরি হচ্ছে...'; }
            state.signingUp = true;

            try {
                if (await lookupEmail(rawPhone)) {
                    showToast('এই মোবাইল নম্বরে ইতিমধ্যে একটি আইডি আছে!', true);
                    state.signingUp = false;
                    if (btn) { btn.disabled = false; btn.textContent = 'সাইন আপ করুন'; }
                    return;
                }

                const phone = '+880' + rawPhone;
                const cred = await auth.createUserWithEmailAndPassword(email, password);
                const uid = cred.user.uid;
                const profile = {
                    uid,
                    name,
                    phone,
                    profession,
                    location,
                    sscBatch,
                    profilePhoto: getAutoAvatar(),
                    isOnline: true,
                    lastSeen: Date.now(),
                    verified: false
                };

                const batch = db.batch();
                batch.set(db.collection('phones').doc(phone.replace('+', '')), { uid, email });
                batch.set(db.collection('users').doc(uid), profile);
                await batch.commit();

                const nid = 'n_' + Date.now();
                await db.collection('notifications').doc(nid).set({
                    expireAt: ttlAt(30),
                    id: nid,
                    recipientPhone: phone,
                    text: 'বৈঠকখানা পরিবারে আপনাকে স্বাগতম!',
                    isRead: false,
                    isEditorBroadcast: false,
                    date: 'এইমাত্র',
                    createdAt: Date.now()
                }).catch(() => {});

                try {
                    const siteDoc = await db.collection('config').doc('site').get();
                    const editorPhone = (siteDoc.exists && siteDoc.data().editorPhone) || (state.users.find(u => u.isEditor) || {}).phone;
                    if (editorPhone) {
                        const vnid = 'n_verify_' + uid;
                        await db.collection('notifications').doc(vnid).set({
                            expireAt: ttlAt(30),
                            id: vnid,
                            recipientPhone: editorPhone,
                            text: 'নতুন সদস্য "' + name + '" (' + phone + ') যাচাইয়ের অপেক্ষায় আছেন। এডিটর প্যানেল থেকে যাচাই করুন।',
                            isRead: false,
                            isEditorBroadcast: false,
                            date: 'এইমাত্র',
                            createdAt: Date.now()
                        });
                    }
                } catch (e) {}

                state.users.push(profile);
                state.signingUp = false;
                applyMe();
                startListeners();
                showToast('একাউন্ট তৈরি হয়েছে। প্রধান সম্পাদক যাচাই করার পর আইডি চালু হবে।');
                render();
            } catch (e) {
                state.signingUp = false;
                const msg = {
                    'auth/email-already-in-use': 'এই ইমেইল ইতিমধ্যে ব্যবহৃত হয়েছে!',
                    'auth/invalid-email': 'সঠিক ইমেইল ঠিকানা দিন!',
                    'auth/weak-password': 'পাসওয়ার্ড আরও শক্তিশালী দিন!'
                };
                showToast(msg[e.code] || 'একাউন্ট তৈরি করা যায়নি, আবার চেষ্টা করুন।', true);
                if (btn) { btn.disabled = false; btn.textContent = 'সাইন আপ করুন'; }
            }
        }

        async function lookupEmail(rawPhone) {
            try {
                const d = await db.collection('phones').doc('880' + rawPhone).get();
                return d.exists ? d.data().email : null;
            } catch (e) { return null; }
        }

        function parseLoginId(v) {
            v = v.trim().replace(/\s+/g, '');
            if (v.includes('@')) return { email: v.toLowerCase() };
            const m = v.match(/^(?:\+?880|0)?(1[0-9]{9})$/);
            return m ? { phone: m[1] } : null;
        }

        async function handleLogin(event) {
            event.preventDefault();
            const form = event.target;
            const btn = form && form.querySelector ? form.querySelector('button[type="submit"]') : null;
            const id = parseLoginId(document.getElementById('loginPhone').value);
            const password = document.getElementById('loginPassword').value;
            if (!id) { showToast('সঠিক ইমেইল বা মোবাইল নম্বর দিন!', true); return; }
            if (btn) { btn.disabled = true; btn.textContent = 'লগ ইন হচ্ছে...'; }
            try {
                const email = id.email || await lookupEmail(id.phone);
                if (!email) {
                    showToast('এই মোবাইল নম্বরে কোনো একাউন্ট পাওয়া যায়নি!', true);
                    return;
                }
                await auth.signInWithEmailAndPassword(email, password);
            } catch (e) {
                const code = e && e.code;
                const msg = {
                    'auth/too-many-requests': 'অনেকবার ভুল চেষ্টা হয়েছে, কিছুক্ষণ পরে আবার চেষ্টা করুন।',
                    'auth/network-request-failed': 'ইন্টারনেট সংযোগ পরীক্ষা করুন।',
                    'auth/user-disabled': 'এই একাউন্টটি বন্ধ করা আছে।'
                };
                showToast(msg[code] || 'ইমেইল/মোবাইল অথবা পাসওয়ার্ড ভুল হয়েছে!', true);
            } finally {
                if (btn && btn.isConnected) { btn.disabled = false; btn.textContent = 'লগ ইন করুন'; }
            }
        }

        function renderPendingVerify() {
            return `
                <div class="min-h-screen flex items-center justify-center px-4 bg-neutral-50">
                    <div class="clean-card max-w-sm w-full p-6 text-center space-y-4">
                        <div class="w-14 h-14 mx-auto rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                            <i class="fa-solid fa-hourglass-half text-xl"></i>
                        </div>
                        <h2 class="text-base font-bold text-neutral-900">আইডি যাচাইয়ের অপেক্ষায়</h2>
                        <p class="text-sm text-neutral-600 leading-relaxed">আপনার আইডি এখনো যাচাই করা হয়নি। প্রধান সম্পাদক যাচাই না করা পর্যন্ত অনুগ্রহ করে অপেক্ষা করুন। যাচাই হলে এই পেজ নিজে থেকেই খুলে যাবে।</p>
                        <button type="button" onclick="logout()" class="w-full py-2.5 rounded-xl border border-neutral-300 text-neutral-700 text-sm font-bold hover:bg-neutral-50">লগ আউট</button>
                    </div>
                </div>`;
        }

        async function verifyMember(uid) {
            if (!state.currentUser?.isEditor) return;
            const u = state.users.find(x => x.uid === uid);
            if (!u) return;
            try {
                await db.collection('users').doc(uid).set({ verified: true }, { merge: true });
                u.verified = true;
                synced.users[uid] = JSON.stringify(strip('users', u));
                const nid = 'n_verified_' + uid;
                await db.collection('notifications').doc(nid).set({
                    expireAt: ttlAt(30),
                    id: nid,
                    recipientPhone: u.phone,
                    text: 'আপনার আইডি যাচাই করা হয়েছে। এখন থেকে আপনি বৈঠকখানা ব্যবহার করতে পারবেন।',
                    isRead: false,
                    isEditorBroadcast: false,
                    date: 'এইমাত্র',
                    createdAt: Date.now()
                }).catch(() => {});
                showToast('সদস্য যাচাই হয়েছে।');
                render();
            } catch (e) {
                showToast('যাচাই করা যায়নি, আবার চেষ্টা করুন।', true);
            }
        }

        async function deletePendingMember(uid) {
            if (!state.currentUser?.isEditor) return;
            const u = state.users.find(x => x.uid === uid);
            if (!u) return;
            const ok = await showConfirmModal(`"${u.name}" (${u.phone || ''})-এর আবেদন ও আইডি মুছে ফেলবেন?`, 'আইডি ডিলিট');
            if (!ok) return;
            try {
                await db.collection('users').doc(uid).delete().catch(() => {});
                if (u.phone) db.collection('phones').doc(u.phone.replace('+', '')).delete().catch(() => {});
                state.users = state.users.filter(x => x.uid !== uid);
                state.posts = state.posts.filter(p => p.authorPhone !== u.phone);
                delete synced.users[uid];
                showToast('অপেক্ষমাণ আইডি ডিলিট করা হয়েছে।');
                render();
            } catch (e) {
                showToast('ডিলিট করা যায়নি, আবার চেষ্টা করুন।', true);
            }
        }

        function addManualDraftFlashcard() {
            if (!state.fcDraftRound) state.fcDraftRound = { title: '', category: 'islamic', topic: '', cards: [], loading: false };
            state.fcDraftRound.cards.push({ front: '', back: '', ref: '' });
            render();
        }

        function removeDraftFlashcard(idx) {
            if (!state.fcDraftRound?.cards) return;
            state.fcDraftRound.cards.splice(idx, 1);
            render();
        }

        async function generateFlashcardRoundFromInternet() {
            if (!state.currentUser?.isEditor) return;
            const titleEl = document.getElementById('fcGenTitle');
            const catEl = document.getElementById('fcGenCat');
            const topicEl = document.getElementById('fcGenTopic');
            const title = (titleEl?.value || state.fcDraftRound?.title || '').trim();
            const category = catEl?.value || state.fcDraftRound?.category || 'islamic';
            const topic = (topicEl?.value || state.fcDraftRound?.topic || title).trim();
            if (!topic) {
                showToast('অনুগ্রহ করে একটি বিষয় লিখুন।', true);
                return;
            }
            state.fcDraftRound = { title: title || topic, category, topic, cards: state.fcDraftRound?.cards || [], loading: true };
            render();

            const cards = [];
            try {
                if (category === 'islamic') {
                    // ১. কুরআন সার্চ API (আয়াত + বাংলা অনুবাদ)
                    try {
                        const qRes = await fetch('https://api.alquran.cloud/v1/search/' + encodeURIComponent(topic) + '/all/bn.bengali');
                        if (qRes.ok) {
                            const qData = await qRes.json();
                            const matches = (qData?.data?.matches || []).slice(0, 3);
                            for (const m of matches) {
                                let arText = '';
                                try {
                                    const aRes = await fetch(`https://api.alquran.cloud/v1/ayah/${m.surah.number}:${m.numberInSurah}/quran-uthmani`);
                                    if (aRes.ok) {
                                        const aJson = await aRes.json();
                                        arText = aJson?.data?.text || '';
                                    }
                                } catch (e) {}
                                cards.push({
                                    front: `${m.surah?.name || ''} (${bnNum(m.surah?.number || 0)}:${bnNum(m.numberInSurah || 0)})${arText ? '\n' + arText : ''}`,
                                    back: `অর্থ: ${m.text || ''}`,
                                    ref: `আল-কুরআন — সূরা ${m.surah?.englishName || ''}: ${bnNum(m.numberInSurah || 0)}`
                                });
                            }
                        }
                    } catch (e) {}

                    // ২. সকল প্রধান হাদিস গ্রন্থ (বুখারী, মুসলিম, তিরমিযী, আবু দাউদ, নাসায়ী, ইবনে মাজাহ) থেকে তথ্য সংগ্রহ
                    try {
                        window.__hadithCache = window.__hadithCache || {};
                        const loadEdition = async (ed) => {
                            if (window.__hadithCache[ed]) return window.__hadithCache[ed];
                            const r = await fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${ed}.min.json`);
                            if (!r.ok) return null;
                            const j = await r.json();
                            window.__hadithCache[ed] = j?.hadiths || [];
                            return window.__hadithCache[ed];
                        };
                        const hadithBooks = [
                            { ben: 'ben-bukhari', ara: 'ara-bukhari', title: 'সহীহ আল-বুখারী' },
                            { ben: 'ben-muslim', ara: 'ara-muslim', title: 'সহীহ মুসলিম' },
                            { ben: 'ben-tirmidhi', ara: 'ara-tirmidhi', title: 'জামে আত-তিরমিযী' },
                            { ben: 'ben-abudawud', ara: 'ara-abudawud', title: 'সুনানে আবু দাউদ' },
                            { ben: 'ben-nasai', ara: 'ara-nasai', title: 'সুনানে আন-নাসায়ী' },
                            { ben: 'ben-ibnmajah', ara: 'ara-ibnmajah', title: 'সুনানে ইবনে মাজাহ' }
                        ];
                        const kwList = topic.split(/[\s,।]+/).filter(w => w.length >= 2);
                        let addedHadiths = 0;
                        for (const bk of hadithBooks) {
                            if (addedHadiths >= 5) break;
                            try {
                                const benList = await loadEdition(bk.ben);
                                const hits = (benList || []).filter(h => {
                                    const t = String(h.text || '');
                                    return t.includes(topic) || kwList.some(k => t.includes(k));
                                }).slice(0, 1);
                                if (hits.length > 0) {
                                    const hm = hits[0];
                                    const araList = await loadEdition(bk.ara);
                                    const arObj = (araList || []).find(a => a.hadithnumber === hm.hadithnumber);
                                    const arSnippet = arObj?.text ? String(arObj.text).trim() : '';
                                    cards.push({
                                        front: `${bk.title} — হাদিস ${bnNum(hm.hadithnumber || 0)}${arSnippet ? '\n' + arSnippet : ''}`,
                                        back: `অর্থ: ${String(hm.text || '').trim()}`,
                                        ref: `${bk.title}: হাদিস নং ${bnNum(hm.hadithnumber || 0)}`
                                    });
                                    addedHadiths++;
                                }
                            } catch (e) {}
                        }
                    } catch (e) {}
                }

                // ২. বাংলা উইকিপিডিয়া API (ইসলামিক ও সাধারণ উভয় বিষয়ের জন্য)
                if (cards.length < 5) {
                    try {
                        const wUrl = 'https://bn.wikipedia.org/w/api.php?action=query&list=search&srsearch=' + encodeURIComponent(topic) + '&utf8=&format=json&origin=*&srlimit=3';
                        const wRes = await fetch(wUrl);
                        if (wRes.ok) {
                            const wData = await wRes.json();
                            const hits = wData?.query?.search || [];
                            for (const h of hits) {
                                if (cards.length >= 6) break;
                                const sUrl = 'https://bn.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(h.title);
                                try {
                                    const sRes = await fetch(sUrl);
                                    if (sRes.ok) {
                                        const sData = await sRes.json();
                                        const extract = String(sData.extract || '').trim();
                                        if (extract) {
                                            const sents = extract.split(/(?<=[।.!?])\s+/).filter(Boolean);
                                            const frontQ = `${sData.title || h.title} সম্পর্কে মূল তথ্য`;
                                            const backA = sents.slice(0, 3).join(' ');
                                            cards.push({ front: frontQ, back: backA, ref: `বাংলা উইকিপিডিয়া: ${sData.title || h.title}` });
                                        }
                                    }
                                } catch (e) {}
                            }
                        }
                    } catch (e) {}
                }

                // ৩. ইংরেজি উইকিপিডিয়া ফলো-আপ (যদি বাংলায় পর্যাপ্ত কার্ড না পাওয়া যায়)
                if (cards.length < 3) {
                    try {
                        const ewUrl = 'https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=' + encodeURIComponent(topic) + '&utf8=&format=json&origin=*&srlimit=3';
                        const ewRes = await fetch(ewUrl);
                        if (ewRes.ok) {
                            const ewData = await ewRes.json();
                            for (const h of (ewData?.query?.search || [])) {
                                if (cards.length >= 5) break;
                                const sRes = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(h.title));
                                if (sRes.ok) {
                                    const sData = await sRes.json();
                                    if (sData.extract) {
                                        cards.push({
                                            front: sData.title || h.title,
                                            back: String(sData.extract).split(/(?<=[.!?])\s+/).slice(0, 3).join(' '),
                                            ref: `Wikipedia: ${sData.title || h.title}`
                                        });
                                    }
                                }
                            }
                        }
                    } catch (e) {}
                }

                state.fcDraftRound.loading = false;
                if (cards.length > 0) {
                    state.fcDraftRound.cards = cards;
                    showToast(`ইন্টারনেট থেকে ${bnNum(cards.length)}টি কার্ড তৈরি হয়েছে!`);
                } else {
                    showToast('এই বিষয়ে সরাসরি তথ্য পাওয়া যায়নি; ম্যানুয়ালি কার্ড যোগ করতে পারেন।', true);
                }
            } catch (e) {
                state.fcDraftRound.loading = false;
                showToast('ইন্টারনেট থেকে তথ্য আনতে সমস্যা হয়েছে।', true);
            }
            render();
        }

        async function saveCustomFlashcardRound() {
            if (!state.currentUser?.isEditor) return;
            const d = state.fcDraftRound;
            if (!d || !Array.isArray(d.cards) || d.cards.length === 0) {
                showToast('কমপক্ষে ১টি কার্ড যোগ করুন।', true);
                return;
            }
            const cleanCards = d.cards.filter(c => (c.front || '').trim() || (c.back || '').trim());
            if (!cleanCards.length) {
                showToast('খালি কার্ড সেভ করা যাবে না।', true);
                return;
            }
            const roundObj = {
                id: 'r_' + Date.now(),
                title: (d.title || d.topic || 'নতুন রাউন্ড').trim(),
                topic: (d.topic || d.title || 'নতুন রাউন্ড').trim(),
                category: d.category || 'islamic',
                cards: cleanCards,
                createdAt: Date.now()
            };
            const updated = [...(state.customFlashcards || []), roundObj];
            try {
                await db.collection('config').doc('stories').set({ customFlashcards: updated }, { merge: true });
                state.customFlashcards = updated;
                state.fcDraftRound = { title: '', category: 'islamic', topic: '', cards: [], loading: false };
                showToast('নতুন ফ্ল্যাশকার্ড রাউন্ড সেভ হয়েছে!');
                render();
            } catch (e) {
                showToast('রাউন্ড সেভ করা যায়নি।', true);
            }
        }

        async function deleteCustomFlashcardRound(id) {
            if (!state.currentUser?.isEditor) return;
            const ok = await showConfirmModal('এই ফ্ল্যাশকার্ড রাউন্ডটি মুছে ফেলবেন?', 'রাউন্ড ডিলিট');
            if (!ok) return;
            const updated = (state.customFlashcards || []).filter(c => String(c.id) !== String(id));
            try {
                await db.collection('config').doc('stories').set({ customFlashcards: updated }, { merge: true });
                state.customFlashcards = updated;
                if (state.flashcardMode === 'custom_' + id) state.flashcardMode = 'iman_amol';
                showToast('রাউন্ড মুছে ফেলা হয়েছে।');
                render();
            } catch (e) {
                showToast('মুছে ফেলা যায়নি।', true);
            }
        }

        async function logout() {
            if (auth.currentUser) {
                await db.collection('users').doc(auth.currentUser.uid).set({
                    isOnline: false,
                    lastSeen: Date.now()
                }, { merge: true }).catch(() => {});
            }
            stopListeners();
            auth.signOut().catch(() => {});
            state.currentUser = null;
            switchView('home');
        }

        async function recoverPasswordPrompt() {
            const raw = await showPromptModal({
                title: 'পাসওয়ার্ড রিসেট',
                placeholder: 'আপনার ইমেইল বা মোবাইল নম্বর দিন',
                confirmLabel: 'লিংক পাঠান'
            });
            if (!raw) return;
            const id = parseLoginId(raw);
            if (!id) { showToast('সঠিক ইমেইল বা মোবাইল নম্বর দিন!', true); return; }
            const email = id.email || await lookupEmail(id.phone);
            if (email) { try { await auth.sendPasswordResetEmail(email); } catch (e) { console.error(e); } }
            showToast('একাউন্ট থাকলে ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে।');
        }

        async function handleCreatePost(event, prefix = 'feed') {
            event.preventDefault();
            if (!state.currentUser) { requireLogin('পোস্ট করতে'); return; }
            const cId = prefix === 'feed' ? 'postContent' : prefix + 'PostContent';
            const iId = prefix === 'feed' ? 'postImage' : prefix + 'PostImage';
            const cEl = document.getElementById(cId);
            const iEl = document.getElementById(iId);
            const content = (cEl ? cEl.value : '').trim();
            const image = (iEl ? iEl.value : '').trim();
            if (!content && !image) return;

            const submitBtn = event.target?.querySelector('button[type="submit"]');
            let linkMeta = null;
            const mediaTarget = image || extractFirstUrl(content);
            const parsedTarget = mediaTarget ? parseMediaUrl(mediaTarget) : null;
            if (parsedTarget && parsedTarget.type === 'link') {
                if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'প্রস্তুত হচ্ছে...'; }
                linkMeta = await fetchLinkPreview(parsedTarget.url).catch(() => null);
                if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'পোস্ট করুন'; }
            }

            const newPost = {
                id: 'p_' + Date.now(),
                authorPhone: state.currentUser.phone,
                authorName: state.currentUser.name,
                authorProfession: state.currentUser.profession,
                authorAvatar: state.currentUser.profilePhoto,
                content,
                image,
                ...(linkMeta && (linkMeta.title || linkMeta.image) ? { linkMeta } : {}),
                date: 'এইমাত্র',
                createdAt: Date.now(),
                reactions: { 'Masaallah': [], 'Dua Roilo': [], 'Innalillah': [] },
                comments: []
            };

            state.posts.unshift(newPost);
            if (cEl) cEl.value = '';
            if (iEl) iEl.value = '';

            const prevBox = document.getElementById(prefix + 'LinkPreviewBox');
            if (prevBox) { prevBox.innerHTML = ''; prevBox.classList.add('hidden'); }
            await saveDataToCloud();
            render();
        }

        function togglePostMenu(e, id) {
            e.stopPropagation();
            document.querySelectorAll('[id^="pm-"]').forEach(m => { if (m.id !== 'pm-' + id) m.classList.add('hidden'); });
            const m = document.getElementById('pm-' + id);
            if (m) m.classList.toggle('hidden');
        }

        window.addEventListener('click', () => document.querySelectorAll('[id^="pm-"]').forEach(m => m.classList.add('hidden')));

        function closeEditPost() {
            const m = document.getElementById('editPostModal');
            if (m) m.remove();
        }

        function editPost(postId) {
            const post = state.posts.find(p => p.id === postId);
            if (!post || post.authorPhone !== state.currentUser.phone) return;
            closeEditPost();
            const div = document.createElement('div');
            div.id = 'editPostModal';
            div.className = 'fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-[60] flex items-center justify-center p-4';
            div.innerHTML = `
                <div class="bg-white border border-neutral-200 rounded-2xl max-w-lg w-full p-6 shadow-xl">
                    <h3 class="text-base font-bold text-neutral-900 mb-3">পোস্ট এডিট করুন</h3>
                    <textarea id="editPostText" rows="5" maxlength="5000" class="w-full p-3 rounded-xl border border-neutral-300 focus:border-emerald-600 focus:outline-none text-sm"></textarea>
                    <input id="editPostImage" type="text" placeholder="ছবি, YouTube বা ওয়েবসাইট লিংক (ঐচ্ছিক)" class="w-full mt-3 px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:border-emerald-600 focus:outline-none">
                    <div class="flex justify-end gap-2 mt-4">
                        <button onclick="closeEditPost()" class="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-bold">বাতিল</button>
                        <button onclick="saveEditedPost('${esc(post.id)}')" class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">সংরক্ষণ</button>
                    </div>
                </div>`;
            document.body.appendChild(div);
            document.getElementById('editPostText').value = post.content || '';
            document.getElementById('editPostImage').value = post.image || '';
        }

        async function saveEditedPost(postId) {
            const post = state.posts.find(p => p.id === postId);
            if (!post) return;
            const content = document.getElementById('editPostText').value.trim();
            const image = document.getElementById('editPostImage').value.trim();
            if (!content && !image) { showToast('পোস্ট ফাঁকা রাখা যাবে না!', true); return; }
            post.content = content;
            post.image = image;
            const mediaTarget = image || extractFirstUrl(content);
            const parsedTarget = mediaTarget ? parseMediaUrl(mediaTarget) : null;
            if (parsedTarget && parsedTarget.type === 'link') {
                const lm = await fetchLinkPreview(parsedTarget.url).catch(() => null);
                if (lm && (lm.title || lm.image)) post.linkMeta = lm;
                else delete post.linkMeta;
            } else {
                delete post.linkMeta;
            }
            post.editedAt = Date.now();
            closeEditPost();
            await saveDataToCloud();
            render();
        }

        async function deletePost(postId) {
            if (await showConfirmModal('আপনি কি নিশ্চিত এই পোস্টটি ডিলিট করতে চান?', 'ডিলিট করুন')) {
                state.activeModalPostId = null;
                state.posts = state.posts.filter(p => p.id !== postId);
                await saveDataToCloud();
                render();
            }
        }

        async function toggleReaction(postId, reactionType) {
            if (!state.currentUser) { requireLogin('প্রতিক্রিয়া জানাতে'); return; }
            const post = state.posts.find(p => p.id === postId);
            if (!post) return;
            if (!post.reactions) post.reactions = { 'Masaallah': [], 'Dua Roilo': [], 'Innalillah': [] };
            const alreadySelected = (post.reactions[reactionType] || []).includes(state.currentUser.phone);
            Object.keys(post.reactions).forEach(type => {
                post.reactions[type] = (post.reactions[type] || []).filter(phone => phone !== state.currentUser.phone);
            });
            if (!alreadySelected) post.reactions[reactionType].push(state.currentUser.phone);
            updatePostReactionsDOM(postId);
            await saveDataToCloud();
        }

        async function handleComment(event, postId) {
            event.preventDefault();
            if (!state.currentUser) { requireLogin('মন্তব্য করতে'); return; }
            const input = event.target.querySelector('input[type="text"]');
            const text = (input ? input.value : '').trim();
            if (!text) return;
            const post = state.posts.find(p => p.id === postId);
            if (!post) return;
            if (!post.comments) post.comments = [];

            post.comments.push({
                id: 'c_' + Date.now(),
                authorPhone: state.currentUser.phone,
                authorName: state.currentUser.name,
                text,
                createdAt: Date.now()
            });

            const skip = [];
            if (post.authorPhone !== state.currentUser.phone) {
                skip.push(post.authorPhone);
                state.notifications.unshift({
                    id: 'n_' + Date.now(),
                    recipientPhone: post.authorPhone,
                    postId: post.id,
                    text: `${state.currentUser.name} আপনার পোস্টে মন্তব্য করেছেন।`,
                    isRead: false,
                    isEditorBroadcast: false,
                    date: 'এইমাত্র',
                    createdAt: Date.now()
                });
            }
            pushMentionNotifications(post, text, skip);

            input.value = '';
            render();
            await saveDataToCloud();
        }

        async function clearAllNotifications() {
            state.notifications = state.notifications.filter(n => n.recipientPhone !== state.currentUser.phone);
            await saveDataToCloud();
            render();
        }

        async function deleteNotification(notifId) {
            state.notifications = state.notifications.filter(n => n.id !== notifId);
            await saveDataToCloud();
            render();
        }

        async function markAsRead(notifId) {
            const notif = state.notifications.find(n => n.id === notifId);
            if (notif) {
                notif.isRead = true;
                await saveDataToCloud();
                render();
            }
        }

        function markAsReadAndOpen(notifId, postId) {
            markAsRead(notifId);
            openPostModal(postId);
        }

        function openPostModal(postId) {
            state.activeModalPostId = postId;
            render();
        }

        function closePostModal() {
            state.activeModalPostId = null;
            render();
        }

        function viewMyProfile() {
            state.viewingProfilePhone = state.currentUser.phone;
            state.currentView = 'profile';
            render();
        }

        function viewUserProfile(phone) {
            if (!state.currentUser) {
                showToast('সদস্যদের প্রোফাইল দেখতে অনুগ্রহ করে লগইন করুন।', true);
                switchView('login');
                return;
            }
            state.profileQuery = '';
            state.viewingProfilePhone = phone;
            state.currentView = 'profile';
            render();
        }

        async function promptChangePassword() {
            const cur = await showPromptModal({
                title: 'বর্তমান পাসওয়ার্ড দিন',
                placeholder: '••••••••',
                type: 'password',
                confirmLabel: 'পরবর্তী'
            });
            if (!cur) return;
            try {
                await auth.signInWithEmailAndPassword(auth.currentUser.email, cur);
            } catch (e) {
                showToast('বর্তমান পাসওয়ার্ড ভুল!', true);
                return;
            }
            const npRaw = await showPromptModal({
                title: 'নতুন পাসওয়ার্ড দিন (কমপক্ষে ৬ অক্ষর)',
                placeholder: '••••••',
                type: 'password',
                confirmLabel: 'পরিবর্তন করুন'
            });
            const np = (npRaw || '').trim();
            if (np.length < 6) {
                if (np) showToast('কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন!', true);
                return;
            }
            try {
                await auth.currentUser.updatePassword(np);
                showToast('পাসওয়ার্ড পরিবর্তন হয়েছে!');
            } catch (e) {
                showToast('পাসওয়ার্ড পরিবর্তন করা যায়নি।', true);
            }
        }

        function openEditProfileModal() {
            const div = document.createElement('div');
            div.innerHTML = renderEditProfileModal();
            document.body.appendChild(div.firstElementChild);
        }

        function closeEditProfileModal() {
            const modal = document.getElementById('editProfileModal');
            if (modal) modal.remove();
        }

        async function handleUpdateProfile(event) {
            event.preventDefault();
            const sscBatch = document.getElementById('editBatch').value.trim();
            if (!/^[0-9]{4}$/.test(sscBatch)) { showToast('এসএসসি ব্যাচ ৪ ডিজিটের হতে হবে!', true); return; }

            const prof = document.getElementById('editProfession').value.trim();
            if (!prof) { showToast('পেশা লিখুন!', true); return; }

            const newEmailInput = (document.getElementById('editEmail')?.value || '').trim().toLowerCase();
            const curEmail = (auth.currentUser?.email || state.currentUser.email || '').toLowerCase();
            if (newEmailInput && newEmailInput !== curEmail) {
                if (!newEmailInput.includes('@')) { showToast('সঠিক ইমেইল ঠিকানা দিন!', true); return; }
                const curPass = await showPromptModal({
                    title: 'ইমেইল পরিবর্তনের জন্য বর্তমান পাসওয়ার্ড দিন',
                    placeholder: 'বর্তমান পাসওয়ার্ড',
                    type: 'password',
                    confirmLabel: 'আপডেট করুন'
                });
                if (!curPass) return;
                try {
                    await auth.signInWithEmailAndPassword(auth.currentUser.email, curPass);
                    await auth.currentUser.updateEmail(newEmailInput);
                    state.currentUser.email = newEmailInput;
                    const phoneDocId = state.currentUser.phone.replace('+', '');
                    await db.collection('phones').doc(phoneDocId).set({
                        uid: state.currentUser.uid,
                        email: newEmailInput
                    }, { merge: true }).catch(() => {});
                } catch (e) {
                    showToast('ইমেইল পরিবর্তন করা যায়নি (পাসওয়ার্ড বা ইমেইল যাচাই করুন)।', true);
                    return;
                }
            }

            state.currentUser.name = document.getElementById('editName').value.trim();
            state.currentUser.profession = prof;
            state.currentUser.location = document.getElementById('editLocation').value.trim();
            state.currentUser.sscBatch = sscBatch;
            if (window._pendingProfilePhotoDelete) {
                state.currentUser.profilePhoto = getAutoAvatar();
                window._pendingProfilePhotoDelete = false;
                window._pendingProfilePhotoData = null;
            } else if (window._pendingProfilePhotoData) {
                state.currentUser.profilePhoto = window._pendingProfilePhotoData;
                window._pendingProfilePhotoData = null;
            }

            const u = state.users.find(x => x.phone === state.currentUser.phone);
            if (u) {
                u.name = state.currentUser.name;
                u.profession = state.currentUser.profession;
                u.location = state.currentUser.location;
                u.sscBatch = state.currentUser.sscBatch;
                u.profilePhoto = state.currentUser.profilePhoto;
            }

            // আগের সব পোস্ট ও মন্তব্যেও প্রোফাইল নাম, পেশা ও ছবি আপডেট করা
            const me = state.currentUser.phone;
            state.posts.forEach(p => {
                if (p.authorPhone === me) {
                    p.authorName = state.currentUser.name;
                    p.authorProfession = state.currentUser.profession;
                    p.authorAvatar = state.currentUser.profilePhoto;
                }
                (p.comments || []).forEach(c => {
                    if (c.authorPhone === me) c.authorName = state.currentUser.name;
                    (c.replies || []).forEach(r => {
                        if (r.authorPhone === me) r.authorName = state.currentUser.name;
                    });
                });
            });

            // ডাটাবেসে থাকা পুরনো পোস্টগুলোও (যদি বর্তমানে লোড না হয়ে থাকে) আপডেট করা
            try {
                const snap = await db.collection('posts').where('authorPhone', '==', me).get();
                if (!snap.empty) {
                    const b = db.batch();
                    snap.docs.forEach(doc => {
                        b.update(doc.ref, {
                            authorName: state.currentUser.name,
                            authorProfession: state.currentUser.profession,
                            authorAvatar: state.currentUser.profilePhoto
                        });
                    });
                    await b.commit();
                }
            } catch (e) {}

            await saveDataToCloud();
            closeEditProfileModal();
            showToast('প্রোফাইল আপডেট হয়েছে!');
            render();
        }

        async function adminDeleteUser(phone) {
            if (await showConfirmModal(`এই ইউজার (${phone}) এবং তার পোস্ট মুছে ফেলবেন?`, 'ইউজার ডিলিট')) {
                db.collection('phones').doc(phone.replace('+', '')).delete().catch(() => {});
                state.users = state.users.filter(u => u.phone !== phone);
                state.posts = state.posts.filter(p => p.authorPhone !== phone);
                await saveDataToCloud();
                switchView('all_members');
            }
        }

        async function handleEditorBroadcast(event) {
            event.preventDefault();
            const target = document.getElementById('broadcastTarget').value;
            const text = document.getElementById('broadcastText').value.trim();
            if (!text) return;

            if (target === 'ALL') {
                state.users.forEach(u => {
                    state.notifications.unshift({
                        id: 'nb_' + Date.now() + '_' + u.phone,
                        recipientPhone: u.phone,
                        text: text,
                        isRead: false,
                        isEditorBroadcast: true,
                        date: 'এইমাত্র',
                        createdAt: Date.now()
                    });
                });
            } else {
                state.notifications.unshift({
                    id: 'nb_' + Date.now(),
                    recipientPhone: target,
                    text: text,
                    isRead: false,
                    isEditorBroadcast: true,
                    date: 'এইমাত্র',
                    createdAt: Date.now()
                });
            }

            document.getElementById('broadcastText').value = '';
            await saveDataToCloud();
            showToast('বিজ্ঞপ্তি পাঠানো হয়েছে!');
            render();
        }

        let renderQueued = false, renderPending = false;
        function renderSoon() {
            if (document.visibilityState === 'hidden') { renderPending = true; return; }
            if (renderQueued) return;
            renderQueued = true;
            requestAnimationFrame(() => {
                renderQueued = false;
                try { render(true); } catch (e) { console.error('render error', e); }
            });
        }
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible' && renderPending) { renderPending = false; renderSoon(); }
        });

        // অনলাইন ডট বাসি হয়ে গেলে (৩ মিনিট) শুধু তখনই রিনডার
        let lastOnlineSig = '';
        setInterval(() => {
            if (!state.currentUser || document.visibilityState === 'hidden') return;
            const sig = state.users.map(u => isUserOnline(u) ? '1' : '0').join('');
            if (sig !== lastOnlineSig) { lastOnlineSig = sig; renderSoon(); }
        }, 30 * 1000);

        // ---------- পোস্ট ভিডিও ও অডিও প্লেব্যাক সংরক্ষণ, সর্বশেষ মিডিয়া ও মিনিমাইজ পপ-আপ ----------
        let activePopVideoUid = null;
        let forcePopVideoUid = null;
        let pvMinimized = false;
        let paMinimized = false;
        let forcePopAudioUid = null;
        const preservedAudioBoxes = new Map();

        let postVideoMiniPos = null;
        let audioPopPos = null;

        function attachPopDrag(handleEl, targetEl, getPos, setPos) {
            if (!handleEl || handleEl.dataset.dragBound) return;
            handleEl.dataset.dragBound = '1';
            handleEl.style.cursor = 'move';
            handleEl.style.touchAction = 'none';
            let drag = null;
            handleEl.addEventListener('pointerdown', e => {
                if (e.target.closest('button')) return;
                const r = targetEl.getBoundingClientRect();
                drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
                try { handleEl.setPointerCapture(e.pointerId); } catch (x) {}
            });
            handleEl.addEventListener('pointermove', e => {
                if (!drag) return;
                const w = targetEl.offsetWidth || 260;
                const h = targetEl.offsetHeight || 160;
                const left = Math.max(0, Math.min(window.innerWidth - w, e.clientX - drag.dx));
                const top = Math.max(0, Math.min(window.innerHeight - h, e.clientY - drag.dy));
                setPos({ left, top });
                targetEl.style.left = Math.round(left) + 'px';
                targetEl.style.top = Math.round(top) + 'px';
                targetEl.style.right = 'auto';
                targetEl.style.bottom = 'auto';
            });
            const end = () => { drag = null; };
            handleEl.addEventListener('pointerup', end);
            handleEl.addEventListener('pointercancel', end);
        }

        function stopAllMediaExcept(kind, keepUid = null) {
            if (kind !== 'flashcard') stopFlashcardVoice();
            if (kind !== 'tv') {
                tvMini = false;
                tvMinimized = false;
                try { localStorage.setItem('tvMini', '0'); } catch (e) {}
                syncTvChatBubble(false);
                pauseTvPlayback(true);
                syncTvDock();
            }
            if (kind !== 'post-audio') {
                document.querySelectorAll('[id^="cm-media-"]').forEach(el => {
                    if (!el.paused) el.pause();
                    const u = el.id.replace('cm-media-', '');
                    const ic = document.getElementById('cm-icon-' + u);
                    if (ic) ic.className = 'fa-solid fa-play text-xs ml-0.5';
                });
                forcePopAudioUid = null;
                paMinimized = false;
                audioPopPos = null;
                preservedAudioBoxes.clear();
                const ad = document.getElementById('audioPopDock');
                if (ad) ad.style.display = 'none';
                const ab = document.getElementById('audioChatBubble');
                if (ab) ab.style.display = 'none';
            } else {
                document.querySelectorAll('[id^="cm-media-"]').forEach(el => {
                    if (el.id !== 'cm-media-' + keepUid && !el.paused) {
                        el.pause();
                        const u = el.id.replace('cm-media-', '');
                        const ic = document.getElementById('cm-icon-' + u);
                        if (ic) ic.className = 'fa-solid fa-play text-xs ml-0.5';
                    }
                });
            }
            if (kind !== 'post-video') {
                activePopVideoUid = null;
                forcePopVideoUid = null;
                pvMinimized = false;
                postVideoMiniPos = null;
                syncPostVideoChatBubble(false);
                const layer = document.getElementById('postVideoLayer');
                if (layer) {
                    Array.from(layer.querySelectorAll('[data-pv-uid]')).forEach(item => {
                        const f = item.querySelector('iframe');
                        if (f && item.dataset.pvSrc) f.src = item.dataset.pvSrc;
                    });
                }
                syncPostMediaLayer();
            } else {
                activePopVideoUid = keepUid;
                const layer = document.getElementById('postVideoLayer');
                if (layer) {
                    Array.from(layer.querySelectorAll('[data-pv-uid]')).forEach(item => {
                        if (item.dataset.pvUid !== keepUid) {
                            const f = item.querySelector('iframe');
                            if (f && item.dataset.pvSrc) f.src = item.dataset.pvSrc;
                        }
                    });
                }
            }
        }

        function setPostVideoMinimized(val) {
            pvMinimized = !!val;
            syncPostMediaLayer();
        }

        function openPopMediaPost(postId) {
            if (state.currentView !== 'blog') {
                state.currentView = 'blog';
            }
            if (postId) {
                state.activeModalPostId = postId;
            }
            forcePopVideoUid = null;
            forcePopAudioUid = null;
            pvMinimized = false;
            paMinimized = false;
            render();
        }

        function syncPostVideoChatBubble(show) {
            const stack = getFloatingBubbleStack();
            let btn = document.getElementById('postVideoChatBubble');
            if (!show) {
                if (btn) btn.style.display = 'none';
                return;
            }
            if (!btn) {
                btn = document.createElement('button');
                btn.id = 'postVideoChatBubble';
                btn.type = 'button';
                btn.title = 'চলমান ভিডিও খুলুন';
                btn.style.cssText = 'position:relative;pointer-events:auto;width:52px;height:52px;border-radius:9999px;background:#059669;color:#fff;border:0;box-shadow:0 8px 24px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;cursor:pointer;';
                btn.innerHTML = '<i class="fa-solid fa-circle-play text-xl"></i><span style="position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:9999px;background:#ef4444;border:2px solid #fff"></span>';
                btn.onclick = () => setPostVideoMinimized(false);
                stack.appendChild(btn);
            }
            btn.style.display = 'flex';
        }

        function getPostVideoLayer() {
            let layer = document.getElementById('postVideoLayer');
            if (!layer) {
                layer = document.createElement('div');
                layer.id = 'postVideoLayer';
                document.body.appendChild(layer);
            }
            return layer;
        }

        function syncAudioChatBubble(show) {
            const stack = getFloatingBubbleStack();
            let btn = document.getElementById('audioChatBubble');
            if (!show) {
                if (btn) btn.style.display = 'none';
                return;
            }
            if (!btn) {
                btn = document.createElement('button');
                btn.id = 'audioChatBubble';
                btn.type = 'button';
                btn.title = 'চলমান অডিও খুলুন';
                btn.style.cssText = 'position:relative;pointer-events:auto;width:52px;height:52px;border-radius:9999px;background:#059669;color:#fff;border:0;box-shadow:0 8px 24px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;cursor:pointer;';
                btn.innerHTML = '<i class="fa-solid fa-headphones text-lg"></i><span style="position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:9999px;background:#ef4444;border:2px solid #fff"></span>';
                btn.onclick = () => { paMinimized = false; syncPostAudioDock(); };
                stack.appendChild(btn);
            }
            btn.style.display = 'flex';
        }

        function getAudioPopDock() {
            let dock = document.getElementById('audioPopDock');
            if (!dock) {
                dock = document.createElement('div');
                dock.id = 'audioPopDock';
                dock.style.cssText = 'position:fixed;bottom:16px;left:12px;width:min(300px,84vw);z-index:64;display:none;box-shadow:0 10px 26px rgba(0,0,0,.22);border-radius:16px;background:#ecfdf5;border:1px solid #a7f3d0;padding:8px';
                const hdr = document.createElement('div');
                hdr.style.cssText = 'display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:700;color:#065f46;margin-bottom:6px;padding:0 4px';
                hdr.innerHTML = '<span>চলমান অডিও</span><span style="display:flex;gap:10px;align-items:center"><button type="button" onclick="minimizeAudioPopDock()" title="মিনিমাইজ" style="background:none;border:0;color:#065f46;font-size:13px;cursor:pointer;line-height:1">−</button><button type="button" id="audioPopOpenPostBtn" title="পোস্ট খুলুন" style="background:none;border:0;color:#065f46;font-size:12px;cursor:pointer;line-height:1">⤢</button><button type="button" onclick="closeAudioPopDock()" title="বন্ধ" style="background:none;border:0;color:#065f46;font-size:13px;cursor:pointer;line-height:1">✕</button></span>';
                const body = document.createElement('div');
                body.id = 'audioPopDockBody';
                dock.appendChild(hdr);
                dock.appendChild(body);
                document.body.appendChild(dock);
                attachPopDrag(hdr, dock, () => audioPopPos, v => { audioPopPos = v; });
            }
            return dock;
        }

        function minimizeAudioPopDock() {
            paMinimized = true;
            syncPostAudioDock();
        }

        function closeAudioPopDock() {
            const dock = document.getElementById('audioPopDock');
            if (!dock) return;
            dock.querySelectorAll('audio').forEach(a => { try { a.pause(); } catch (e) {} });
            const body = document.getElementById('audioPopDockBody');
            if (body) body.innerHTML = '';
            dock.style.display = 'none';
            forcePopAudioUid = null;
            paMinimized = false;
            syncAudioChatBubble(false);
            preservedAudioBoxes.clear();
            syncScreenWakeLock();
        }

        function closePostVideoPop(uid) {
            if (activePopVideoUid === uid) activePopVideoUid = null;
            if (forcePopVideoUid === uid) forcePopVideoUid = null;
            pvMinimized = false;
            syncPostVideoChatBubble(false);
            const layer = getPostVideoLayer();
            const item = layer.querySelector(`[data-pv-uid="${uid}"]`);
            if (item && !document.querySelector(`[data-pv-slot="${uid}"]`)) {
                item.remove();
            } else {
                if (item) {
                    const f = item.querySelector('iframe');
                    if (f && item.dataset.pvSrc) f.src = item.dataset.pvSrc;
                }
                syncPostMediaLayer();
            }
            syncScreenWakeLock();
        }

        function captureActivePostAudio() {
            document.querySelectorAll('[data-pa-box]').forEach(box => {
                const uid = box.dataset.paBox;
                const audio = box.querySelector('audio');
                if (uid && audio && (!audio.paused || audio.currentTime > 0)) {
                    preservedAudioBoxes.set(uid, box);
                }
            });
        }

        function syncPostAudioDock() {
            const dock = getAudioPopDock();
            const body = document.getElementById('audioPopDockBody');
            if (!dock || !body) return;

            let popped = false;
            preservedAudioBoxes.forEach((box, uid) => {
                const slot = document.querySelector(`[data-pa-slot="${uid}"]`);
                const audio = box.querySelector('audio');
                const playing = audio && !audio.paused;
                const wantPop = (forcePopAudioUid === uid) || (playing && (!slot || (slot.getBoundingClientRect().bottom < 64 || slot.getBoundingClientRect().top > window.innerHeight - 20)));
                if (wantPop) {
                    popped = true;
                    if (box.parentElement !== body) {
                        body.innerHTML = '';
                        body.appendChild(box);
                    }
                } else if (slot) {
                    if (box.parentElement !== slot) {
                        slot.innerHTML = '';
                        slot.appendChild(box);
                    }
                } else if (!playing) {
                    preservedAudioBoxes.delete(uid);
                }
            });

            document.querySelectorAll('[data-pa-box]').forEach(box => {
                const uid = box.dataset.paBox;
                const audio = box.querySelector('audio');
                if (!uid || !audio || (audio.paused && forcePopAudioUid !== uid)) return;
                preservedAudioBoxes.set(uid, box);
                const slot = document.querySelector(`[data-pa-slot="${uid}"]`);
                const hidden = !slot || (slot.getBoundingClientRect().bottom < 64 || slot.getBoundingClientRect().top > window.innerHeight - 20);
                if ((forcePopAudioUid === uid) || hidden) {
                    popped = true;
                    if (box.parentElement !== body) {
                        body.innerHTML = '';
                        body.appendChild(box);
                    }
                }
            });

            if (popped) {
                const openPostBtn = document.getElementById('audioPopOpenPostBtn');
                const activeAudioBox = body.querySelector('[data-pa-box]');
                if (openPostBtn && activeAudioBox) {
                    const pid = activeAudioBox.dataset.paPostId || '';
                    openPostBtn.onclick = () => openPopMediaPost(pid);
                }
                if (paMinimized) {
                    dock.style.position = 'fixed';
                    dock.style.left = '-9999px';
                    dock.style.top = '-9999px';
                    dock.style.opacity = '0';
                    dock.style.pointerEvents = 'none';
                    dock.style.display = 'block';
                    syncAudioChatBubble(true);
                } else {
                    if (audioPopPos) {
                        dock.style.left = Math.round(audioPopPos.left) + 'px';
                        dock.style.top = Math.round(audioPopPos.top) + 'px';
                        dock.style.right = 'auto';
                        dock.style.bottom = 'auto';
                    } else {
                        dock.style.left = '12px';
                        dock.style.bottom = '16px';
                        dock.style.right = 'auto';
                        dock.style.top = 'auto';
                    }
                    dock.style.opacity = '1';
                    dock.style.pointerEvents = 'auto';
                    dock.style.display = 'block';
                    syncAudioChatBubble(false);
                }
            } else {
                dock.style.display = 'none';
                syncAudioChatBubble(false);
            }
        }

        function syncPostMediaLayer() {
            const layer = getPostVideoLayer();
            const slots = new Map();
            document.querySelectorAll('[data-pv-slot]').forEach(el => {
                slots.set(el.dataset.pvSlot, el);
            });

            slots.forEach((slot, uid) => {
                const src = slot.dataset.pvSrc;
                const title = slot.dataset.pvTitle || 'ভিডিও';
                const postId = slot.dataset.pvPostId || '';
                let item = layer.querySelector(`[data-pv-uid="${uid}"]`);
                if (!item) {
                    item = document.createElement('div');
                    item.dataset.pvUid = uid;
                    item.dataset.pvSrc = src;
                    item.dataset.pvPostId = postId;
                    item.style.cssText = 'overflow:hidden;border-radius:12px;background:#09090b;';
                    item.innerHTML = `
                        <div data-pv-bar style="display:none;height:26px;background:#064e3b;color:#fff;font-size:11px;font-weight:700;padding:0 8px;align-items:center;justify-content:space-between;user-select:none">
                            <span style="overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${esc(title)}</span>
                            <span style="display:flex;gap:10px;align-items:center;flex-shrink:0">
                                <button type="button" onclick="setPostVideoMinimized(true)" title="মিনিমাইজ" style="background:none;border:0;color:#fff;font-size:13px;cursor:pointer;line-height:1">−</button>
                                <button type="button" onclick="openPopMediaPost('${esc(postId)}')" title="পোস্ট খুলুন" style="background:none;border:0;color:#fff;font-size:12px;cursor:pointer;line-height:1">⤢</button>
                                <button type="button" onclick="closePostVideoPop('${uid}')" title="বন্ধ" style="background:none;border:0;color:#fff;font-size:13px;cursor:pointer;line-height:1">✕</button>
                            </span>
                        </div>
                        <iframe class="w-full h-full" style="width:100%;height:100%;border:0;display:block" src="${esc(src)}" title="${esc(title)}" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe>
                    `;
                    layer.appendChild(item);
                }
            });

            let hasMinimizedVideo = false;
            Array.from(layer.children).forEach(item => {
                const uid = item.dataset.pvUid;
                const slot = slots.get(uid);
                const bar = item.querySelector('[data-pv-bar]');
                const popBtn = null;
                const iframe = item.querySelector('iframe');
                const isFloating = (forcePopVideoUid === uid) || (activePopVideoUid === uid && (!slot || slot.getBoundingClientRect().bottom < 64 || slot.getBoundingClientRect().top > window.innerHeight - 20));

                if (isFloating) {
                    if (pvMinimized) {
                        hasMinimizedVideo = true;
                        item.style.position = 'fixed';
                        item.style.left = '-9999px';
                        item.style.top = '-9999px';
                        item.style.width = '1px';
                        item.style.height = '1px';
                        item.style.opacity = '0';
                        item.style.pointerEvents = 'none';
                        if (bar) bar.style.display = 'none';
                        if (popBtn) popBtn.style.display = 'none';
                    } else {
                        const w = Math.min(270, Math.round(window.innerWidth * 0.65));
                        const h = Math.round(w * 9 / 16) + 26;
                        item.style.opacity = '1';
                        item.style.pointerEvents = 'auto';
                        item.style.position = 'fixed';
                        item.style.zIndex = '64';
                        if (postVideoMiniPos) {
                            item.style.left = Math.round(postVideoMiniPos.left) + 'px';
                            item.style.top = Math.round(postVideoMiniPos.top) + 'px';
                            item.style.right = 'auto';
                            item.style.bottom = 'auto';
                        } else {
                            item.style.left = '12px';
                            item.style.bottom = '16px';
                            item.style.right = 'auto';
                            item.style.top = 'auto';
                        }
                        if (bar) attachPopDrag(bar, item, () => postVideoMiniPos, v => { postVideoMiniPos = v; });
                        item.style.width = w + 'px';
                        item.style.height = h + 'px';
                        item.style.boxShadow = '0 10px 28px rgba(0,0,0,.35)';
                        if (bar) bar.style.display = 'flex';
                        if (popBtn) popBtn.style.display = 'none';
                        if (iframe) iframe.style.height = 'calc(100% - 26px)';
                    }
                } else if (slot) {
                    const r = slot.getBoundingClientRect();
                    item.style.opacity = '1';
                    item.style.pointerEvents = 'auto';
                    item.style.position = 'absolute';
                    item.style.zIndex = '20';
                    item.style.right = 'auto';
                    item.style.bottom = 'auto';
                    item.style.top = Math.round(r.top + window.scrollY) + 'px';
                    item.style.left = Math.round(r.left + window.scrollX) + 'px';
                    item.style.width = Math.round(r.width) + 'px';
                    item.style.height = Math.round(r.height) + 'px';
                    item.style.boxShadow = 'none';
                    if (bar) bar.style.display = 'none';
                    if (popBtn) popBtn.style.display = 'flex';
                    if (iframe) iframe.style.height = '100%';
                } else {
                    item.remove();
                }
            });

            syncPostVideoChatBubble(hasMinimizedVideo);
            syncPostAudioDock();
        }

                function render(bg = false) {
            const app = document.getElementById('app');
            if (!state.authReady) {
                app.innerHTML = '<div class="min-h-screen flex items-center justify-center text-neutral-500 text-sm">লোড হচ্ছে...</div>';
                return;
            }

            let contentHTML = '';
            try {
            if (state.currentUser && state.currentUser.verified === false && !state.currentUser.isEditor) {
                contentHTML = renderPendingVerify();
            } else if (!state.currentUser && (state.currentView === 'login' || state.currentView === 'signup')) {
                contentHTML = state.currentView === 'signup' ? renderSignup() : renderLogin();
            } else {
                const view = (!state.currentUser && ['chat', 'notifications', 'editor_panel', 'all_members', 'profile'].includes(state.currentView))
                    ? 'home'
                    : state.currentView;
                switch (view) {
                    case 'home': contentHTML = renderHome(); break;
                    case 'blog':
                    case 'feed': contentHTML = renderBlog(); break;
                    case 'chat': contentHTML = renderChat(); break;
                    case 'television': contentHTML = renderTelevision(); break;
                    case 'notifications': contentHTML = renderNotifications(); break;
                    case 'profile': contentHTML = renderProfile(state.viewingProfilePhone); break;
                    case 'all_members': contentHTML = renderAllMembers(); break;
                    case 'editor_panel': contentHTML = renderEditorPanel(); break;
                    case 'tag': contentHTML = renderTagPage(); break;
                    default: contentHTML = renderHome();
                }
                if (state.currentUser) contentHTML += renderFloatingChatButton();
            }

            contentHTML += renderAddChatPickerModal();
            contentHTML += renderBookmarkActionModal();
            contentHTML += renderPostModal();
            contentHTML += renderStoryModal();
            contentHTML += renderSavedPostsModal();
            contentHTML += renderWelcomePopup();
            } catch (err) {
                console.error('render failed', err);
                if (app.innerHTML && bg) return; // আগের পেজ যেমন আছে থাকুক
                contentHTML = '<div class="min-h-screen flex flex-col items-center justify-center gap-3 text-sm text-neutral-600"><p>পেজ দেখাতে সমস্যা হয়েছে।</p><button onclick="location.reload()" class="bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold">আবার লোড করুন</button></div>';
            }

            const saved = {};
            app.querySelectorAll('#postContent, #postImage, #profilePostContent, #profilePostImage, #chatMsgInput, #popupChatMsgInput, #chatUserQuery, [id^="comment-input-"], [id^="reply-input-"]').forEach(el => {
                if (el.value) saved[el.id] = el.value;
            });
            // ব্যাকগ্রাউন্ড আপডেটে ব্যবহারকারীর লেখা/বদলানো ফিল্ড হারাবে না
            const edited = {};
            if (bg) {
                app.querySelectorAll('input[id], textarea[id], select[id]').forEach(el => {
                    if (el.type === 'file' || el.type === 'password') return;
                    if (el.type === 'checkbox' || el.type === 'radio') {
                        if (el.checked !== el.defaultChecked) edited[el.id] = { c: el.checked };
                    } else if (el.tagName === 'SELECT' ? (el.selectedIndex !== Array.from(el.options).findIndex(o => o.defaultSelected)) : el.value !== el.defaultValue) {
                        edited[el.id] = { v: el.value };
                    }
                });
            }
            if (window._lastRenderedHTML === contentHTML) {
                syncTvDock();
                return;
            }
            window._lastRenderedHTML = contentHTML;

            const prevScrollY = bg ? window.scrollY : null;
            const a = document.activeElement;
            const focusId = a && app.contains(a) ? a.id : null;
            const pos = a ? a.selectionStart : null;

            captureActivePostAudio();
            app.innerHTML = contentHTML;
            syncPostMediaLayer();
            if (prevScrollY !== null && Math.abs(window.scrollY - prevScrollY) > 4) {
                window.scrollTo(0, prevScrollY);
            }

            Object.keys(edited).forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                if ('c' in edited[id]) el.checked = edited[id].c; else el.value = edited[id].v;
            });
            app.querySelectorAll('img:not([loading])').forEach(im => { im.loading = 'lazy'; im.decoding = 'async'; });

            Object.keys(saved).forEach(id => {
                const el = document.getElementById(id);
                if (el && !el.value) el.value = saved[id];
            });
            if (focusId) {
                const el = document.getElementById(focusId);
                if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} }
            }
            schedulePopupAutoDismiss();
            saveUiState();
            syncTvDock();
            syncPostMediaLayer();
            wakeTvControls();
        }
        window.addEventListener('resize', () => { syncTvDock(); syncPostMediaLayer(); });
        window.addEventListener('scroll', () => {
            if (state.currentView === 'television' && !tvMini) syncTvDock();
            syncPostMediaLayer();
        }, { passive: true });
