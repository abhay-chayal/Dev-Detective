# 🕵️‍♂️ Dev-Detective

**Dev-Detective** is a GitHub User Search and Comparison web application built using modern JavaScript concepts such as **Fetch API**, **Async/Await**, and **Promises**.  
The application allows users to search any GitHub profile in the world and also compare two developers in **Battle Mode**.

This project was developed as part of **Week 3 – Data Integration Phase** at **Prodesk IT Internship Program**.

---

## 🚀 Features

### 🔍 Single Search Mode
- Search any GitHub user by username
- Displays:
  - Profile avatar
  - Name & username
  - Bio
  - Followers count
  - Account creation date
- Fetches and displays **Top 5 latest repositories**
- Clickable repository links (opens in new tab)
- Graceful error handling for invalid users
- Loading indicator during API calls

---

### ⚔️ Battle Mode (Advanced)
- Compare **two GitHub developers simultaneously**
- Fetches both profiles in parallel using `Promise.all()`
- Compares developers based on:
  - Followers count
  - Public repositories
- Highlights:
  - 🟢 Winner
  - 🔴 Loser
- Clean side-by-side UI for easy comparison

---

## 🛠️ Tech Stack

- **HTML5** – Structure
- **CSS3** – Glassmorphism UI & animations
- **JavaScript (ES6+)**
  - Fetch API
  - Async/Await
  - Promises
- **GitHub REST API**

---

## 📸 UI Preview

> Modern dark UI with neon highlights inspired by real-world developer tools.

---

## ⚙️ How It Works

1. User enters a GitHub username
2. App fetches user data from GitHub API
3. Repository data is fetched using `repos_url`
4. Data is dynamically rendered on the UI
5. In Battle Mode, both profiles are fetched in parallel and compared

---

## 🧠 Key Concepts Implemented

- REST API integration
- Asynchronous JavaScript
- Error handling (`try...catch`)
- Loading states
- Dynamic DOM manipulation
- Modular and reusable functions

---

## 📂 Project Structure

Dev-Detective/
│
├── index.html
├── styles.css
├── scripts.js
└── README.md


---

## 🧪 Example API Used

https://api.github.com/users/{username}


---

## 🧑‍💻 Developer

**Abhay Chayal**  
Frontend / Full Stack Developer Intern – Prodesk IT  

GitHub: https://github.com/abhay-chayal

---

## 📌 Acknowledgements

- GitHub REST API
- Prodesk IT Internship Program

---

## ⭐ Future Enhancements

- Total stars-based comparison
- Search history
- Dark/Light mode toggle
- Mobile responsiveness improvements

---

⭐ If you like this project, consider giving it a star!
