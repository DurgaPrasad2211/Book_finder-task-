Book Finder App 📚

Overview :

Book Finder is a simple and elegant web application built with React (Vite) and Tailwind CSS.
It allows users to search for books using the Open Library API, view book details (title, author, cover), and save favorites — all while maintaining data persistence with localStorage.


---

User Persona

Name: Alex
Occupation: College Student
Need: Alex wants to easily search for books, browse through results, and save favorite titles for later reading.


---

 Tech Stack

Framework: React (Vite)

Styling: Tailwind CSS

Data Source: Open Library API

State Management: React Hooks (useState, useEffect)

Persistence: Browser localStorage



---

 Features :

✅ Search books by title using the Open Library API
✅ Display title, author(s), and cover image
✅ Add or remove favorites 
✅ Favorites persist via localStorage
✅ Pagination (Next / Previous page support)
✅ New: Reset button to instantly clear the search box and results
✅ Clear all favorites with one click 
✅ Fully responsive design with Tailwind CSS
✅ Clean, minimal, mobile-friendly layout


---
 Usage Guide

1. Type a book title (e.g., “Harry Potter”) in the search bar.


2. Click Search to fetch matching books.


3. Browse results and click ❤️ Add Favorite to save any book.


4. Your favorites are automatically saved — even after refreshing.


5. Use 💔 Remove Favorite or  Clear All to manage them.


6. Click Reset anytime to clear the search input and results (favorites stay intact).


7. Use Next / Previous buttons to explore multiple result pages.




---

 Setup Instructions :

1️ Create the Vite Project

npm create vite@latest book-finder
cd book-finder
npm install

2️ Install Tailwind CSS

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

Edit tailwind.config.js:

content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

Then, in src/index.css (or main.css), add:

@tailwind base;
@tailwind components;
@tailwind utilities;

3️ Add Files

Replace src/App.jsx with the provided final version.
Create all components inside /src/components/:

SearchBar.jsx

BookList.jsx

Favorites.jsx

Pagination.jsx

utils/coverUrl.js


4️ Run the App

npm run dev

Then open http://localhost:5173.


---

API Reference :

Endpoint:

https://openlibrary.org/search.json?title={bookTitle}&page={pageNumber}

Example:

https://openlibrary.org/search.json?title=harry+potter&page=1

Response Fields:

title — Book title

author_name — Array of authors

cover_i — Cover image ID

key — Unique book identifier



---

LocalStorage Key :

Key	Description

favorites	Stores all books the user marked as favorites



---

Challenge Levels

Level	Requirement	Status

Level 1	AI collaboration link (ChatGPT thread)	
Level 2	Working deployed app (CodeSandbox)
Level 3	Code shared with README	



---

Folder Structure :

src/
├── components/
│   ├── SearchBar.jsx
│   ├── BookList.jsx
│   ├── Favorites.jsx
│   ├── Pagination.jsx
│   └── utils/
│       └── coverUrl.js
├── App.jsx
├── main.jsx
└── index.css


---

Possible Enhancements :

* Add filters (e.g., by author or publication year)
* Add dark mode 
* Book details popup (fetching extra info from Open Library)
* Loading spinner animation instead of “Loading…”


---

Working with AI:

this project was built with guidance from ChatGPT(openAI) to demonstrate:

*requriement interpretation
*solution design

---

Author :

Name: Durga Prasad Vasamsetty
Email:vasamsettydurgaprasad22@gmail.com
Challenge: Take-Home Challenge — Book Finder
Built With: React + Tailwind + Vite
API: Open Library
