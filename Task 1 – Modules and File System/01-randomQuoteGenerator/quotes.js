const quotes=["Success is not final, failure is not fatal.",
  "Believe you can and you're halfway there.",
  "Don't watch the clock; do what it does. Keep going.",
  "Push yourself, because no one else is going to do it for you.",
  "Dream big and dare to fail."
];
function getRandomQuote(){
  const randomIndex=Math.floor(Math.random()*quotes.length);
  return quotes[randomIndex];
}
module.exports=getRandomQuote;