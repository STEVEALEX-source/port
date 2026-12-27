
// Random thought generator

const thoughts = [
    "There is probably a bug somewhere. There always is.",
    "The universe is ridiculously interesting.",
    "What if I just built another project?",
    "One day I'll understand all of calculus.",
    "Why does code work only when nobody is watching?",
    "I should probably finish my unfinished projects.",
    "The internet used to be a much weirder place."
];

const quoteButton = document.getElementById("quoteButton");
const quote = document.getElementById("quote");

quoteButton.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * thoughts.length);
    quote.textContent = thoughts[randomIndex];
});


// Guestbook demo

const guestbookForm = document.getElementById("guestbookForm");
const guestbookEntries = document.getElementById("guestbookEntries");

guestbookForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const message = document.getElementById("visitorMessage").value.trim();

    if (!name || !message) return;

    const entry = document.createElement("p");
    const visitor = document.createElement("b");

    visitor.textContent = name + ": ";
    entry.appendChild(visitor);
    entry.appendChild(document.createTextNode(message));

    guestbookEntries.appendChild(entry);

    guestbookForm.reset();
});
