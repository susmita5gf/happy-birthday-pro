const opening = document.querySelector("#opening");
const openGiftButton = document.querySelector("#openGift");
const letterStage = document.querySelector("#letterStage");
const giftMessage = document.querySelector("#typedMessage");
const birthdayWish = document.querySelector(".birthday-wish");

const messageLines = [
  "জীবনের প্রতিটি দিন তোমার জন্য সুন্দর হয়ে উঠুক। 🌷",
  "তোমার মুখের হাসিটা কখনো মলিন না হোক। 😊",
  "ছোট ছোট আনন্দে ভরে উঠুক তোমার প্রতিটি মুহূর্ত। 🎈",
  "তোমার সব স্বপ্ন একদিন সত্যি হয়ে যাক। ⭐",
  "কঠিন সময়গুলো সহজ হয়ে আসুক। 🌤️",
  "নিজের মতো করে বাঁচার সাহস কখনো হারিয়ো না। 💪",
  "তোমার পথচলায় থাকুক নতুন সম্ভাবনা। ✨",
  "প্রতিটি সকাল নিয়ে আসুক নতুন আশা। 🌅",
  "জীবন তোমাকে দিক অসংখ্য সুন্দর স্মৃতি। 🌼",
  "আর তোমার হাসিটা থাকুক সবসময় এমনই সুন্দর। 💖",
];

let typingTimer;
let hasOpened = false;

openGiftButton.addEventListener("click", () => {
  if (hasOpened) return;

  hasOpened = true;
  openGiftButton.disabled = true;
  opening.classList.add("is-leaving");

  window.setTimeout(() => {
    opening.setAttribute("aria-hidden", "true");
    letterStage.classList.add("is-visible");
    letterStage.setAttribute("aria-hidden", "false");
    window.setTimeout(typeGiftMessage, 650);
  }, 550);
});

function typeGiftMessage() {
  const characters = Array.from(messageLines.join("\n"));
  let index = 0;
  giftMessage.textContent = "";

  typingTimer = window.setInterval(() => {
    if (index >= characters.length) {
      window.clearInterval(typingTimer);
      birthdayWish.classList.add("is-revealed");
      return;
    }

    giftMessage.textContent += characters[index];
    index += 1;
  }, 38);
}
