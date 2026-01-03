const container = document.getElementById('money-rain');
const emojis = ['💸', '💰', '🤑'];

function spawnMoney() {
    const el = document.createElement('div');
    el.className = 'money';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = Math.random() * 20 + 20 + 'px';

    const duration = Math.random() * 6 + 6;
    el.style.animationDuration = duration + 's';

    container.appendChild(el);

    setTimeout(() => el.remove(), duration * 1000);
}

setInterval(spawnMoney, 350);
