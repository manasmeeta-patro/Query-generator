import React, { useState } from 'react';
import quotes from './Quotes';
import './App.css';

function App() {
  const getRandomQuote = () => quotes[Math.floor(Math.random() * quotes.length)];

  const [quote, setQuote] = useState(getRandomQuote());

  const handleNewQuote = () => setQuote(getRandomQuote());

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${quote.text}" - ${quote.author}`);
    alert("Copied to clipboard!");
  };

  return (
    <div className="app">
      <div className="quote-box">
        <p className="quote-text">“{quote.text}”</p>
        <p className="quote-author">— {quote.author}</p>
        <div className="buttons">
          <button onClick={handleNewQuote}>New Quote</button>
          <button onClick={handleCopy}>Copy</button>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
              `"${quote.text}" - ${quote.author}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tweet
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
