// ===== 1. الوضع الليلي والنهاري + أيقونة الشمس/القمر داخل الدائرة =====
const themeToggle = document.getElementById("theme-toggle");
const themeSymbol = themeToggle.querySelector(".theme-symbol");
const celestialIcon = document.getElementById("celestial-icon");

function applyTheme(mode) {
    const isNight = mode === "night";
    document.body.classList.toggle("night", isNight);
    themeSymbol.textContent = isNight ? "☀" : "🌙";
    celestialIcon.textContent = isNight ? "☾" : "☀";
    localStorage.setItem("egypt_theme", mode);
}

applyTheme(localStorage.getItem("egypt_theme") || "day");

themeToggle.addEventListener("click", () => {
    const nextMode = document.body.classList.contains("night") ? "day" : "night";
    applyTheme(nextMode);
});

// ===== 2. معالم مصر (معلومات موسعة + جواز الرحلة) =====
const places = [
    {
        id: "giza",
        name: "أهرامات الجيزة",
        city: "الجيزة",
        era: "مصر القديمة",
        built: "2580 ق.م",
        category: "ancient",
        text: "تضم هضبة الجيزة أهرامات خوفو وخفرع ومنقرع وأبو الهول، وهي شاهد خالد على عبقرية المصريين القدماء في الهندسة والفلك وتنظيم العمل الجماعي.",
        highlight: "الهرم الأكبر هو العجيبة الوحيدة الباقية من عجائب الدنيا السبع القديمة.",
        fact: "الهرم الأكبر يتكون من حوالي 2.3 مليون حجر وكان أطول بناء صنعه الإنسان لأكثر من 3800 عام!",
        svg: `<svg viewBox="0 0 220 140" width="100%" height="100%"><rect width="220" height="140" fill="#f3dfb6"/><circle cx="40" cy="35" r="18" fill="#fff2c2"/><polygon points="20,120 85,42 150,120" fill="#d7a45d"/><polygon points="85,42 150,120 105,120" fill="#a87039"/><polygon points="105,120 155,62 205,120" fill="#e2b470"/><rect y="120" width="220" height="20" fill="#c48a3a"/></svg>`
    },
    {
        id: "karnak",
        name: "معبد الكرنك",
        city: "الأقصر",
        era: "الدولة الحديثة",
        built: "2055 ق.م",
        category: "ancient",
        text: "يعد أكبر مجمع ديني في العالم القديم، ويضم معابد ومقاصير ومسلات وطريق الكباش الذي يربطه بمعبد الأقصر في مشهد معماري مهيب.",
        highlight: "صالة الأعمدة الكبرى التي تضم 134 عمودًا ضخمًا مزينًا بالنقوش الهيروغليفية.",
        fact: "استمر البناء والتوسعة في معبد الكرنك قرابة 2000 عام عبر أجيال متعددة من الملوك.",
        svg: `<svg viewBox="0 0 220 140" width="100%" height="100%"><rect width="220" height="140" fill="#e8d6b3"/><rect x="20" y="30" width="180" height="16" fill="#986336"/><rect x="35" y="46" width="20" height="74" fill="#d7a45d"/><rect x="75" y="46" width="20" height="74" fill="#d7a45d"/><rect x="125" y="46" width="20" height="74" fill="#d7a45d"/><rect x="165" y="46" width="20" height="74" fill="#d7a45d"/><rect y="120" width="220" height="20" fill="#8f6336"/></svg>`
    },
    {
        id: "abu-simbel",
        name: "معبد أبو سمبل",
        city: "أسوان",
        era: "الدولة الحديثة",
        built: "1264 ق.م",
        category: "ancient",
        text: "معبدان ضخمان نُحتا بالكامل في الصخر في عهد الملك رمسيس الثاني، ونُقلا حجرًا بحجر في عملية إنقاذ هندسية عالمية لحمايتهما من مياه السد العالي.",
        highlight: "واجهة المعبد التي تزينها أربعة تماثيل عملاقة للملك رمسيس الثاني.",
        fact: "تتعامد الشمس على وجه تمثال رمسيس الثاني داخل قدس الأقداس مرتين كل عام بدقة فلكية مذهلة.",
        svg: `<svg viewBox="0 0 220 140" width="100%" height="100%"><rect width="220" height="140" fill="#cbe5e3"/><path d="M10,120 Q110,10 210,120 Z" fill="#c99355"/><rect x="92" y="75" width="36" height="45" fill="#4a2e16"/><rect x="48" y="65" width="26" height="55" fill="#9e6d3b"/><rect x="146" y="65" width="26" height="55" fill="#9e6d3b"/><rect y="120" width="220" height="20" fill="#087b79"/></svg>`
    },
    {
        id: "hats",
        name: "معبد حتشبسوت",
        city: "الأقصر",
        era: "الدولة الحديثة",
        built: "1479 ق.م",
        category: "ancient",
        text: "تحفة معمارية فريدة تقع في الدير البحري بالأقصر، صُممت على شكل ثلاث شرفات متدرجة محفورة في حضن الجبل ومتناغمة مع الطبيعة المحيطة.",
        highlight: "نقوش رحلة بونت التجارية التي توثق نشاط مصر البحري والتجاري قديمًا.",
        fact: "بنته الملكة حتشبسوت، إحدى أشهر الملكات القائدات في تاريخ مصر القديم.",
        svg: `<svg viewBox="0 0 220 140" width="100%" height="100%"><rect width="220" height="140" fill="#f0d8b0"/><polygon points="0,40 80,15 160,30 220,10 220,140 0,140" fill="#b57d45"/><rect x="35" y="70" width="150" height="18" fill="#f2dfc0"/><rect x="25" y="96" width="170" height="20" fill="#f2dfc0"/><rect x="95" y="65" width="30" height="55" fill="#d9c098"/></svg>`
    },
    {
        id: "azhar",
        name: "الجامع الأزهر",
        city: "القاهرة",
        era: "مصر الإسلامية",
        built: "970 م",
        category: "islamic",
        text: "منارة علمية ودينية عريقة في قلب القاهرة التاريخية، يجمع بين جمال العمارة الإسلامية الفاطمية والمملوكية والعثمانية ودوره كمركز عالمي للعلم.",
        highlight: "مآذنه التاريخية وصحنه الواسع المحاط بالأروقة العلمية العريقة.",
        fact: "يدرس فيه طلاب من أكثر من 100 دولة حول العالم حتى اليوم.",
        svg: `<svg viewBox="0 0 220 140" width="100%" height="100%"><rect width="220" height="140" fill="#dcebe9"/><rect x="55" y="70" width="110" height="50" fill="#f5efe2"/><path d="M80,70 A30,30 0 0,1 140,70 Z" fill="#087b79"/><rect x="32" y="30" width="14" height="90" fill="#e5d6bd"/><polygon points="39,14 31,30 47,30" fill="#c48a3a"/><rect x="174" y="35" width="14" height="85" fill="#e5d6bd"/><polygon points="181,18 173,35 189,35" fill="#c48a3a"/></svg>`
    },
    {
        id: "citadel",
        name: "قلعة صلاح الدين",
        city: "القاهرة",
        era: "مصر الإسلامية",
        built: "1183 م",
        category: "islamic",
        text: "حصن منيع بناه صلاح الدين الأيوبي فوق جبل المقطم لحماية القاهرة، وظلت مقرًا للحكم لعدة قرون وتضم متاحف وقصورًا تاريخية.",
        highlight: "مسجد محمد علي بقبابه الرصاصية ومئذنتيه الرشيقتين اللتين تميزان أفق القاهرة.",
        fact: "يمكنك من ساحة القلعة رؤية بانوراما ساحرة تغطي معالم القاهرة القديمة والحديثة.",
        svg: `<svg viewBox="0 0 220 140" width="100%" height="100%"><rect width="220" height="140" fill="#eedec0"/><rect x="30" y="75" width="160" height="45" fill="#cbb18c"/><path d="M85,75 A25,25 0 0,1 135,75 Z" fill="#708084"/><rect x="65" y="25" width="8" height="50" fill="#e9e1d2"/><rect x="147" y="25" width="8" height="50" fill="#e9e1d2"/><rect y="120" width="220" height="20" fill="#8f7858"/></svg>`
    },
    {
        id: "alex-lib",
        name: "مكتبة الإسكندرية",
        city: "الإسكندرية",
        era: "مصر الحديثة",
        built: "2002 م",
        category: "modern",
        text: "صرح ثقافي عالمي يعيد إحياء روح مكتبة الإسكندرية القديمة على شاطئ المتوسط، ويضم مكتبات ضخمة ومتاحف ومراكز للبحث والابتكار التكنولوجي.",
        highlight: "القبة السماوية وواجهة المبنى المصممة على هيئة قرص شمس مائل نحو البحر.",
        fact: "واجهة المبنى منقوشة بأحرف من لغات وحضارات العالم المختلفة رمزًا للحوار الثقافي.",
        svg: `<svg viewBox="0 0 220 140" width="100%" height="100%"><rect width="220" height="140" fill="#bfe2e8"/><ellipse cx="110" cy="90" rx="75" ry="42" fill="#087b79"/><ellipse cx="110" cy="84" rx="70" ry="30" fill="#d9eef2" stroke="#142f33" stroke-width="2"/><rect y="116" width="220" height="24" fill="#0f5e73"/></svg>`
    },
    {
        id: "gem",
        name: "المتحف المصري الكبير",
        city: "الجيزة",
        era: "مصر الحديثة",
        built: "2024 م",
        category: "modern",
        text: "أكبر متحف أثري في العالم مخصص لحضارة واحدة، يقع بالقرب من أهرامات الجيزة ويجمع بين التراث الفرعوني وأحدث تقنيات العرض الرقمي.",
        highlight: "الدرج العظيم وتمثال رمسيس الثاني وقاعات كنوز توت عنخ آمون الكاملة.",
        fact: "صُممت واجهة المتحف الهندسية من مثلثات تحاكي شكل الأهرامات الثلاثة.",
        svg: `<svg viewBox="0 0 220 140" width="100%" height="100%"><rect width="220" height="140" fill="#f3e5c7"/><polygon points="20,115 90,50 190,115" fill="#e6d3ad" stroke="#c48a3a" stroke-width="3"/><polygon points="65,115 95,75 125,115" fill="#087b79"/><rect y="115" width="220" height="25" fill="#c48a3a"/></svg>`
    }
];

let currentFilter = "all";
let currentPlaceId = places[0].id;
const visited = new Set(JSON.parse(localStorage.getItem("egypt_passport") || '["giza"]'));

const placeButtons = document.getElementById("place-buttons");
const passportBadge = document.getElementById("passport-badge");

function updatePassportUI() {
    passportBadge.textContent = `🛂 جواز رحلتي: ${visited.size}/${places.length}`;
}

function renderPlaceButtons() {
    placeButtons.replaceChildren();
    const list = currentFilter === "all" ? places : places.filter(p => p.category === currentFilter);
    list.forEach(place => {
        const btn = document.createElement("button");
        btn.textContent = visited.has(place.id) ? `✓ ${place.name}` : place.name;
        btn.classList.toggle("active", place.id === currentPlaceId);
        btn.onclick = () => showPlace(place.id);
        placeButtons.appendChild(btn);
    });
}

function showPlace(id) {
    const place = places.find(p => p.id === id) || places[0];
    currentPlaceId = place.id;
    visited.add(place.id);
    localStorage.setItem("egypt_passport", JSON.stringify([...visited]));

    document.getElementById("place-city").textContent = place.city;
    document.getElementById("place-era").textContent = place.era;
    document.getElementById("place-built").textContent = `تأسس: ${place.built}`;
    document.getElementById("place-title").textContent = place.name;
    document.getElementById("place-text").textContent = place.text;
    document.getElementById("place-highlight").textContent = place.highlight;
    document.getElementById("place-fact").textContent = place.fact;
    document.getElementById("place-art").innerHTML = place.svg;

    updatePassportUI();
    renderPlaceButtons();
}

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        const first = currentFilter === "all" ? places[0] : places.find(p => p.category === currentFilter);
        if (first) showPlace(first.id);
    };
});

showPlace(currentPlaceId);

// ===== 3. اسمك بالهيروغليفية =====
const glyphMap = {
    "ا": "𓄿", "أ": "𓄿", "إ": "𓄿", "آ": "𓄿", "ء": "𓄿",
    "ب": "𓃀", "ت": "𓏏", "ث": "𓍿", "ج": "𓎼", "ح": "𓎛",
    "خ": "𓐍", "د": "𓂧", "ذ": "𓂧", "ر": "𓂋", "ز": "𓊃",
    "س": "𓋴", "ش": "𓈙", "ص": "𓋴", "ض": "𓂧", "ط": "𓏏",
    "ظ": "𓏏", "ع": "𓂝", "غ": "𓎼", "ف": "𓆑", "ق": "𓈎",
    "ك": "𓎡", "ل": "𓃭", "م": "𓅓", "ن": "𓈖", "ه": "𓉔",
    "ة": "𓏏", "و": "𓅱", "ي": "𓇋", "ى": "𓇋",
    "a": "𓄿", "b": "𓃀", "c": "𓎡", "d": "𓂧", "e": "𓇋",
    "f": "𓆑", "g": "𓎼", "h": "𓉔", "i": "𓇋", "j": "𓆓",
    "k": "𓎡", "l": "𓃭", "m": "𓅓", "n": "𓈖", "o": "𓅱",
    "p": "𓊪", "q": "𓈎", "r": "𓂋", "s": "𓋴", "t": "𓏏",
    "u": "𓅱", "v": "𓆑", "w": "𓅱", "x": "𓎡", "y": "𓇋", "z": "𓊃"
};

const nameInput = document.getElementById("name-input");
const glyphOutput = document.getElementById("hieroglyph-output");

function renderCartouche() {
    const raw = (nameInput.value || "").trim().toLowerCase();
    if (!raw) {
        glyphOutput.textContent = "𓋹";
        return;
    }
    const glyphs = [...raw]
        .filter(ch => ch !== " ")
        .map(ch => glyphMap[ch] || "𓋹")
        .join(" ");
    glyphOutput.textContent = glyphs || "𓋹";
}

nameInput.addEventListener("input", renderCartouche);
renderCartouche();

// ===== 4. حكاية حضارة (6 حقب موسعة) =====
const eras = [
    {
        name: "مصر القديمة",
        period: "3100 ق.م - 332 ق.م",
        impact: "تأسيس أول دولة مركزية موحدة في التاريخ",
        text: "نشأت على ضفاف النيل حضارة متكاملة أبهرت العالم بإتقانها للهندسة والطب والزراعة والفنون، وقدمت للبشرية أحد أقدم أنظمة الكتابة.",
        achievements: ["اختراع الكتابة الهيروغليفية وصناعة ورق البردي", "بناء الأهرامات والمعابد العملاقة والمسلات", "وضع التقويم الشمسي وتطوير علوم الطب والتحنيط"],
        figures: "الملك مينا (نارمر)، خوفو، إيمحتب، حتشبسوت، رمسيس الثاني، توت عنخ آمون."
    },
    {
        name: "الإسكندرية القديمة",
        period: "332 ق.م - 641 م",
        impact: "عاصمة العلم والتجارة في البحر المتوسط",
        text: "تحولت الإسكندرية إلى جسر ثقافي يربط بين الشرق والغرب، واجتمع فيها أعظم العلماء والفلاسفة في مكتبتها ومنارتها الشهيرة.",
        achievements: ["تأسيس مكتبة الإسكندرية القديمة كمركز للمعرفة العالمية", "بناء منارة الإسكندرية إحدى عجائب الدنيا السبع", "تقدم علوم الرياضيات والجغرافيا والفلك"],
        figures: "إقليدس، إراتوستينس (أول من قاس محيط الأرض)، هيباتيا."
    },
    {
        name: "مصر الإسلامية",
        period: "641 م - 1805 م",
        impact: "ازدهار العمارة والفنون والعلوم الإنسانية",
        text: "تألقت القاهرة كحاضرة كبرى للعلم والفن، وامتزجت العمارة الإسلامية بالحس الفني المصري لتُنتج مساجد ومدارس وقلاعًا خالدة.",
        achievements: ["تأسيس الجامع الأزهر والقاهرة الفاطمية", "بناء قلعة صلاح الدين والمدارس والبيمارستانات", "ازدهار الخط العربي والفلك والطب والأدب"],
        figures: "صلاح الدين الأيوبي، ابن الهيثم، جوهر الصقلي، الظاهر بيبرس."
    },
    {
        name: "النهضة الحديثة",
        period: "1805 م - 1952 م",
        impact: "بناء مؤسسات الدولة الحديثة والتعليم",
        text: "شهدت مصر حركة تحديث شاملة في التعليم والصناعة والزراعة، وأصبحت ممرًا ملاحيًا عالميًا بعد افتتاح قناة السويس.",
        achievements: ["افتتاح قناة السويس لربط البحرين الأحمر والمتوسط", "تأسيس جامعة القاهرة ودار الكتب والمدارس الحديثة", "انطلاق النهضة الأدبية والفنية والعلمية"],
        figures: "رفاعة الطهطاوي، طه حسين، سميرة موسى، أم كلثوم، طلعت حرب."
    },
    {
        name: "مصر المعاصرة",
        period: "1952 م - 2015 م",
        impact: "السيادة الوطنية والمشروعات القومية الكبرى",
        text: "رسخت مصر مكانتها الإقليمية والدولية عبر مشروعات عملاقة لحماية المياه وتوليد الطاقة وبناء المدن الجديدة.",
        achievements: ["بناء السد العالي وتوليد الكهرباء وحماية مصر من الفيضان", "حملة اليونسكو الدولية لإنقاذ معابد أبو سمبل", "تطوير شبكات الطرق والمدن الصناعية الجديدة"],
        figures: "نجيب محفوظ، أحمد زويل، مجدي يعقوب، فاروق الباز."
    },
    {
        name: "رؤية مصر 2030",
        period: "الحاضر والمستقبل",
        impact: "التحول الرقمي والطاقة النظيفة والابتكار",
        text: "تتجه مصر نحو بناء الجمهورية الجديدة من خلال دعم الشباب والبحث العلمي، وحماية التراث المصري بأحدث التقنيات الرقمية.",
        achievements: ["افتتاح المتحف المصري الكبير وتطوير المواقع الأثرية", "إنشاء محطات طاقة شمسية عملاقة مثل بنبان بأسوان", "توسيع التحول الرقمي والمدن الذكية المستدامة"],
        figures: "شباب مصر والمبتكرون والعلماء في كل المحافظات."
    }
];

const historyButtons = document.getElementById("history-buttons");

function showEra(index) {
    const era = eras[index];
    document.getElementById("history-period").textContent = era.period;
    document.getElementById("history-impact").textContent = era.impact;
    document.getElementById("history-title").textContent = era.name;
    document.getElementById("history-text").textContent = era.text;
    document.getElementById("history-figures").textContent = era.figures;

    const achList = document.getElementById("history-achievements");
    achList.replaceChildren();
    era.achievements.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        achList.appendChild(li);
    });

    [...historyButtons.children].forEach((b, i) => b.classList.toggle("active", i === index));
}

eras.forEach((era, i) => {
    const btn = document.createElement("button");
    btn.textContent = era.name;
    btn.onclick = () => showEra(i);
    historyButtons.appendChild(btn);
});
showEra(0);

// ===== 5. تحدي الابتكار (مشكلة وحل لمصر) =====
const problems = [
    {
        id: "water",
        tag: "الاستدامة المائية",
        title: "ترشيد استهلاك مياه النيل",
        desc: "مع زيادة عدد السكان، يحتاج نهر النيل إلى أفكار ذكية للحفاظ على كل قطرة ماء في الزراعة والمنازل والمدارس.",
        goal: "تقليل هدر المياه باستخدام التكنولوجيا أو التوعية المجتمعية.",
        example: "حساسات ري ذكية بالتربة تعمل بالطاقة الشمسية لتروي النباتات فقط عند الحاجة."
    },
    {
        id: "heritage",
        tag: "حماية التراث",
        title: "حفظ الآثار للأجيال القادمة",
        desc: "تعرض بعض المواقع الأثرية للتلف بسبب التغيرات المناخية أو قلة الوعي السياحي الرقمي يتطلب حلولًا مبتكرة.",
        goal: "توثيق وحماية الآثار وإتاحة زيارتها افتراضيًا للطلاب في كل مكان.",
        example: "تطبيق واقع معزز (AR) يشرح قصة كل أثر بالصوت والصورة عند توجيه كاميرا الهاتف نحوه."
    },
    {
        id: "energy",
        tag: "الطاقة النظيفة",
        title: "تحويل المدارس لمبانٍ خضراء",
        desc: "تتمتع مصر بشمس ساطعة طوال العام، لكن كثيرًا من المدارس والمباني لا تزال تعتمد على الطاقة التقليدية فقط.",
        goal: "ابتكار طرق بسيطة لدمج الطاقة الشمسية وإعادة التدوير داخل المدارس.",
        example: "مقاعد مدرسية مزودة بألواح شمسية صغيرة لشحن الأجهزة اللوحية للطلاب."
    },
    {
        id: "traffic",
        tag: "المدن الذكية",
        title: "حل مشكلة الازدحام المروري",
        desc: "الازدحام في المدن الكبرى يضيع الوقت ويزيد من التلوث، ويحتاج إلى حلول نقل ذكية وصديقة للبيئة.",
        goal: "تسهيل حركة الطلاب والموظفين وتقليل انبعاثات السيارات.",
        example: "منصة رقمية لتنظيم رحلات النقل الجماعي المدرسي مع مسارات دراجات آمنة."
    }
];

let currentProblem = problems[0];
const problemButtons = document.getElementById("problem-buttons");

function showProblem(prob) {
    currentProblem = prob;
    document.getElementById("problem-tag").textContent = prob.tag;
    document.getElementById("problem-title").textContent = prob.title;
    document.getElementById("problem-desc").textContent = prob.desc;
    document.getElementById("problem-goal").textContent = prob.goal;
    document.getElementById("problem-example").textContent = prob.example;

    [...problemButtons.children].forEach(btn => {
        btn.classList.toggle("active", btn.dataset.id === prob.id);
    });
}

problems.forEach(p => {
    const btn = document.createElement("button");
    btn.textContent = p.title;
    btn.dataset.id = p.id;
    btn.onclick = () => showProblem(p);
    problemButtons.appendChild(btn);
});
showProblem(problems[0]);

const solutionsList = document.getElementById("solutions-list");

function renderSolutions(entries) {
    solutionsList.replaceChildren();

    if (!entries.length) {
        solutionsList.textContent = "لا توجد حلول منشورة حتى الآن.";
        return;
    }

    entries.forEach(entry => {
        const card = document.createElement("div");
        card.className = "solution-item";

        const meta = document.createElement("div");
        meta.className = "sol-meta";

        const name = document.createElement("span");
        name.textContent = `👤 ${entry.author}`;

        const topic = document.createElement("span");
        topic.textContent = entry.topic;

        meta.append(name, topic);

        const body = document.createElement("p");
        body.textContent = entry.body;

        card.append(meta, body);
        solutionsList.appendChild(card);
    });
}

document.getElementById("solution-form")
    .addEventListener("submit", async e => {
        e.preventDefault();

        const form = e.currentTarget;
        const button = form.querySelector("button");
        const author = document.getElementById("solver-name").value.trim();
        const body = document.getElementById("solution-input").value.trim();

        if (!author || !body) return;

        button.disabled = true;
        const topic = currentProblem.tag;

        try {
            await submitThought({
                kind: "solution",
                author,
                topic,
                body
            });

            form.reset();
            alert("تم إرسال حلك بنجاح! سيظهر بعد الموافقة عليه.");
            fireConfetti();
        } catch {
            alert("تعذر إرسال الحل. حاول مرة أخرى.");
        } finally {
            button.disabled = false;
        }
    });

// ===== 6. تحدي المعرفة (8 أسئلة + شهادة + كونفيتي) =====
const questions = [
    { q: "ما النهر الذي ارتبطت به الحضارة المصرية؟", a: ["النيل", "الفرات", "دجلة"], c: 0 },
    { q: "أين يقع معبد الكرنك؟", a: ["الجيزة", "الأقصر", "الإسكندرية"], c: 1 },
    { q: "أين يقع المتحف المصري الكبير؟", a: ["أسوان", "الإسكندرية", "الجيزة"], c: 2 },
    { q: "لماذا نُقلت معابد أبو سمبل في الستينيات؟", a: ["لحمايتها من الغرق", "لبناء مكتبة", "لنقلها إلى القاهرة"], c: 0 },
    { q: "من هي الملكة التي شيدت معبد الدير البحري؟", a: ["نفرتيتي", "حتشبسوت", "كليوباترا"], c: 1 },
    { q: "ما المدينة التي تضم الجامع الأزهر وقلعة صلاح الدين؟", a: ["القاهرة", "بورسعيد", "الأقصر"], c: 0 },
    { q: "ما الإطار البيضاوي الذي كُتبت داخله أسماء الملوك؟", a: ["الخرطوش", "المسلة", "البردي"], c: 0 },
    { q: "ماذا تستهدف رؤية مصر 2030؟", a: ["التنمية المستدامة والابتكار", "إيقاف التكنولوجيا", "الاعتماد على الفحم فقط"], c: 0 }
];

let qIndex = 0;
let score = 0;
let streak = 0;
let answered = false;

const nextBtn = document.getElementById("next");
const certBox = document.getElementById("certificate-box");
const certNameInput = document.getElementById("cert-name-input");
const certName = document.getElementById("cert-name");

certNameInput.addEventListener("input", () => {
    certName.textContent = certNameInput.value.trim() || "بطل رحلة مصر";
});

document.getElementById("print-cert").onclick = () => window.print();

function loadQuestion() {
    answered = false;
    nextBtn.hidden = true;
    certBox.hidden = true;
    document.getElementById("feedback").textContent = "";
    document.getElementById("streak-badge").textContent = `🔥 السلسلة: ${streak}`;

    const answersEl = document.getElementById("answers");
    answersEl.replaceChildren();

    if (qIndex === questions.length) {
        document.getElementById("question-number").textContent = "نهاية التحدي";
        document.getElementById("question").textContent = `أحسنت! نتيجتك ${score} من ${questions.length}`;
        document.getElementById("progress-bar").style.width = "100%";
        document.getElementById("cert-score").textContent = `بإتمام تحدي سفير مصر الصغير بنتيجة ${score} من ${questions.length}`;
        certBox.hidden = false;
        nextBtn.textContent = "أعد التحدي";
        nextBtn.hidden = false;
        if (score >= 5) fireConfetti();
        return;
    }

    const item = questions[qIndex];
    document.getElementById("question-number").textContent = `السؤال ${qIndex + 1} من ${questions.length}`;
    document.getElementById("question").textContent = item.q;
    document.getElementById("progress-bar").style.width = `${(qIndex / questions.length) * 100}%`;

    item.a.forEach((ans, idx) => {
        const btn = document.createElement("button");
        btn.textContent = ans;
        btn.onclick = () => {
            if (answered) return;
            answered = true;
            const buttons = [...answersEl.children];
            buttons.forEach(b => b.disabled = true);
            buttons[item.c].classList.add("correct");

            if (idx === item.c) {
                score++;
                streak++;
                document.getElementById("feedback").textContent = "✓ إجابة صحيحة! رائع.";
            } else {
                streak = 0;
                btn.classList.add("wrong");
                document.getElementById("feedback").textContent = `الإجابة الصحيحة: ${item.a[item.c]}`;
            }
            document.getElementById("streak-badge").textContent = `🔥 السلسلة: ${streak}`;
            nextBtn.textContent = "التالي";
            nextBtn.hidden = false;
        };
        answersEl.appendChild(btn);
    });
}

nextBtn.onclick = () => {
    if (qIndex === questions.length) {
        qIndex = 0;
        score = 0;
        streak = 0;
    } else {
        qIndex++;
    }
    loadQuestion();
};

loadQuestion();

// ===== 7. حلم المستقبل وجدار الأحلام =====
document.querySelectorAll(".choose").forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll(".choose").forEach(b => {
            b.classList.remove("active");
            b.textContent = "اختر الفكرة";
        });
        btn.classList.add("active");
        btn.textContent = "✓ تم الاختيار";
        const title = btn.parentElement.querySelector("h3").textContent;
        document.getElementById("chosen").textContent = `حلمي لمصر: ${title}`;
    };
});

const dreamsList = document.getElementById("dreams-list");

function renderDreams(entries) {
    dreamsList.replaceChildren();

    if (!entries.length) {
        dreamsList.textContent = "لا توجد أحلام منشورة حتى الآن.";
        return;
    }

    entries.forEach(entry => {
        const chip = document.createElement("span");
        chip.className = "dream-chip";
        chip.textContent = entry.body;
        dreamsList.appendChild(chip);
    });
}

document.getElementById("dream-form")
    .addEventListener("submit", async e => {
        e.preventDefault();

        const form = e.currentTarget;
        const input = document.getElementById("dream-input");
        const button = form.querySelector("button");
        const body = input.value.trim();

        if (!body) return;

        button.disabled = true;

        try {
            await submitThought({
                kind: "dream",
                author: "طالب مجهول",
                topic: "مصر 2030",
                body
            });

            form.reset();
            alert("تم إرسال حلمك! سيظهر بعد الموافقة عليه.");
        } catch {
            alert("تعذر إرسال الحلم. حاول مرة أخرى.");
        } finally {
            button.disabled = false;
        }
    });

// ===== 8. كونفيتي الاحتفال =====
function fireConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#087b79", "#c48a3a", "#f3dfb6", "#2ecc71", "#e74c3c"];
    const pieces = Array.from({ length: 100 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 200,
        r: 4 + Math.random() * 6,
        c: colors[Math.floor(Math.random() * colors.length)],
        vy: 3 + Math.random() * 4,
        vx: -2 + Math.random() * 4
    }));

    let frames = 0;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            ctx.fillStyle = p.c;
            ctx.fillRect(p.x, p.y, p.r, p.r);
        });
        frames++;
        if (frames < 150) requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    draw();
}
const SUPABASE_URL = "https://ucwsfifmltlrvssdmfon.supabase.co";
const SUPABASE_ANON_KEY = "PASTE_YOUR_PUBLISHABLE_KEY_HERE";

const sbHeaders = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
};

async function fetchApproved(kind) {
    const url = `${SUPABASE_URL}/rest/v1/submissions?kind=eq.${kind}&approved=eq.true&order=created_at.desc&limit=20`;
    const res = await fetch(url, { headers: sbHeaders });
    if (!res.ok) throw new Error("Failed to load submissions");
    return res.json();
}

async function submitThought({ kind, author, topic, body }) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/submissions`, {
        method: "POST",
        headers: { ...sbHeaders, Prefer: "return=minimal" },
        body: JSON.stringify({ kind, author, topic, body }),
    });
    if (!res.ok) throw new Error("Failed to submit");
}

async function loadWalls() {
    try {
        const solutions = await fetchApproved("solution");
        renderSolutions(solutions);
    } catch {
        solutionsList.textContent = "تعذر تحميل الحلول حاليًا.";
    }

    try {
        const dreams = await fetchApproved("dream");
        renderDreams(dreams);
    } catch {
        dreamsList.textContent = "تعذر تحميل الأحلام حاليًا.";
    }
}

loadWalls();
