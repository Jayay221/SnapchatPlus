// ===== Money Emoji Rain =====
const moneyRain = document.getElementById('money-rain');
function createMoney() {
    const span = document.createElement('span');
    span.className = 'money';
    span.textContent = '💸';
    span.style.left = Math.random() * window.innerWidth + 'px';
    span.style.fontSize = (20 + Math.random() * 30) + 'px';
    span.style.animationDuration = (3 + Math.random() * 3) + 's';
    moneyRain.appendChild(span);
    setTimeout(() => moneyRain.removeChild(span), 6000);
}
setInterval(createMoney, 200);

// ===== Add Followers Modal =====
const followersModal = document.getElementById('followers-modal');
const addFollowersBtn = document.getElementById('add-followers-btn');
const followersClose = followersModal.querySelector('.close');
const cancelFollowers = document.getElementById('cancel-followers');
const followersSlider = document.getElementById('followers-slider');
const followersValue = document.getElementById('slider-value');
const confirmFollowers = document.getElementById('confirm-followers');

followersValue.textContent = followersSlider.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

addFollowersBtn.onclick = () => { followersModal.style.display='flex'; }
followersClose.onclick = () => { followersModal.style.display='none'; }
cancelFollowers.onclick = () => { followersModal.style.display='none'; }
followersSlider.addEventListener('input', () => {
    followersValue.textContent = followersSlider.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
});
confirmFollowers.onclick = () => {
    const amount = followersSlider.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    followersModal.style.display='none';
    successModal.style.display='flex';
    document.getElementById('success-message').textContent = `${amount} Added to Your Snapchat Account Successfully Enjoy!`;
}

// ===== Boost Snapscore Modal =====
const boostModal = document.getElementById('boost-modal');
const boostBtn = document.getElementById('boost-score-btn');
const boostClose = boostModal.querySelector('.boost-close');
const cancelBoost = document.getElementById('cancel-boost');
const boostSlider = document.getElementById('boost-slider');
const boostValue = document.getElementById('boost-slider-value');
const confirmBoost = document.getElementById('confirm-boost');

boostValue.textContent = boostSlider.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

boostBtn.onclick = () => { boostModal.style.display='flex'; }
boostClose.onclick = () => { boostModal.style.display='none'; }
cancelBoost.onclick = () => { boostModal.style.display='none'; }
boostSlider.addEventListener('input', () => {
    boostValue.textContent = boostSlider.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
});
confirmBoost.onclick = () => {
    const amount = boostSlider.value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    boostModal.style.display='none';
    successModal.style.display='flex';
    document.getElementById('success-message').textContent = `${amount} Boosted on Your Snapscore Successfully Enjoy!`;
}

// ===== Success Modal =====
const successModal = document.getElementById('success-modal');
const successClose = document.getElementById('success-close');
successClose.onclick = () => { successModal.style.display='none'; }

// ===== Close modals by clicking outside =====
window.onclick = (e) => {
    if(e.target === followersModal) followersModal.style.display='none';
    if(e.target === boostModal) boostModal.style.display='none';
    if(e.target === successModal) successModal.style.display='none';
}
