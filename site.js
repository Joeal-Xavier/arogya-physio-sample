/* ========= EDIT HERE PER CLIENT ========= */
const PHONE = "+91 90000 00000"; // ← the ONE line to swap: clinic WhatsApp / call number (placeholder)

const CLINIC = {
  name: "Arogya Physio Care (Sample)",
  phone: PHONE,
  address: {
    en: "12, Sample Street, near Junction, Tirunelveli 627001",
    ta: "12, சாம்பிள் தெரு, ஜங்ஷன் அருகில், திருநெல்வேலி 627001",
  },
  // Google Maps embed: Maps → Share → Embed a map → copy the src="..." URL
  mapUrl: "https://maps.google.com/maps?q=Tirunelveli%20Junction&z=15&output=embed",
  // rows shown in the timings table; set closed:true for a closed day
  timings: [
    { day: "mon_sat", hours: { en: "8:00 AM – 1:00 PM  ·  4:00 PM – 8:00 PM", ta: "காலை 8 – மதியம் 1  ·  மாலை 4 – இரவு 8" } },
    { day: "sun", closed: true },
  ],
  siteUrl: "https://joeal-xavier.github.io/arogya-physio-sample/", // used in JSON-LD
};
/* ======================================= */

const DEFAULT_LANG = "en";
const STORE_KEY = "arogya-lang";

const I18N = {
  en: {
    skip: "Skip to content",
    ribbon: "Sample website by Joeal – not a real clinic",
    nav_services: "Services", nav_why: "Why us", nav_doctor: "Doctor", nav_visit: "Visit", nav_faq: "FAQ",
    hero_eyebrow: "Physiotherapy clinic · Tirunelveli",
    hero_title: "Move without pain. Get back to your life.",
    hero_lead: "Personal, one-to-one physiotherapy for back pain, injuries and recovery after surgery or stroke, at the clinic or at your home.",
    hero_alt: "Illustration of a healthy spine with a leaf, a symbol of recovery",
    btn_wa: "Book on WhatsApp", btn_call: "Call",
    trust1: "Reply within 30 minutes", trust2: "Home visits available", trust3: "Tamil & English",
    services_h: "Our services", services_sub: "Treatment plans made for you, not copied from a chart.",
    s1_t: "Back & neck pain", s1_d: "Desk-job pain, slipped disc, sciatica, stiff neck and frozen shoulder.",
    s2_t: "Sports injury", s2_d: "Sprains, ligament and muscle tears, tennis elbow, and a safe return to play.",
    s3_t: "Post-surgery rehab", s3_d: "Knee and hip replacement, fracture and spine surgery recovery, step by step.",
    s4_t: "Neuro & stroke rehab", s4_d: "Stroke, paralysis, Parkinson's and balance problems, with family guidance.",
    s5_t: "Postnatal care", s5_d: "Gentle exercises for back pain, core and pelvic floor after delivery.",
    s6_t: "Home visits", s6_d: "Therapy at home for elders and bed-rest patients within the city.",
    why_h: "Why patients choose us",
    w1_t: "One-to-one sessions", w1_d: "Every session is with your physiotherapist, not an assistant. 45 minutes, full attention.",
    w2_t: "Clear plan, honest advice", w2_d: "You will know the diagnosis, how many sessions you need and the cost before we start.",
    w3_t: "Exercises you can do at home", w3_d: "We send simple exercise videos on WhatsApp so recovery continues between visits.",
    doc_eyebrow: "Your physiotherapist (sample profile)",
    doc_name: "Dr. R. Kavitha, MPT (Ortho)",
    doc_bio: "12 years of experience in orthopaedic and sports rehabilitation. Believes in explaining the problem in simple Tamil so patients can take part in their own recovery.",
    doc_c1: "12+ years", doc_c2: "Registered physiotherapist", doc_c3: "Tamil, English, Malayalam",
    time_h: "Clinic timings", th_day: "Day", th_time: "Time",
    mon_sat: "Monday – Saturday", sun: "Sunday", closed: "Closed",
    time_note: "Home visits by appointment. Please book ahead.",
    rev_h: "What patients say", rev_flag: "Sample testimonials – not real patients", tag_sample: "Sample",
    r1_q: "My back pain of two years eased in six sessions. She explained every exercise clearly.", r1_n: "Sample patient, 42",
    r2_q: "After my knee surgery I could walk with a stick in three weeks. Home visits helped a lot.", r2_n: "Sample patient, 67",
    r3_q: "Good treatment for my football ankle injury. I was back on the ground in a month.", r3_n: "Sample patient, 24",
    form_h: "Book an appointment", form_sub: "Fill this in and we will continue on WhatsApp. No payment needed to book.",
    f_name: "Your name", f_phone: "Mobile number", f_prob: "What is the problem?", f_day: "Preferred day", f_slot: "Preferred time",
    f_submit: "Send on WhatsApp",
    f_fine: "This opens WhatsApp with your details filled in. Nothing is sent until you press Send there.",
    err_name: "Please enter your name.", err_phone: "Enter a valid 10-digit mobile number (starting with 6, 7, 8 or 9).",
    loc_h: "Find us", loc_note: "Sample address. Parking available. Ten minutes from the railway station.",
    map_title: "Map of Tirunelveli Junction area",
    faq_h: "Common questions",
    q1: "Do I need a doctor's referral?", a1: "No. You can walk in directly. If you already have scans or a prescription, please bring them.",
    q2: "How many sessions will I need?", a2: "It depends on the problem. After the first assessment we tell you the likely number of sessions. Many back and neck problems improve in 5 to 8 sessions.",
    q3: "Do you do home visits?", a3: "Yes, within the city limits, by appointment. Message us on WhatsApp with your area and the problem.",
    q4: "Is the treatment painful?", a4: "We work within your comfort. Some exercises may feel tough, but we never push you into sharp pain. Tell us anytime to slow down.",
    foot_note: "This is a sample website made as a demo for clinics. The clinic, doctor, reviews, address and phone number are fictional.",
    foot_by: "Sample website by Joeal", foot_want: "Want one like this for your clinic? Message on WhatsApp.",
    fab_label: "Book on WhatsApp", bar_book: "Book appointment",
    meta_title: "Arogya Physio Care (Sample) – Physiotherapy Clinic, Tirunelveli",
    meta_desc: "Sample website: physiotherapy for back pain, sports injury, post-surgery and stroke rehab, with home visits. Book on WhatsApp. Made by Joeal for clinics in Tamil Nadu.",
    problems: ["Back / neck pain", "Knee / shoulder / joint pain", "Sports injury", "After surgery or fracture", "Stroke / neuro problem", "Postnatal care", "Home visit for an elder", "Not sure – need advice"],
    days: ["Any day", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    slots: ["Any time", "Morning (8 AM – 1 PM)", "Evening (4 PM – 8 PM)"],
    wa_hello: "Hello, I would like to book a physiotherapy appointment.",
    wa_name: "Name", wa_phone: "Phone", wa_prob: "Problem", wa_when: "Preferred", wa_src: "Sent from the website enquiry form",
    wa_plain: "Hello, I would like to book a physiotherapy appointment.",
  },
  ta: {
    skip: "முக்கிய பகுதிக்குச் செல்ல",
    ribbon: "ஜோயல் உருவாக்கிய மாதிரி இணையதளம் – உண்மையான கிளினிக் அல்ல",
    nav_services: "சேவைகள்", nav_why: "ஏன் நாங்கள்", nav_doctor: "மருத்துவர்", nav_visit: "முகவரி", nav_faq: "கேள்விகள்",
    hero_eyebrow: "பிசியோதெரபி கிளினிக் · திருநெல்வேலி",
    hero_title: "வலி இல்லாமல் நடமாடுங்கள். இயல்பு வாழ்க்கைக்குத் திரும்புங்கள்.",
    hero_lead: "முதுகுவலி, காயம், அறுவை சிகிச்சை அல்லது பக்கவாதத்துக்குப் பிறகான மீட்பு – எல்லாவற்றுக்கும் தனிப்பட்ட கவனத்துடன் பிசியோதெரபி. கிளினிக்கிலோ உங்கள் வீட்டிலோ.",
    hero_alt: "குணமடைவின் அடையாளமாக இலையுடன் கூடிய ஆரோக்கியமான முதுகெலும்பின் படம்",
    btn_wa: "WhatsApp-ல் புக் செய்யுங்கள்", btn_call: "அழையுங்கள்",
    trust1: "30 நிமிடத்துக்குள் பதில்", trust2: "வீட்டுக்கே வந்து சிகிச்சை", trust3: "தமிழ் & ஆங்கிலம்",
    services_h: "எங்கள் சேவைகள்", services_sub: "உங்கள் பிரச்சனைக்கு ஏற்ற தனிப்பட்ட சிகிச்சைத் திட்டம்.",
    s1_t: "முதுகு & கழுத்து வலி", s1_d: "அலுவலக வேலையால் வரும் வலி, டிஸ்க் பிரச்சனை, சையாட்டிகா, கழுத்துப் பிடிப்பு, தோள்பட்டை இறுக்கம்.",
    s2_t: "விளையாட்டுக் காயங்கள்", s2_d: "சுளுக்கு, தசை/தசைநார் கிழிதல், டென்னிஸ் எல்போ. பாதுகாப்பாக மீண்டும் விளையாடத் தயார்படுத்துவோம்.",
    s3_t: "அறுவை சிகிச்சைக்குப் பின் மறுவாழ்வு", s3_d: "மூட்டு/இடுப்பு மாற்று அறுவை, எலும்பு முறிவு, முதுகுத்தண்டு அறுவைக்குப் பிறகு படிப்படியான பயிற்சி.",
    s4_t: "பக்கவாதம் & நரம்பியல் மறுவாழ்வு", s4_d: "பக்கவாதம், பாரிசவாயு, பார்க்கின்சன், தள்ளாட்டம். குடும்பத்தினருக்கும் வழிகாட்டுவோம்.",
    s5_t: "பிரசவத்துக்குப் பின் பராமரிப்பு", s5_d: "பிரசவத்துக்குப் பிறகான முதுகுவலி, வயிறு மற்றும் இடுப்புத் தசைகளுக்கான மென்மையான பயிற்சிகள்.",
    s6_t: "வீட்டுக்கு வந்து சிகிச்சை", s6_d: "வயதானவர்கள், படுக்கையில் இருப்பவர்களுக்கு நகருக்குள் வீட்டிலேயே சிகிச்சை.",
    why_h: "நோயாளிகள் எங்களைத் தேர்ந்தெடுப்பது ஏன்?",
    w1_t: "ஒவ்வொருவருக்கும் தனிக் கவனம்", w1_d: "ஒவ்வொரு செஷனையும் உங்கள் பிசியோதெரபிஸ்ட்டே பார்ப்பார், உதவியாளர் அல்ல. 45 நிமிடம் முழு கவனம்.",
    w2_t: "தெளிவான திட்டம், நேர்மையான ஆலோசனை", w2_d: "சிகிச்சை தொடங்கும் முன்பே பிரச்சனை என்ன, எத்தனை செஷன் ஆகும், செலவு எவ்வளவு என்று சொல்லிவிடுவோம்.",
    w3_t: "வீட்டிலேயே செய்யக்கூடிய பயிற்சிகள்", w3_d: "எளிய பயிற்சி வீடியோக்களை WhatsApp-ல் அனுப்புவோம். அதனால் செஷன்களுக்கு இடையிலும் குணமடைதல் தொடரும்.",
    doc_eyebrow: "உங்கள் பிசியோதெரபிஸ்ட் (மாதிரி விவரம்)",
    doc_name: "டாக்டர் ர. கவிதா, MPT (Ortho)",
    doc_bio: "எலும்பியல் மற்றும் விளையாட்டு மறுவாழ்வில் 12 ஆண்டு அனுபவம். பிரச்சனையை எளிய தமிழில் விளக்கினால்தான் நோயாளியும் குணமடைவதில் பங்கெடுக்க முடியும் என்பது இவரது நம்பிக்கை.",
    doc_c1: "12+ ஆண்டு அனுபவம்", doc_c2: "பதிவு பெற்ற பிசியோதெரபிஸ்ட்", doc_c3: "தமிழ், ஆங்கிலம், மலையாளம்",
    time_h: "கிளினிக் நேரம்", th_day: "நாள்", th_time: "நேரம்",
    mon_sat: "திங்கள் – சனி", sun: "ஞாயிறு", closed: "விடுமுறை",
    time_note: "வீட்டுச் சிகிச்சை முன்பதிவின் பேரில் மட்டும். முன்கூட்டியே சொல்லிவிடுங்கள்.",
    rev_h: "நோயாளிகள் சொல்வது", rev_flag: "மாதிரி கருத்துகள் – உண்மையான நோயாளிகள் அல்ல", tag_sample: "மாதிரி",
    r1_q: "இரண்டு வருஷமா இருந்த முதுகுவலி ஆறு செஷனிலேயே குறைஞ்சுடுச்சு. ஒவ்வொரு பயிற்சியையும் தெளிவா சொல்லிக் கொடுத்தாங்க.", r1_n: "மாதிரி நோயாளி, 42",
    r2_q: "மூட்டு அறுவைக்குப் பிறகு மூணு வாரத்துல கம்பு ஊன்றி நடக்க முடிஞ்சுது. வீட்டுக்கே வந்தது ரொம்ப உதவியா இருந்தது.", r2_n: "மாதிரி நோயாளி, 67",
    r3_q: "ஃபுட்பால் விளையாடும்போது கணுக்கால் காயம். நல்ல சிகிச்சை, ஒரே மாசத்துல மைதானத்துக்குத் திரும்பிட்டேன்.", r3_n: "மாதிரி நோயாளி, 24",
    form_h: "அப்பாயின்ட்மென்ட் புக் செய்யுங்கள்", form_sub: "விவரங்களை நிரப்புங்கள், மீதியை WhatsApp-ல் பேசிக்கொள்வோம். புக் செய்ய பணம் எதுவும் கட்ட வேண்டாம்.",
    f_name: "உங்கள் பெயர்", f_phone: "மொபைல் எண்", f_prob: "என்ன பிரச்சனை?", f_day: "விருப்பமான நாள்", f_slot: "விருப்பமான நேரம்",
    f_submit: "WhatsApp-ல் அனுப்புங்கள்",
    f_fine: "இது உங்கள் விவரங்களுடன் WhatsApp-ஐத் திறக்கும். அங்கே Send அழுத்தும் வரை எதுவும் அனுப்பப்படாது.",
    err_name: "உங்கள் பெயரை உள்ளிடுங்கள்.", err_phone: "சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடுங்கள் (6, 7, 8 அல்லது 9-ல் தொடங்க வேண்டும்).",
    loc_h: "எங்களைக் கண்டுபிடிக்க", loc_note: "மாதிரி முகவரி. வாகனம் நிறுத்த இடம் உண்டு. ரயில் நிலையத்திலிருந்து பத்து நிமிடம்.",
    map_title: "திருநெல்வேலி ஜங்ஷன் பகுதியின் வரைபடம்",
    faq_h: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    q1: "டாக்டரின் பரிந்துரைக் கடிதம் வேண்டுமா?", a1: "தேவையில்லை, நேரடியாகவே வரலாம். ஸ்கேன் அல்லது மருந்துச் சீட்டு இருந்தால் எடுத்து வாருங்கள்.",
    q2: "எத்தனை செஷன் தேவைப்படும்?", a2: "பிரச்சனையைப் பொறுத்தது. முதல் பரிசோதனைக்குப் பிறகு எத்தனை செஷன் ஆகும் என்று சொல்வோம். முதுகு, கழுத்து வலி பலருக்கு 5 முதல் 8 செஷனில் சரியாகிவிடும்.",
    q3: "வீட்டுக்கு வந்து சிகிச்சை தருவீர்களா?", a3: "ஆம், நகருக்குள் முன்பதிவின் பேரில் வருவோம். உங்கள் ஏரியா, பிரச்சனையை WhatsApp-ல் சொல்லுங்கள்.",
    q4: "சிகிச்சை வலிக்குமா?", a4: "உங்களுக்குத் தாங்கக்கூடிய அளவிலேயே செய்வோம். சில பயிற்சிகள் கொஞ்சம் கடினமாக இருக்கலாம், ஆனால் கடுமையான வலிக்கு ஒருபோதும் கொண்டு செல்ல மாட்டோம். வேண்டாம் என்றால் எப்போது வேண்டுமானாலும் சொல்லுங்கள்.",
    foot_note: "இது கிளினிக்குகளுக்காகச் செய்யப்பட்ட மாதிரி இணையதளம். இதிலுள்ள கிளினிக், மருத்துவர், கருத்துகள், முகவரி, தொலைபேசி எண் அனைத்தும் கற்பனையே.",
    foot_by: "ஜோயல் உருவாக்கிய மாதிரி இணையதளம்", foot_want: "உங்கள் கிளினிக்குக்கும் இதுபோல் வேண்டுமா? WhatsApp-ல் தொடர்பு கொள்ளுங்கள்.",
    fab_label: "WhatsApp-ல் புக் செய்யுங்கள்", bar_book: "அப்பாயின்ட்மென்ட்",
    meta_title: "ஆரோக்யா பிசியோ கேர் (மாதிரி) – பிசியோதெரபி கிளினிக், திருநெல்வேலி",
    meta_desc: "மாதிரி இணையதளம்: முதுகுவலி, விளையாட்டுக் காயம், அறுவை சிகிச்சைக்குப் பின் மற்றும் பக்கவாத மறுவாழ்வு, வீட்டுச் சிகிச்சை. WhatsApp-ல் புக் செய்யுங்கள்.",
    problems: ["முதுகு / கழுத்து வலி", "மூட்டு / தோள்பட்டை வலி", "விளையாட்டுக் காயம்", "அறுவை சிகிச்சை / எலும்பு முறிவுக்குப் பின்", "பக்கவாதம் / நரம்பு பிரச்சனை", "பிரசவத்துக்குப் பின் பராமரிப்பு", "வயதானவருக்கு வீட்டுச் சிகிச்சை", "தெரியவில்லை – ஆலோசனை வேண்டும்"],
    days: ["ஏதேனும் ஒரு நாள்", "திங்கள்", "செவ்வாய்", "புதன்", "வியாழன்", "வெள்ளி", "சனி"],
    slots: ["எந்த நேரமும்", "காலை (8 – 1 மணி)", "மாலை (4 – 8 மணி)"],
    wa_hello: "வணக்கம், பிசியோதெரபி அப்பாயின்ட்மென்ட் புக் செய்ய வேண்டும்.",
    wa_name: "பெயர்", wa_phone: "மொபைல்", wa_prob: "பிரச்சனை", wa_when: "விருப்பமான நேரம்", wa_src: "இணையதள விசாரணைப் படிவத்திலிருந்து அனுப்பப்பட்டது",
    wa_plain: "வணக்கம், பிசியோதெரபி அப்பாயின்ட்மென்ட் புக் செய்ய வேண்டும்.",
  },
};

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const digits = (s) => s.replace(/\D/g, "");
const waNumber = () => digits(CLINIC.phone); // wa.me needs digits only, with country code
let lang = DEFAULT_LANG;

function waLink(text) {
  return "https://wa.me/" + waNumber() + "?text=" + encodeURIComponent(text);
}

/* ---------- language ---------- */
function setLang(l, persist) {
  if (!I18N[l]) l = DEFAULT_LANG;
  lang = l;
  const t = I18N[l];
  document.documentElement.lang = l;
  if (persist) { try { localStorage.setItem(STORE_KEY, l); } catch (e) {} }

  $$("[data-i18n]").forEach((el) => { if (t[el.dataset.i18n] != null) el.textContent = t[el.dataset.i18n]; });
  $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t[el.dataset.i18nAria]); });
  $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
  document.title = t.meta_title;
  $('meta[name="description"]').content = t.meta_desc;
  $('meta[property="og:title"]').content = t.meta_title;
  $('meta[property="og:description"]').content = t.meta_desc;
  $("#map").title = t.map_title;
  $("#addr").textContent = CLINIC.address[l];

  fillSelect($("#f-prob"), t.problems, t.problems.length - 1);
  fillSelect($("#f-day"), t.days, 0);
  fillSelect($("#f-slot"), t.slots, 0);
  renderTimes();
  clearErrors();
}

// rebuild a <select> in the new language, keeping the user's current choice
function fillSelect(sel, items, defIdx) {
  const idx = sel.options.length ? sel.selectedIndex : defIdx;
  sel.innerHTML = "";
  items.forEach((label, i) => sel.add(new Option(label, String(i))));
  sel.selectedIndex = idx;
  renderPicker(sel);
}

function renderTimes() {
  const t = I18N[lang];
  $("#timesBody").innerHTML = "";
  CLINIC.timings.forEach((row) => {
    const tr = document.createElement("tr");
    if (row.closed) tr.className = "closed";
    const th = document.createElement("th"); th.scope = "row"; th.textContent = t[row.day] || row.day;
    th.style.textAlign = "left"; th.style.fontWeight = "600";
    const td = document.createElement("td");
    td.textContent = row.closed ? t.closed : row.hours[lang];
    tr.append(th, td);
    $("#timesBody").append(tr);
  });
}

/* ---------- static bits from CLINIC ---------- */
function applyClinic() {
  const tel = "tel:+" + waNumber();
  $$("[data-tel]").forEach((a) => (a.href = tel));
  $$("[data-clinic]").forEach((el) => { if (CLINIC[el.dataset.clinic]) el.textContent = CLINIC[el.dataset.clinic]; });
  $$("[data-clinic='phoneDisplay']").forEach((el) => (el.textContent = CLINIC.phone));
  $("#map").src = CLINIC.mapUrl;
  $("#yr").textContent = new Date().getFullYear();
  $$("[data-wa]").forEach((a) => {
    a.href = waLink(I18N[lang].wa_plain);
    a.target = "_blank"; a.rel = "noopener";
  });
  try { // keep JSON-LD in step with the config
    const el = $("#jsonld"), j = JSON.parse(el.textContent);
    j.name = CLINIC.name; j.telephone = CLINIC.phone; j.url = CLINIC.siteUrl;
    j.address.streetAddress = CLINIC.address.en;
    el.textContent = JSON.stringify(j, null, 2);
  } catch (e) {}
}

/* ---------- form ---------- */
function normPhone(v) {
  let d = digits(v);
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
}
function showErr(input, id, msg) {
  const p = $("#" + id);
  p.textContent = msg; p.hidden = false;
  input.setAttribute("aria-invalid", "true");
  input.setAttribute("aria-describedby", id);
}
function clearErrors() {
  $$(".err").forEach((p) => { p.hidden = true; p.textContent = ""; });
  $$("[aria-invalid]").forEach((i) => i.removeAttribute("aria-invalid"));
}

function onSubmit(e) {
  e.preventDefault();
  const t = I18N[lang];
  clearErrors();
  const name = $("#f-name").value.trim();
  const phone = normPhone($("#f-phone").value);
  let bad = null;
  if (!name) { showErr($("#f-name"), "e-name", t.err_name); bad = bad || $("#f-name"); }
  if (!/^[6-9]\d{9}$/.test(phone)) { showErr($("#f-phone"), "e-phone", t.err_phone); bad = bad || $("#f-phone"); }
  if (bad) { bad.focus(); return; }

  const day = t.days[$("#f-day").selectedIndex], slot = t.slots[$("#f-slot").selectedIndex];
  const msg = [
    t.wa_hello, "",
    "*" + t.wa_name + ":* " + name,
    "*" + t.wa_phone + ":* +91 " + phone.slice(0, 5) + " " + phone.slice(5),
    "*" + t.wa_prob + ":* " + t.problems[$("#f-prob").selectedIndex],
    "*" + t.wa_when + ":* " + day + ", " + slot, "",
    "_" + t.wa_src + "_",
  ].join("\n");
  window.open(waLink(msg), "_blank", "noopener");
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  let saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
  $("#enq").addEventListener("submit", onSubmit);
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => { setLang(b.dataset.lang, true); applyWa(); }));
  setLang(saved && I18N[saved] ? saved : DEFAULT_LANG, false);
  applyClinic();
});
function applyWa() { $$("[data-wa]").forEach((a) => (a.href = waLink(I18N[lang].wa_plain))); }

// ---- Modern pickers: chips / day strip / time cards replace the native <select>s.
// The hidden <select> stays the source of truth, so the WhatsApp message code is unchanged.
const PICK_ICONS = {
  any: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  tick: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

function pickKind(sel) { return sel.id === "f-day" ? "day" : sel.id === "f-slot" ? "slot" : "chip"; }

function renderPicker(sel) {
  const kind = pickKind(sel);
  let g = sel.nextElementSibling;
  if (!g || !g.classList.contains("pick")) {
    g = document.createElement("div");
    g.className = "pick pick-" + kind;
    g.setAttribute("role", "radiogroup");
    sel.after(g);
    sel.classList.add("pick-native");
    sel.tabIndex = -1;
    sel.setAttribute("aria-hidden", "true");
    const lab = document.querySelector('label[for="' + sel.id + '"]');
    if (lab) {
      if (!lab.id) lab.id = sel.id + "-lbl";
      g.setAttribute("aria-labelledby", lab.id);
      lab.addEventListener("click", (e) => { e.preventDefault(); const on = g.querySelector('[aria-checked="true"]'); if (on) on.focus(); });
    }
    g.addEventListener("keydown", (e) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      const n = sel.options.length;
      choose(sel, (sel.selectedIndex + keys[e.key] + n) % n, true);
    });
  }
  g.innerHTML = "";
  Array.from(sel.options).forEach((o, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "radio");
    const m = o.text.match(/^(.*?)\s*\((.*)\)\s*$/);
    if (kind === "slot") {
      const icon = i === 0 ? PICK_ICONS.any : i === 1 ? PICK_ICONS.sun : PICK_ICONS.moon;
      b.innerHTML = icon + '<span class="pk-main"></span><span class="pk-sub"></span>';
      b.querySelector(".pk-main").textContent = m ? m[1] : o.text;
      b.querySelector(".pk-sub").textContent = m ? m[2] : "";
    } else {
      b.innerHTML = PICK_ICONS.tick + "<span></span>";
      b.querySelector("span").textContent = o.text;
    }
    b.addEventListener("click", () => choose(sel, i, false));
    g.appendChild(b);
  });
  syncPicker(sel);
}

function choose(sel, i, focus) {
  sel.selectedIndex = i;
  sel.dispatchEvent(new Event("change", { bubbles: true }));
  syncPicker(sel);
  const b = sel.nextElementSibling.children[i];
  if (focus) b.focus();
  if (pickKind(sel) === "day") b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
}

function syncPicker(sel) {
  Array.from(sel.nextElementSibling.children).forEach((b, i) => {
    const on = i === sel.selectedIndex;
    b.setAttribute("aria-checked", String(on));
    b.tabIndex = on ? 0 : -1;
  });
}
