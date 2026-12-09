const STORAGE_KEYS = {
  users: "schemematch_users_v4",
  session: "schemematch_session_v4",
  profile: "schemematch_profile_v4",
  saved: "schemematch_saved_v4",
  docs: "schemematch_docs_v4",
  lang: "schemematch_lang_v4"
};

const T = {
  en: {
    langToggle: "தமிழ்",
    logout: "Sign out",
    authHeading: "Find government schemes made for you",
    authSub: "Choose your language and sign in to check eligible schemes and official apply links.",
    modeSignIn: "Sign in",
    modeRegister: "Create account",
    lblAuthName: "Your Name",
    phAuthName: "e.g., Kavya",
    lblAuthId: "Mobile Number or Email",
    phAuthId: "e.g., 9876543210 or name@email.com",
    lblAuthPass: "Password",
    phAuthPass: "At least 4 characters",
    btnSignIn: "Continue",
    btnRegister: "Create account & continue",
    orText: "or",
    btnGuest: "Continue as Guest",
    errFill: "Please enter valid details (password must be at least 4 characters).",
    errLogin: "No matching account found. Switch to 'Create account' or continue as Guest.",
    toastWelcome: "Welcome,",
    toastGuest: "Continuing as Guest",
    detailsHeading: "Tell us a few details",
    detailsSub: "We will show only the schemes and scholarships you qualify for.",
    btnReset: "Reset",
    btnFind: "Show Eligible Schemes",
    resultsTitle: "Eligible Schemes for You",
    allResultsTitle: "All Government Schemes",
    btnEdit: "Edit details",
    btnCopy: "Copy list",
    btnShowAll: "Show All",
    btnEligibleOnly: "Eligible Only",
    eligibleBanner: "✓ ELIGIBLE FOR YOU",
    otherBanner: "OTHER SCHEME (NOT MATCHING YOUR PROFILE)",
    eligibleCountPrefix: "You are eligible for",
    eligibleCountSuffix: "schemes",
    allCountPrefix: "Showing",
    allCountSuffix: "schemes",
    docsLabel: "Required documents",
    readySuffix: "ready",
    applyText: "Apply on Official Portal ↗",
    saveBtn: "Save",
    savedBtn: "Saved ✓",
    emptyMsg: "No schemes found for this filter. Try another category or edit your details.",
    toastCopied: "Copied schemes list!",
    toastReset: "Details cleared."
  },
  ta: {
    langToggle: "English",
    logout: "வெளியேறு",
    authHeading: "உங்களுக்கான அரசுத் திட்டங்களைக் கண்டறியுங்கள்",
    authSub: "மொழியைத் தேர்ந்தெடுத்து உள்நுழைந்து தகுதியான திட்டங்கள் மற்றும் விண்ணப்ப இணைப்புகளைப் பாருங்கள்.",
    modeSignIn: "உள்நுழைக",
    modeRegister: "புதிய கணக்கு",
    lblAuthName: "உங்கள் பெயர்",
    phAuthName: "உதா: காவ்யா",
    lblAuthId: "கைபேசி எண் அல்லது மின்னஞ்சல்",
    phAuthId: "உதா: 9876543210 அல்லது name@email.com",
    lblAuthPass: "கடவுச்சொல்",
    phAuthPass: "குறைந்தது 4 எழுத்துகள்",
    btnSignIn: "தொடரவும்",
    btnRegister: "கணக்கு உருவாக்கித் தொடரவும்",
    orText: "அல்லது",
    btnGuest: "விருந்தினராகத் தொடரவும்",
    errFill: "சரியான விவரங்களை உள்ளிடவும் (கடவுச்சொல் குறைந்தது 4 எழுத்துகள் இருக்க வேண்டும்).",
    errLogin: "கணக்கு கிடைக்கவில்லை. 'புதிய கணக்கு' அல்லது விருந்தினராகத் தொடரவும்.",
    toastWelcome: "வணக்கம்,",
    toastGuest: "விருந்தினராகத் தொடர்கிறீர்கள்",
    detailsHeading: "உங்கள் விவரங்களை உள்ளிடவும்",
    detailsSub: "உங்களுக்குத் தகுதியான திட்டங்கள் மற்றும் கல்வி உதவித்தொகைகளை மட்டும் காண்பிப்போம்.",
    btnReset: "மீட்டமை",
    btnFind: "தகுதியான திட்டங்களைக் காண்க",
    resultsTitle: "உங்களுக்குத் தகுதியான திட்டங்கள்",
    allResultsTitle: "அனைத்து அரசுத் திட்டங்களும்",
    btnEdit: "விவரங்களை மாற்று",
    btnCopy: "பட்டியலை நகலெடு",
    btnShowAll: "அனைத்தையும் காட்டு",
    btnEligibleOnly: "தகுதியானவை மட்டும்",
    eligibleBanner: "✓ உங்களுக்குத் தகுதியான திட்டம்",
    otherBanner: "மற்ற திட்டம் (உங்கள் விவரங்களுக்குப் பொருந்தவில்லை)",
    eligibleCountPrefix: "உங்களுக்குத் தகுதியான திட்டங்கள்:",
    eligibleCountSuffix: "",
    allCountPrefix: "காட்டப்படும் திட்டங்கள்:",
    allCountSuffix: "",
    docsLabel: "தேவையான ஆவணங்கள்",
    readySuffix: "தயார்",
    applyText: "அதிகாரப்பூர்வ தளத்தில் விண்ணப்பிக்க ↗",
    saveBtn: "சேமி",
    savedBtn: "சேமிக்கப்பட்டது ✓",
    emptyMsg: "இந்தப் பிரிவில் திட்டங்கள் இல்லை. வேறு பிரிவைத் தேர்ந்தெடுக்கவும் அல்லது விவரங்களை மாற்றவும்.",
    toastCopied: "திட்டங்களின் பட்டியல் நகலெடுக்கப்பட்டது!",
    toastReset: "விவரங்கள் மீட்டமைக்கப்பட்டன."
  }
};

const state = {
  lang: localStorage.getItem(STORAGE_KEYS.lang) || "en",
  authMode: "signin",
  session: JSON.parse(localStorage.getItem(STORAGE_KEYS.session) || "null"),
  users: JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || "[]"),
  showAllMode: false,
  activeTab: "all",
  search: "",
  savedIds: JSON.parse(localStorage.getItem(STORAGE_KEYS.saved) || "[]"),
  checkedDocs: JSON.parse(localStorage.getItem(STORAGE_KEYS.docs) || "{}")
};

const el = (id) => document.getElementById(id);

const ui = {
  userChip: el("userChip"),
  langNavBtn: el("langNavBtn"),
  logoutBtn: el("logoutBtn"),
  screenAuth: el("screenAuth"),
  screenDetails: el("screenDetails"),
  screenResults: el("screenResults"),
  authHeading: el("authHeading"),
  authSub: el("authSub"),
  langEnBtn: el("langEnBtn"),
  langTaBtn: el("langTaBtn"),
  modeSignIn: el("modeSignIn"),
  modeRegister: el("modeRegister"),
  authForm: el("authForm"),
  nameGroup: el("nameGroup"),
  lblAuthName: el("lblAuthName"),
  authName: el("authName"),
  lblAuthId: el("lblAuthId"),
  authId: el("authId"),
  lblAuthPass: el("lblAuthPass"),
  authPass: el("authPass"),
  authError: el("authError"),
  authSubmitBtn: el("authSubmitBtn"),
  orText: el("orText"),
  guestBtn: el("guestBtn"),
  detailsHeading: el("detailsHeading"),
  detailsSub: el("detailsSub"),
  detailsForm: el("detailsForm"),
  lblName: el("lblName"),
  profileName: el("profileName"),
  lblAge: el("lblAge"),
  age: el("age"),
  lblGender: el("lblGender"),
  gender: el("gender"),
  lblMarital: el("lblMarital"),
  maritalStatus: el("maritalStatus"),
  lblOccupation: el("lblOccupation"),
  occupation: el("occupation"),
  lblIncome: el("lblIncome"),
  income: el("income"),
  lblCategory: el("lblCategory"),
  category: el("category"),
  lblArea: el("lblArea"),
  area: el("area"),
  clearDetailsBtn: el("clearDetailsBtn"),
  findBtn: el("findBtn"),
  resultsTitle: el("resultsTitle"),
  profileSummaryLine: el("profileSummaryLine"),
  editDetailsBtn: el("editDetailsBtn"),
  copySummaryBtn: el("copySummaryBtn"),
  showAllToggleBtn: el("showAllToggleBtn"),
  categoryTabs: el("categoryTabs"),
  tabAll: el("tabAll"),
  tabStudent: el("tabStudent"),
  tabWomen: el("tabWomen"),
  tabFarmer: el("tabFarmer"),
  tabEmployee: el("tabEmployee"),
  tabSenior: el("tabSenior"),
  tabSaved: el("tabSaved"),
  searchInput: el("searchInput"),
  resultsCount: el("resultsCount"),
  schemesList: el("schemesList"),
  toast: el("toast")
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toast(msg) {
  ui.toast.textContent = msg;
  ui.toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => ui.toast.classList.remove("show"), 2200);
}

function goScreen(name) {
  ui.screenAuth.classList.add("hidden");
  ui.screenDetails.classList.add("hidden");
  ui.screenResults.classList.add("hidden");

  if (name === "auth") {
    ui.screenAuth.classList.remove("hidden");
    ui.logoutBtn.classList.add("hidden");
    ui.userChip.classList.add("hidden");
  } else {
    ui.logoutBtn.classList.remove("hidden");
    if (state.session) {
      ui.userChip.textContent = state.session.name || state.session.id || "Guest";
      ui.userChip.classList.remove("hidden");
    }
    if (name === "details") {
      ui.screenDetails.classList.remove("hidden");
    } else if (name === "results") {
      ui.screenResults.classList.remove("hidden");
      renderResults();
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getProfile() {
  return {
    name: ui.profileName.value.trim(),
    age: Math.max(1, Number(ui.age.value) || 21),
    gender: ui.gender.value,
    maritalStatus: ui.maritalStatus.value,
    occupation: ui.occupation.value,
    income: Number(ui.income.value),
    category: ui.category.value,
    area: ui.area.value
  };
}

function loadProfile() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.profile) || "null");
  if (!saved) return;
  ui.profileName.value = saved.name || "";
  ui.age.value = saved.age || "";
  ui.gender.value = saved.gender || "female";
  ui.maritalStatus.value = saved.maritalStatus || "unmarried";
  ui.occupation.value = saved.occupation || "student";
  ui.income.value = String(saved.income || "250000");
  ui.category.value = saved.category || "general";
  ui.area.value = saved.area || "rural";
}

function syncOptions(selectEl, mapObj) {
  Array.from(selectEl.options).forEach((opt) => {
    if (mapObj[opt.value]) opt.textContent = mapObj[opt.value];
  });
}

function applyLanguage() {
  const t = T[state.lang];
  const base = UI_TEXT[state.lang];
  document.documentElement.lang = state.lang;

  ui.langEnBtn.classList.toggle("active", state.lang === "en");
  ui.langTaBtn.classList.toggle("active", state.lang === "ta");
  ui.langNavBtn.textContent = t.langToggle;
  ui.logoutBtn.textContent = t.logout;

  ui.authHeading.textContent = t.authHeading;
  ui.authSub.textContent = t.authSub;
  ui.modeSignIn.textContent = t.modeSignIn;
  ui.modeRegister.textContent = t.modeRegister;
  ui.lblAuthName.textContent = t.lblAuthName;
  ui.authName.placeholder = t.phAuthName;
  ui.lblAuthId.textContent = t.lblAuthId;
  ui.authId.placeholder = t.phAuthId;
  ui.lblAuthPass.textContent = t.lblAuthPass;
  ui.authPass.placeholder = t.phAuthPass;
  ui.authSubmitBtn.textContent = state.authMode === "register" ? t.btnRegister : t.btnSignIn;
  ui.orText.textContent = t.orText;
  ui.guestBtn.textContent = t.btnGuest;

  ui.detailsHeading.textContent = t.detailsHeading;
  ui.detailsSub.textContent = t.detailsSub;
  ui.clearDetailsBtn.textContent = t.btnReset;
  ui.findBtn.textContent = t.btnFind;

  ui.lblName.textContent = base.lblName;
  ui.profileName.placeholder = base.namePlaceholder;
  ui.lblAge.textContent = base.lblAge;
  ui.lblGender.textContent = base.lblGender;
  ui.lblMarital.textContent = base.lblMarital;
  ui.lblOccupation.textContent = base.lblOccupation;
  ui.lblIncome.textContent = base.lblIncome;
  ui.lblCategory.textContent = base.lblCategory;
  ui.lblArea.textContent = base.lblArea;

  syncOptions(ui.gender, base.genders);
  syncOptions(ui.maritalStatus, base.maritals);
  syncOptions(ui.occupation, base.occupations);
  syncOptions(ui.income, base.incomes);
  syncOptions(ui.category, base.categories);
  syncOptions(ui.area, base.areas);

  ui.resultsTitle.textContent = state.showAllMode ? t.allResultsTitle : t.resultsTitle;
  ui.showAllToggleBtn.textContent = state.showAllMode ? t.btnEligibleOnly : t.btnShowAll;
  ui.editDetailsBtn.textContent = t.btnEdit;
  ui.copySummaryBtn.textContent = t.btnCopy;

  ui.tabAll.textContent = base.tabAll;
  ui.tabStudent.textContent = base.tabStudent;
  ui.tabWomen.textContent = base.tabWomen;
  ui.tabFarmer.textContent = base.tabFarmer;
  ui.tabEmployee.textContent = base.tabEmployee;
  ui.tabSenior.textContent = base.tabSenior;
  ui.tabSaved.textContent = `${base.tabSaved} (${state.savedIds.length})`;
  ui.searchInput.placeholder = base.searchPlaceholder;
}

function setLang(newLang) {
  state.lang = newLang;
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
  applyLanguage();
  if (!ui.screenResults.classList.contains("hidden")) {
    renderResults();
  }
}

function checkEligibility(scheme, p) {
  const r = scheme.rules;
  const base = UI_TEXT[state.lang];
  const reasons = [];

  if (r.minAge && p.age < r.minAge) return null;
  if (r.maxAge && p.age > r.maxAge) return null;
  if (r.minAge || r.maxAge) reasons.push(`${base.lblAge}: ${p.age}`);

  if (r.genders && !r.genders.includes(p.gender)) return null;
  if (r.genders) reasons.push(base.genders[p.gender]);

  if (r.maritals && !r.maritals.includes(p.maritalStatus)) return null;
  if (r.maritals) reasons.push(base.maritals[p.maritalStatus]);

  if (r.occupations && !r.occupations.includes(p.occupation)) return null;
  if (r.occupations) reasons.push(base.occupations[p.occupation]);

  if (r.maxIncome && p.income > r.maxIncome) return null;
  if (r.maxIncome) reasons.push(base.incomes[String(p.income)]);

  if (r.categories && !r.categories.includes(p.category)) return null;
  if (r.categories) reasons.push(base.categories[p.category]);

  if (r.customCheck && !r.customCheck(p)) return null;

  return reasons;
}

function getDisplaySchemes() {
  const p = getProfile();
  const q = state.search.trim().toLowerCase();

  return SCHEMES_DATA.map((scheme) => {
    const reasons = checkEligibility(scheme, p);
    return {
      scheme,
      eligible: Boolean(reasons),
      reasons: reasons || []
    };
  }).filter(({ scheme, eligible }) => {
    if (!state.showAllMode && !eligible) return false;

    if (state.showAllMode) {
      if (state.activeTab === "saved" && !state.savedIds.includes(scheme.id)) return false;
      if (state.activeTab !== "all" && state.activeTab !== "saved" && scheme.tab !== state.activeTab) {
        return false;
      }
    }

    if (q) {
      const text = [
        scheme.title.en,
        scheme.title.ta,
        scheme.benefit.en,
        scheme.benefit.ta,
        scheme.desc.en,
        scheme.desc.ta,
        scheme.portalName
      ]
        .join(" ")
        .toLowerCase();
      if (!text.includes(q)) return false;
    }

    return true;
  });
}

function renderResults() {
  const t = T[state.lang];
  const base = UI_TEXT[state.lang];
  const p = getProfile();

  ui.categoryTabs.classList.toggle("hidden", !state.showAllMode);
  ui.showAllToggleBtn.classList.toggle("active-mode", state.showAllMode);
  ui.resultsTitle.textContent = state.showAllMode ? t.allResultsTitle : t.resultsTitle;
  ui.showAllToggleBtn.textContent = state.showAllMode ? t.btnEligibleOnly : t.btnShowAll;

  const prefix = p.name ? `${p.name} • ` : "";
  ui.profileSummaryLine.textContent = `${prefix}${p.age} • ${base.genders[p.gender]} • ${base.maritals[p.maritalStatus]} • ${base.occupations[p.occupation]} • ${base.incomes[String(p.income)]} • ${base.categories[p.category]} • ${base.areas[p.area]}`;

  ui.tabSaved.textContent = `${base.tabSaved} (${state.savedIds.length})`;

  const items = getDisplaySchemes();
  ui.resultsCount.textContent = state.showAllMode
    ? `${t.allCountPrefix} ${items.length} ${t.allCountSuffix}`.trim()
    : `${t.eligibleCountPrefix} ${items.length} ${t.eligibleCountSuffix}`.trim();

  if (items.length === 0) {
    ui.schemesList.innerHTML = `<div class="empty-box">${esc(t.emptyMsg)}</div>`;
    return;
  }

  ui.schemesList.innerHTML = items
    .map(({ scheme, eligible, reasons }) => {
      const isSaved = state.savedIds.includes(scheme.id);
      const docs = scheme.docs[state.lang];
      const doneList = state.checkedDocs[scheme.id] || [];
      const doneCount = docs.filter((_, i) => doneList.includes(i)).length;

      const docsHtml = docs
        .map((d, i) => {
          const checked = doneList.includes(i);
          return `
            <label class="doc-check ${checked ? "done" : ""}">
              <input type="checkbox" data-sid="${esc(scheme.id)}" data-didx="${i}" ${checked ? "checked" : ""} />
              <span>${esc(d)}</span>
            </label>
          `;
        })
        .join("");

      const reasonsHtml = eligible
        ? `<div class="match-reasons">${reasons
            .slice(0, 4)
            .map((r) => `<span class="reason-pill">✓ ${esc(r)}</span>`)
            .join("")}</div>`
        : "";

      return `
        <article class="scheme-item ${eligible ? "is-eligible" : ""}">
          <div class="eligibility-banner ${eligible ? "banner-eligible" : "banner-other"}">
            <span>${esc(eligible ? t.eligibleBanner : t.otherBanner)}</span>
            <div class="banner-right">
              <span class="gov-source">${esc(scheme.gov[state.lang])}</span>
              <button type="button" class="save-btn ${isSaved ? "active" : ""}" data-saveid="${esc(scheme.id)}">
                ${esc(isSaved ? t.savedBtn : t.saveBtn)}
              </button>
            </div>
          </div>

          <h2>${esc(scheme.title[state.lang])}</h2>
          <div class="benefit-line">${esc(scheme.benefit[state.lang])}</div>
          <p>${esc(scheme.desc[state.lang])}</p>
          ${reasonsHtml}

          <div class="doc-section">
            <div class="doc-header">
              <span>${esc(t.docsLabel)}</span>
              <span class="doc-count">${doneCount}/${docs.length} ${esc(t.readySuffix)}</span>
            </div>
            <div class="doc-grid">${docsHtml}</div>
          </div>

          <div class="scheme-footer">
            <span class="portal-url">${esc(scheme.portalName)}</span>
            <a href="${esc(scheme.applyUrl)}" target="_blank" rel="noopener noreferrer" class="btn-solid">
              ${esc(t.applyText)}
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

// Events
ui.langEnBtn.addEventListener("click", () => setLang("en"));
ui.langTaBtn.addEventListener("click", () => setLang("ta"));
ui.langNavBtn.addEventListener("click", () => setLang(state.lang === "en" ? "ta" : "en"));

[ui.modeSignIn, ui.modeRegister].forEach((btn) => {
  btn.addEventListener("click", () => {
    ui.modeSignIn.classList.remove("active");
    ui.modeRegister.classList.remove("active");
    btn.classList.add("active");
    state.authMode = btn.dataset.mode;
    ui.nameGroup.classList.toggle("hidden", state.authMode !== "register");
    ui.authError.classList.add("hidden");
    applyLanguage();
  });
});

ui.authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const t = T[state.lang];
  const idVal = ui.authId.value.trim();
  const passVal = ui.authPass.value.trim();
  const nameVal = ui.authName.value.trim();

  if (!idVal || passVal.length < 4 || (state.authMode === "register" && !nameVal)) {
    ui.authError.textContent = t.errFill;
    ui.authError.classList.remove("hidden");
    return;
  }

  if (state.authMode === "register") {
    const newUser = { name: nameVal, id: idVal, pass: passVal };
    state.users = state.users.filter((u) => u.id !== idVal).concat(newUser);
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(state.users));
    state.session = { name: nameVal, id: idVal };
    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
    ui.authError.classList.add("hidden");
    toast(`${t.toastWelcome} ${nameVal}`);
    goScreen("details");
  } else {
    const user = state.users.find((u) => u.id === idVal && u.pass === passVal);
    if (!user) {
      ui.authError.textContent = t.errLogin;
      ui.authError.classList.remove("hidden");
      return;
    }
    state.session = { name: user.name, id: user.id };
    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
    ui.authError.classList.add("hidden");
    toast(`${t.toastWelcome} ${user.name}`);
    goScreen("details");
  }
});

ui.guestBtn.addEventListener("click", () => {
  state.session = { name: "Guest", id: "guest" };
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
  ui.authError.classList.add("hidden");
  toast(T[state.lang].toastGuest);
  goScreen("details");
});

ui.logoutBtn.addEventListener("click", () => {
  state.session = null;
  localStorage.removeItem(STORAGE_KEYS.session);
  goScreen("auth");
});

ui.detailsForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const p = getProfile();
  if (!p.name && state.session && state.session.name !== "Guest") {
    p.name = state.session.name;
  }
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(p));
  state.showAllMode = false;
  state.activeTab = "all";
  document.querySelectorAll(".pill").forEach((pill) => pill.classList.remove("active"));
  ui.tabAll.classList.add("active");
  goScreen("results");
});

ui.clearDetailsBtn.addEventListener("click", () => {
  ui.detailsForm.reset();
  ui.profileName.value = "";
  ui.age.value = "";
  localStorage.removeItem(STORAGE_KEYS.profile);
  toast(T[state.lang].toastReset);
});

ui.editDetailsBtn.addEventListener("click", () => goScreen("details"));

ui.showAllToggleBtn.addEventListener("click", () => {
  state.showAllMode = !state.showAllMode;
  state.activeTab = "all";
  document.querySelectorAll(".pill").forEach((pill) => pill.classList.remove("active"));
  ui.tabAll.classList.add("active");
  renderResults();
});

ui.categoryTabs.addEventListener("click", (e) => {
  const pill = e.target.closest(".pill");
  if (!pill) return;
  document.querySelectorAll(".pill").forEach((elItem) => elItem.classList.remove("active"));
  pill.classList.add("active");
  state.activeTab = pill.dataset.tab;
  renderResults();
});

ui.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderResults();
});

ui.schemesList.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-saveid]");
  if (!btn) return;
  const id = btn.dataset.saveid;
  state.savedIds = state.savedIds.includes(id)
    ? state.savedIds.filter((x) => x !== id)
    : state.savedIds.concat(id);
  localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(state.savedIds));
  renderResults();
});

ui.schemesList.addEventListener("change", (e) => {
  const box = e.target.closest("input[type='checkbox'][data-sid]");
  if (!box) return;
  const sid = box.dataset.sid;
  const didx = Number(box.dataset.didx);
  const set = new Set(state.checkedDocs[sid] || []);
  if (box.checked) set.add(didx);
  else set.delete(didx);
  state.checkedDocs[sid] = Array.from(set);
  localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(state.checkedDocs));
  renderResults();
});

ui.copySummaryBtn.addEventListener("click", async () => {
  const matches = getDisplaySchemes();
  const lines = matches.map(
    ({ scheme }, i) =>
      `${i + 1}. ${scheme.title[state.lang]}\n   ${scheme.benefit[state.lang]}\n   ${scheme.applyUrl}`
  );
  try {
    await navigator.clipboard.writeText(lines.join("\n\n"));
  } catch (_) {}
  toast(T[state.lang].toastCopied);
});

// Start
loadProfile();
applyLanguage();
goScreen(state.session ? "details" : "auth");
