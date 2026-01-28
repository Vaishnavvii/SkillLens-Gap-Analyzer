# 🚀 SkillLens – Skill Gap Analyzer (Frontend)

SkillLens is a modern **Skill Gap Analysis web application** that helps users compare their existing skills with required job skills and visually identify **matched skills, missing skills, and overall skill fit**.
This repository currently contains the **frontend implementation**. Backend integration will be added later.

---

## ✨ Features

* 📊 **Interactive Skill Analytics Dashboard**
* 🎯 **Skill Match Percentage Visualization**
* 🧠 **Matched vs Missing Skills Analysis**
* 📁 **Resume Upload UI (Frontend only)**
* 🔐 **Login UI (Authentication to be integrated later)**
* 🎨 **Clean, responsive UI using Material UI**
* ⚡ Built with **React (Create React App)**

---

## 🛠️ Tech Stack

* **Frontend:** React.js (CRA)
* **Styling:** Material UI (MUI)
* **Charts & Visuals:** Custom React components
* **State Management:** React Hooks
* **API Handling:** Axios (mock/dummy data currently)

---

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI components
│   ├── Header.jsx
│   ├── Navbar.jsx
│   ├── SkillAnalyticsChart.jsx
│   ├── SkillCard.jsx
│   └── SkillMatchCircle.jsx
│
├── pages/               # Page-level components
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   └── UploadResume.jsx
│
├── services/            # API service layer (mocked)
│   └── api.js
│
├── data/                # Dummy / static data
│   └── dummyData.js
│
├── styles/              # Theme and styling configs
│   └── theme.js
│
├── App.js               # Main app component
└── index.js             # App entry point
```

---

## 🚧 Project Status

🔨 **Frontend: Completed (UI + Logic)**
⏳ **Backend: Planned**

Upcoming backend features:

* Authentication (JWT)
* Resume parsing
* Skill extraction & comparison
* Database integration

---

## ▶️ Getting Started

### Prerequisites

* Node.js (v16+ recommended)
* npm or yarn

### Installation

```bash
git clone https://github.com/Vaishnavvii/SkillLens-Gap-Analyzer.git
cd SkillLens-Gap-Analyzer
npm install
```

### Run the App

```bash
npm start
```

The app will run at:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 📌 Future Enhancements

* Backend integration with Spring Boot / Node.js
* Real resume parsing
* Role-based skill recommendations
* Authentication & authorization
* Deployment (Netlify / Vercel)

---

## 👩‍💻 Author

**Vaishnavi**
🎓 B.Tech CSE (Cyber Security) | PG-DAC Student
💻 Aspiring Java / Full Stack Developer

---

⭐ If you like this project, don’t forget to **star the repo**!
