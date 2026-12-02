const gate = document.querySelector('#safety-screen');
const agreeButton = document.querySelector('#safety-agree');
const rejectButton = document.querySelector('#safety-reject');
const deniedMessage = document.querySelector('#safety-denied');

if (localStorage.getItem('sandbox-safety-accepted') === 'yes') {
  gate?.classList.add('is-hidden');
}

agreeButton?.addEventListener('click', () => {
  localStorage.setItem('sandbox-safety-accepted', 'yes');
  gate?.classList.add('is-hidden');
});

rejectButton?.addEventListener('click', () => {
  deniedMessage.hidden = false;
  agreeButton.disabled = true;
  agreeButton.setAttribute('aria-disabled', 'true');
});
