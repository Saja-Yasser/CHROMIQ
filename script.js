(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // g:react
  var require_react = __commonJS({
    "g:react"(exports, module) {
      module.exports = window.React;
    }
  });

  // g:react-dom/client
  var require_client = __commonJS({
    "g:react-dom/client"(exports, module) {
      module.exports = window.ReactDOM;
    }
  });

  // src/App.tsx
  var import_react4 = __toESM(require_react());
  var import_client = __toESM(require_client());

  // src/colour.ts
  var COLOURS = `Red,DC2323,Red,A strong warm red, like a stop sign
Dark Red,6E141E,Red,A very deep red
Crimson,B41937,Red,A rich red with a hint of pink
Orange,F07D19,Orange,Between red and yellow, like the fruit
Coral,EB7364,Orange,A pinkish orange
Yellow,F0DC23,Yellow,Bright and light, like a lemon
Gold,BE9119,Yellow,A deep, warm yellow
Lime,96D223,Green,A bright yellow-green
Green,239641,Green,A clear mid green, like leaves
Dark Green,14552D,Green,A deep forest green
Mint,87DCAF,Green,A light, fresh green
Teal,19877D,Blue-green,A dark blue-green
Turquoise,28BEAF,Blue-green,A clear blue-green
Cyan,23CDDC,Blue-green,A bright greenish blue
Sky Blue,5AAFE1,Blue,A light, airy blue
Blue,234BD2,Blue,A clear, strong blue
Navy,142364,Blue,A very dark blue
Purple,7D37AA,Purple,Between blue and red
Violet,9B4BCD,Purple,A bright bluish purple
Magenta,D228A0,Pink,A vivid mix of pink and purple
Pink,EB87AF,Pink,A light, soft red
Brown,734123,Brown,A dark, muted orange, like wood
Beige,D2B987,Brown,A pale sandy neutral
Gray,7D7D7D,Neutral,Midway between black and white
Black,191919,Neutral,The darkest neutral
White,FFFFFF,Neutral,The lightest neutral`.split("\n").map((l) => {
    const [name, h, family, ...n] = l.split(",");
    return { name, hex: "#" + h, family, note: n.join(",") + "." };
  });
  var rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  var find = (n) => COLOURS.find((c) => c.name.toLowerCase() === n.toLowerCase());
  function hsl(h) {
    const [r, g, b] = rgb(h).map((v) => v / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2;
    const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    let H = !d ? 0 : M === r ? (g - b) / d : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(H * 60 + 360) % 360, s, l];
  }
  function toHex(h, s, l) {
    h = (h + 360) % 360;
    const a = s * Math.min(l, 1 - l);
    return "#" + [0, 8, 4].map((n) => {
      const k = (n + h / 30) % 12;
      return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0");
    }).join("").toUpperCase();
  }
  var distance = (a, b) => {
    const x = rgb(a), y = rgb(b), m = (x[0] + y[0]) / 2, [r, g, bl] = x.map((v, i) => v - y[i]);
    return Math.sqrt((2 + m / 256) * r * r + 4 * g * g + (2 + (255 - m) / 256) * bl * bl);
  };
  var nearest = (h) => [...COLOURS].sort((a, b) => distance(h, a.hex) - distance(h, b.hex))[0].name;
  var lum = (h) => {
    const [r, g, b] = rgb(h).map((v) => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  var contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  function fix(fg, bg, target) {
    const [h, s, l] = hsl(fg);
    for (let d = 0.01; d <= 1; d += 0.01) for (const n of [l - d, l + d]) if (n >= 0 && n <= 1) {
      const c = toHex(h, s, n);
      if (contrast(c, bg) >= target) return c;
    }
    return null;
  }

  // src/device.ts
  async function readPico(address) {
    const r = await fetch(`http://${address}/reading`, { signal: AbortSignal.timeout(3e3) });
    if (!r.ok) throw new Error("The device replied with status " + r.status);
    return r.json();
  }

  // src/i18n.ts
  var import_react = __toESM(require_react());

  // src/ar.ts
  var AR = `
See colour differently. Understand it confidently.|شاهد اللون بشكل مختلف، وافهمه بثقة.
Your colour companion.|رفيقك في الألوان.
CHROMIQ Connect helps you name, explore and use the colours your device identifies.|يساعدك CHROMIQ Connect على تسمية الألوان التي يتعرّف عليها جهازك واستكشافها واستخدامها.
Home|الرئيسية
Explore|استكشاف
My Library|مكتبتي
Tools & Settings|الأدوات والإعدادات
Dashboard|لوحة التحكم
Live Identification|التعرّف المباشر
Colour Explorer|مستكشف الألوان
Palette Generator|مولّد لوحات الألوان
Colour Matching|مطابقة الألوان
Colour History|سجل الألوان
Saved Colours and Palettes|الألوان واللوحات المحفوظة
Accessibility Checker|فاحص التباين
Device Settings|إعدادات الجهاز
Language Settings|إعدادات اللغة
Menu|القائمة
Close menu|إغلاق القائمة
Collapse sidebar|طي الشريط الجانبي
Skip to content|انتقل إلى المحتوى
Identify a colour|تعرّف على لون
Generate a palette|أنشئ لوحة ألوان
Match colours|طابق الألوان
Check colour contrast|افحص تباين الألوان
Demo mode: no device connected|وضع تجريبي: لا يوجد جهاز متصل
Device disconnected|الجهاز غير متصل
Connecting to device…|جارٍ الاتصال بالجهاز…
Device connected|الجهاز متصل
Connection error|خطأ في الاتصال
Latest identified colour|آخر لون تم التعرّف عليه
Simulated reading|قراءة محاكاة
Device reading|قراءة من الجهاز
Simulated|محاكاة
simulated|محاكاة
From device|من الجهاز
device|الجهاز
No readings yet. Go to Live Identification to take one.|لا توجد قراءات بعد. انتقل إلى التعرّف المباشر لأخذ قراءة.
Measured (calibrated)|قياس (مُعاير)
Reference value, not a measurement|قيمة مرجعية وليست قياسًا
How reliable is this?|ما مدى موثوقية هذه القراءة؟
confidence|ثقة
No confidence score was provided.|لم يتم توفير درجة ثقة.
Closely related shades can be hard to tell apart. Take another reading in even light if it matters.|قد يصعب التمييز بين الدرجات المتقاربة. إذا كان الأمر مهمًا، خذ قراءة أخرى في إضاءة متساوية.
Simulate a reading while the device is unavailable.|حاكِ قراءة عندما يكون الجهاز غير متاح.
Simulated colour|اللون المحاكى
Test confidence % (optional)|درجة ثقة تجريبية % (اختياري)
Reading…|جارٍ القراءة…
Simulate reading|محاكاة قراءة
Pick at random|اختيار عشوائي
Polling|جارٍ الاستعلام من
Change the address in Settings.|غيّر العنوان في إعدادات الجهاز.
Disconnect|قطع الاتصال
Connect device|اتصل بالجهاز
Could not read from the device|تعذّرت القراءة من الجهاز
Check that the Pico is powered and on this network. This preview may block local connections.|تأكد من تشغيل Pico واتصاله بهذه الشبكة. قد تمنع هذه المعاينة الاتصالات المحلية.
Colour|اللون
Search by name|ابحث بالاسم
Family|العائلة
All|الكل
No colours match your search.|لا توجد ألوان تطابق بحثك.
Copy HEX|انسخ HEX
Make a palette|أنشئ لوحة ألوان
Save colour|احفظ اللون
Related colours|ألوان مشابهة
Copied|تم النسخ:
copy|نسخ
Copy failed. Select the text instead.|فشل النسخ. حدّد النص بدلًا من ذلك.
Copy is unavailable here.|النسخ غير متاح هنا.
Complementary|متكاملة
Opposites on the colour wheel. Strong contrast for something that should stand out.|ألوان متقابلة على عجلة الألوان، بتباين قوي لما تريد إبرازه.
Analogous|متجاورة
Neighbours on the wheel. Calm and naturally related.|ألوان متجاورة على العجلة، هادئة ومترابطة.
Triadic|ثلاثية
Three evenly spaced colours. Lively but balanced.|ثلاثة ألوان متساوية التباعد، حيوية ومتوازنة.
Monochromatic|أحادية
Darker shades and lighter tints of one colour.|درجات أغمق وأفتح من لون واحد.
complementary|متكاملة
analogous|متجاورة
triadic|ثلاثية
monochromatic|أحادية
is close to neutral, so hue-based harmonies look similar. Try Monochromatic.|لون قريب من المحايد، لذا تبدو التناغمات متشابهة. جرّب الأحادية.
Nearest|الأقرب
nearest|الأقرب
Copy palette|انسخ اللوحة
Save palette|احفظ اللوحة
Palette saved|تم حفظ اللوحة
Colour saved|تم حفظ اللون
Where can I use this?|أين يمكنني استخدامها؟
Outfits|الملابس
Wear one colour as the main piece and another as a small accent.|اجعل أحد الألوان للقطعة الأساسية وآخر للمسة صغيرة.
Interiors|التصميم الداخلي
Try about 60% main colour, 30% second, 10% accent.|جرّب 60% للون الأساسي و30% للثاني و10% للمسة.
Graphic design|التصميم الجرافيكي
Use monochrome for hierarchy and a complement for the call to action.|استخدم الأحادية للتسلسل البصري واللون المكمّل للأزرار المهمة.
Presentations and branding|العروض والهوية
Pick a dark and a light colour for text, then check their contrast.|اختر لونًا داكنًا وآخر فاتحًا للنص ثم افحص تباينهما.
Saved palettes|اللوحات المحفوظة
Saved colours|الألوان المحفوظة
Favourite readings|القراءات المفضلة
Nothing saved yet.|لا توجد عناصر محفوظة بعد.
Copy|انسخ
Remove|إزالة
Compare with|قارن مع
All 26 colours|جميع الألوان الـ26
These are approximate matches between reference colours, not calibrated measurements.|هذه مطابقات تقريبية بين ألوان مرجعية وليست قياسات مُعايرة.
No other colour in this family. Choose another collection.|لا يوجد لون آخر في هذه العائلة. اختر مجموعة أخرى.
Closest match|أقرب تطابق
Compared with|مقارنةً بـ
lighter|أفتح
darker|أغمق
similar lightness|إضاءة متشابهة
more vivid|أكثر إشراقًا
more muted|أكثر هدوءًا
similar vividness|تشبّع متشابه
hue differs by|يختلف تدرّج اللون بمقدار
Sort|الترتيب
Newest|الأحدث
Oldest|الأقدم
Favourites only|المفضلة فقط
Confirm: clear everything|تأكيد: مسح الكل
Clear history|مسح السجل
Keep history|الاحتفاظ بالسجل
No readings match. Change the filters or take a new reading.|لا توجد قراءات مطابقة. غيّر عوامل التصفية أو خذ قراءة جديدة.
Open|فتح
Saved|محفوظ
Favourite|مفضلة
Delete|حذف
Text colour|لون النص
Background colour|لون الخلفية
Choose a named colour|اختر لونًا بالاسم
Swap|تبديل
Large heading text|عنوان بخط كبير
Normal body text. The quick brown fox jumps over the lazy dog.|نص عادي لمعاينة سهولة القراءة على الخلفية المختارة.
Passes|ينجح في
Fails|لا يحقق
AA normal text|AA للنص العادي
AA large text|AA للنص الكبير
AAA normal text|AAA للنص العادي
AAA large text|AAA للنص الكبير
needs|المطلوب
Large text is at least 24px, or 18.66px bold.|النص الكبير لا يقل عن 24px، أو 18.66px بخط عريض.
Suggestion: use text colour|اقتراح: استخدم لون النص
to reach|للوصول إلى
Apply suggestion|طبّق الاقتراح
Try a darker or lighter background for more contrast.|جرّب خلفية أغمق أو أفتح لزيادة التباين.
Data source|مصدر البيانات
Demo simulator|المحاكي التجريبي
Pico 2 W over Wi-Fi|Pico 2 W عبر Wi-Fi
Device address|عنوان الجهاز
Larger text|نص أكبر
Speak new colour names aloud|انطق أسماء الألوان الجديدة
Language|اللغة
colour sample|عينة لون
Red|أحمر
Maroon|عنابي
Pink|وردي
Magenta|أرجواني
Coral|مرجاني
Orange|برتقالي
Peach|خوخي
Brown|بني
Beige|بيج
Yellow|أصفر
Gold|ذهبي
Olive|زيتوني
Lime|ليموني
Green|أخضر
Dark Green|أخضر داكن
Teal|أزرق مخضر
Cyan|سماوي
Sky Blue|أزرق سماوي
Blue|أزرق
Navy|كحلي
Indigo|نيلي
Purple|بنفسجي
Lavender|خزامي
White|أبيض
Gray|رمادي
Black|أسود
Blue-green|أزرق مخضر
Neutral|محايد
A strong warm red, like a stop sign.|أحمر دافئ قوي مثل إشارة التوقف.
A deep, brownish red.|أحمر عميق مائل إلى البني.
A light, soft red.|أحمر فاتح ناعم.
A vivid mix of pink and purple.|مزيج زاهٍ من الوردي والبنفسجي.
A pinkish orange.|برتقالي مائل إلى الوردي.
Between red and yellow, like the fruit.|بين الأحمر والأصفر مثل ثمرة البرتقال.
A pale, soft orange.|برتقالي باهت ناعم.
A dark, muted orange, like wood.|برتقالي داكن هادئ مثل الخشب.
A pale sandy neutral.|لون رملي محايد فاتح.
Bright and light, like a lemon.|ساطع وفاتح مثل الليمون.
A deep, warm yellow.|أصفر دافئ عميق.
A dull yellow-green.|أخضر مصفر باهت.
A bright yellow-green.|أخضر مصفر ساطع.
A clear mid green, like leaves.|أخضر متوسط صافٍ مثل أوراق الشجر.
A deep forest green.|أخضر غامق كالغابات.
A dark blue-green.|أزرق مخضر داكن.
A bright greenish blue.|أزرق ساطع مائل إلى الأخضر.
A light, airy blue.|أزرق فاتح هادئ.
A clear, strong blue.|أزرق صافٍ قوي.
A very dark blue.|أزرق داكن جدًا.
A deep blue-violet.|أزرق بنفسجي عميق.
Between blue and red.|بين الأزرق والأحمر.
A pale, greyish purple.|بنفسجي باهت مائل إلى الرمادي.
The lightest neutral.|أفتح الألوان المحايدة.
Midway between black and white.|في المنتصف بين الأسود والأبيض.
The darkest neutral.|أغمق الألوان المحايدة.
Dark Red|أحمر داكن
A very deep red.|أحمر عميق جدًا.
Crimson|قرمزي
A rich red with a hint of pink.|أحمر غني بلمسة وردية.
Mint|نعناعي
A light, fresh green.|أخضر فاتح منعش.
Turquoise|فيروزي
A clear blue-green.|أزرق مخضر صافٍ.
Violet|بنفسجي فاتح
A bright bluish purple.|بنفسجي زاهٍ مائل إلى الأزرق.
Play colour name in English|انطق اسم اللون بالإنجليزية
Play colour name in Arabic|انطق اسم اللون بالعربية
Sound is not supported in this browser.|هذا المتصفح لا يدعم الصوت.
No voice for this language is installed on this device.|لا يوجد صوت مثبّت لهذه اللغة على هذا الجهاز.
The sound could not be played.|تعذّر تشغيل الصوت.
`;

  // src/i18n.ts
  var lang = "en";
  var setLang = (l) => {
    lang = l;
  };
  var map = new Map(AR.trim().split("\n").map((l) => l.split("|")));
  var re = new RegExp("(?<![A-Za-z])(" + [...map.keys()].sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()[\]\\]/g, "\\$&")).join("|") + ")(?![A-Za-z])", "g");
  var tr = (s) => lang === "ar" ? s.replace(re, (k) => map.get(k)) : s;
  var walk = (c) => typeof c === "string" ? tr(c) : Array.isArray(c) ? c.map(walk) : c;
  function jx(type, props, ...kids) {
    if (typeof type !== "string") return import_react.default.createElement(type, props, ...kids);
    const p = { ...props };
    const raw = kids.length ? kids : p.children !== void 0 ? [p.children] : [];
    delete p.children;
    if (type === "option" && p.value === void 0) p.value = raw.join("");
    for (const a of ["aria-label", "title"]) if (p[a]) p[a] = tr(p[a]);
    return import_react.default.createElement(type, p, ...raw.map(walk));
  }
  var arName = (n) => map.get(n) || n;

  // src/Nav.tsx
  var import_react2 = __toESM(require_react());
  var slug = (s) => s.toLowerCase().replace(/ /g, "-");
  var GROUPS = [["⌂", "Home", ["Dashboard", "Live Identification"]], ["◎", "Explore", ["Colour Explorer", "Palette Generator", "Colour Matching"]], ["▤", "My Library", ["Colour History", "Saved Colours and Palettes"]], ["⚙", "Tools & Settings", ["Accessibility Checker", "Device Settings", "Language Settings"]]];
  function Nav({ page, lang: lang2, setLanguage }) {
    const [drawer, setDrawer] = (0, import_react2.useState)(false);
    const [wide, setWide] = (0, import_react2.useState)(true);
    const [open, setOpen] = (0, import_react2.useState)("");
    (0, import_react2.useEffect)(() => {
      setDrawer(false);
      setOpen("");
    }, [page]);
    (0, import_react2.useEffect)(() => {
      const f = (e) => {
        if (e.key === "Escape") {
          setDrawer(false);
          setOpen("");
        }
      };
      addEventListener("keydown", f);
      return () => removeEventListener("keydown", f);
    }, []);
    const icon = "min-h-[44px] min-w-[44px] rounded-xl border border-[#111c3d]/25 font-bold";
    const langs = /* @__PURE__ */ jx("div", { className: "flex gap-1", role: "group", "aria-label": tr("Language") }, [["en", "English"], ["ar", "العربية"]].map(([k, n]) => /* @__PURE__ */ jx("button", { key: k, lang: k, "aria-pressed": lang2 === k, onClick: () => setLanguage(k), className: icon + " px-3 text-sm " + (lang2 === k ? "bg-[#111c3d] text-white" : "") }, n)));
    return /* @__PURE__ */ jx("div", { className: "theme text-[#111c3d] md:border-e md:border-white sticky top-0 z-20 md:h-screen md:shrink-0 " + (wide ? "md:w-72" : "md:w-20") }, /* @__PURE__ */ jx("div", { className: "flex items-center justify-between gap-2 p-3" }, /* @__PURE__ */ jx("a", { href: "#dashboard", className: "text-lg font-extrabold " + (wide ? "" : "md:hidden") }, "CHROMIQ", /* @__PURE__ */ jx("span", { className: "hidden md:inline" }, " Connect")), /* @__PURE__ */ jx("div", { className: "md:hidden flex gap-2" }, langs, /* @__PURE__ */ jx("button", { className: icon, "aria-expanded": drawer, "aria-label": "Menu", onClick: () => setDrawer(!drawer) }, drawer ? "✕" : "☰")), /* @__PURE__ */ jx("button", { className: icon + " hidden md:block", "aria-expanded": wide, "aria-label": "Collapse sidebar", onClick: () => setWide(!wide) }, "☰")), /* @__PURE__ */ jx("nav", { "aria-label": "Menu", className: (drawer ? "block" : "hidden") + " md:block absolute md:static inset-x-0 theme md:!bg-none md:!bg-transparent p-3 max-h-[calc(100dvh-72px)] overflow-y-auto shadow-xl md:shadow-none" }, GROUPS.map(([ic, g, pages]) => {
      const on = open === g, current = pages.includes(page);
      return /* @__PURE__ */ jx("div", { key: g, className: "mb-1" }, /* @__PURE__ */ jx("button", { "aria-expanded": on, "aria-label": g, onClick: () => {
        setWide(true);
        setOpen(on ? "" : g);
      }, className: "w-full flex items-center gap-3 rounded-2xl px-3 min-h-[52px] font-bold text-start hover:bg-white/50 " + (current ? "bg-white/60" : "") }, /* @__PURE__ */ jx("span", { "aria-hidden": "true", className: "text-xl w-6" }, ic), /* @__PURE__ */ jx("span", { className: "flex-1 " + (wide ? "" : "md:hidden") }, g), /* @__PURE__ */ jx("span", { "aria-hidden": "true", className: wide ? "" : "md:hidden" }, on ? "−" : "+")), on && /* @__PURE__ */ jx("div", { className: "ms-6 ps-3 border-s border-[#111c3d]/25 py-1 " + (wide ? "" : "md:hidden") }, pages.map((p) => /* @__PURE__ */ jx("a", { key: p, href: "#" + slug(p), "aria-current": p === page ? "page" : void 0, onClick: () => {
        setDrawer(false);
        setOpen("");
      }, className: "flex items-center min-h-[44px] rounded-xl px-3 " + (p === page ? "bg-[#111c3d] text-white font-bold" : "hover:bg-white/50") }, p))));
    }), /* @__PURE__ */ jx("div", { className: "hidden mt-4 " + (wide ? "md:block" : "") }, langs)));
  }

  // src/Speak.tsx
  var import_react3 = __toESM(require_react());
  function Speak({ name }) {
    const [note, setNote] = (0, import_react3.useState)("");
    const play = (lang2, text) => {
      setNote("");
      const s = window.speechSynthesis;
      if (!s) return setNote("Sound is not supported in this browser.");
      const voices = s.getVoices(), voice = voices.find((v) => v.lang.toLowerCase().startsWith(lang2.slice(0, 2)));
      if (voices.length && !voice) return setNote("No voice for this language is installed on this device.");
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang2;
      if (voice) u.voice = voice;
      u.rate = 0.85;
      u.onerror = (e) => {
        if (e.error !== "interrupted" && e.error !== "canceled") setNote("The sound could not be played.");
      };
      s.cancel();
      s.speak(u);
    };
    const button = "rounded-full px-4 min-h-[44px] font-semibold border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] active:scale-95";
    return /* @__PURE__ */ jx("div", null, /* @__PURE__ */ jx("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ jx("button", { className: button, "aria-label": "Play colour name in English", onClick: () => play("en-GB", name) }, /* @__PURE__ */ jx("span", { "aria-hidden": "true" }, "🔊 "), /* @__PURE__ */ jx("span", { lang: "en" }, "English")), /* @__PURE__ */ jx("button", { className: button, "aria-label": "Play colour name in Arabic", onClick: () => play("ar-SA", arName(name)) }, /* @__PURE__ */ jx("span", { "aria-hidden": "true" }, "🔊 "), /* @__PURE__ */ jx("span", { lang: "ar" }, "العربية"))), /* @__PURE__ */ jx("p", { role: "status", className: "text-sm font-semibold" }, note));
  }

  // src/App.tsx
  function useStored(k, init) {
    const [v, set] = (0, import_react4.useState)(() => {
      try {
        const s = localStorage.getItem(k);
        return s ? JSON.parse(s) : init;
      } catch {
        return init;
      }
    });
    (0, import_react4.useEffect)(() => {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch {
      }
    }, [k, v]);
    return [v, set];
  }
  var PAGES = GROUPS.flatMap((g) => g[2]);
  var go = (p) => {
    location.hash = slug(p);
  };
  var locale = "en-GB";
  var when = (t) => new Date(t).toLocaleString(locale, { dateStyle: "medium", timeStyle: "medium" });
  var card = "rounded-3xl bg-[var(--card)] border border-[var(--line)] p-5 md:p-7";
  var field = "rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-2 min-h-[44px]";
  var Btn = ({ on, ...p }) => /* @__PURE__ */ jx("button", { ...p, "aria-pressed": on, className: `rounded-full px-4 min-h-[44px] font-semibold border border-[var(--line)] transition active:scale-95 disabled:opacity-40 ${on ? "bg-[var(--ink)] text-[var(--bg)]" : "bg-[var(--card)]"} ${p.className || ""}` });
  var Swatch = ({ hex, label, cls = "h-28" }) => /* @__PURE__ */ jx("div", { role: "img", "aria-label": label + " colour sample", className: "rounded-2xl border border-[var(--line)] " + cls, style: { background: hex } });
  var Select = ({ label, value, set, options }) => /* @__PURE__ */ jx("label", { className: "grid gap-1 font-semibold" }, label, /* @__PURE__ */ jx("select", { className: field, value, onChange: (e) => set(e.target.value) }, options.map((o) => /* @__PURE__ */ jx("option", { key: o }, o))));
  function Values({ c, r }) {
    const measured = r?.rgb;
    const hex = measured ? "#" + measured.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase() : c.hex;
    return /* @__PURE__ */ jx("p", { className: "opacity-80" }, measured ? "Measured (calibrated)" : "Reference value, not a measurement", ": HEX ", hex, ", RGB ", (measured || rgb(c.hex)).join(", "));
  }
  function Confidence({ r }) {
    return /* @__PURE__ */ jx("section", { className: card }, /* @__PURE__ */ jx("h2", { className: "text-xl font-bold mb-2" }, "How reliable is this?"), r?.confidence != null ? /* @__PURE__ */ jx(import_react4.default.Fragment, null, /* @__PURE__ */ jx("p", { className: "font-semibold" }, Math.round(r.confidence * 100), "% confidence", r.source === "demo" ? " (simulated)" : ""), /* @__PURE__ */ jx("meter", { className: "w-full h-4", min: 0, max: 1, low: 0.6, high: 0.85, optimum: 1, value: r.confidence })) : /* @__PURE__ */ jx("p", null, "No confidence score was provided."), /* @__PURE__ */ jx("p", { className: "mt-2 opacity-80" }, "Closely related shades can be hard to tell apart. Take another reading in even light if it matters."));
  }
  function App() {
    const [hash, setHash] = (0, import_react4.useState)(location.hash);
    (0, import_react4.useEffect)(() => {
      const f = () => {
        setHash(location.hash);
        scrollTo(0, 0);
      };
      addEventListener("hashchange", f);
      return () => removeEventListener("hashchange", f);
    }, []);
    const page = PAGES.find((p) => "#" + slug(p) === hash) || "Dashboard";
    const [history, setHistory] = useStored("cq-history-v2", COLOURS.map((c2, i) => ({ key: "seed" + i, name: c2.name, at: Date.now() - (i + 1) * 36e5, source: "demo" })));
    const [cfg, setCfg] = useStored("cq-settings", { mode: "demo", address: "192.168.4.1", large: false, speak: false, lang: "en" });
    setLang(cfg.lang);
    locale = cfg.lang === "ar" ? "ar-u-nu-latn" : "en-GB";
    (0, import_react4.useEffect)(() => {
      document.documentElement.lang = cfg.lang || "en";
      document.documentElement.dir = cfg.lang === "ar" ? "rtl" : "ltr";
      setMsg("");
    }, [cfg.lang]);
    const [favs, setFavs] = useStored("cq-colours-v2", []);
    const [sel, setSel] = useStored("cq-selected", "Teal");
    const [saved, setSaved] = useStored("cq-palettes", []);
    const [status, setStatus] = (0, import_react4.useState)("off");
    const [error, setError] = (0, import_react4.useState)("");
    const [msg, setMsg] = (0, import_react4.useState)("");
    const [want, setWant] = (0, import_react4.useState)(false);
    const last = (0, import_react4.useRef)("");
    const add = (r) => {
      setHistory((h) => [r, ...h]);
      setSel(r.name);
      setMsg(`${r.source === "demo" ? "Simulated" : "Device"} reading: ${r.name}`);
      if (cfg.speak) speechSynthesis?.speak(Object.assign(new SpeechSynthesisUtterance(tr(r.name)), { lang: cfg.lang }));
    };
    (0, import_react4.useEffect)(() => {
      if (!want || cfg.mode !== "device") {
        setStatus("off");
        return;
      }
      let stop = false, t;
      setStatus("connecting");
      const poll = async () => {
        try {
          const d = await readPico(cfg.address);
          if (stop) return;
          const c2 = find(d.colour);
          if (!c2) throw new Error("Unknown colour name: " + d.colour);
          setStatus("on");
          setError("");
          if (d.id !== last.current) {
            last.current = d.id;
            add({ key: "d" + Date.now(), name: c2.name, at: Date.now(), source: "device", confidence: d.confidence, rgb: d.calibrated ? d.rgb : void 0 });
          }
          t = setTimeout(poll, 1500);
        } catch (e) {
          if (!stop) {
            setStatus("error");
            setError("Could not read from the device");
            setWant(false);
            stop = true;
          }
        }
      };
      poll();
      return () => {
        stop = true;
        clearTimeout(t);
      };
    }, [want, cfg.mode, cfg.address]);
    const shown = status === "off" && error && cfg.mode === "device" ? "error" : status;
    const conn = cfg.mode === "demo" ? "○ Demo mode: no device connected" : { off: "○ Device disconnected", connecting: "◌ Connecting to device…", on: "● Device connected", error: "⚠ Connection error" }[shown];
    const latest = history[0];
    const c = find(sel) || COLOURS[0];
    const copy = (t) => navigator.clipboard?.writeText(t).then(() => setMsg("Copied " + t), () => setMsg("Copy failed. Select the text instead.")) ?? setMsg("Copy is unavailable here.");
    const explore = (n, p = "Colour Explorer") => {
      setSel(n);
      go(p);
    };
    const picker = /* @__PURE__ */ jx(Select, { label: "Colour", value: sel, set: setSel, options: COLOURS.map((x) => x.name) });
    const [sim, setSim] = (0, import_react4.useState)("Coral");
    const [conf, setConf] = (0, import_react4.useState)("");
    const [busy, setBusy] = (0, import_react4.useState)(false);
    const simulate = () => {
      setBusy(true);
      setTimeout(() => {
        add({ key: "s" + Date.now(), name: sim, at: Date.now(), source: "demo", confidence: conf ? +conf / 100 : void 0 });
        setBusy(false);
      }, 700);
    };
    const [q, setQ] = (0, import_react4.useState)("");
    const [fam, setFam] = (0, import_react4.useState)("All");
    const [order, setOrder] = (0, import_react4.useState)("Newest");
    const [favOnly, setFav] = (0, import_react4.useState)(false);
    const [confirm, setConfirm] = (0, import_react4.useState)(false);
    const [scope, setScope] = (0, import_react4.useState)("All 26 colours");
    const [fg, setFg] = (0, import_react4.useState)("#14285A");
    const [bg, setBg] = (0, import_react4.useState)("#F7F7F7");
    const filters = /* @__PURE__ */ jx("div", { className: "grid sm:grid-cols-2 gap-3" }, /* @__PURE__ */ jx("label", { className: "grid gap-1 font-semibold" }, "Search by name", /* @__PURE__ */ jx("input", { type: "search", className: field, value: q, onChange: (e) => setQ(e.target.value) })), /* @__PURE__ */ jx(Select, { label: "Family", value: fam, set: setFam, options: ["All", ...new Set(COLOURS.map((x) => x.family))] }));
    const hero = latest ? (() => {
      const x = find(latest.name);
      return /* @__PURE__ */ jx("section", { className: card + " grid md:grid-cols-2 gap-6" }, /* @__PURE__ */ jx(Swatch, { hex: x.hex, label: x.name, cls: "min-h-[18rem]" }), /* @__PURE__ */ jx("div", { className: "flex flex-col justify-center gap-3" }, /* @__PURE__ */ jx("h2", { className: "font-semibold" }, "Latest identified colour"), /* @__PURE__ */ jx("p", { className: "text-5xl lg:text-7xl font-extrabold leading-tight break-words" }, x.name), /* @__PURE__ */ jx(Speak, { key: x.name, name: x.name }), /* @__PURE__ */ jx(Values, { c: x, r: latest }), /* @__PURE__ */ jx("p", null, latest.source === "demo" ? "Simulated" : "From device", ", ", when(latest.at)), /* @__PURE__ */ jx(Btn, { on: true, className: "self-start", onClick: () => explore(x.name) }, "Explore ", x.name)));
    })() : /* @__PURE__ */ jx("section", { className: card }, "No readings yet. Go to Live Identification to take one.");
    let body;
    if (page === "Dashboard") body = /* @__PURE__ */ jx(import_react4.default.Fragment, null, /* @__PURE__ */ jx("p", { className: "text-lg max-w-xl" }, "CHROMIQ Connect helps you name, explore and use the colours your device identifies."), hero, /* @__PURE__ */ jx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3" }, [["◉", "Identify a colour", "Live Identification"], ["▦", "Generate a palette", "Palette Generator"], ["⇄", "Match colours", "Colour Matching"], ["◐", "Check colour contrast", "Accessibility Checker"]].map(([i, t, p]) => /* @__PURE__ */ jx("button", { key: p, onClick: () => go(p), className: card + " text-start font-bold hover:border-[var(--ink)]" }, /* @__PURE__ */ jx("span", { "aria-hidden": "true", className: "block text-3xl mb-3" }, i), t))));
    if (page === "Live Identification") body = /* @__PURE__ */ jx(import_react4.default.Fragment, null, /* @__PURE__ */ jx("section", { className: card + " grid gap-3" }, /* @__PURE__ */ jx("p", { className: "font-bold text-xl" }, conn), cfg.mode === "demo" ? /* @__PURE__ */ jx(import_react4.default.Fragment, null, /* @__PURE__ */ jx("p", null, "Simulate a reading while the device is unavailable."), /* @__PURE__ */ jx("div", { className: "flex flex-wrap gap-3 items-end" }, /* @__PURE__ */ jx(Select, { label: "Simulated colour", value: sim, set: setSim, options: COLOURS.map((x) => x.name) }), /* @__PURE__ */ jx("label", { className: "grid gap-1 font-semibold" }, "Test confidence % (optional)", /* @__PURE__ */ jx("input", { className: field, type: "number", min: "0", max: "100", value: conf, onChange: (e) => setConf(e.target.value) })), /* @__PURE__ */ jx(Btn, { on: true, disabled: busy, onClick: simulate }, busy ? "Reading…" : "Simulate reading"), /* @__PURE__ */ jx(Btn, { onClick: () => setSim(COLOURS[Math.random() * 26 | 0].name) }, "Pick at random"))) : /* @__PURE__ */ jx(import_react4.default.Fragment, null, /* @__PURE__ */ jx("p", null, "Polling ", cfg.address, ". Change the address in Settings."), /* @__PURE__ */ jx(Btn, { on: true, className: "justify-self-start", onClick: () => {
      setError("");
      setWant(!want);
    } }, want ? "Disconnect" : "Connect device"), error && /* @__PURE__ */ jx("p", { role: "alert" }, "⚠ ", error, ". Check that the Pico is powered and on this network. This preview may block local connections."))), hero, /* @__PURE__ */ jx(Confidence, { r: latest }));
    if (page === "Colour Explorer") {
      const near = COLOURS.filter((x) => x !== c).sort((a, b) => distance(c.hex, a.hex) - distance(c.hex, b.hex)).slice(0, 4);
      const found = COLOURS.filter((x) => (fam === "All" || x.family === fam) && (x.name + " " + tr(x.name)).toLowerCase().includes(q.toLowerCase()));
      body = /* @__PURE__ */ jx(import_react4.default.Fragment, null, filters, !found.length && /* @__PURE__ */ jx("p", null, "No colours match your search."), /* @__PURE__ */ jx("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-2 max-h-72 overflow-y-auto p-1" }, found.map((x) => /* @__PURE__ */ jx("button", { key: x.name, "aria-pressed": x === c, onClick: () => setSel(x.name), className: "rounded-2xl p-1 border-2 text-sm font-semibold " + (x === c ? "border-[var(--ink)]" : "border-transparent") }, /* @__PURE__ */ jx(Swatch, { hex: x.hex, label: x.name, cls: "h-14" }), x === c ? "✓ " : "", x.name))), /* @__PURE__ */ jx("section", { className: card + " grid gap-3" }, /* @__PURE__ */ jx(Swatch, { hex: c.hex, label: c.name, cls: "h-64" }), /* @__PURE__ */ jx("h2", { className: "text-5xl font-extrabold" }, c.name), /* @__PURE__ */ jx(Speak, { key: c.name, name: c.name }), /* @__PURE__ */ jx("p", { className: "text-lg" }, c.note), /* @__PURE__ */ jx("p", null, "Family: ", c.family), /* @__PURE__ */ jx(Values, { c }), /* @__PURE__ */ jx("div", { className: "flex gap-2 flex-wrap" }, /* @__PURE__ */ jx(Btn, { onClick: () => copy(c.hex) }, "Copy HEX"), /* @__PURE__ */ jx(Btn, { on: favs.includes(c.name), onClick: () => setFavs(favs.includes(c.name) ? favs.filter((n) => n !== c.name) : [...favs, c.name]) }, favs.includes(c.name) ? "★ Saved" : "Save colour"), /* @__PURE__ */ jx(Btn, { on: true, onClick: () => go("Palette Generator") }, "Make a palette"))), /* @__PURE__ */ jx("h2", { className: "text-xl font-bold" }, "Related colours"), /* @__PURE__ */ jx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3" }, near.map((x) => /* @__PURE__ */ jx("button", { key: x.name, onClick: () => setSel(x.name), className: "text-start font-semibold" }, /* @__PURE__ */ jx(Swatch, { hex: x.hex, label: x.name }), x.name))));
    }
    if (page === "Palette Generator") {
      const [h, s, l] = hsl(c.hex);
      const rot = (d) => d ? toHex(h + d, s, l) : c.hex;
      const sets = [["Complementary", "Opposites on the colour wheel. Strong contrast for something that should stand out.", [rot(0), rot(180)]], ["Analogous", "Neighbours on the wheel. Calm and naturally related.", [rot(-30), rot(0), rot(30)]], ["Triadic", "Three evenly spaced colours. Lively but balanced.", [rot(0), rot(120), rot(240)]], ["Monochromatic", "Darker shades and lighter tints of one colour.", [0.2, 0.35, 0.5, 0.68, 0.85].map((n) => toHex(h, s, n))]];
      body = /* @__PURE__ */ jx(import_react4.default.Fragment, null, picker, s < 0.15 && /* @__PURE__ */ jx("p", null, c.name, " is close to neutral, so hue-based harmonies look similar. Try Monochromatic."), sets.map(([t, why, p]) => /* @__PURE__ */ jx("section", { key: t, className: card + " grid gap-3" }, /* @__PURE__ */ jx("h2", { className: "text-2xl font-bold" }, t), /* @__PURE__ */ jx("p", null, why), /* @__PURE__ */ jx("div", { className: t === "Monochromatic" ? "grid gap-1" : t === "Triadic" ? "grid grid-cols-3 gap-2" : t === "Analogous" ? "flex gap-0" : "grid grid-cols-2 gap-3" }, p.map((x, i) => /* @__PURE__ */ jx("button", { key: i, onClick: () => copy(x), className: "flex-1 min-w-0 text-start break-words" }, /* @__PURE__ */ jx(Swatch, { hex: x, label: nearest(x), cls: t === "Monochromatic" ? "h-16" : t === "Triadic" ? "aspect-square !rounded-full" : t === "Analogous" ? "h-48 !rounded-none" : "h-48" }), /* @__PURE__ */ jx("b", { className: "block" }, "Nearest: ", nearest(x)), x, ", copy"))), /* @__PURE__ */ jx("div", { className: "flex gap-2" }, /* @__PURE__ */ jx(Btn, { onClick: () => copy(p.join(", ")) }, "Copy palette"), /* @__PURE__ */ jx(Btn, { onClick: () => {
        setSaved([[`${c.name} ${t.toLowerCase()}`, ...p], ...saved.filter((a) => a[0] !== `${c.name} ${t.toLowerCase()}`)]);
        setMsg("Palette saved");
      } }, "Save palette")))), /* @__PURE__ */ jx("section", { className: card }, /* @__PURE__ */ jx("h2", { className: "text-2xl font-bold mb-3" }, "Where can I use this?"), /* @__PURE__ */ jx("div", { className: "grid sm:grid-cols-2 gap-4" }, [["Outfits", "Wear one colour as the main piece and another as a small accent."], ["Interiors", "Try about 60% main colour, 30% second, 10% accent."], ["Graphic design", "Use monochrome for hierarchy and a complement for the call to action."], ["Presentations and branding", "Pick a dark and a light colour for text, then check their contrast."]].map(([a, b]) => /* @__PURE__ */ jx("div", { key: a }, /* @__PURE__ */ jx("h3", { className: "font-bold" }, a), /* @__PURE__ */ jx("p", null, b))))), false);
    }
    if (page === "Colour Matching") {
      const pool = COLOURS.filter((x) => x !== c && (scope === "All 26 colours" || x.family === scope)).sort((a, b) => distance(c.hex, a.hex) - distance(c.hex, b.hex)).slice(0, 5);
      const [h, s, l] = hsl(c.hex);
      body = /* @__PURE__ */ jx(import_react4.default.Fragment, null, /* @__PURE__ */ jx("div", { className: "flex flex-wrap gap-3" }, picker, /* @__PURE__ */ jx(Select, { label: "Compare with", value: scope, set: setScope, options: ["All 26 colours", ...new Set(COLOURS.map((x) => x.family))] })), /* @__PURE__ */ jx("p", null, "These are approximate matches between reference colours, not calibrated measurements."), !pool.length && /* @__PURE__ */ jx("p", null, "No other colour in this family. Choose another collection."), /* @__PURE__ */ jx("div", { className: "grid lg:grid-cols-2 gap-4" }, pool.map((x, i) => {
        const [H, S, L] = hsl(x.hex);
        const hd = (H - h + 540) % 360 - 180;
        return /* @__PURE__ */ jx("section", { key: x.name, className: card + (i ? "" : " lg:col-span-2 !border-2 !border-[var(--ink)]") }, /* @__PURE__ */ jx("div", { className: "flex rounded-2xl overflow-hidden" }, /* @__PURE__ */ jx("div", { className: "flex-1 " + (i ? "h-20" : "h-40"), style: { background: c.hex } }), /* @__PURE__ */ jx("div", { className: "flex-1", style: { background: x.hex } })), /* @__PURE__ */ jx("div", { className: "grid grid-cols-2 text-sm my-1" }, /* @__PURE__ */ jx("span", null, c.name), /* @__PURE__ */ jx("span", { className: "text-end" }, x.name)), !i && /* @__PURE__ */ jx("p", { className: "font-bold" }, "★ Closest match"), /* @__PURE__ */ jx("h2", { className: "text-xl font-bold" }, x.name), /* @__PURE__ */ jx("p", { className: "mb-2" }, "Compared with ", c.name, ": ", L > l + 0.05 ? "lighter" : L < l - 0.05 ? "darker" : "similar lightness", ", ", S > s + 0.1 ? "more vivid" : S < s - 0.1 ? "more muted" : "similar vividness", S > 0.15 && s > 0.15 ? `, hue differs by ${Math.round(Math.abs(hd))}°` : "", "."), /* @__PURE__ */ jx(Btn, { onClick: () => explore(x.name) }, "Explore"));
      })));
    }
    if (page === "Colour History") {
      const list = history.filter((r) => (r.name + " " + tr(r.name)).toLowerCase().includes(q.toLowerCase()) && (fam === "All" || find(r.name).family === fam) && (!favOnly || r.fav)).sort((a, b) => order === "Newest" ? b.at - a.at : a.at - b.at);
      body = /* @__PURE__ */ jx(import_react4.default.Fragment, null, /* @__PURE__ */ jx("div", { className: "flex flex-wrap gap-3 items-end" }, /* @__PURE__ */ jx("label", { className: "grid gap-1 font-semibold" }, "Search by name", /* @__PURE__ */ jx("input", { className: field, value: q, onChange: (e) => setQ(e.target.value) })), /* @__PURE__ */ jx(Select, { label: "Family", value: fam, set: setFam, options: ["All", ...new Set(COLOURS.map((x) => x.family))] }), /* @__PURE__ */ jx(Select, { label: "Sort", value: order, set: setOrder, options: ["Newest", "Oldest"] }), /* @__PURE__ */ jx(Btn, { on: favOnly, onClick: () => setFav(!favOnly) }, "★ Favourites only"), /* @__PURE__ */ jx(Btn, { onClick: () => {
        if (confirm) {
          setHistory([]);
          setConfirm(false);
        } else setConfirm(true);
      } }, confirm ? "Confirm: clear everything" : "Clear history"), confirm && /* @__PURE__ */ jx(Btn, { onClick: () => setConfirm(false) }, "Keep history")), !list.length && /* @__PURE__ */ jx("p", null, "No readings match. Change the filters or take a new reading."), /* @__PURE__ */ jx("ul", { className: "grid gap-2" }, list.map((r) => {
        const x = find(r.name);
        return /* @__PURE__ */ jx("li", { key: r.key, className: card + " !p-3 flex flex-wrap items-center gap-3" }, /* @__PURE__ */ jx(Swatch, { hex: x.hex, label: x.name, cls: "w-14 h-14" }), /* @__PURE__ */ jx("div", { className: "flex-1 min-w-[12rem]" }, /* @__PURE__ */ jx("b", null, x.name), /* @__PURE__ */ jx("p", { className: "text-sm" }, when(r.at), ", ", r.source === "demo" ? "simulated" : "device"), /* @__PURE__ */ jx("div", { className: "text-sm" }, /* @__PURE__ */ jx(Values, { c: x, r }))), /* @__PURE__ */ jx(Btn, { onClick: () => explore(x.name) }, "Open"), /* @__PURE__ */ jx(Btn, { on: !!r.fav, onClick: () => setHistory(history.map((a) => a.key === r.key ? { ...a, fav: !a.fav } : a)) }, r.fav ? "★ Saved" : "☆ Favourite"), /* @__PURE__ */ jx(Btn, { onClick: () => setHistory(history.filter((a) => a.key !== r.key)) }, "Delete"));
      })));
    }
    if (page === "Accessibility Checker") {
      const ratio = contrast(fg, bg);
      const better = ratio < 4.5 ? fix(fg, bg, 4.5) : ratio < 7 ? fix(fg, bg, 7) : null;
      body = /* @__PURE__ */ jx(import_react4.default.Fragment, null, /* @__PURE__ */ jx("div", { className: "flex flex-wrap gap-4 items-end" }, [["Text colour", fg, setFg], ["Background colour", bg, setBg]].map(([t, v, set]) => /* @__PURE__ */ jx("div", { key: t, className: "grid gap-1" }, /* @__PURE__ */ jx("label", { className: "font-semibold" }, t, " ", v.toUpperCase(), " (nearest: ", nearest(v), ")", /* @__PURE__ */ jx("input", { type: "color", className: "block w-full h-12", value: v, onChange: (e) => set(e.target.value) })), /* @__PURE__ */ jx("select", { "aria-label": t + " from CHROMIQ colours", className: field, value: "", onChange: (e) => set(find(e.target.value).hex) }, /* @__PURE__ */ jx("option", { value: "", disabled: true }, "Choose a named colour"), COLOURS.map((x) => /* @__PURE__ */ jx("option", { key: x.name }, x.name))))), /* @__PURE__ */ jx(Btn, { onClick: () => {
        setFg(bg);
        setBg(fg);
      } }, "Swap")), /* @__PURE__ */ jx("div", { className: "rounded-3xl p-8 border border-[var(--line)]", style: { color: fg, background: bg } }, /* @__PURE__ */ jx("p", { className: "text-3xl font-bold" }, "Large heading text"), /* @__PURE__ */ jx("p", null, "Normal body text. The quick brown fox jumps over the lazy dog.")), /* @__PURE__ */ jx("section", { className: card }, /* @__PURE__ */ jx("p", { className: "text-5xl font-extrabold" }, (Math.floor(ratio * 100) / 100).toFixed(2), ":1"), /* @__PURE__ */ jx("ul", { className: "mt-3" }, [["AA normal text", 4.5], ["AA large text", 3], ["AAA normal text", 7], ["AAA large text", 4.5]].map(([t, n]) => /* @__PURE__ */ jx("li", { key: t }, ratio >= n ? "✓ Passes" : "✗ Fails", " ", t, " (needs ", n, ":1)"))), /* @__PURE__ */ jx("p", { className: "text-sm mt-2" }, "Large text is at least 24px, or 18.66px bold."), better ? /* @__PURE__ */ jx("div", { className: "mt-3" }, /* @__PURE__ */ jx("p", null, "Suggestion: use text colour ", better, " to reach ", ratio < 4.5 ? "AA" : "AAA", "."), /* @__PURE__ */ jx(Btn, { onClick: () => setFg(better) }, "Apply suggestion")) : ratio < 7 && /* @__PURE__ */ jx("p", { className: "mt-3" }, "Try a darker or lighter background for more contrast.")));
    }
    if (page === "Saved Colours and Palettes") {
      const fr = history.filter((r) => r.fav);
      body = /* @__PURE__ */ jx(import_react4.default.Fragment, null, !favs.length && !saved.length && !fr.length && /* @__PURE__ */ jx("p", null, "Nothing saved yet."), favs.length > 0 && /* @__PURE__ */ jx("section", { className: card }, /* @__PURE__ */ jx("h2", { className: "text-xl font-bold mb-3" }, "Saved colours"), /* @__PURE__ */ jx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3" }, favs.map((n) => /* @__PURE__ */ jx("button", { key: n, onClick: () => explore(n), className: "font-semibold" }, /* @__PURE__ */ jx(Swatch, { hex: find(n).hex, label: n }), n)))), saved.map(([n, ...p]) => /* @__PURE__ */ jx("section", { key: n, className: card + " grid gap-3" }, /* @__PURE__ */ jx("h2", { className: "text-xl font-bold" }, n), /* @__PURE__ */ jx("div", { className: "flex rounded-2xl overflow-hidden" }, p.map((x, i) => /* @__PURE__ */ jx("div", { key: i, role: "img", "aria-label": nearest(x), className: "h-24 flex-1", style: { background: x } }))), /* @__PURE__ */ jx("p", { className: "break-words", dir: "ltr" }, p.join(", ")), /* @__PURE__ */ jx("div", { className: "flex gap-2" }, /* @__PURE__ */ jx(Btn, { onClick: () => copy(p.join(", ")) }, "Copy"), /* @__PURE__ */ jx(Btn, { onClick: () => setSaved(saved.filter((a) => a[0] !== n)) }, "Remove")))), fr.length > 0 && /* @__PURE__ */ jx("section", { className: card }, /* @__PURE__ */ jx("h2", { className: "text-xl font-bold mb-3" }, "Favourite readings"), fr.map((r) => /* @__PURE__ */ jx("button", { key: r.key, onClick: () => explore(r.name), className: "flex items-center gap-3 min-h-[44px] mb-2" }, /* @__PURE__ */ jx(Swatch, { hex: find(r.name).hex, label: r.name, cls: "w-11 h-11" }), /* @__PURE__ */ jx("b", null, r.name), /* @__PURE__ */ jx("span", null, when(r.at))))));
    }
    if (page === "Device Settings") body = /* @__PURE__ */ jx("section", { className: card + " grid gap-4" }, /* @__PURE__ */ jx(Select, { label: "Data source", value: cfg.mode === "demo" ? "Demo simulator" : "Pico 2 W over Wi-Fi", set: (v) => {
      setWant(false);
      setError("");
      setCfg({ ...cfg, mode: v[0] === "D" ? "demo" : "device" });
    }, options: ["Demo simulator", "Pico 2 W over Wi-Fi"] }), /* @__PURE__ */ jx("label", { className: "grid gap-1 font-semibold" }, "Device address", /* @__PURE__ */ jx("input", { dir: "ltr", className: field, value: cfg.address, onChange: (e) => setCfg({ ...cfg, address: e.target.value }) })), /* @__PURE__ */ jx("label", { className: "flex gap-2 min-h-[44px] items-center" }, /* @__PURE__ */ jx("input", { type: "checkbox", checked: cfg.speak, onChange: (e) => setCfg({ ...cfg, speak: e.target.checked }) }), "Speak new colour names aloud"));
    if (page === "Language Settings") body = /* @__PURE__ */ jx("section", { className: card + " grid gap-4 justify-items-start" }, /* @__PURE__ */ jx("h2", { className: "text-xl font-bold" }, "Language"), /* @__PURE__ */ jx("div", { className: "flex gap-2" }, [["en", "English"], ["ar", "العربية"]].map(([k, n]) => /* @__PURE__ */ jx(Btn, { key: k, lang: k, on: (cfg.lang || "en") === k, onClick: () => setCfg({ ...cfg, lang: k }) }, n))), /* @__PURE__ */ jx("label", { className: "flex gap-2 min-h-[44px] items-center" }, /* @__PURE__ */ jx("input", { type: "checkbox", checked: cfg.large, onChange: (e) => setCfg({ ...cfg, large: e.target.checked }) }), "Larger text"));
    (0, import_react4.useEffect)(() => {
      document.documentElement.style.fontSize = cfg.large ? "19px" : "16px";
    }, [cfg.large]);
    return /* @__PURE__ */ jx("div", { className: "md:flex min-h-screen" }, /* @__PURE__ */ jx("a", { href: "#main", onClick: (e) => {
      e.preventDefault();
      document.getElementById("main").focus();
    }, className: "sr-only focus:not-sr-only" }, "Skip to content"), /* @__PURE__ */ jx(Nav, { page, lang: cfg.lang || "en", setLanguage: (l) => setCfg({ ...cfg, lang: l }) }), /* @__PURE__ */ jx("main", { id: "main", tabIndex: -1, className: "flex-1 min-w-0 p-4 md:p-10 max-w-6xl mx-auto grid grid-cols-1 gap-6 content-start" }, /* @__PURE__ */ jx("header", { className: "grid gap-3 justify-items-start" }, /* @__PURE__ */ jx("h1", { className: "text-3xl md:text-5xl font-extrabold" }, page === "Dashboard" ? "Your colour companion." : page), /* @__PURE__ */ jx("p", { className: "rounded-full border border-[var(--line)] px-3 py-1 text-sm font-bold" }, conn)), /* @__PURE__ */ jx("p", { role: "status", className: "font-semibold empty:hidden" }, msg), body));
  }
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ jx(App, null));
})();
