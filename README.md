Movie Database App
A simple React application built using React Router v6 to practice routing, dynamic parameters, and query string handling.

📌 Task Overview

The task was to build a mini movie browsing app with the following pages:

A Home Page that lists movie titles

A Movie Detail Page that displays a movie’s ID using URL params

A Search Page that filters movies using query parameters

This project focuses on learning routing concepts in React.

✅ Features Implemented
✔ Routing

Implemented React Router with multiple routes

Navigation using <Link>

✔ Home Page (/)

Displays a welcome message

Shows a list of movies

Clicking a movie navigates to its detail page

✔ Movie Detail Page (/movie/:id)

Uses useParams()

Reads movie ID from the URL

Displays: “Now showing details for Movie #ID”

✔ Search Page (/search)

Includes a “Filter by Comedy” button

Uses useSearchParams()

Updates URL to /search?genre=comedy

Displays the current selected genre

<img width="1920" height="1080" alt="Screenshot (13)" src="https://github.com/user-attachments/assets/978cd14f-115a-4c3f-9773-87e955e22dbc" />


🚀 How to Run the Project
npm install
npm run dev


Then open the local URL shown in the terminal.
📊 Screenshots

