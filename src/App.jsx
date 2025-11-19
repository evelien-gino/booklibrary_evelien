// src/App.jsx
import React from "react";
import BookCard from "./components/BookCard";
import "./index.css";

const books = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    year: 1960,
    description: "A moving story about justice and childhood in the American South."
  },
  {
    id: 2,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    genre: "Non-Fiction",
    year: 2011,
    description: "Big-picture history of humanity that changes how you view civilization."
  },
  {
    id: 3,
    title: "The Girl with the Dragon Tattoo",
    author: "Stieg Larsson",
    genre: "Mystery",
    year: 2005,
    description: "A gripping mystery with a compelling heroine and dark secrets."
  },
  {
    id: 4,
    title: "1984",
    author: "George Orwell",
    genre: "Fiction",
    year: 1949,
    description: "Dystopian novel exploring surveillance, power, and truth."
  },
  {
    id: 5,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    genre: "Non-Fiction",
    year: 2011,
    description: "A deep dive into human decision-making and cognitive biases."
  }
];

function mostCommonGenre(list) {
  const counts = {};
  list.forEach(book => counts[book.genre] = (counts[book.genre] || 0) + 1);
  let topGenre = null, topCount = 0;
  Object.entries(counts).forEach(([genre, count]) => {
    if (count > topCount) { topCount = count; topGenre = genre; }
  });
  return topGenre ?? "N/A";
}

export default function App() {
  const totalBooks = books.length;
  const commonGenre = mostCommonGenre(books);
  const currentYear = new Date().getFullYear();

  return (
    <div className="app-container">
      <header className="header">
        <h1>My Book Collection</h1>
        <p className="subtitle">Books That Changed My Perspective</p>
      </header>

      <main>
        <section className="books-list">
          {books.map(book => (
            <BookCard key={book.id} {...book} />
          ))}
        </section>

        <section className="summary">
          <p><strong>Total books:</strong> {totalBooks}</p>
          <p><strong>Most common genre:</strong> {commonGenre}</p>
        </section>
      </main>

      <footer className="footer">
        <p>Your Name • your.email@example.com • © {currentYear} Book Lover</p>
      </footer>
    </div>
  );
}