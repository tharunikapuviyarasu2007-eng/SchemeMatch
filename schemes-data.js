<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SchemeMatch — Government Schemes &amp; Scholarships</title>
    <link
      rel="icon"
      type="image/svg+xml"
      href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%230F766E'/%3E%3Cpath d='M32 12L49 19V32.5C49 43.2 41.8 51.2 32 53.5C22.2 51.2 15 43.2 15 32.5V19L32 12Z' fill='none' stroke='%23FFFFFF' stroke-width='3.8' stroke-linejoin='round'/%3E%3Cpath d='M24.5 33L29.8 38.3L40.5 26.5' fill='none' stroke='%23FFFFFF' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"
    />
    <link rel="stylesheet" href="style.css?v=3" />
  </head>
  <body>
    <header class="navbar">
      <div class="nav-inner">
        <div class="brand">
          <svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="#0F766E" />
            <path
              d="M32 12L49 19V32.5C49 43.2 41.8 51.2 32 53.5C22.2 51.2 15 43.2 15 32.5V19L32 12Z"
              fill="none"
              stroke="#FFFFFF"
              stroke-width="3.8"
              stroke-linejoin="round"
            />
            <path
              d="M24.5 33L29.8 38.3L40.5 26.5"
              fill="none"
              stroke="#FFFFFF"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span class="brand-name">SchemeMatch</span>
        </div>

        <div class="nav-right">
          <span id="userChip" class="user-chip hidden"></span>
          <button type="button" id="langNavBtn" class="btn-subtle">தமிழ்</button>
          <button type="button" id="logoutBtn" class="btn-subtle hidden">Sign out</button>
        </div>
      </div>
    </header>

    <main class="workspace">
      <!-- SCREEN 1: Welcome, Language & Sign In / Register -->
      <section id="screenAuth" class="center-stage">
        <div class="hero-intro">
          <h1 id="authHeading">Find government schemes made for you</h1>
          <p id="authSub">Choose your language and sign in to check eligible schemes and official apply links.</p>
        </div>

        <div class="surface-card auth-box">
          <div class="segmented-control" role="group" aria-label="Language">
            <button type="button" class="seg-btn active" data-lang="en" id="langEnBtn">English</button>
            <button type="button" class="seg-btn" data-lang="ta" id="langTaBtn">தமிழ்</button>
          </div>

          <div class="mode-switch">
            <button type="button" class="mode-link active" data-mode="signin" id="modeSignIn">Sign in</button>
            <button type="button" class="mode-link" data-mode="register" id="modeRegister">Create account</button>
          </div>

          <form id="authForm" class="stack-form">
            <div class="input-group hidden" id="nameGroup">
              <label for="authName" id="lblAuthName">Your Name</label>
              <input type="text" id="authName" placeholder="e.g., Kavya" autocomplete="name" />
            </div>

            <div class="input-group">
              <label for="authId" id="lblAuthId">Mobile Number or Email</label>
              <input type="text" id="authId" placeholder="e.g., 9876543210 or name@email.com" required />
            </div>

            <div class="input-group">
              <label for="authPass" id="lblAuthPass">Password</label>
              <input type="password" id="authPass" placeholder="At least 4 characters" required />
            </div>

            <p id="authError" class="msg-error hidden"></p>

            <button type="submit" id="authSubmitBtn" class="btn-solid w-full">Continue</button>
          </form>

          <div class="divider"><span id="orText">or</span></div>

          <button type="button" id="guestBtn" class="btn-soft w-full">Continue as Guest</button>
        </div>
      </section>

      <!-- SCREEN 2: Simple User Details Form -->
      <section id="screenDetails" class="center-stage hidden">
        <div class="hero-intro">
          <h1 id="detailsHeading">Tell us a few details</h1>
          <p id="detailsSub">We will show only the schemes and scholarships you qualify for.</p>
        </div>

        <div class="surface-card details-box">
          <form id="detailsForm" class="details-grid">
            <div class="input-group">
              <label for="profileName" id="lblName">Name (Optional)</label>
              <input type="text" id="profileName" placeholder="e.g., Amma, Arun" />
            </div>

            <div class="input-group">
              <label for="age" id="lblAge">Age</label>
              <input type="number" id="age" min="1" max="110" placeholder="e.g., 21" required />
            </div>

            <div class="input-group">
              <label for="gender" id="lblGender">Gender</label>
              <select id="gender">
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="transgender">Transgender</option>
              </select>
            </div>

            <div class="input-group">
              <label for="maritalStatus" id="lblMarital">Marital Status</label>
              <select id="maritalStatus">
                <option value="unmarried">Unmarried</option>
                <option value="married">Married</option>
                <option value="widow">Widow / Destitute</option>
                <option value="divorced">Divorced / Separated</option>
              </select>
            </div>

            <div class="input-group">
              <label for="occupation" id="lblOccupation">Occupation / Role</label>
              <select id="occupation">
                <option value="student">Student</option>
                <option value="farmer">Farmer</option>
                <option value="salaried">Salaried Employee</option>
                <option value="self_employed">Self-Employed / Small Business</option>
                <option value="unemployed">Unemployed / Job Seeker</option>
                <option value="homemaker">Homemaker</option>
                <option value="senior">Senior Citizen / Retired</option>
              </select>
            </div>

            <div class="input-group">
              <label for="income" id="lblIncome">Annual Family Income</label>
              <select id="income">
                <option value="100000">Below ₹1,00,000</option>
                <option value="250000" selected>₹1,00,000 – ₹2,50,000</option>
                <option value="500000">₹2,50,000 – ₹5,00,000</option>
                <option value="800000">₹5,00,000 – ₹8,00,000</option>
                <option value="1500000">Above ₹8,00,000</option>
              </select>
            </div>

            <div class="input-group">
              <label for="category" id="lblCategory">Social Category</label>
              <select id="category">
                <option value="general">General</option>
                <option value="obc">BC / MBC / OBC</option>
                <option value="sc_st">SC / ST</option>
                <option value="minority">Minority</option>
                <option value="pwd">Differently Abled (PwD)</option>
              </select>
            </div>

            <div class="input-group">
              <label for="area" id="lblArea">Area</label>
              <select id="area">
                <option value="rural">Rural / Village</option>
                <option value="urban">Urban / Town / City</option>
              </select>
            </div>

            <div class="details-actions">
              <button type="button" id="clearDetailsBtn" class="btn-subtle">Reset</button>
              <button type="submit" id="findBtn" class="btn-solid">Show Eligible Schemes</button>
            </div>
          </form>
        </div>
      </section>

      <!-- SCREEN 3: Personalized Schemes & Apply Links -->
      <section id="screenResults" class="results-stage hidden">
        <div class="results-header">
          <div>
            <h1 id="resultsTitle">Eligible Schemes for You</h1>
            <p id="profileSummaryLine" class="sub-text"></p>
          </div>
          <div class="results-header-actions">
            <button type="button" id="editDetailsBtn" class="btn-subtle">Edit details</button>
            <button type="button" id="copySummaryBtn" class="btn-subtle">Copy list</button>
          </div>
        </div>

        <div class="toolbar-row">
          <input type="search" id="searchInput" placeholder="Search schemes..." aria-label="Search schemes" />
          <button type="button" id="showAllToggleBtn" class="btn-soft">Show All Schemes</button>
        </div>

        <p id="resultsCount" class="count-label"></p>

        <div id="schemesList" class="schemes-stack"></div>
      </section>
    </main>

    <div id="toast" class="toast" role="status" aria-live="polite"></div>

    <script src="schemes-data.js?v=3"></script>
    <script src="app.js?v=3"></script>
  </body>
</html>
