import { useState, useEffect } from 'react'
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css'

function App() {
  const quotes = [
    { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
    { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
    { text: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory House" }
  ];

  const [quote, setQuote] = useState({ text: "", author: "" });

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }, []);

  return (
    <div className="container">
      <div className="card">
        <div id="quote-box" className="quote-box">
          <div className="quote-text">
            <p id="text">{quote.text}</p>
            <p id="author">- {quote.author}</p>
          </div>

          <div className="quote-actions">
            <button
              id="new-quote"
              onClick={() => {
                const randomIndex = Math.floor(Math.random() * quotes.length);
                setQuote(quotes[randomIndex]);
              }}
              className="p-2 bg-blue-500 text-white rounded"
            >
              New Quote
            </button>
            <a
              id="tweet-quote"
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                `"${quote.text}" - ${quote.author}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 text-blue-400 text-xl"
            >
              <i className="fa-brands fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App
