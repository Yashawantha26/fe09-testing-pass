# 🧪 FE-09 — Testing Pass

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-AI%20Engineering-6366f1?style=for-the-badge" alt="Frontend AI Engineering" />
  <img src="https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-7-646cff?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Vitest-Testing-6e9f18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/Playwright-E2E-2ead33?style=for-the-badge&logo=playwright&logoColor=white" alt="Playwright" />
</p>

<p align="center">
  <strong>Reliable UI. Automated tests. Confident shipping.</strong>
</p>

<p align="center">
  A testing-focused React application built for the <strong>Frontend AI Engineering — FE-09 Testing Pass</strong> assignment.
</p>

---

## ✨ Overview

**FE-09 Testing Pass** is a React application designed around a real-world frontend testing workflow.

The project demonstrates how to build a reliable UI and verify it using:

* 🧪 **Vitest** for fast unit and component testing
* ♿ **React Testing Library** for user-focused component testing
* 🎭 **Playwright** for end-to-end browser testing
* 🤖 **Mocked AI responses** so tests never depend on a real AI API
* ⚙️ **GitHub Actions** for automated CI testing
* 🚀 **Vite** for a fast React development experience

The goal is simple:

> **If the code changes, the tests should tell us whether the experience still works.**

---

## 🎯 FE-09 Assignment Goals

| Requirement                 | Status |
| --------------------------- | ------ |
| Vitest setup                | ✅      |
| React Testing Library       | ✅      |
| Meaningful component tests  | ✅      |
| Chat message renderer tests | ✅      |
| Pending state               | ✅      |
| Streaming state             | ✅      |
| Error state                 | ✅      |
| Validated form testing      | ✅      |
| Tool-result testing         | ✅      |
| Role & label based queries  | ✅      |
| AI route mocking            | ✅      |
| Playwright E2E test         | ✅      |
| GitHub Actions CI           | ✅      |
| Production build            | ✅      |

---

## 🧩 What Is Tested?

### 💬 Chat Message Renderer

The chat renderer covers multiple UI states:

```text
User Message
     ↓
Assistant Message
     ↓
Tool Result
     ↓
Pending
     ↓
Streaming
     ↓
Error
```

This makes the chat interface one of the highest-risk areas of the application and therefore a major testing target.

---

### 📝 Validated Form

The form tests real user interactions:

* Empty submission
* Validation message
* Accessible label
* Valid message submission
* Button interaction

Tests interact with the UI the same way a real user would.

---

### 🛠️ Tool Result

The tool-result component verifies:

* Tool name
* Returned result
* Accessible section labeling

---

## 🧪 Testing Strategy

This project follows a layered testing approach:

```text
              ┌─────────────────────┐
              │      GitHub CI      │
              └──────────┬──────────┘
                         │
              ┌──────────▼──────────┐
              │    Playwright E2E   │
              │   Primary User Flow │
              └──────────┬──────────┘
                         │
              ┌──────────▼──────────┐
              │       Vitest        │
              │ Component Testing   │
              └──────────┬──────────┘
                         │
              ┌──────────▼──────────┐
              │ React Testing Lib.  │
              │ User-focused tests  │
              └─────────────────────┘
```

### Why this approach?

Because a test should verify **what the user experiences**, not how the CSS or component internals happen to be implemented.

That's why this project prefers:

```js
screen.getByRole()
screen.getByLabelText()
screen.getByText()
```

instead of:

```js
getByTestId()
```

---

## 🤖 AI Testing Philosophy

AI-assisted development becomes much more powerful when the AI can verify its own changes.

The workflow is:

```text
AI-assisted code
      ↓
Run tests
      ↓
Test fails
      ↓
Inspect failure
      ↓
Fix implementation
      ↓
Run tests again
      ↓
All green ✅
```

This creates a feedback loop where tests act as a safety net for AI-assisted coding.

---

## 🗂️ Project Structure

```text
fe09-testing-pass/
│
├── 📁 .github/
│   └── 📁 workflows/
│       └── test.yml
│
├── 📁 src/
│   ├── 📁 components/
│   │   ├── ChatMessage.jsx
│   │   ├── ChatMessage.test.jsx
│   │   ├── ValidatedForm.jsx
│   │   ├── ValidatedForm.test.jsx
│   │   ├── ToolResult.jsx
│   │   └── ToolResult.test.jsx
│   │
│   ├── 📁 test/
│   │   └── setup.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── 📁 tests/
│   └── primary-flow.spec.js
│
├── playwright.config.js
├── vitest.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚡ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Yashawantha26/fe09-testing-pass.git
```

### 2. Enter the project

```bash
cd fe09-testing-pass
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start development server

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## 🧪 Run Tests

### Vitest

Run the component test suite:

```bash
npm test
```

### Watch Mode

```bash
npm run test:watch
```

### Playwright

Run end-to-end tests:

```bash
npm run test:e2e
```

### Production Build

```bash
npm run build
```

---

## 🔒 AI API Safety

The automated tests **never call a real AI API**.

AI routes are mocked during testing so the test suite remains:

* ⚡ Fast
* 💰 Free
* 🔐 Safe
* 🎯 Deterministic
* 🌐 Independent of external services

This also prevents API keys from being required during CI.

---

## ⚙️ Continuous Integration

GitHub Actions automatically runs the testing pipeline on:

```text
Push
  ↓
Pull Request
  ↓
Install dependencies
  ↓
Run Vitest
  ↓
Install Playwright
  ↓
Run E2E tests
  ↓
Green ✅
```

A failing test causes the CI workflow to fail, preventing broken changes from being merged.

---

## 📊 Quality Checklist

```text
✅ Component behavior tested
✅ Accessible queries
✅ User-focused assertions
✅ Multiple chat states
✅ Form validation
✅ Tool result verification
✅ E2E primary flow
✅ AI route mocked
✅ CI automation
✅ Production build verified
```

---

## 🛠️ Tech Stack

| Technology                  | Purpose                  |
| --------------------------- | ------------------------ |
| ⚛️ React                    | UI                       |
| ⚡ Vite                      | Development & build      |
| 🧪 Vitest                   | Unit/component testing   |
| 🧑‍💻 React Testing Library | User-focused UI testing  |
| 🎭 Playwright               | End-to-end testing       |
| 🤖 Mock API                 | Deterministic AI testing |
| ⚙️ GitHub Actions           | Continuous integration   |
| 📦 npm                      | Package management       |

---

## 🚀 Deployment

The application is production-build ready with:

```bash
npm run build
```

The generated production files are placed inside:

```text
dist/
```

This makes the project compatible with modern frontend deployment platforms such as Vercel.

---

## 🎓 Assignment

**Track:** Frontend AI Engineering
**Assignment:** FE-09 — Testing Pass
**Phase:** Build / Polish
**Week:** 6

### Why Testing Matters

> **Tests are not just for finding bugs. They are a feedback system that lets developers — and AI coding assistants — move faster with confidence.**

---

## 👨‍💻 Author

### Yashawantha H M

**Computer Science & Engineering Student**

Building projects in:

```text
Frontend Development
AI Engineering
Full-Stack Development
Testing & Automation
```

<p align="center">

⭐ If you find this project useful, consider giving it a star!

<br/>

<strong>Built with React • Tested with Vitest • Verified with Playwright • Automated with GitHub Actions</strong>

</p>
