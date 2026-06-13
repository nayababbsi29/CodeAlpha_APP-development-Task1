import React, { useState } from "react";
import "./App.css";

function App() {
  const [cards, setCards] = useState([
    { question: "What is React?", answer: "A JavaScript library for building user interfaces." },
    { question: "What is JSX?", answer: "JavaScript XML syntax used in React." },
    { question: "What is HTML?", answer: "HyperText Markup Language." },
    { question: "What is CSS?", answer: "Used for styling web pages." },
    { question: "What is JavaScript?", answer: "A programming language for web development." },
    { question: "What is a Component?", answer: "A reusable piece of UI in React." },
    { question: "What is useState?", answer: "A React Hook for managing state." },
    { question: "What is DOM?", answer: "Document Object Model." },
    { question: "What is Git?", answer: "A version control system." },
    { question: "What is API?", answer: "Application Programming Interface." }
  ]);

  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const nextCard = () => {
    setCurrent((prev) => (prev + 1) % cards.length);
    setShowAnswer(false);
  };

  const prevCard = () => {
    setCurrent((prev) => (prev - 1 + cards.length) % cards.length);
    setShowAnswer(false);
  };

  const addCard = () => {
    if (!question.trim() || !answer.trim()) {
      alert("Enter Question and Answer");
      return;
    }

    setCards([...cards, { question, answer }]);
    setQuestion("");
    setAnswer("");
  };

  const loadCurrent = () => {
    setQuestion(cards[current].question);
    setAnswer(cards[current].answer);
  };

  const editCard = () => {
    if (!question.trim() || !answer.trim()) {
      alert("Click Load Current first, then edit.");
      return;
    }

    const updated = [...cards];
    updated[current] = {
      question: question,
      answer: answer,
    };

    setCards(updated);
    setQuestion("");
    setAnswer("");
  };

  const deleteCard = () => {
    if (cards.length === 1) {
      alert("At least one card must remain.");
      return;
    }

    if (!window.confirm("Delete this flashcard?")) return;

    const updated = cards.filter((_, index) => index !== current);

    setCards(updated);
    setCurrent(0);
    setShowAnswer(false);
  };

  return (
    <div className="container">
      <h1>📚 Flashcard Quiz App</h1>

      <p className="counter">
        Card {current + 1} of {cards.length}
      </p>

      <div className="card">
        <h2>{cards[current].question}</h2>

        {showAnswer && (
          <p className="answer">{cards[current].answer}</p>
        )}

        <button
          className="show-btn"
          onClick={() => setShowAnswer(!showAnswer)}
        >
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </button>
      </div>

      <div className="nav">
        <button onClick={prevCard}>⬅ Previous</button>
        <button onClick={nextCard}>Next ➡</button>
      </div>

      <div className="form">
        <h3>Manage Flashcards</h3>

        <input
          type="text"
          placeholder="Enter Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <div className="action-buttons">
          <button onClick={addCard}>➕ Add</button>
          <button onClick={loadCurrent}>✏ Load Current</button>
          <button onClick={editCard}>📝 Edit</button>
          <button onClick={deleteCard}>🗑 Delete</button>
        </div>
      </div>

      <footer>
        Developed for CodeAlpha Internship
      </footer>
    </div>
  );
}

export default App;


