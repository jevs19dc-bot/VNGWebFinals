const creditsBtn = document.querySelector('.cBtn');
const creditsPanel = document.getElementById('creditsPanel');
const closeCredits = document.getElementById('closeCredits');

creditsBtn.addEventListener('click', () => {
    creditsPanel.style.display = 'flex'
});

closeCredits.addEventListener('click', () => {
    creditsPanel.style.display = 'none'
});