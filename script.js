
const opening = document.querySelector("#opening");
const openButton = document.querySelector("#openLetter");
const sealedLetter = document.querySelector(".sealed-letter");

const letterStage = document.querySelector("#letterStage");
const typedMessage = document.querySelector("#typedMessage");

const wishButton = document.querySelector("#wishButton");
const closingCard = document.querySelector("#closingCard");
const closeCard = document.querySelector("#closeCard");

const message = [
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
].join("\n");

let typingTimer = null;

// Typewriter Effect
function typeMessage() {
  clearInterval(typingTimer);

  typedMessage.textContent = "";

  let index = 0;

  typingTimer = setInterval(() => {

    if (index >= message.length) {
      clearInterval(typingTimer);
      return;
    }

    typedMessage.textContent += message[index];
    index++;

  }, 55);
}

// Open Gift
openButton.addEventListener("click", () => {

  sealedLetter.classList.add("is-open");

  setTimeout(() => {
    opening.classList.add("is-leaving");
  }, 180);

  setTimeout(() => {
    letterStage.classList.add("is-visible");
    letterStage.setAttribute("aria-hidden", "false");

    typeMessage();

  }, 850);

});

// Final Message
wishButton.addEventListener("click", () => {

  closingCard.classList.add("is-visible");
  closingCard.setAttribute("aria-hidden", "false");

  closeCard.focus();

  launchCelebration();

});

// Close Final Message
closeCard.addEventListener("click", () => {

  closingCard.classList.remove("is-visible");
  closingCard.setAttribute("aria-hidden", "true");

  wishButton.focus();

});

// Escape Key
closingCard.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {
    closeCard.click();
  }

});

// Celebration Animation
const canvas = document.querySelector("#sparkCanvas");
const context = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * pixelRatio;
  canvas.height = window.innerHeight * pixelRatio;

  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

}

function launchCelebration() {

  const colors = [
    "#ef7e65",
    "#d85d72",
    "#d7b76e",
    "#fffaf0",
    "#aaa6c1"
  ];

  particles = [];

  for (let i = 0; i < 110; i++) {

    particles.push({

      x: window.innerWidth / 2,
      y: window.innerHeight * 0.48,

      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 9 - 2,

      gravity: 0.09 + Math.random() * 0.08,

      size: 3 + Math.random() * 5,

      color: colors[i % colors.length],

      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.2,

      life: 1

    });

  }

  requestAnimationFrame(drawParticles);

}

function drawParticles() {

  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle) => {

    particle.x += particle.vx;
    particle.y += particle.vy;

    particle.vy += particle.gravity;
    particle.vx *= 0.992;

    particle.rotation += particle.spin;
    particle.life -= 0.006;

    context.save();

    context.globalAlpha = Math.max(0, particle.life);

    context.translate(particle.x, particle.y);
    context.rotate(particle.rotation);

    context.fillStyle = particle.color;

    context.fillRect(
      -particle.size / 2,
      -particle.size / 3,
      particle.size,
      particle.size * 0.66
    );

    context.restore();

  });

  particles = particles.filter(
    particle => particle.life > 0 &&
    particle.y < window.innerHeight + 30
  );

  if (particles.length) {
    requestAnimationFrame(drawParticles);
  } else {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);
