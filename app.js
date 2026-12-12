/* ==========================================================================
   IC NOTES 2.0 — Zero-Knowledge Interactive Engine
   Works 100% offline & via file:// (zero fetch() or CDN dependencies)
   ========================================================================== */

(function () {
  "use strict";

  // Safe localStorage wrapper (handles strict file:// security policies gracefully)
  const Store = {
    get(key, fallback) {
      try {
        const val = window.localStorage.getItem(key);
        return val === null ? fallback : JSON.parse(val);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        // Ignore storage restrictions
      }
    }
  };

  // Official Syllabus Data (Course Name: Introductory Calculus, 45 Hours, 100% Weightage)
  const SYLLABUS_DATA = {
    courseTitle: "Introductory Calculus (Mathematics – I)",
    totalHours: "45 Hours",
    totalWeightage: "100%",
    units: [
      {
        id: "ch0",
        label: "Chapter 0 (Pre-Requisites)",
        title: "Zero-Knowledge Foundations & Indeterminate Forms",
        hours: "Prep",
        weightage: "Foundation",
        href: "chapter0.html",
        topics: [
          "Numbers, Signs & Order of Operations",
          "Fractions from Scratch (Common Denominators & Division)",
          "Algebra, Exponents, Factorials & Logarithms",
          "Functions, Limits, Derivatives & Integrals (FTC Part I & II)",
          "All 7 Indeterminate Forms (0/0, ∞/∞, 0·∞, ∞−∞, 0⁰, 1^∞, ∞⁰)",
          "L’Hospital’s Rule with Step-by-Step Solved Examples"
        ]
      },
      {
        id: "unit1",
        label: "Unit 1",
        title: "Improper Integrals, Beta & Gamma Functions",
        hours: "2 Hours",
        weightage: "5%",
        href: "unit1.html",
        tutHref: "tut-unit1.html",
        topics: [
          "Improper Integrals of Three Kinds (Type I, Type II, Type III)",
          "Convergence & Divergence using Limits",
          "Direct Comparison Test & Limit Comparison Test",
          "Gamma Function Γ(n), Γ(1)=1, Γ(1/2)=√π, Reduction Γ(n+1)=nΓ(n)",
          "Beta Function B(m, n), Symmetry & Trigonometric Forms",
          "Relation B(m,n) = Γ(m)Γ(n)/Γ(m+n) & Reflection Formula"
        ]
      },
      {
        id: "unit2",
        label: "Unit 2",
        title: "Infinite Sequence and Series",
        hours: "10 Hours",
        weightage: "25%",
        href: "unit2.html",
        tutHref: "tut-unit2.html",
        topics: [
          "Sequences: Bounded, Monotone, ε-N Definition, Sandwich Theorem",
          "Standard Sequence Limits (x^(1/n), n^(1/n), x^n/n!, (1+1/n)^n = e)",
          "Infinite Series & Partial Sums: Geometric, p-Series, Harmonic, Telescoping",
          "Tests: nth-Term Divergence, Integral, Comparison, Ratio, Raabe’s, Root",
          "Alternating Series (Leibnitz’s Test), Absolute & Conditional Convergence",
          "Power Series, Radius & Interval of Convergence (with Endpoint Checks)",
          "Taylor’s & Maclaurin’s Series (1 Variable & 2 Variables)"
        ]
      },
      {
        id: "unit3",
        label: "Unit 3",
        title: "Calculus of Several Variables & Applications",
        hours: "10 Hours",
        weightage: "25%",
        href: "unit3.html",
        tutHref: "tut-unit3.html",
        topics: [
          "2-Variable Limits (Repeated Limits, Different Paths, Polar) & Continuity",
          "Partial Differentiation, Higher-Order Partials & Clairaut’s Theorem",
          "Total Differential, Chain Rule (1 & 2 parameters) & Implicit Differentiation",
          "Euler’s Theorem on Homogeneous Functions & Corollaries",
          "Tangent Plane, Normal Line, Linear Approximation & Errors",
          "Maxima, Minima, Saddle Points & Method of Lagrange Multipliers",
          "Gradient (∇f), Directional Derivative & Scalar Potential",
          "Jacobians (2×2, 3×3, Reciprocal Property & Chain Rule)"
        ]
      },
      {
        id: "unit4",
        label: "Unit 4",
        title: "Differential Equations (First Order & Higher Order)",
        hours: "15 Hours",
        weightage: "30%",
        href: "unit4.html",
        tutHref: "tut-unit4.html",
        topics: [
          "Order, Degree & Solutions of ODEs",
          "First Order: Separable, Homogeneous, Exact, Linear (I.F.), Bernoulli & Reducible",
          "First Order Higher Degree: Solvable for p, y, x & Clairaut’s Equation",
          "Higher Order Linear ODEs: Linear Independence & Wronskian",
          "Reduction of Order Formula",
          "Constant Coefficients: C.F. (Real, Repeated, Complex) & P.I. (1/f(D))",
          "Method of Undetermined Coefficients & Variation of Parameters",
          "Euler–Cauchy Differential Equations (Homogeneous & Non-Homogeneous)"
        ]
      },
      {
        id: "unit5",
        label: "Unit 5",
        title: "Matrices and System of Linear Equations",
        hours: "8 Hours",
        weightage: "15%",
        href: "unit5.html",
        tutHref: "tut-unit5.html",
        topics: [
          "Matrix Basics, Elementary Row Operations & Elementary Matrices",
          "Row Echelon Form (REF), Reduced Row Echelon Form (RREF) & Rank",
          "Inverse of a Matrix by Gauss–Jordan Method (A|I) → (I|A⁻¹)",
          "System of Linear Equations: Consistency (Rank(A) vs Rank(A|B))",
          "Gaussian Elimination & Gauss–Jordan Elimination Methods",
          "Characteristic Equation, Eigenvalues & Cayley–Hamilton Theorem",
          "Eigenvectors, Algebraic & Geometric Multiplicity",
          "Diagonalization (P⁻¹AP = D) & Computing Powers of a Matrix (A^k)"
        ]
      }
    ],
    enrichment: {
      iks: "Gamma functions in probability models, Surya Siddhanta astronomy; recursive rules in Panini's grammar, Madhava's π series, eigenvalues in Indian classical music vibrations.",
      ai: "Gradient descent in ML; Jacobians in backpropagation, Neural ODEs; reinforcement learning & control systems."
    },
    books: [
      "G. B. Thomas and R. L. Finney, Calculus, 9th Ed., Pearson Education.",
      "Erwin Kreyszig, Advanced Engineering Mathematics, Wiley India Edition.",
      "T. M. Apostol, Calculus, Volumes I and II, Wiley India Edition.",
      "H. Anton, I. Bivens and S. Davis, Calculus, 7th Ed., John Wiley and Sons.",
      "James Stewart, Multivariable Calculus, Concepts and Contexts, 2nd Ed., Brooks/Cole."
    ]
  };

  // Global Offline Search Index across Notes, Formula Vault, and all 188 Tutorial Questions
  const SEARCH_INDEX = [
    // Chapter 0
    { title: "Numbers, Signs, Brackets & Linear Equations (2x + 4 = 10)", tag: "Ch 0", href: "chapter0.html#numbers-signs", keys: "signs negative positive equation brackets pemdas bodmas" },
    { title: "Fractions from Scratch (Common Denominators, Dividing Fractions)", tag: "Ch 0", href: "chapter0.html#fractions", keys: "fractions numerator denominator reciprocal divide add subtract" },
    { title: "Exponents, Factoring, Quadratic Splitting & Logarithms", tag: "Ch 0", href: "chapter0.html#algebra-exp", keys: "powers exponents indices factoring quadratics factorials ln log" },
    { title: "Functions, Limits, Derivatives & Integrals (FTC Part I & II)", tag: "Ch 0", href: "chapter0.html#calc-basics", keys: "derivative integral chain rule product rule quotient fundamental theorem ftc" },
    { title: "All 7 Indeterminate Forms & L’Hospital’s Rule", tag: "Ch 0", href: "chapter0.html#lhospital", keys: "0/0 infinity/infinity indeterminate lhospital hospital exponential power" },
    // Unit 1 & Tutorial 1
    { title: "Improper Integrals: Type I (Infinite Limits), Type II (Discontinuity), Type III", tag: "Unit 1", href: "unit1.html#type1", keys: "type 1 type 2 type 3 improper converge diverge limit infinity" },
    { title: "Direct Comparison Test & Limit Comparison Test for Integrals", tag: "Unit 1", href: "unit1.html#comparison", keys: "comparison test limit comparison e^-x^2 improper" },
    { title: "Gamma Function Γ(n), Reduction Γ(n+1) = nΓ(n), and Γ(1/2) = √π", tag: "Unit 1", href: "unit1.html#gamma", keys: "gamma function factorial half pi reduction formula" },
    { title: "Beta Function B(m, n), Symmetry & Reflection Formula Γ(n)Γ(1−n)", tag: "Unit 1", href: "unit1.html#beta", keys: "beta function symmetry trig form sine cosine reflection euler" },
    { title: "Unit 1 Tutorial Q1–Q26 (Integral Calculus & Solution Sheet)", tag: "Tut 1", href: "tut-unit1.html#tut1-ftc", keys: "q1 q2 q3 q4 q5 q6 q7 q8 q9 q10 q11 q12 q13 q14 q15 q16 q17 q18 q19 q20 q21 q22 q23 q24 q25 q26 ln x arctan" },
    // Unit 2 & Tutorial 2
    { title: "Sequences: Increasing, Decreasing, Bounded & Monotone Convergence", tag: "Unit 2", href: "unit2.html#sequences", keys: "sequence bounded increasing decreasing monotone bounds n/(n+1)" },
    { title: "Sequence Limits, ε-N Proof & Sandwich (Squeeze) Theorem", tag: "Unit 2", href: "unit2.html#seq-limits", keys: "epsilon N proof sandwich squeeze theorem e^k n!/n^n" },
    { title: "Infinite Series: Partial Sums, Geometric, p-Series, Harmonic, Telescoping", tag: "Unit 2", href: "unit2.html#special-series", keys: "partial sum geometric a/(1-r) harmonic 1/n p-series telescoping" },
    { title: "Tests: Divergence, Integral, Comparison, Ratio, Raabe’s & Cauchy Root", tag: "Unit 2", href: "unit2.html#pos-tests", keys: "ratio test dalambert raabe root test cauchy integral test" },
    { title: "Alternating Series (Leibnitz’s Test), Absolute vs Conditional Convergence", tag: "Unit 2", href: "unit2.html#alternating", keys: "alternating leibnitz leibniz absolute conditional convergence (-1)^n" },
    { title: "Power Series, Radius of Convergence & Endpoint Testing", tag: "Unit 2", href: "unit2.html#power-series", keys: "power series radius interval of convergence endpoints (-3)^n" },
    { title: "Taylor’s & Maclaurin’s Series (1D & 2 Variables)", tag: "Unit 2", href: "unit2.html#taylor-maclaurin", keys: "taylor maclaurin polynomial approximation degree radians sqrt(17)" },
    { title: "Unit 2 Tutorial Q1–Q23 (Sequences & Series Complete Solutions)", tag: "Tut 2", href: "tut-unit2.html#tut2-seq", keys: "q1 q10 q15 q18 q19 q20 q21 q22 q23 summary of final answers" },
    // Unit 3 & Tutorial 3
    { title: "2D Limits (Path Tests, Parabola Trap, Polar Coordinates) & Continuity", tag: "Unit 3", href: "unit3.html#limits-cont", keys: "two variables limit path y=mx y=mx^2 polar continuity" },
    { title: "Partial Derivatives, Higher Partials & Radial Laplace Equation", tag: "Unit 3", href: "unit3.html#partial-diff", keys: "partial derivative mixed clairaut log(x^3+y^3+z^3-3xyz) laplace f(r)" },
    { title: "Total Differential, Multivariable Chain Rule & Implicit Differentiation", tag: "Unit 3", href: "unit3.html#chain-rule", keys: "total differential chain rule polar dx^2+dy^2 implicit" },
    { title: "Euler’s Theorem on Homogeneous Functions (Direct & Inverse Trig Forms)", tag: "Unit 3", href: "unit3.html#euler-homog", keys: "euler homogeneous degree tan^-1 cos^-1 scaling" },
    { title: "Tangent Plane, Normal Line, Linearization & Percentage Errors", tag: "Unit 3", href: "unit3.html#tangent-errors", keys: "tangent plane normal line linearization error approximation 107.784" },
    { title: "Maxima, Minima, Saddle Points (rt−s²) & Lagrange Multipliers", tag: "Unit 3", href: "unit3.html#max-min", keys: "maxima minima saddle second derivative test lagrange multipliers" },
    { title: "Gradient Vector (∇f), Directional Derivative & Scalar Potential", tag: "Unit 3", href: "unit3.html#gradient-dd", keys: "gradient nabla directional derivative steepest scalar potential" },
    { title: "Jacobians (2×2, 3×3 Determinant & Chain Rule)", tag: "Unit 3", href: "unit3.html#jacobian", keys: "jacobian determinant coordinate transformation chain rule" },
    { title: "Unit 3 Tutorial-3 (Q1–Q25) & Question Bank (Q1–Q25)", tag: "Tut 3", href: "tut-unit3.html#tut3-main", keys: "box sphere heat equation triangle cosA cosB cosC qb1 qb25" },
    // Unit 4 & Tutorial 4
    { title: "ODE Basics: Order, Degree, Separable & Substitution Methods", tag: "Unit 4", href: "unit4.html#ode-basics", keys: "order degree separable homogeneous y=vx v=x+y ode" },
    { title: "Exact ODEs (∂M/∂y = ∂N/∂x), Linear (I.F.) & Bernoulli Equations", tag: "Unit 4", href: "unit4.html#linear-bernoulli", keys: "exact integrating factor linear bernoulli y^n" },
    { title: "1st Order Higher Degree (Solvable for p, y, x) & Clairaut’s Equation", tag: "Unit 4", href: "unit4.html#clairaut", keys: "clairaut singular solution envelope solvable for p x y" },
    { title: "Wronskian Determinant & Reduction of Order (y₂ = u y₁)", tag: "Unit 4", href: "unit4.html#wronskian-reduction", keys: "wronskian linear independence reduction of order superposition" },
    { title: "Constant Coefficients: Auxiliary Roots (C.F.) & Inverse Operator 1/f(D)", tag: "Unit 4", href: "unit4.html#const-coeff", keys: "complementary function cf particular integral pi 1/f(D) failure case" },
    { title: "Method of Undetermined Coefficients & Duplication Rule", tag: "Unit 4", href: "unit4.html#undet-coeff", keys: "undetermined coefficients guess polynomial exponential sine cosine" },
    { title: "Variation of Parameters Formula (sec x, tan ax, eˣ/x²)", tag: "Unit 4", href: "unit4.html#var-param", keys: "variation of parameters wronskian sec x tan ax" },
    { title: "Euler–Cauchy Variable Coefficient ODEs (x = eᵗ, xD = θ)", tag: "Unit 4", href: "unit4.html#euler-cauchy", keys: "euler cauchy variable coefficient theta substitution ln x ivp" },
    { title: "Unit 4 Tutorials: 1st Order (Q1–17 + QB1–15) & Higher Order (Q1–16 + QB1–11)", tag: "Tut 4", href: "tut-unit4.html#tut4-first", keys: "1st order tutorial question bank higher order qb" },
    // Unit 5 & Tutorial 5
    { title: "Matrix Basics, Multiplication, Types, Trace & Cofactor Determinants", tag: "Unit 5", href: "unit5.html#mat-basics", keys: "matrix multiplication determinant symmetric orthogonal transpose trace" },
    { title: "Elementary Row Operations, Row Echelon Form (REF / RREF) & Rank", tag: "Unit 5", href: "unit5.html#echelon-rank", keys: "row operation pivot echelon ref rref rank rho" },
    { title: "Gauss–Jordan Matrix Inverse [A | I] → [I | A⁻¹]", tag: "Unit 5", href: "unit5.html#inverse-gj", keys: "gauss jordan inverse augmented matrix identity" },
    { title: "Solving Linear Systems AX = B & Rouché–Capelli Consistency", tag: "Unit 5", href: "unit5.html#linear-systems", keys: "system of equations consistent inconsistent unique infinite lambda mu" },
    { title: "Cayley–Hamilton Theorem & Computing A⁻¹ / Higher Powers", tag: "Unit 5", href: "unit5.html#cayley-hamilton", keys: "cayley hamilton characteristic polynomial inverse" },
    { title: "Eigenvalues, Eigenvectors & Golden Exam Shortcuts", tag: "Unit 5", href: "unit5.html#eigenvectors", keys: "eigenvalue eigenvector lambda trace determinant symmetric" },
    { title: "Algebraic vs Geometric Multiplicity (AM/GM), Diagonalization & A¹³", tag: "Unit 5", href: "unit5.html#diagonalization", keys: "diagonalization P^-1AP=D algebraic geometric multiplicity power A^13" },
    { title: "Unit 5 Tutorial (Q1–Q13) & Extra Questions (Q1–Q17)", tag: "Tut 5", href: "tut-unit5.html#tut5-main", keys: "matrix tutorial extra questions q1 q6 q9 q12 extra q13" },
    // Vault & Pages
    { title: "Formula & Key Definitions Vault (All 5 Units Quick Reference)", tag: "Formulas", href: "formulas.html", keys: "formula sheet cheat sheet definitions theorems quick revision" },
    { title: "Complete Tutorials & Question Banks Hub (188 Solved Problems)", tag: "Hub", href: "tutorials.html", keys: "all tutorials question banks 188 problems" }
  ];

  const COURSE_UNIT_META = [
    { id: "ch0", label: "Chapter 0 · Foundations", href: "chapter0.html" },
    { id: "unit1", label: "Unit 1 · Improper Integrals", href: "unit1.html" },
    { id: "unit2", label: "Unit 2 · Sequences & Series", href: "unit2.html" },
    { id: "unit3", label: "Unit 3 · Several Variables", href: "unit3.html" },
    { id: "unit4", label: "Unit 4 · Differential Equations", href: "unit4.html" },
    { id: "unit5", label: "Unit 5 · Matrices", href: "unit5.html" },
    { id: "tut1", label: "Unit 1 Tutorial (Q1–26)", href: "tut-unit1.html" },
    { id: "tut2", label: "Unit 2 Tutorial (Q1–23)", href: "tut-unit2.html" },
    { id: "tut3", label: "Unit 3 Tutorial + QB (50 Qs)", href: "tut-unit3.html" },
    { id: "tut4", label: "Unit 4 ODE Tutorials (59 Qs)", href: "tut-unit4.html" },
    { id: "tut5", label: "Unit 5 Matrices Tut + Extra", href: "tut-unit5.html" }
  ];

  /* --------------------------------------------------------------------------
     Theme Management
     -------------------------------------------------------------------------- */
  function initTheme() {
    const saved = Store.get("ic_theme", "light");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    const buttons = document.querySelectorAll("[data-theme-toggle]");
    function syncIcons() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      buttons.forEach((btn) => {
        btn.textContent = isDark ? "☀️" : "🌙";
        btn.title = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
      });
    }
    syncIcons();
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
          document.documentElement.removeAttribute("data-theme");
          Store.set("ic_theme", "light");
        } else {
          document.documentElement.setAttribute("data-theme", "dark");
          Store.set("ic_theme", "dark");
        }
        syncIcons();
      });
    });
  }

  /* --------------------------------------------------------------------------
     Syllabus Opener (Inline Drawer + Global Modal)
     -------------------------------------------------------------------------- */
  function buildSyllabusTableHTML() {
    const rows = SYLLABUS_DATA.units
      .map((u) => {
        const topicItems = u.topics.map((t) => `<li>${t}</li>`).join("");
        return `
          <tr>
            <td>
              <strong>${u.label}</strong><br>
              <span class="badge ${u.id === "ch0" ? "badge-warn" : ""}">${u.hours}</span>
            </td>
            <td>
              <div style="font-weight:700; margin-bottom:0.35rem;">${u.title}</div>
              <ul style="margin:0; padding-left:1.15rem; color:var(--text-muted); font-size:0.88rem;">
                ${topicItems}
              </ul>
            </td>
            <td><span class="badge badge-ok">${u.weightage}</span></td>
            <td>
              <div style="display:flex; flex-direction:column; gap:0.4rem;">
                <a class="btn btn-primary btn-sm" href="${u.href}">Open Notes →</a>
                ${u.tutHref ? `<a class="btn btn-sm" href="${u.tutHref}">📝 Tutorial Sheet</a>` : `<a class="btn btn-sm" href="tutorials.html">📝 All Tutorials</a>`}
              </div>
            </td>
          </tr>`;
      })
      .join("");

    const booksList = SYLLABUS_DATA.books.map((b) => `<li>${b}</li>`).join("");

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.9rem;">
        <p style="margin:0; color:var(--text-muted);">
          Click any <strong>Open Notes →</strong> or <strong>📝 Tutorial Sheet</strong> button below to start learning step by step.
        </p>
        <a class="btn btn-sm" href="formulas.html">📐 Open Complete Formula Vault</a>
      </div>
      <div class="table-wrap">
        <table class="syl-table">
          <thead>
            <tr>
              <th>Unit</th>
              <th>Syllabus Content</th>
              <th>Weightage</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
      <div class="lab-grid" style="margin-top:1rem;">
        <div class="box box-sym" style="margin:0;">
          <div class="box-title">🇮🇳 IKS (Indian Knowledge System)</div>
          <p style="margin:0; font-size:0.9rem;">${SYLLABUS_DATA.enrichment.iks}</p>
        </div>
        <div class="box box-why" style="margin:0;">
          <div class="box-title">🤖 AI &amp; Machine Learning Links</div>
          <p style="margin:0; font-size:0.9rem;">${SYLLABUS_DATA.enrichment.ai}</p>
        </div>
      </div>
      <div class="box box-calc" style="margin-top:1rem;">
        <div class="box-title">📚 Official Textbooks &amp; Reference Books</div>
        <ol style="margin:0.35rem 0 0; padding-left:1.3rem; font-size:0.9rem;">
          ${booksList}
        </ol>
      </div>
    `;
  }

  function initSyllabusOpener() {
    const inlineBox = document.getElementById("inline-syllabus-box");
    const inlineBody = document.getElementById("inline-syllabus-body");
    const inlineBtn = document.getElementById("inline-syllabus-toggle");
    if (inlineBox && inlineBody && inlineBtn) {
      inlineBody.innerHTML = buildSyllabusTableHTML();
      inlineBtn.addEventListener("click", () => {
        const isOpen = inlineBox.classList.toggle("open");
        inlineBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    let modal = document.getElementById("syllabus-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "syllabus-modal";
      modal.className = "modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Course Syllabus");
      modal.innerHTML = `
        <div class="modal-panel">
          <div class="modal-head">
            <h2>📋 ${SYLLABUS_DATA.courseTitle} — Official Course Syllabus (${SYLLABUS_DATA.totalHours} | ${SYLLABUS_DATA.totalWeightage})</h2>
            <button type="button" class="btn btn-sm" id="close-syllabus-modal">✕ Close</button>
          </div>
          <div class="modal-content">
            ${buildSyllabusTableHTML()}
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const closeBtn = document.getElementById("close-syllabus-modal");
    function openModal() {
      modal.classList.add("open");
    }
    function closeModal() {
      modal.classList.remove("open");
    }

    document.querySelectorAll("[data-open-syllabus]").forEach((el) => {
      el.addEventListener("click", openModal);
    });
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Global Search Across All Notes, Formulas & Tutorial Sheets (Ctrl+K)
     -------------------------------------------------------------------------- */
  function initGlobalSearch() {
    // Inject compact search button into topbar .nav-actions if missing
    const navActions = document.querySelector(".nav-actions");
    if (navActions && !navActions.querySelector("[data-open-search]")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-sm";
      btn.setAttribute("data-open-search", "");
      btn.title = "Search across all Units, Formulas & Tutorials (Ctrl+K)";
      btn.textContent = "🔍 Search All";
      navActions.insertBefore(btn, navActions.firstChild);
    }

    let modal = document.getElementById("global-search-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "global-search-modal";
      modal.className = "modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Global Course Search");
      modal.innerHTML = `
        <div class="modal-panel" style="max-width:740px;">
          <div class="modal-head">
            <h2>🔍 Search Across All Units, Formulas &amp; Tutorials</h2>
            <button type="button" class="btn btn-sm" id="close-search-modal">✕ Close</button>
          </div>
          <div class="modal-content">
            <input type="search" id="global-modal-input" class="search-input" style="width:100%; font-size:1rem; padding:0.65rem 0.9rem;" placeholder="Type a topic, test, formula, or question number (e.g., Ratio, Euler, Clairaut, Q15, Eigenvalue)..." />
            <div id="global-modal-results" class="search-results-list"></div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    function renderResults(query, container) {
      if (!container) return;
      const q = (query || "").trim().toLowerCase();
      const hits = q
        ? SEARCH_INDEX.filter(
            (item) =>
              item.title.toLowerCase().includes(q) ||
              item.tag.toLowerCase().includes(q) ||
              item.keys.toLowerCase().includes(q)
          )
        : SEARCH_INDEX.slice(0, 10);

      if (!hits.length) {
        container.innerHTML = `<div class="box box-warn" style="margin:0;">No exact topic matched "<strong>${q}</strong>". Try shorter keywords like <em>limit</em>, <em>gamma</em>, <em>ratio</em>, <em>euler</em>, <em>clairaut</em>, or <em>rank</em>.</div>`;
        return;
      }

      container.innerHTML = hits
        .slice(0, 14)
        .map(
          (item) => `
            <a class="search-result-item" href="${item.href}">
              <div>
                <div style="font-weight:700;">${item.title}</div>
                <div style="font-size:0.8rem; color:var(--text-soft);">${item.href}</div>
              </div>
              <span class="badge">${item.tag}</span>
            </a>`
        )
        .join("");
    }

    const modalInput = document.getElementById("global-modal-input");
    const modalResults = document.getElementById("global-modal-results");
    const closeBtn = document.getElementById("close-search-modal");

    function openSearch() {
      modal.classList.add("open");
      renderResults(modalInput ? modalInput.value : "", modalResults);
      if (modalInput) setTimeout(() => modalInput.focus(), 40);
    }
    function closeSearch() {
      modal.classList.remove("open");
    }

    document.querySelectorAll("[data-open-search]").forEach((el) => {
      el.addEventListener("click", openSearch);
    });
    if (closeBtn) closeBtn.addEventListener("click", closeSearch);
    if (modalInput) {
      modalInput.addEventListener("input", () => renderResults(modalInput.value, modalResults));
    }
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeSearch();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeSearch();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    });

    // Optional inline Global Search on Home Page / Tutorials Hub
    const homeInput = document.getElementById("home-global-search");
    const homeResults = document.getElementById("home-global-results");
    if (homeInput && homeResults) {
      homeInput.addEventListener("input", () => {
        if (!homeInput.value.trim()) {
          homeResults.innerHTML = "";
          return;
        }
        renderResults(homeInput.value, homeResults);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Study Modes: Quick Revision Mode & Detailed Arithmetic Hints Toggle
     -------------------------------------------------------------------------- */
  function initStudyModes() {
    const toolbar = document.querySelector(".unit-toolbar");
    const mainCol = document.querySelector(".main-col");
    if (!toolbar || !mainCol) return;

    // Insert Revision Banner above first lesson
    const banner = document.createElement("div");
    banner.className = "revision-banner";
    banner.innerHTML = `
      <span>⚡ <strong>Quick Revision Mode Active:</strong> Focusing on concepts, formulas, mistakes, exam summary &amp; final answers. Click <em>Show Steps</em> on any problem to review its calculations.</span>
      <button type="button" class="btn btn-sm" id="exit-revision-btn">Switch Back to Full Teaching Mode</button>
    `;
    const firstLesson = mainCol.querySelector(".lesson-section");
    if (firstLesson) {
      mainCol.insertBefore(banner, firstLesson);
    } else {
      mainCol.insertBefore(banner, mainCol.firstChild);
    }

    // Add study mode buttons to toolbar container
    let modeGroup = toolbar.querySelector(".study-mode-group");
    if (!modeGroup) {
      modeGroup = document.createElement("div");
      modeGroup.className = "study-mode-group";
      modeGroup.style.display = "flex";
      modeGroup.style.gap = "0.45rem";
      modeGroup.style.flexWrap = "wrap";

      const revBtn = document.createElement("button");
      revBtn.type = "button";
      revBtn.className = "btn btn-sm";
      revBtn.setAttribute("data-toggle-revision", "");
      revBtn.textContent = "⚡ Quick Revision Mode";

      modeGroup.appendChild(revBtn);

      if (document.querySelector(".calc-note")) {
        const calcBtn = document.createElement("button");
        calcBtn.type = "button";
        calcBtn.className = "btn btn-sm";
        calcBtn.setAttribute("data-toggle-calc", "");
        calcBtn.textContent = "🧮 Hide Calculation Hints";
        modeGroup.appendChild(calcBtn);
      }

      toolbar.appendChild(modeGroup);
    }

    const revBtns = document.querySelectorAll("[data-toggle-revision]");
    const exitRev = document.getElementById("exit-revision-btn");
    function setRevision(on) {
      document.body.classList.toggle("revision-mode", on);
      revBtns.forEach((b) => {
        b.textContent = on ? "📖 Exit Revision Mode" : "⚡ Quick Revision Mode";
        b.classList.toggle("btn-primary", on);
      });
    }
    revBtns.forEach((b) => {
      b.addEventListener("click", () => {
        setRevision(!document.body.classList.contains("revision-mode"));
      });
    });
    if (exitRev) exitRev.addEventListener("click", () => setRevision(false));

    const calcBtns = document.querySelectorAll("[data-toggle-calc]");
    calcBtns.forEach((b) => {
      b.addEventListener("click", () => {
        const hidden = document.body.classList.toggle("hide-calc");
        calcBtns.forEach((x) => {
          x.textContent = hidden ? "🧮 Show Calculation Hints" : "🧮 Hide Calculation Hints";
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Guided Step-by-Step Controls inside Worked Examples
     -------------------------------------------------------------------------- */
  function initStepControls() {
    const cards = document.querySelectorAll(".example-card");
    cards.forEach((card) => {
      const steps = Array.from(card.querySelectorAll(".step-card"));
      if (steps.length < 1) return;

      const finalAns = card.querySelector(".final-ans");
      const controls = document.createElement("div");
      controls.className = "step-controls";

      let visibleCount = steps.length;
      let guided = false;

      if (steps.length >= 2) {
        const btnGuided = document.createElement("button");
        btnGuided.type = "button";
        btnGuided.className = "btn btn-sm";
        btnGuided.textContent = "🧭 Practice One Step at a Time";

        const btnNext = document.createElement("button");
        btnNext.type = "button";
        btnNext.className = "btn btn-primary btn-sm";
        btnNext.textContent = "Reveal Next Step →";
        btnNext.style.display = "none";

        const btnAll = document.createElement("button");
        btnAll.type = "button";
        btnAll.className = "btn btn-sm";
        btnAll.textContent = "Show All Steps";
        btnAll.style.display = "none";

        const btnRevExpand = document.createElement("button");
        btnRevExpand.type = "button";
        btnRevExpand.className = "btn btn-sm rev-only-btn";
        btnRevExpand.textContent = "👁 Expand / Collapse Steps (Revision)";
        btnRevExpand.style.display = "none";

        const status = document.createElement("span");
        status.style.fontSize = "0.82rem";
        status.style.color = "var(--text-soft)";
        status.style.marginLeft = "auto";
        status.textContent = `Showing all ${steps.length} steps`;

        function render() {
          steps.forEach((st, idx) => {
            st.classList.toggle("step-hidden", idx >= visibleCount);
          });
          if (finalAns) {
            finalAns.style.display = visibleCount >= steps.length ? "" : "none";
          }
          if (guided) {
            btnGuided.style.display = "none";
            btnNext.style.display = visibleCount < steps.length ? "" : "none";
            btnAll.style.display = "";
            status.textContent = `Step ${visibleCount} of ${steps.length} revealed`;
          } else {
            btnGuided.style.display = "";
            btnNext.style.display = "none";
            btnAll.style.display = "none";
            status.textContent = `Showing all ${steps.length} steps`;
          }
        }

        btnGuided.addEventListener("click", () => {
          card.classList.add("rev-expanded");
          guided = true;
          visibleCount = 1;
          render();
        });

        btnNext.addEventListener("click", () => {
          if (visibleCount < steps.length) {
            visibleCount += 1;
            render();
          }
        });

        btnAll.addEventListener("click", () => {
          card.classList.add("rev-expanded");
          guided = false;
          visibleCount = steps.length;
          render();
        });

        btnRevExpand.addEventListener("click", () => {
          card.classList.toggle("rev-expanded");
        });

        controls.appendChild(btnGuided);
        controls.appendChild(btnNext);
        controls.appendChild(btnAll);
        controls.appendChild(btnRevExpand);
        controls.appendChild(status);
        card.appendChild(controls);

        // Sync visibility of revision toggle button when Quick Revision toggles
        const syncRevBtn = () => {
          btnRevExpand.style.display = document.body.classList.contains("revision-mode") ? "" : "none";
        };
        document.addEventListener("click", syncRevBtn);
      } else {
        // Single-step card still gets quick-revision toggle support
        const btnToggle = document.createElement("button");
        btnToggle.type = "button";
        btnToggle.className = "btn btn-sm";
        btnToggle.textContent = "👁 Toggle Calculation Steps";
        btnToggle.addEventListener("click", () => {
          if (document.body.classList.contains("revision-mode")) {
            card.classList.toggle("rev-expanded");
          } else {
            steps[0].classList.toggle("step-hidden");
          }
        });
        controls.appendChild(btnToggle);
        card.appendChild(controls);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Lesson Progress Tracking (Per-Unit + Home Dashboard)
     -------------------------------------------------------------------------- */
  function initProgress() {
    const unitId = document.body.getAttribute("data-unit");
    const checkboxes = document.querySelectorAll("input[data-lesson-id]");
    const saved = Store.get("ic_progress", {});

    function updateUnitBar() {
      if (!unitId) return;
      const total = checkboxes.length;
      if (!total) return;
      let done = 0;
      checkboxes.forEach((cb) => {
        if (cb.checked) done += 1;
      });
      const pct = Math.round((done / total) * 100);
      const fill = document.getElementById("unit-progress-fill");
      const label = document.getElementById("unit-progress-label");
      if (fill) fill.style.width = `${pct}%`;
      if (label) label.textContent = `${done} of ${total} items understood (${pct}%)`;
      saved[`__summary_${unitId}`] = { done, total, pct };
      Store.set("ic_progress", saved);
    }

    checkboxes.forEach((cb) => {
      const id = cb.getAttribute("data-lesson-id");
      if (saved[id]) cb.checked = true;
      cb.addEventListener("change", () => {
        saved[id] = cb.checked;
        Store.set("ic_progress", saved);
        updateUnitBar();
      });
    });

    updateUnitBar();

    // Update Home Page & Tutorials Hub unit cards
    document.querySelectorAll("[data-home-progress]").forEach((el) => {
      const uid = el.getAttribute("data-home-progress");
      const sum = saved[`__summary_${uid}`];
      if (sum && sum.total > 0) {
        el.textContent = `✓ ${sum.done}/${sum.total} complete (${sum.pct}%)`;
      }
    });

    // Update Home Dashboard if present
    const dashWrap = document.getElementById("course-dashboard-grid");
    const totalLabel = document.getElementById("dash-total-label");
    const totalFill = document.getElementById("dash-total-fill");
    if (dashWrap) {
      let totalDone = 0;
      let totalStartedMax = 0;
      let visitedModules = 0;
      dashWrap.innerHTML = COURSE_UNIT_META.map((u) => {
        const s = saved[`__summary_${u.id}`];
        if (s && s.total > 0) {
          totalDone += s.done;
          totalStartedMax += s.total;
          visitedModules += 1;
        }
        const pct = s && s.total > 0 ? s.pct : 0;
        const txt = s && s.total > 0 ? `${s.done}/${s.total} (${pct}%)` : "Not opened yet";
        return `
          <a href="${u.href}" class="dash-mini" style="text-decoration:none; color:var(--text);">
            <div style="font-weight:700; margin-bottom:0.2rem;">${u.label}</div>
            <div style="font-size:0.78rem; color:var(--text-soft);">${txt}</div>
            <div class="progress-track" style="height:6px; margin-top:0.35rem;">
              <div class="progress-fill" style="width:${pct}%;"></div>
            </div>
          </a>`;
      }).join("");

      if (totalLabel && totalFill) {
        if (visitedModules > 0) {
          const overallPct = Math.round((totalDone / totalStartedMax) * 100);
          totalLabel.textContent = `${totalDone} of ${totalStartedMax} sections marked understood across ${visitedModules} opened modules (${overallPct}%)`;
          totalFill.style.width = `${overallPct}%`;
        } else {
          totalLabel.textContent = "Tick 'Understood' checkboxes inside any unit or tutorial to build your mastery tracker!";
          totalFill.style.width = "0%";
        }
      }
    }

    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        Store.set("ic_progress", {});
        window.location.reload();
      });
    }
  }

  /* --------------------------------------------------------------------------
     Sidebar Scroll Spy & Per-Page Search Filter
     -------------------------------------------------------------------------- */
  function initSidebarAndSearch() {
    const search = document.getElementById("unit-search");
    const sections = Array.from(document.querySelectorAll(".lesson-section"));
    const tocLinks = Array.from(document.querySelectorAll(".toc-list a"));

    if (search && sections.length) {
      search.addEventListener("input", () => {
        const q = search.value.trim().toLowerCase();
        // When filtering tutorial pages with individual problem cards inside sections, match both cards and sections!
        sections.forEach((sec) => {
          const cards = Array.from(sec.querySelectorAll(".example-card"));
          if (q && cards.length > 2) {
            let anyCardHit = false;
            cards.forEach((c) => {
              const hitCard = c.textContent.toLowerCase().includes(q);
              c.style.display = hitCard ? "" : "none";
              if (hitCard) anyCardHit = true;
            });
            sec.style.display = anyCardHit || sec.textContent.toLowerCase().includes(q) ? "" : "none";
          } else {
            cards.forEach((c) => {
              c.style.display = "";
            });
            const hit = !q || sec.textContent.toLowerCase().includes(q);
            sec.style.display = hit ? "" : "none";
          }
        });
      });
    }

    if (tocLinks.length && sections.length && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              tocLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-20% 0px -65% 0px" }
      );
      sections.forEach((sec) => {
        if (sec.id) observer.observe(sec);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Interactive Quizzes
     -------------------------------------------------------------------------- */
  function initQuizzes() {
    document.querySelectorAll(".quiz-card").forEach((card) => {
      const opts = card.querySelectorAll(".quiz-opt");
      const feedback = card.querySelector(".quiz-feedback");
      opts.forEach((btn) => {
        btn.addEventListener("click", () => {
          const isCorrect = btn.getAttribute("data-correct") === "true";
          const reason = btn.getAttribute("data-reason") || "";
          opts.forEach((b) => b.classList.remove("correct", "wrong"));
          btn.classList.add(isCorrect ? "correct" : "wrong");
          if (feedback) {
            feedback.innerHTML = isCorrect
              ? `<span style="color:var(--why-accent);">✓ Correct!</span> ${reason}`
              : `<span style="color:var(--warn-accent);">✗ Not quite — let's check why:</span> ${reason}`;
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Home Page Symbol Search
     -------------------------------------------------------------------------- */
  function initHomeSymbolSearch() {
    const input = document.getElementById("symbol-search");
    if (!input) return;
    const items = document.querySelectorAll("#master-symbol-grid .sym-item");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      items.forEach((item) => {
        item.style.display = !q || item.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }

  /* --------------------------------------------------------------------------
     Interactive Unit Labs (Present on Units 1, 2, 3, and 5)
     -------------------------------------------------------------------------- */
  function initUnitLabs() {
    // Unit 1: Improper Integral Area / Convergence Lab (∫_1^b 1/x^p dx)
    const u1P = document.getElementById("lab-u1-p");
    const u1B = document.getElementById("lab-u1-b");
    const u1Out = document.getElementById("lab-u1-out");
    if (u1P && u1B && u1Out) {
      const updateU1 = () => {
        const p = parseFloat(u1P.value);
        const b = parseFloat(u1B.value);
        document.getElementById("lab-u1-pval").textContent = p.toFixed(1);
        document.getElementById("lab-u1-bval").textContent = b.toFixed(0);
        let area, formulaText, verdict;
        if (Math.abs(p - 1.0) < 0.01) {
          area = Math.log(b);
          formulaText = `ln(${b}) − ln(1) = ${area.toFixed(4)} − 0 = ${area.toFixed(4)}`;
          verdict = `Since p = 1, as b → ∞, ln(b) grows without any ceiling → DIVERGES to ∞!`;
        } else {
          area = (1 - Math.pow(b, 1 - p)) / (p - 1);
          formulaText = `(1 − ${b}^(1 − ${p.toFixed(1)})) / (${p.toFixed(1)} − 1) = ${area.toFixed(5)}`;
          if (p > 1) {
            const lim = 1 / (p - 1);
            verdict = `Since p = ${p.toFixed(1)} > 1, as b → ∞, b^(${(1 - p).toFixed(1)}) → 0, so the area settles to ${lim.toFixed(4)} → CONVERGES!`;
          } else {
            verdict = `Since p = ${p.toFixed(1)} < 1, (1 − p) = ${(1 - p).toFixed(1)} > 0, so b^(${(1 - p).toFixed(1)}) grows forever → DIVERGES to ∞!`;
          }
        }
        u1Out.innerHTML = `
          <div><strong>Finite area from 1 to ${b}:</strong> ${formulaText}</div>
          <div style="margin-top:0.35rem; color:var(--primary); font-weight:700;">${verdict}</div>
        `;
      };
      u1P.addEventListener("input", updateU1);
      u1B.addEventListener("input", updateU1);
      updateU1();
    }

    // Unit 2: Partial Sum Series Lab
    const u2Type = document.getElementById("lab-u2-type");
    const u2N = document.getElementById("lab-u2-n");
    const u2Out = document.getElementById("lab-u2-out");
    if (u2Type && u2N && u2Out) {
      const updateU2 = () => {
        const type = u2Type.value;
        const N = parseInt(u2N.value, 10);
        document.getElementById("lab-u2-nval").textContent = N;
        let sum = 0;
        let lastTerm = 0;
        let desc = "";
        for (let k = 1; k <= N; k++) {
          if (type === "geom") {
            lastTerm = Math.pow(0.5, k - 1);
            sum += lastTerm;
          } else if (type === "harmonic") {
            lastTerm = 1 / k;
            sum += lastTerm;
          } else if (type === "p2") {
            lastTerm = 1 / (k * k);
            sum += lastTerm;
          } else if (type === "alt") {
            lastTerm = (k % 2 === 1 ? 1 : -1);
            sum += lastTerm;
          }
        }
        if (type === "geom") {
          desc = `Geometric series 1 + 1/2 + 1/4 + ... approaches exact sum 2.000000 (Convergent!).`;
        } else if (type === "harmonic") {
          desc = `Harmonic series 1 + 1/2 + 1/3 + ... grows slowly forever without bound (Divergent even though aₙ → 0!).`;
        } else if (type === "p2") {
          desc = `p-series with p = 2 (1 + 1/4 + 1/9 + ...) converges to π²/6 ≈ 1.644934 (Convergent!).`;
        } else {
          desc = `Oscillatory series 1 − 1 + 1 − 1 + ... jumps endlessly between 1 and 0 (Oscillatory!).`;
        }
        u2Out.innerHTML = `
          <div><strong>Step n = ${N}:</strong> Last term a<sub>${N}</sub> = ${lastTerm.toFixed(6)} &nbsp;|&nbsp; Partial Sum S<sub>${N}</sub> = <strong>${sum.toFixed(6)}</strong></div>
          <div style="margin-top:0.35rem; color:var(--primary); font-weight:700;">${desc}</div>
        `;
      };
      u2Type.addEventListener("change", updateU2);
      u2N.addEventListener("input", updateU2);
      updateU2();
    }

    // Unit 3: Partial Derivative & Gradient Live Lab for f(x, y) = x^2 + 3xy + y^2
    const u3X = document.getElementById("lab-u3-x");
    const u3Y = document.getElementById("lab-u3-y");
    const u3Out = document.getElementById("lab-u3-out");
    if (u3X && u3Y && u3Out) {
      const updateU3 = () => {
        const x = parseFloat(u3X.value);
        const y = parseFloat(u3Y.value);
        document.getElementById("lab-u3-xval").textContent = x;
        document.getElementById("lab-u3-yval").textContent = y;
        const val = x * x + 3 * x * y + y * y;
        const fx = 2 * x + 3 * y;
        const fy = 3 * x + 2 * y;
        const mag = Math.sqrt(fx * fx + fy * fy);
        u3Out.innerHTML = `
          <div><strong>Function value:</strong> f(${x}, ${y}) = (${x})² + 3(${x})(${y}) + (${y})² = ${x*x} + ${3*x*y} + ${y*y} = <strong>${val}</strong></div>
          <div><strong>Hold y = ${y} fixed:</strong> f<sub>x</sub>(${x}, ${y}) = 2(${x}) + 3(${y}) = ${2*x} + ${3*y} = <strong>${fx}</strong></div>
          <div><strong>Hold x = ${x} fixed:</strong> f<sub>y</sub>(${x}, ${y}) = 3(${x}) + 2(${y}) = ${3*x} + ${2*y} = <strong>${fy}</strong></div>
          <div><strong>Gradient vector ∇f:</strong> ⟨${fx}, ${fy}⟩ &nbsp;|&nbsp; <strong>Max rate of increase |∇f|:</strong> √(${fx*fx} + ${fy*fy}) = √${fx*fx + fy*fy} ≈ <strong>${mag.toFixed(3)}</strong></div>
        `;
      };
      u3X.addEventListener("input", updateU3);
      u3Y.addEventListener("input", updateU3);
      updateU3();
    }

    // Unit 5: 2x2 Matrix Eigenvalue & Trace/Determinant Step-by-Step Lab
    const mInputs = ["lab-m11", "lab-m12", "lab-m21", "lab-m22"].map((id) => document.getElementById(id));
    const u5Out = document.getElementById("lab-u5-out");
    if (mInputs.every(Boolean) && u5Out) {
      const updateU5 = () => {
        const a = parseFloat(mInputs[0].value) || 0;
        const b = parseFloat(mInputs[1].value) || 0;
        const c = parseFloat(mInputs[2].value) || 0;
        const d = parseFloat(mInputs[3].value) || 0;
        const tr = a + d;
        const det = a * d - b * c;
        const disc = tr * tr - 4 * det;
        let rootsHtml = "";
        if (disc > 0) {
          const r1 = (tr + Math.sqrt(disc)) / 2;
          const r2 = (tr - Math.sqrt(disc)) / 2;
          rootsHtml = `Two distinct real eigenvalues: λ₁ = <strong>${r1.toFixed(3)}</strong>, λ₂ = <strong>${r2.toFixed(3)}</strong> (Diagonalizable!)`;
        } else if (disc === 0) {
          const r = tr / 2;
          rootsHtml = `Repeated real eigenvalue: λ = <strong>${r.toFixed(3)}</strong> (Check if Geometric Multiplicity = 2!)`;
        } else {
          const realPart = (tr / 2).toFixed(3);
          const imagPart = (Math.sqrt(-disc) / 2).toFixed(3);
          rootsHtml = `Complex conjugate eigenvalues: λ = <strong>${realPart} ± ${imagPart}i</strong>`;
        }
        u5Out.innerHTML = `
          <div><strong>Step 1 (Trace = a + d):</strong> ${a} + (${d}) = <strong>${tr}</strong></div>
          <div><strong>Step 2 (Determinant = ad − bc):</strong> (${a})(${d}) − (${b})(${c}) = ${a*d} − (${b*c}) = <strong>${det}</strong></div>
          <div><strong>Step 3 (Characteristic Equation):</strong> λ² − (${tr})λ + (${det}) = 0 &nbsp;(Discriminant Δ = (${tr})² − 4(1)(${det}) = ${disc})</div>
          <div style="margin-top:0.35rem; color:var(--primary); font-weight:700;">${rootsHtml}</div>
        `;
      };
      mInputs.forEach((inp) => inp.addEventListener("input", updateU5));
      updateU5();
    }
  }

  /* --------------------------------------------------------------------------
     Boot
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSyllabusOpener();
    initGlobalSearch();
    initStudyModes();
    initStepControls();
    initProgress();
    initSidebarAndSearch();
    initQuizzes();
    initHomeSymbolSearch();
    initUnitLabs();
  });
})();
