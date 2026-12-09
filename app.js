const STORAGE_KEYS = {
  users: "schemematch_users_v1",
  session: "schemematch_session_v1",
  profile: "schemematch_profile_v1",
  shortlist: "schemematch_shortlist_v1",
  docs: "schemematch_docs_v1",
  lang: "schemematch_lang_v1"
};

const EXTRA_LABELS = {
  en: {
    chooseLangLabel: "1. Choose Language / மொழியைத் தேர்ந்தெடுக்கவும்",
    tabSignIn: "Sign In",
    tabRegister: "Register",
    lblAuthName: "Full Name",
    authNamePlaceholder: "Enter your name",
    lblAuthId: "Mobile Number or Email",
    authIdPlaceholder: "e.g., 9876543210 or name@email.com",
    lblAuthPass: "Password",
    authPassPlaceholder: "Enter password (min 4 chars)",
    signInBtn: "Sign In & Continue →",
    registerBtn: "Create Account & Continue →",
    guestBtn: "Continue as Guest",
    logoutBtn: "Logout",
    step2Tag: "Step 1 of 2",
    findSchemesBtn: "Find Matching Schemes →",
    step3Tag: "Your Eligible Schemes",
    summaryHeadline: "Schemes Matched for You",
    editDetailsBtn: "← Edit Details",
    errFillFields: "Please enter valid details (password at least 4 characters).",
    errInvalidLogin: "Account not found or wrong password. Try Register tab or Guest mode.",
    toastWelcome: "Welcome,",
    toastGuest: "Continuing as Guest"
  },
  ta: {
    chooseLangLabel: "1. Choose Language / மொழியைத் தேர்ந்தெடுக்கவும்",
    tabSignIn: "உள்நுழைக",
    tabRegister: "புதிய கணக்கு",
    lblAuthName: "முழுப் பெயர்",
    authNamePlaceholder: "உங்கள் பெயரை உள்ளிடவும்",
    lblAuthId: "கைபேசி எண் அல்லது மின்னஞ்சல்",
    authIdPlaceholder: "உதா: 9876543210 அல்லது name@email.com",
    lblAuthPass: "கடவுச்சொல்",
    authPassPlaceholder: "கடவுச்சொல் (குறைந்தது 4 எழுத்துகள்)",
    signInBtn: "உள்நுழைந்து தொடரவும் →",
    registerBtn: "கணக்கு உருவாக்கித் தொடரவும் →",
    guestBtn: "விருந்தினராகத் தொடரவும்",
    logoutBtn: "வெளியேறு",
    step2Tag: "படி 1 / 2",
    findSchemesBtn: "பொருத்தமான திட்டங்களைக் காண்க →",
    step3Tag: "உங்களுக்குப் பொருத்தமான திட்டங்கள்",
    summaryHeadline: "உங்களுக்கான அரசுத் திட்டங்கள்",
    editDetailsBtn: "← விவரங்களை மாற்று",
    errFillFields: "சரியான விவரங்களை உள்ளிடவும் (கடவுச்சொல் குறைந்தது 4 எழுத்துகள் இருக்க வேண்டும்).",
    errInvalidLogin: "கணக்கு கிடைக்கவில்லை அல்லது கடவுச்சொல் தவறு. புதிய கணக்கு அல்லது விருந்தினராகத் தொடரவும்.",
    toastWelcome: "வணக்கம்,",
    toastGuest: "விருந்தினராகத் தொடர்கிறீர்கள்"
  }
};

let state = {
  lang: localStorage.getItem(STORAGE_KEYS.lang) || "en",
  authMode: "signin",
  session: JSON.parse(localStorage.getItem(STORAGE_KEYS.session) || "null"),
  users: JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || "[]"),
  activeTab: "all",
  search: "",
  shortlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.shortlist) || "[]"),
  checkedDocs: JSON.parse(localStorage.getItem(STORAGE_KEYS.docs) || "{}")
};

const els = {
  appTitle: document.getElementById("appTitle"),
  appSubtitle: document.getElementById("appSubtitle"),
  userBadge: document.getElementById("userBadge"),
  langToggleBtn: document.getElementById("langToggleBtn"),
  logoutBtn: document.getElementById("logoutBtn"),

  stepAuth: document.getElementById("stepAuth"),
  stepDetails: document.getElementById("stepDetails"),
  stepResults: document.getElementById("stepResults"),

  chooseLangLabel: document.getElementById("chooseLangLabel"),
  pillEn: document.getElementById("pillEn"),
  pillTa: document.getElementById("pillTa"),
  tabSignIn: document.getElementById("tabSignIn"),
  tabRegister: document.getElementById("tabRegister"),
  authForm: document.getElementById("authForm"),
  regNameField: document.getElementById("regNameField"),
  lblAuthName: document.getElementById("lblAuthName"),
  authName: document.getElementById("authName"),
  lblAuthId: document.getElementById("lblAuthId"),
  authId: document.getElementById("authId"),
  lblAuthPass: document.getElementById("lblAuthPass"),
  authPass: document.getElementById("authPass"),
  authError: document.getElementById("authError"),
  authSubmitBtn: document.getElementById("authSubmitBtn"),
  guestBtn: document.getElementById("guestBtn"),

  step2Tag: document.getElementById("step2Tag"),
  formHeading: document.getElementById("formHeading"),
  formHint: document.getElementById("formHint"),
  resetBtn: document.getElementById("resetBtn"),
  profileForm: document.getElementById("profileForm"),
  lblName: document.getElementById("lblName"),
  profileName: document.getElementById("profileName"),
  lblAge: document.getElementById("lblAge"),
  age: document.getElementById("age"),
  lblGender: document.getElementById("lblGender"),
  gender: document.getElementById("gender"),
  lblMarital: document.getElementById("lblMarital"),
  maritalStatus: document.getElementById("maritalStatus"),
  lblOccupation: document.getElementById("lblOccupation"),
  occupation: document.getElementById("occupation"),
  lblIncome: document.getElementById("lblIncome"),
  income: document.getElementById("income"),
  lblCategory: document.getElementById("lblCategory"),
  category: document.getElementById("category"),
  lblArea: document.getElementById("lblArea"),
  area: document.getElementById("area"),
  findSchemesBtn: document.getElementById("findSchemesBtn"),

  step3Tag: document.getElementById("step3Tag"),
  summaryHeadline: document.getElementById("summaryHeadline"),
  summaryChipsText: document.getElementById("summaryChipsText"),
  editDetailsBtn: document.getElementById("editDetailsBtn"),
  shareSummaryBtn: document.getElementById("shareSummaryBtn"),

  tabAll: document.getElementById("tabAll"),
  tabStudent: document.getElementById("tabStudent"),
  tabWomen: document.getElementById("tabWomen"),
  tabFarmer: document.getElementById("tabFarmer"),
  tabEmployee: document.getElementById("tabEmployee"),
  tabSenior: document.getElementById("tabSenior"),
  tabSaved: document.getElementById("tabSaved"),
  searchInput: document.getElementById("searchInput"),
  resultsCount: document.getElementById("resultsCount"),
  schemesGrid: document.getElementById("schemesGrid"),
  toast: document.getElementById("toast")
};

function showScreen(screenName) {
  els.stepAuth.classList.add("hidden");
  els.stepDetails.classList.add("hidden");
  els.stepResults.classList.add("hidden");

  if (screenName === "auth") {
    els.stepAuth.classList.remove("hidden");
    els.logoutBtn.classList.add("hidden");
    els.userBadge.classList.add("hidden");
  } else {
    els.logoutBtn.classList.remove("hidden");
    if (state.session) {
      els.userBadge.textContent = state.session.name || state.session.id || "Guest";
      els.userBadge.classList.remove("hidden");
    }
    if (screenName === "details") {
      els.stepDetails.classList.remove("hidden");
    } else if (screenName === "results") {
      els.stepResults.classList.remove("hidden");
      renderSchemes();
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.remove("show");
  }, 2400);
}

function getCurrentProfile() {
  return {
    name: els.profileName.value.trim(),
    age: Math.max(1, Number(els.age.value) || 21),
    gender: els.gender.value,
    maritalStatus: els.maritalStatus.value,
    occupation: els.occupation.value,
    income: Number(els.income.value),
    category: els.category.value,
    area: els.area.value
  };
}

function saveProfileToStorage(profile) {
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
}

function loadProfileFromStorage() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.profile) || "null");
  if (!saved) return;
  els.profileName.value = saved.name || "";
  els.age.value = saved.age || "";
  els.gender.value = saved.gender || "female";
  els.maritalStatus.value = saved.maritalStatus || "unmarried";
  els.occupation.value = saved.occupation || "student";
  els.income.value = String(saved.income || "250000");
  els.category.value = saved.category || "general";
  els.area.value = saved.area || "rural";
}

function evaluateScheme(scheme, profile) {
  const r = scheme.rules;
  const t = UI_TEXT[state.lang];
  const reasons = [];

  if (r.minAge && profile.age < r.minAge) return null;
  if (r.maxAge && profile.age > r.maxAge) return null;
  if (r.minAge || r.maxAge) reasons.push(`${t.lblAge}: ${profile.age}`);

  if (r.genders && !r.genders.includes(profile.gender)) return null;
  if (r.genders) reasons.push(t.genders[profile.gender]);

  if (r.maritals && !r.maritals.includes(profile.maritalStatus)) return null;
  if (r.maritals) reasons.push(t.maritals[profile.maritalStatus]);

  if (r.occupations && !r.occupations.includes(profile.occupation)) return null;
  if (r.occupations) reasons.push(t.occupations[profile.occupation]);

  if (r.maxIncome && profile.income > r.maxIncome) return null;
  if (r.maxIncome) reasons.push(t.incomes[String(profile.income)]);

  if (r.categories && !r.categories.includes(profile.category)) return null;
  if (r.categories) reasons.push(t.categories[profile.category]);

  if (r.customCheck && !r.customCheck(profile)) return null;

  return reasons;
}

function getMatchingSchemes() {
  const profile = getCurrentProfile();
  const query = state.search.trim().toLowerCase();

  return SCHEMES_DATA.map((scheme) => {
    const reasons = evaluateScheme(scheme, profile);
    if (!reasons) return null;
    return { scheme, reasons };
  }).filter((item) => {
    if (!item) return false;
    const { scheme } = item;

    if (state.activeTab === "saved") {
      if (!state.shortlist.includes(scheme.id)) return false;
    } else if (state.activeTab !== "all") {
      if (scheme.tab !== state.activeTab) return false;
    }

    if (query) {
      const haystack = [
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
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

function syncSelectOptions(selectEl, labelsMap) {
  Array.from(selectEl.options).forEach((opt) => {
    if (labelsMap[opt.value]) {
      opt.textContent = labelsMap[opt.value];
    }
  });
}

function updateLanguageUI() {
  const t = UI_TEXT[state.lang];
  const e = EXTRA_LABELS[state.lang];
  document.documentElement.lang = state.lang;

  els.pillEn.classList.toggle("active", state.lang === "en");
  els.pillTa.classList.toggle("active", state.lang === "ta");

  els.appTitle.textContent = t.appTitle;
  els.appSubtitle.textContent = t.appSubtitle;
  els.langToggleBtn.textContent = t.langToggleBtn;
  els.logoutBtn.textContent = e.logoutBtn;

  els.chooseLangLabel.textContent = e.chooseLangLabel;
  els.tabSignIn.textContent = e.tabSignIn;
  els.tabRegister.textContent = e.tabRegister;
  els.lblAuthName.textContent = e.lblAuthName;
  els.authName.placeholder = e.authNamePlaceholder;
  els.lblAuthId.textContent = e.lblAuthId;
  els.authId.placeholder = e.authIdPlaceholder;
  els.lblAuthPass.textContent = e.lblAuthPass;
  els.authPass.placeholder = e.authPassPlaceholder;
  els.authSubmitBtn.textContent = state.authMode === "register" ? e.registerBtn : e.signInBtn;
  els.guestBtn.textContent = e.guestBtn;

  els.step2Tag.textContent = e.step2Tag;
  els.formHeading.textContent = t.formHeading;
  els.formHint.textContent = t.formHint;
  els.resetBtn.textContent = t.resetBtn;
  els.lblName.textContent = t.lblName;
  els.profileName.placeholder = t.namePlaceholder;
  els.lblAge.textContent = t.lblAge;
  els.lblGender.textContent = t.lblGender;
  els.lblMarital.textContent = t.lblMarital;
  els.lblOccupation.textContent = t.lblOccupation;
  els.lblIncome.textContent = t.lblIncome;
  els.lblCategory.textContent = t.lblCategory;
  els.lblArea.textContent = t.lblArea;
  els.findSchemesBtn.textContent = e.findSchemesBtn;

  els.step3Tag.textContent = e.step3Tag;
  els.summaryHeadline.textContent = e.summaryHeadline;
  els.editDetailsBtn.textContent = e.editDetailsBtn;
  els.shareSummaryBtn.textContent = t.shareSummaryBtn;

  els.tabAll.textContent = t.tabAll;
  els.tabStudent.textContent = t.tabStudent;
  els.tabWomen.textContent = t.tabWomen;
  els.tabFarmer.textContent = t.tabFarmer;
  els.tabEmployee.textContent = t.tabEmployee;
  els.tabSenior.textContent = t.tabSenior;
  els.tabSaved.textContent = `${t.tabSaved} (${state.shortlist.length})`;
  els.searchInput.placeholder = t.searchPlaceholder;

  syncSelectOptions(els.gender, t.genders);
  syncSelectOptions(els.maritalStatus, t.maritals);
  syncSelectOptions(els.occupation, t.occupations);
  syncSelectOptions(els.income, t.incomes);
  syncSelectOptions(els.category, t.categories);
  syncSelectOptions(els.area, t.areas);

  if (state.session) {
    els.userBadge.textContent = state.session.name || state.session.id || "Guest";
  }
}

function renderSchemes() {
  const t = UI_TEXT[state.lang];
  const profile = getCurrentProfile();
  const matches = getMatchingSchemes();

  const personLabel = profile.name ? `${profile.name} • ` : "";
  els.summaryChipsText.textContent = `${personLabel}${profile.age} yrs • ${t.genders[profile.gender]} • ${t.maritals[profile.maritalStatus]} • ${t.occupations[profile.occupation]} • ${t.incomes[String(profile.income)]} • ${t.categories[profile.category]} • ${t.areas[profile.area]}`;

  els.tabSaved.textContent = `${t.tabSaved} (${state.shortlist.length})`;
  els.resultsCount.textContent =
    state.lang === "en"
      ? `${t.showingText} ${matches.length} ${t.schemesWord}`
      : `${t.showingText} ${matches.length}`;

  if (matches.length === 0) {
    els.schemesGrid.innerHTML = `<div class="empty-state">${t.emptyState}</div>`;
    return;
  }

  els.schemesGrid.innerHTML = matches
    .map(({ scheme, reasons }) => {
      const isSaved = state.shortlist.includes(scheme.id);
      const docs = scheme.docs[state.lang];
      const savedChecks = state.checkedDocs[scheme.id] || [];
      const readyCount = docs.filter((_, i) => savedChecks.includes(i)).length;

      const docsHtml = docs
        .map((docLabel, idx) => {
          const checked = savedChecks.includes(idx);
          return `
            <label class="doc-item ${checked ? "checked" : ""}">
              <input type="checkbox" data-scheme="${scheme.id}" data-doc="${idx}" ${checked ? "checked" : ""} />
              <span>${escapeHtml(docLabel)}</span>
            </label>
          `;
        })
        .join("");

      const whyHtml = reasons
        .slice(0, 4)
        .map((reason) => `<span class="why-tag">✓ ${escapeHtml(reason)}</span>`)
        .join("");

      return `
        <article class="scheme-card">
          <div>
            <div class="scheme-top">
              <div class="badges">
                <span class="badge badge-gov">${escapeHtml(scheme.gov[state.lang])}</span>
                <span class="badge badge-match">${t.matchBadge}</span>
              </div>
              <button type="button" class="shortlist-btn ${isSaved ? "saved" : ""}" data-save="${scheme.id}">
                ${isSaved ? t.savedScheme : t.saveScheme}
              </button>
            </div>

            <h3 class="scheme-title">${escapeHtml(scheme.title[state.lang])}</h3>
            <div class="scheme-benefit">${escapeHtml(scheme.benefit[state.lang])}</div>
            <p class="scheme-desc">${escapeHtml(scheme.desc[state.lang])}</p>
            <div class="why-tags">${whyHtml}</div>
          </div>

          <div class="docs-box">
            <div class="docs-head">
              <span>${t.docsTitle}</span>
              <span class="docs-progress">${readyCount}/${docs.length} ${t.readyWord}</span>
            </div>
            <div class="docs-list">${docsHtml}</div>

            <div class="card-footer">
              <span class="portal-note">${escapeHtml(scheme.portalName)}</span>
              <a href="${scheme.applyUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                ${t.applyBtn}
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function setLanguage(newLang) {
  state.lang = newLang;
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
  updateLanguageUI();
  if (!els.stepResults.classList.contains("hidden")) {
    renderSchemes();
  }
}

// Language & Auth Listeners
els.pillEn.addEventListener("click", () => setLanguage("en"));
els.pillTa.addEventListener("click", () => setLanguage("ta"));
els.langToggleBtn.addEventListener("click", () => setLanguage(state.lang === "en" ? "ta" : "en"));

document.querySelectorAll(".auth-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".auth-tab").forEach((el) => el.classList.remove("active"));
    tab.classList.add("active");
    state.authMode = tab.dataset.mode;
    els.regNameField.classList.toggle("hidden", state.authMode !== "register");
    els.authError.classList.add("hidden");
    updateLanguageUI();
  });
});

els.authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const eText = EXTRA_LABELS[state.lang];
  const idVal = els.authId.value.trim();
  const passVal = els.authPass.value.trim();
  const nameVal = els.authName.value.trim();

  if (!idVal || passVal.length < 4 || (state.authMode === "register" && !nameVal)) {
    els.authError.textContent = eText.errFillFields;
    els.authError.classList.remove("hidden");
    return;
  }

  if (state.authMode === "register") {
    const newUser = { name: nameVal, id: idVal, pass: passVal };
    state.users = state.users.filter((u) => u.id !== idVal);
    state.users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(state.users));
    state.session = { name: nameVal, id: idVal };
    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
    els.authError.classList.add("hidden");
    showToast(`${eText.toastWelcome} ${nameVal}!`);
    showScreen("details");
  } else {
    const matched = state.users.find((u) => u.id === idVal && u.pass === passVal);
    if (!matched) {
      els.authError.textContent = eText.errInvalidLogin;
      els.authError.classList.remove("hidden");
      return;
    }
    state.session = { name: matched.name, id: matched.id };
    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
    els.authError.classList.add("hidden");
    showToast(`${eText.toastWelcome} ${matched.name}!`);
    showScreen("details");
  }
});

els.guestBtn.addEventListener("click", () => {
  const eText = EXTRA_LABELS[state.lang];
  state.session = { name: "Guest", id: "guest" };
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
  els.authError.classList.add("hidden");
  showToast(eText.toastGuest);
  showScreen("details");
});

els.logoutBtn.addEventListener("click", () => {
  state.session = null;
  localStorage.removeItem(STORAGE_KEYS.session);
  showScreen("auth");
});

// Step 2 -> Step 3 Form Submit
els.profileForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const profile = getCurrentProfile();
  if (!els.profileName.value.trim() && state.session && state.session.name !== "Guest") {
    profile.name = state.session.name;
  }
  saveProfileToStorage(profile);
  state.activeTab = "all";
  document.querySelectorAll(".tab").forEach((el) => el.classList.remove("active"));
  els.tabAll.classList.add("active");
  showScreen("results");
});

els.editDetailsBtn.addEventListener("click", () => {
  showScreen("details");
});

els.resetBtn.addEventListener("click", () => {
  els.profileName.value = "";
  els.age.value = "";
  els.gender.value = "female";
  els.maritalStatus.value = "unmarried";
  els.occupation.value = "student";
  els.income.value = "250000";
  els.category.value = "general";
  els.area.value = "rural";
  localStorage.removeItem(STORAGE_KEYS.profile);
});

// Results Interactions
document.getElementById("categoryTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach((el) => el.classList.remove("active"));
  btn.classList.add("active");
  state.activeTab = btn.dataset.tab;
  renderSchemes();
});

els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderSchemes();
});

els.schemesGrid.addEventListener("click", (e) => {
  const saveBtn = e.target.closest("[data-save]");
  if (saveBtn) {
    const id = saveBtn.dataset.save;
    if (state.shortlist.includes(id)) {
      state.shortlist = state.shortlist.filter((item) => item !== id);
    } else {
      state.shortlist.push(id);
    }
    localStorage.setItem(STORAGE_KEYS.shortlist, JSON.stringify(state.shortlist));
    renderSchemes();
  }
});

els.schemesGrid.addEventListener("change", (e) => {
  const checkbox = e.target.closest("input[type='checkbox'][data-scheme]");
  if (!checkbox) return;
  const schemeId = checkbox.dataset.scheme;
  const docIdx = Number(checkbox.dataset.doc);
  const current = new Set(state.checkedDocs[schemeId] || []);
  if (checkbox.checked) current.add(docIdx);
  else current.delete(docIdx);
  state.checkedDocs[schemeId] = Array.from(current);
  localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(state.checkedDocs));
  renderSchemes();
});

els.shareSummaryBtn.addEventListener("click", async () => {
  const matches = getMatchingSchemes();
  const profile = getCurrentProfile();
  const t = UI_TEXT[state.lang];
  const header = `SchemeMatch (${profile.name || t.occupations[profile.occupation]}, ${profile.age}y) - ${matches.length} Schemes:\n\n`;
  const lines = matches
    .map(({ scheme }, i) => `${i + 1}. ${scheme.title[state.lang]}\n   Benefit: ${scheme.benefit[state.lang]}\n   Apply: ${scheme.applyUrl}`)
    .join("\n\n");

  try {
    await navigator.clipboard.writeText(header + lines);
    showToast(t.toastCopied);
  } catch {
    showToast(t.toastCopied);
  }
});

// Init
loadProfileFromStorage();
updateLanguageUI();
if (state.session) {
  showScreen("details");
} else {
  showScreen("auth");
}
