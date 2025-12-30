const SECRET_CODE = "143-521";

/* UNLOCK */
function checkCode() {
    const input = document.getElementById("codeInput").value;
    const error = document.getElementById("error");

    if (input === SECRET_CODE) {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
        observeMemories();
        showSection('song');
        // Start confetti in message section
        setTimeout(() => startConfetti(), 1000);
    } else {
        error.textContent = "Wrong magic word baks💔";
    }
}

/* SHOW/HIDE SECTIONS */
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.style.display = 'none');
    document.getElementById(sectionId + 'Section').style.display = 'block';

    const tabs = document.querySelectorAll('.tab-button');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');

    // Special effects
    if (sectionId === 'song') {
        document.getElementById('waves').style.display = 'flex';
    } else {
        document.getElementById('waves').style.display = 'none';
    }
}

/* SPAWN HEARTS (Only in Memories Section) */
let heartInterval;
function spawnHeart() {
    const heart = document.createElement("div");
    heart.className = "bg-heart";
    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 16 + Math.random() * 24 + "px";
    heart.style.animationDuration = 8 + Math.random() * 6 + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 15000);
}

function observeMemories() {
    const memoriesSection = document.getElementById("memoriesSection");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!heartInterval) {
                    heartInterval = setInterval(spawnHeart, 200);
                }
            } else {
                if (heartInterval) {
                    clearInterval(heartInterval);
                    heartInterval = null;
                }
            }
        });
    }, { threshold: 0.1 });

    observer.observe(memoriesSection);
}

/* HEARTS FOLLOW SCROLL */
window.addEventListener("scroll", () => {
    document.querySelectorAll(".bg-heart").forEach(heart => {
        heart.style.setProperty("--scroll", `${window.scrollY * 0.15}px`);
    });
});

/* MODAL FUNCTIONS */
function openModal(src) {
    document.getElementById('modalImage').src = src;
    document.getElementById('imageModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('imageModal').style.display = 'none';
}

/* CONFETTI EFFECT (In Message Section) */
function startConfetti() {
    const confettiContainer = document.getElementById('confetti');
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confettiContainer.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Add CSS for confetti
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    .confetti-piece {
        position: absolute;
        width: 10px;
        height: 10px;
        animation: fall 3s linear infinite;
    }
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(confettiStyle);