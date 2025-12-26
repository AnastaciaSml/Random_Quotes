const quotes = [
    "Life is what happens when you are busy making other plans. John Lennon",
    "In the middle of difficulty lies opportunity. Albert Einstein",
    "Choose a job you love, and you will never have to work a day in your life. Confucius"
];
const quoteElement = document.getElementById("quote");
const generateBtn =document.getElementById("generate-btn");

function generateRuadomQuote() {
    const randomeIndex = Math.floor(Math.random() * quotes.length);
    const randomeQuote = quotes[randomeIndex];
    quoteElement.textContent =randomeQuote;
}

generateBtn.addEventListener("click", generateRuadomQuote);

// generateRuadomQuote();