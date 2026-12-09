const STORAGE_KEYS = {
  profiles: "schemematch_profiles_v1",
  shortlist: "schemematch_shortlist_v1",
  docs: "schemematch_docs_v1",
  lang: "schemematch_lang_v1"
};

let state = {
  lang: localStorage.getItem(STORAGE_KEYS.lang) || "en",
  activeTab: "all",
  search: "",
  profiles: JSON.parse(localStorage.getItem(STORAGE_KEYS.profiles) || "[]"),
  shortlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.shortlist) || "[]"),
  checkedDocs: JSON.parse(localStorage.getItem(STORAGE_KEYS.docs) || "{}")
};

const els = {
  appTitle: document.getElementById("appTitle"),
  appSubtitle: document.getElementById("appSubtitle"),
  savedProfilesBtn: document.getElementById("savedProfilesBtn"),
  langToggleBtn: document.getElementById("langToggleBtn"),
  profilesPanel: document.getElementById("profilesPanel"),
  profilesHeading: document.getElementById("profilesHeading"),
  closeProfilesBtn: document.getElementById("closeProfilesBtn"),
  profilesList: document.getElementById("profilesList"),
  formHeading: document.getElementById("formHeading"),
  formHint: document.getElementById("formHint"),
  saveProfileBtn: document.getElementById("saveProfileBtn"),
  resetBtn: document.getElementById("resetBtn"),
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
  tabAll: document.getElementById("tabAll"),
  tabStudent: document.getElementById("tabStudent"),
  tabWomen: document.getElementById("tabWomen"),
  tabFarmer: document.getElementById("tabFarmer"),
  tabEmployee: document.getElementById("tabEmployee"),
  tabSenior: document.getElementById("tabSenior"),
  tabSaved: document.getElementById("tabSaved"),
  searchInput: document.getElementById("searchInput"),
  shareSummaryBtn: document.getElementById("shareSummaryBtn"),
  resultsCount: document.getElementById("resultsCount"),
  schemesGrid: document.getElementById("schemesGrid"),
  toast: document.getElementById("toast")
};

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

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.remove("show");
  }, 2400);
}

function evaluateScheme(scheme, profile) {
  const r = scheme.rules;
  const t = UI_TEXT[state.lang];
  const reasons = [];

  if (r.minAge && profile.age < r.minAge) return null;
  if (r.maxAge && profile.age > r.maxAge) return null;
  if (r.minAge || r.maxAge) {
    reasons.push(`${t.lblAge}: ${profile.age}`);
  }

  if (r.genders && !r.genders.includes(profile.gender)) return null;
  if (r.genders) {
    reasons.push(t.genders[profile.gender]);
  }

  if (r.maritals && !r.maritals.includes(profile.maritalStatus)) return null;
  if (r.maritals) {
    reasons.push(t.maritals[profile.maritalStatus]);
  }

  if (r.occupations && !r.occupations.includes(profile.occupation)) return null;
  if (r.occupations) {
    reasons.push(t.occupations[profile.occupation]);
  }

  if (r.maxIncome && profile.income > r.maxIncome) return null;
  if (r.maxIncome) {
    reasons.push(t.incomes[String(profile.income)]);
  }

  if (r.categories && !r.categories.includes(profile.category)) return null;
  if (r.categories) {
    reasons.push(t.categories[profile.category]);
  }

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

function updateLanguageUI() {
  const t = UI_TEXT[state.lang];
  document.documentElement.lang = state.lang;

  els.appTitle.textContent = t.appTitle;
  els.appSubtitle.textContent = t.appSubtitle;
  els.savedProfilesBtn.textContent = `${t.savedProfilesBtn} (${state.profiles.length})`;
  els.langToggleBtn.textContent = t.langToggleBtn;
  els.profilesHeading.textContent = t.profilesHeading;
  els.closeProfilesBtn.textContent = t.closeProfilesBtn;
  els.formHeading.textContent = t.formHeading;
  els.formHint.textContent = t.formHint;
  els.saveProfileBtn.textContent = t.saveProfileBtn;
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

  els.tabAll.textContent = t.tabAll;
  els.tabStudent.textContent = t.tabStudent;
  els.tabWomen.textContent = t.tabWomen;
  els.tabFarmer.textContent = t.tabFarmer;
  els.tabEmployee.textContent = t.tabEmployee;
  els.tabSenior.textContent = t.tabSenior;
  els.tabSaved.textContent = `${t.tabSaved} (${state.shortlist.length})`;

  els.searchInput.placeholder = t.searchPlaceholder;
  els.shareSummaryBtn.textContent = t.shareSummaryBtn;

  syncSelectOptions(els.gender, t.genders);
  syncSelectOptions(els.maritalStatus, t.maritals);
  syncSelectOptions(els.occupation, t.occupations);
  syncSelectOptions(els.income, t.incomes);
  syncSelectOptions(els.category, t.categories);
  syncSelectOptions(els.area, t.areas);
}

function syncSelectOptions(selectEl, labelsMap) {
  Array.from(selectEl.options).forEach((opt) => {
    if (labelsMap[opt.value]) {
      opt.textContent = labelsMap[opt.value];
    }
  });
}

function renderProfiles() {
  const t = UI_TEXT[state.lang];
  els.savedProfilesBtn.textContent = `${t.savedProfilesBtn} (${state.profiles.length})`;

  if (state.profiles.length === 0) {
    els.profilesList.innerHTML = `<p class="muted">${t.noProfiles}</p>`;
    return;
  }

  els.profilesList.innerHTML = state.profiles
    .map((p, idx) => {
      const displayName = p.name || `${t.occupations[p.occupation]} (${p.age})`;
      return `
        <div class="profile-chip">
          <button type="button" class="load-profile" data-idx="${idx}">
            ${escapeHtml(displayName)} • ${p.age}y • ${t.occupations[p.occupation]}
          </button>
          <button type="button" class="del-profile" data-del="${idx}" aria-label="Delete profile">×</button>
        </div>
      `;
    })
    .join("");
}

function renderSchemes() {
  const t = UI_TEXT[state.lang];
  const matches = getMatchingSchemes();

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

// Event Listeners
["age", "gender", "maritalStatus", "occupation", "income", "category", "area"].forEach((id) => {
  els[id].addEventListener("input", () => {
    if (id === "occupation" && els.occupation.value === "senior" && Number(els.age.value) < 60) {
      els.age.value = 60;
    }
    renderSchemes();
  });
});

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

els.langToggleBtn.addEventListener("click", () => {
  state.lang = state.lang === "en" ? "ta" : "en";
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
  updateLanguageUI();
  renderProfiles();
  renderSchemes();
});

els.saveProfileBtn.addEventListener("click", () => {
  const profile = getCurrentProfile();
  state.profiles.unshift(profile);
  state.profiles = state.profiles.slice(0, 8);
  localStorage.setItem(STORAGE_KEYS.profiles, JSON.stringify(state.profiles));
  renderProfiles();
  showToast(UI_TEXT[state.lang].toastSavedProfile);
});

els.savedProfilesBtn.addEventListener("click", () => {
  els.profilesPanel.classList.toggle("hidden");
  renderProfiles();
});

els.closeProfilesBtn.addEventListener("click", () => {
  els.profilesPanel.classList.add("hidden");
});

els.profilesList.addEventListener("click", (e) => {
  const loadBtn = e.target.closest("[data-idx]");
  if (loadBtn) {
    const p = state.profiles[Number(loadBtn.dataset.idx)];
    if (!p) return;
    els.profileName.value = p.name || "";
    els.age.value = p.age;
    els.gender.value = p.gender;
    els.maritalStatus.value = p.maritalStatus;
    els.occupation.value = p.occupation;
    els.income.value = String(p.income);
    els.category.value = p.category;
    els.area.value = p.area;
    els.profilesPanel.classList.add("hidden");
    renderSchemes();
    const label = p.name || UI_TEXT[state.lang].occupations[p.occupation];
    showToast(`${UI_TEXT[state.lang].toastLoadedProfile} ${label}`);
    return;
  }

  const delBtn = e.target.closest("[data-del]");
  if (delBtn) {
    state.profiles.splice(Number(delBtn.dataset.del), 1);
    localStorage.setItem(STORAGE_KEYS.profiles, JSON.stringify(state.profiles));
    renderProfiles();
  }
});

els.resetBtn.addEventListener("click", () => {
  els.profileName.value = "";
  els.age.value = 21;
  els.gender.value = "female";
  els.maritalStatus.value = "unmarried";
  els.occupation.value = "student";
  els.income.value = "250000";
  els.category.value = "general";
  els.area.value = "rural";
  els.searchInput.value = "";
  state.search = "";
  state.activeTab = "all";
  document.querySelectorAll(".tab").forEach((el) => el.classList.remove("active"));
  els.tabAll.classList.add("active");
  renderSchemes();
  showToast(UI_TEXT[state.lang].toastReset);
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
  if (checkbox.checked) {
    current.add(docIdx);
  } else {
    current.delete(docIdx);
  }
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

// Initialize
updateLanguageUI();
renderProfiles();
renderSchemes();
