/* 
   pledge.js — Recite-Along Interactive Feature
   Highlights each pledge line in sequence, 4 seconds per line.
   */

(function () {
  'use strict';

  // ELEMENTS

  const btn = document.getElementById('recite-btn');
  const lines = document.querySelectorAll('.pledge-line');
  const dots = document.querySelectorAll('.recite-dot');
  const statusEl = document.getElementById('recite-status');

  if (!btn || !lines.length) return;

  // STATE
  let currentIndex = -1;
  let isRunning = false;
  let timer = null;

  const synth = window.speechSynthesis;
  let utterance = null;

  
  // UI FUNCTIONS
  function setStatus(text) {
    if (statusEl) statusEl.textContent = text || '';
  }

  function clearUI() {
    lines.forEach(line => line.classList.remove('recite-active'));

    dots.forEach(dot => {
      dot.classList.remove('active', 'done');
    });
  }

  function updateUI(index) {
    lines.forEach(line => line.classList.remove('recite-active'));

    dots.forEach((dot, i) => {
      dot.classList.toggle('done', i < index);
      dot.classList.toggle('active', i === index);
    });

    if (index < lines.length) {
      lines[index].classList.add('recite-active');
      lines[index].scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }

  // SPEECH FUNCTION
  function speakLine(text, callback) {
    utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.pitch = 1;

    utterance.onend = () => {
      timer = setTimeout(callback, 600); // slight pause between lines
    };

    synth.speak(utterance);
  }

  // CORE FLOW
  function nextLine() {
    currentIndex++;

    if (currentIndex >= lines.length) {
      finishRecite();
      return;
    }

    const text = lines[currentIndex].textContent.trim();

    updateUI(currentIndex);
    setStatus(`Line ${currentIndex + 1} of ${lines.length}`);

    speakLine(text, nextLine);
  }

  function startRecite() {
    clearUI();
    currentIndex = -1;
    isRunning = true;

    btn.textContent = 'Stop';
    setStatus('Starting...');

    setTimeout(nextLine, 800);
  }

  function stopRecite() {
    clearTimeout(timer);

    if (synth.speaking) {
      synth.cancel();
    }

    isRunning = false;
    btn.textContent = '\u25B6 Listen & Recite';

    clearUI();
    setStatus('');
  }

  function finishRecite() {
    isRunning = false;
    btn.textContent = 'Recite Again';

    setStatus('Pledge complete. Well done.');
  }

  // EVENTS
  btn.addEventListener('click', () => {
    if (isRunning) {
      stopRecite();
    } else {
      startRecite();
    }
  });

})();