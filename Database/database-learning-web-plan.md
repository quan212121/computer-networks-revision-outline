# Database Learning Website Implementation Plan

> **For agentic workers:** Implement task by task with review checkpoints. Checkboxes track each step.

**Goal:** Build an offline Vietnamese learning website that teaches the reasoning and MySQL 8 syntax needed to solve the provided library SQL and mini-market ERD exam.

**Architecture:** Use a small static site with semantic HTML content, one stylesheet, and vanilla JavaScript for navigation, answer reveals, copy buttons, scratchpads, and quiz feedback. SQL snippets are educational text only; no query is executed or sent elsewhere.

**Tech Stack:** HTML5, CSS, vanilla JavaScript; no framework or external dependency.

---

## File Responsibilities

- `Database/index.html`: landing page and links to each lesson feature.
- `Database/lessons/foundations.html`: schema, key, and SQL analysis foundations.
- `Database/lessons/sql-method.html`: repeatable query-solving method.
- `Database/lessons/library-sql.html`: library exam schema and exercises a–h.
- `Database/lessons/supermarket-erd.html`: mini-market ERD and relational mapping.
- `Database/lessons/syntax-reference.html`: concise MySQL 8 syntax reference.
- `Database/assets/styles/site.css`: shared layout, typography, syntax-block presentation, responsive behavior, focus states, and reduced-motion support.
- `Database/assets/scripts/site.js`: shared navigation enhancements, copy-code controls, quiz feedback, and scratchpad clearing. Do not use `eval`, SQL parsers, network calls, or persistent storage.
- `Database/assets/scripts/features/quiz.js`: pure quiz answer comparison, exposed for browser use and Node tests without DOM dependencies.
- `Database/tests/quiz.test.cjs`: built-in Node tests for choice grading; no test framework dependency.
- `Database/database-learning-web-spec.md`: approved product and content scope.

## Task 0: Test the Quiz Grading Rule First

**Files:**
- Create: `Database/assets/scripts/features/quiz.js` as an empty module shell
- Create: `Database/tests/quiz.test.cjs`

- [ ] Write a Node test that first asserts `isCorrectChoice` is exported, then—once it exists—checks matching and non-matching choices.
- [ ] Run `node --test Database/tests/quiz.test.cjs`; confirm the initial failure is an assertion that the API is missing.
- [ ] Implement the smallest pure `isCorrectChoice(selected, expected)` function and expose it through CommonJS for Node and a browser global for the static site.
- [ ] Re-run the test and confirm matching returns `true` while a different choice returns `false`.

## Task 1: Build the Offline Site Shell

**Files:**
- Create: `Database/index.html`
- Create: `Database/assets/styles/site.css`
- Create: `Database/assets/scripts/site.js`
- Modify: `Database/assets/scripts/features/quiz.js`
- Create: `Database/lessons/foundations.html`
- Create: `Database/lessons/sql-method.html`
- Create: `Database/lessons/library-sql.html`
- Create: `Database/lessons/supermarket-erd.html`
- Create: `Database/lessons/syntax-reference.html`

- [ ] Add semantic page landmarks: header, navigation, main learning area, and footer.
- [ ] Add relative navigation links for Start, Foundations, SQL Method, Library Exam, Mini-market ERD, and Syntax Reference.
- [ ] Give each lesson page a semantic title, breadcrumb back to `../index.html`, and the shared navigation.
- [ ] Link only local CSS and JavaScript files from every page using the correct relative path; do not add CDN resources, package files, or a backend.
- [ ] Load `quiz.js` before `site.js` on pages containing interactive quizzes.
- [ ] Make the lesson navigation horizontally scrollable on narrow screens, with visible keyboard focus.
- [ ] Add focus-visible styles and a `prefers-reduced-motion` rule.

**Verify:**
- Open `Database/index.html` and each lesson page directly in a browser.
- Confirm all relative links, CSS, and JavaScript load offline and the console has no JavaScript errors.

## Task 2: Teach Schema Reading and SQL Problem Decomposition

**Files:**
- Create: `Database/lessons/foundations.html`
- Create: `Database/lessons/sql-method.html`

- [ ] Explain table, row, column, PK, FK, composite PK, and why `MuonTra` needs a composite key.
- [ ] Show the library schema and key paths: `TacGia.SachID → Sach.SachID`, `Sach.SachID → Quyen.SachID`, and `Quyen.QuyenID → MuonTra.QuyenID`.
- [ ] Teach the repeatable analysis order: output columns → source tables → join path → row conditions → grouping → sorting.
- [ ] Include a worked example that maps each requested output column and condition to its source table before showing SQL.
- [ ] Include a MySQL 8 quick-reference card for aliases, `JOIN ... ON`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `COUNT`, `DISTINCT`, `EXISTS`, `CURDATE`, and `DATEDIFF`.

**Verify:**
- Confirm the schema and worked example use the same table and column names as the supplied exam image.
- Confirm MySQL-specific date functions are labelled as MySQL 8 syntax.

## Task 3: Teach Library Queries a–d

**Files:**
- Modify: `Database/lessons/library-sql.html`

- [ ] For each task a–d, include the prompt, a “think first” checklist, a SQL textarea, stepwise hints, a closed solution disclosure, and an explanation of every clause.
- [ ] Cover exact author matching and show `LIKE` only as a clearly labelled “contains text” variation.
- [ ] Explain why query b joins `TacGia` to `Sach` on `SachID` and why `DISTINCT` may be useful.
- [ ] Explain overdue-loan conditions, `CURDATE()`, and the optional `NgayTra IS NULL` safeguard.
- [ ] Explain date-range filtering with inclusive start and exclusive end for July 2015.
- [ ] Explain that `COUNT(*)` counts loan records and why `GROUP BY` uses the selected category.

**Verify:**
- Confirm each textarea has a visible label and each hint/solution disclosure starts closed.
- Review the query clauses against the stated exam requirements.

## Task 4: Teach Library Queries e–h

**Files:**
- Modify: `Database/lessons/library-sql.html`

- [ ] Use the same guided exercise structure for tasks e–h.
- [ ] Explain late-fee arithmetic using `DATEDIFF(actual_return, due_date) * daily_fee`.
- [ ] Explain `NOT EXISTS` as “there is no borrowed copy in this category,” not merely “one copy is available.”
- [ ] Explain `GROUP BY` with `HAVING COUNT(DISTINCT DocGiaID) = 2` for books borrowed by both named readers.
- [ ] Explain descending category counts with `ORDER BY ... DESC`.
- [ ] Add one transfer question that changes the requested reader IDs or month without giving away the answer immediately.

**Verify:**
- Confirm each query joins only through keys from the schema.
- Confirm aggregate filters use `HAVING`, while ordinary row filters use `WHERE`.

## Task 5: Teach the Mini-market ERD

**Files:**
- Create: `Database/lessons/supermarket-erd.html`

- [ ] Present the ERD as a readable responsive diagram with text alternatives.
- [ ] Teach how to extract entities, attributes, candidate keys, and relationships from nouns and verbs in the scenario.
- [ ] Show `NhomHang 1:N MatHang`, `KhachHang 1:N HoaDon`, and `NhanVien 1:N HoaDon`.
- [ ] Show `MatHang N:N Kho` resolved by `TonKho(MaMatHang, MaKho, SoLuongTon)`.
- [ ] Show `HoaDon N:N MatHang` resolved by `ChiTietHoaDon(MaHD, MaMatHang, SoLuong, DonGiaBan, PhanTramKhuyenMai)`.
- [ ] Explain why price and discount belong to the invoice line and why both bridge tables use composite keys.
- [ ] Include MySQL 8 `CREATE TABLE` examples with PK, FK, and matching data types for the two bridge tables.

**Verify:**
- Check every ERD connector's cardinality against its table keys.
- Confirm all many-to-many relationships are resolved through a bridge table.
- Confirm the diagram remains understandable on a narrow screen without relying on color alone.

## Task 6: Add Learning Interactions

**Files:**
- Modify: `Database/index.html`
- Modify: `Database/lessons/*.html`
- Modify: `Database/assets/scripts/site.js`
- Modify: `Database/assets/styles/site.css`

- [ ] Implement section navigation that updates the active state and scrolls to the selected lesson.
- [ ] Add copy buttons that copy only the associated SQL solution and announce success/failure in an `aria-live` status.
- [ ] Add a reset control for each scratchpad; scratchpad text must remain in memory only and must not be executed or stored.
- [ ] Implement choice-based self-check questions with correct/incorrect feedback and a short explanation.
- [ ] Keep all answer and hint sections hidden until the learner opens them.

**Verify:**
- Use mouse and keyboard to operate navigation, answer disclosures, copy controls, quiz choices, and scratchpad reset.
- Confirm JavaScript never reads SQL textarea values; reset only clears the selected textarea and nothing is persisted.
- Confirm there are no `fetch`, XHR, `eval`, or storage calls.

## Task 7: Final Browser and Syntax Check

**Files:**
- Verify: `Database/index.html`
- Verify: `Database/lessons/*.html`
- Verify: `Database/assets/styles/site.css`
- Verify: `Database/assets/scripts/site.js`
- Verify: `Database/assets/scripts/features/quiz.js`
- Verify: `Database/tests/quiz.test.cjs`

- [ ] Run `node --test Database/tests/quiz.test.cjs`; expect all grading tests to pass.
- [ ] Run `node --check Database/assets/scripts/site.js` and `node --check Database/assets/scripts/features/quiz.js`; expect exit code 0 for both.
- [ ] Serve the folder with `python3 -m http.server 8766 --directory Database` and open `http://localhost:8766/`.
- [ ] Test all six navigation targets, all a–h hint/solution toggles, copy actions, quizzes, and the ERD section.
- [ ] Check desktop and narrow/mobile widths; verify keyboard focus and labels.
- [ ] Check browser console and network activity; expect no JavaScript errors and no external requests.
- [ ] Stop the local server after verification.

## Spec Coverage Review

- MySQL 8 and offline operation: Tasks 1, 2, and 7.
- Schema and repeatable query reasoning: Task 2.
- All library questions a–h and SQL syntax explanations: Tasks 3 and 4.
- Mini-market ERD, cardinality, bridge tables, and DDL: Task 5.
- Scratchpads, hints, solutions, copy, and quizzes: Task 6.
- Quiz grading logic tests: Task 0.
- Keyboard use, responsive layout, and no external execution: Tasks 1, 6, and 7.

## Self-review

- No unresolved placeholders remain in the implementation sequence.
- Lesson content is split into feature pages; shared UI interactions live in the assets scripts.
- The plan matches the approved limit: no MySQL execution, no backend, no dependencies, no persistence, and no external requests.
