const quotes = [
  { "q": "No act of kindness, no matter how small, is ever wasted.", "a": "Aesop" },
  { "q": "Kindness is the language which the deaf can hear and the blind can see.", "a": "Mark Twain" },
  { "q": "Be kind whenever possible. It is always possible.", "a": "Dalai Lama" },
  { "q": "A warm smile is the universal language of kindness.", "a": "William Arthur Ward" },
  { "q": "Kindness begins with the understanding that we all struggle.", "a": "Charles Glassman" },
  { "q": "Wherever there is a human being, there is an opportunity for kindness.", "a": "Lucius Annaeus Seneca" },
  { "q": "Kindness can become its own motive. We are made kind by being kind.", "a": "Eric Hoffer" },
  { "q": "Kindness is in our power, even when fondness is not.", "a": "Samuel Johnson" },
  { "q": "The simplest acts of kindness are by far more powerful than a thousand heads bowing in prayer.", "a": "Mahatma Gandhi" },
  { "q": "Kindness is the sunshine in which virtue grows.", "a": "Robert Green Ingersoll" }
];

const container = document.getElementById("quotes-container");

for (let i = 0; i < quotes.length; i++) {
  const card = document.createElement("div");
  card.classList.add("quote-card");

  const quoteText = document.createElement("p");
  quoteText.textContent = `"${quotes[i].q}"`;

  const author = document.createElement("p");
  author.classList.add("author");
  author.textContent = `— ${quotes[i].a}`;

  card.appendChild(quoteText);
  card.appendChild(author);
  container.appendChild(card);
}
