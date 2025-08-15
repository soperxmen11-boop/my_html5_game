(() => {
  const COLORS = [
    {name:'RED', hex:'#ef4444'},
    {name:'GREEN', hex:'#22c55e'},
    {name:'BLUE', hex:'#3b82f6'},
    {name:'YELLOW', hex:'#eab308'},
    {name:'PURPLE', hex:'#a855f7'},
    {name:'ORANGE', hex:'#f97316'}
  ];

  const wordEl = document.getElementById('promptWord');
  const boxEl = document.getElementById('colorBox');
  const scoreEl = document.getElementById('score');
  const timeEl = document.getElementById('time');
  const msgEl = document.getElementById('message');
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');

  let score = 0;
  let time = 30;
  let currentPair = null;
  let timerId;

  function rand(n){ return Math.floor(Math.random()*n); }

  function nextRound() {
    const w = COLORS[rand(COLORS.length)];
    const c = (Math.random() < 0.6) ? w : COLORS[rand(COLORS.length)];
    currentPair = { word: w, color: c };
    wordEl.textContent = w.name;
    // Stroop effect: set word font color random (not used for logic)
    wordEl.style.color = COLORS[rand(COLORS.length)].hex;
    boxEl.style.background = c.hex;
  }

  function startGame() {
    score = 0; time = 30; scoreEl.textContent = score; timeEl.textContent = time;
    msgEl.classList.add('hidden');
    nextRound();
    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
      time -= 1;
      timeEl.textContent = time;
      if (time <= 0) {
        clearInterval(timerId);
        msgEl.textContent = `انتهى الوقت! نتيجتك: ${score}`;
        msgEl.classList.remove('hidden');
      }
    }, 1000);
  }

  function answer(isMatch) {
    if (!currentPair) return;
    const correct = (currentPair.word.name === currentPair.color.name);
    if (isMatch === correct) {
      score += 1;
      scoreEl.textContent = score;
      boxEl.animate([{transform:'scale(1)'},{transform:'scale(1.03)'},{transform:'scale(1)'}], {duration:200});
    } else {
      score = Math.max(0, score - 1);
      scoreEl.textContent = score;
      boxEl.animate([{filter:'grayscale(0)'},{filter:'grayscale(1)'},{filter:'grayscale(0)'}], {duration:250});
    }
    nextRound();
  }

  btnYes.addEventListener('click', () => answer(true));
  btnNo.addEventListener('click', () => answer(false));

  // Touch shortcuts: tap left = No, right = Yes
  document.addEventListener('click', (e) => {
    const mid = window.innerWidth / 2;
    if (e.target === btnYes || e.target === btnNo) return;
    answer(e.clientX > mid);
  });

  // Keyboard: ArrowRight/Enter = Yes, ArrowLeft = No, Space to restart
  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowRight' || e.code === 'Enter') answer(true);
    if (e.code === 'ArrowLeft') answer(false);
    if (e.code === 'Space' && time <= 0) startGame();
  });

  startGame();
})();