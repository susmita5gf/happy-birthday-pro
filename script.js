const opening = document.getElementById("opening");
const openGift = document.getElementById("openGift");
const letterStage = document.getElementById("letterStage");
const typedMessage = document.getElementById("typedMessage");

// জন্মদিনের জন্য ১০ লাইনের বার্তা
const messageLines = [
  "জীবনের প্রতিটি দিন তোমার জন্য সুন্দর হয়ে উঠুক।",
  "তোমার মুখের হাসিটা কখনো মলিন না হোক।",
  "ছোট ছোট আনন্দে ভরে উঠুক তোমার প্রতিটি মুহূর্ত।",
  "তোমার সব স্বপ্ন একদিন সত্যি হয়ে যাক।",
  "কঠিন সময়গুলো সহজ হয়ে আসুক।",
  "নিজের মতো করে বাঁচার সাহস কখনো হারিয়ো না।",
  "তোমার পথচলায় থাকুক নতুন সম্ভাবনা।",
  "প্রতিটি সকাল নিয়ে আসুক নতুন আশা।",
  "জীবন তোমাকে দিক অসংখ্য সুন্দর স্মৃতি।",
  "আর তোমার হাসিটা থাকুক সবসময় এমনই সুন্দর।"
];

let typingTimer = null;
let hasOpened = false;

// অক্ষর ধরে ধরে বার্তা দেখানো
function startTyping() {
  clearInterval(typingTimer);

  typedMessage.textContent = "";

  const fullMessage = messageLines.join("\n");
  let currentIndex = 0;

  typingTimer = setInterval(() => {
    typedMessage.textContent += fullMessage[currentIndex];

    currentIndex++;

    if (currentIndex >= fullMessage.length) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }, 38);
}

// Gift Card-এ ক্লিক করলে মূল কার্ড খুলবে
openGift.addEventListener("click", () => {
  if (hasOpened) return;

  hasOpened = true;

  // প্রথম স্ক্রিন ধীরে অদৃশ্য হবে
  opening.classList.add("is-leaving");

  // এরপর মূল Gift Card দেখা যাবে
  setTimeout(() => {
    letterStage.classList.add("is-visible");
    letterStage.setAttribute("aria-hidden", "false");

    // বার্তা লেখা শুরু হবে
    setTimeout(() => {
      startTyping();
    }, 650);

  }, 550);
});