const messages = [
    "Are you sure? 🥺",
    "Really sure?? 💔",
    "Think about it again! ✨",
    "Pookie please... 🎀",
    "If you say no, I'll be so sad... 😭",
    "Very very very sad... 🥀",
    "Don't do this to me... 🥺",
    "I'm actually gonna cry... 💧",
    "Ok fine, I'll stop asking... 😔",
    "Just kidding, SAY YES PLEASE! ❤️"
];

let messageIndex = 0;
let noScale = 1;
let yesScale = 1;

function handleNoClick() {
    const noButton = document.getElementById('noBtn');
    const yesButton = document.getElementById('yesBtn');

    // Update No button text
    if (messageIndex < messages.length) {
        noButton.textContent = messages[messageIndex];
        messageIndex++;
    }

    // Shrink No button
    noScale -= 0.1;
    if (noScale < 0.2 || messageIndex >= messages.length) {
        // After enough clicks or messages, hide the No button
        noButton.style.display = 'none';
        // Make the Yes button fill the area
        yesButton.style.width = '100%';
        yesButton.style.transform = `scale(1.5)`;
        yesButton.style.fontSize = '1.8rem';
    } else {
        noButton.style.transform = `scale(${noScale})`;
    }

    // Grow Yes button
    yesScale += 0.3;
    yesButton.style.transform = `scale(${yesScale})`;

    // Adjust button alignment if it gets huge
    if (yesScale > 2.5) {
        document.querySelector('.buttons').style.flexDirection = 'column';
    }
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}

// Function to create floating hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = ["❤️", "💖", "💝", "💕", "💘"][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    heart.style.fontSize = Math.random() * 30 + 10 + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Create hearts occasionally
setInterval(createHeart, 400);
