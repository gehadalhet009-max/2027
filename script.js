/**
 * ALYA — A TIMELESS CONNECTION
 * Interactive Scene Controller, Typewriter, 3D Envelope & Easter Eggs
 */

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('cosmos-canvas');
  const cosmos = new window.CosmosEngine(canvas);
  const audio = window.AlyaAudio;

  const scenes = Array.from(document.querySelectorAll('.scene'));
  const navDots = Array.from(document.querySelectorAll('.progress-dot'));
  const toastEl = document.getElementById('whisper-toast');

  let currentScene = 0;
  let maxUnlocked = 0;
  let toastTimer = null;

  // Typewriter state
  let letterOpened = false;
  let typingTimer = null;
  let typingDone = false;

  const LETTER_TEXT = `Dear Alya,

Some people walk through our lives like passing seasons—pleasant while they stay, easy to describe once they leave. And then, very rarely, someone arrives who refuses to fit into any ordinary category.

You are one of those rare souls.

It has never been something loud or something you had to prove. It lives in the quiet clarity of who you are, in the warmth you carry without effort, and in the rare comfort of knowing that being understood doesn’t always require a hundred explanations.

If I had to put a name to what you mean, I wouldn’t settle for something small or rehearsed. You are a forever friend—the kind of person who feels like a reflection of the soul, reminding me that certain connections are simply meant to stay steady while everything else changes.

No matter where the coming years carry us, or how the world shifts around us, I hope we never lose this quiet understanding. People like you are not meant to be replaced, rushed past, or reduced to fleeting words.

Thank you for existing in this world with the exact grace, depth, and light that make you Alya.

Here’s to 2027—and to a connection that remains timeless.

Always,
Jihad`;

  // --------------------------------------------------------------------------
  // Helper: Whisper Toast (Hidden Discoveries & Gentle Feedback)
  // --------------------------------------------------------------------------
  function showWhisper(message, duration = 3800) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, duration);
  }

  // --------------------------------------------------------------------------
  // Scene Navigation
  // --------------------------------------------------------------------------
  function goToScene(index) {
    if (index < 0 || index >= scenes.length) return;
    currentScene = index;
    if (index > maxUnlocked) maxUnlocked = index;

    scenes.forEach((sec, i) => {
      sec.classList.toggle('is-active', i === index);
    });

    navDots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      dot.classList.toggle('is-unlocked', i <= maxUnlocked);
    });

    cosmos.setScene(index);
    audio.playTransition();

    if (index === 0) {
      triggerScene1Reveals();
    }
    if (index === 5) {
      resetFinaleVisuals();
    }
  }

  // Scene 1 cinematic staggered reveals
  let revealTimers = [];
  function triggerScene1Reveals() {
    revealTimers.forEach((t) => clearTimeout(t));
    revealTimers = [];

    const steps = scenes[0].querySelectorAll('.reveal-step');
    steps.forEach((el) => el.classList.remove('is-shown'));

    steps.forEach((el) => {
      const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
      const t = setTimeout(() => {
        el.classList.add('is-shown');
      }, delay);
      revealTimers.push(t);
    });
  }

  // Kick off opening sequence
  triggerScene1Reveals();

  // Open Your Little Universe CTA
  const btnOpenUniverse = document.getElementById('btn-open-universe');
  if (btnOpenUniverse) {
    btnOpenUniverse.addEventListener('click', () => {
      goToScene(1);
    });
  }

  // Generic [data-goto] buttons
  document.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = parseInt(btn.getAttribute('data-goto'), 10);
      goToScene(target);
    });
  });

  // Bottom progress rail navigation
  navDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-nav'), 10);
      if (idx <= maxUnlocked) {
        goToScene(idx);
      } else {
        showWhisper('Follow the journey gently to unlock this chapter.');
      }
    });
  });

  // --------------------------------------------------------------------------
  // Audio Toggle (Never Autoplays)
  // --------------------------------------------------------------------------
  const audioToggle = document.getElementById('audio-toggle');
  const audioLabel = document.getElementById('audio-label');
  if (audioToggle) {
    audioToggle.addEventListener('click', async () => {
      const on = await audio.toggle();
      audioToggle.setAttribute('aria-pressed', String(on));
      if (audioLabel) {
        audioLabel.textContent = on ? 'Sound On' : 'Sound Off';
      }
    });
  }

  // --------------------------------------------------------------------------
  // Scene 2: Interactive Rarity Nodes
  // --------------------------------------------------------------------------
  const rarityNodes = Array.from(document.querySelectorAll('.rarity-node'));
  const rarityCaption = document.getElementById('rarity-caption');
  rarityNodes.forEach((node) => {
    node.addEventListener('click', (e) => {
      e.stopPropagation();
      rarityNodes.forEach((n) => n.classList.remove('is-selected'));
      node.classList.add('is-selected');
      if (rarityCaption) {
        rarityCaption.style.opacity = '0';
        setTimeout(() => {
          rarityCaption.textContent = node.getAttribute('data-note') || '';
          rarityCaption.style.opacity = '1';
        }, 160);
      }
      const rect = node.getBoundingClientRect();
      cosmos.spawnRipple(rect.left + rect.width / 2, rect.top + rect.height / 2);
      audio.playStarTap();
    });
  });

  // --------------------------------------------------------------------------
  // Scene 3: Orbit Pulse
  // --------------------------------------------------------------------------
  const btnOrbitPulse = document.getElementById('btn-orbit-pulse');
  if (btnOrbitPulse) {
    btnOrbitPulse.addEventListener('click', (e) => {
      e.stopPropagation();
      cosmos.triggerOrbitPulse();
      audio.playChime(783.99, 0.08, 2.2);
    });
  }

  // --------------------------------------------------------------------------
  // Scene 4: 3D Envelope & Advanced Typewriter Letter
  // --------------------------------------------------------------------------
  const envelope = document.getElementById('envelope');
  const envelopeWrap = document.getElementById('envelope-wrap');
  const letterCard = document.getElementById('letter-card');
  const letterContent = document.getElementById('letter-content');
  const letterCursor = document.getElementById('letter-cursor');
  const letterScroll = document.querySelector('.letter-scroll');
  const btnSkipType = document.getElementById('btn-skip-type');
  const btnTo2027 = document.getElementById('btn-to-2027');

  function openEnvelope() {
    if (letterOpened) return;
    letterOpened = true;
    envelope.classList.add('is-opening');
    cosmos.triggerEnvelopeBurst();
    audio.playEnvelopeOpen();

    setTimeout(() => {
      envelopeWrap.classList.add('is-dismissed');
      letterCard.hidden = false;
      startTypewriter();
    }, 1050);
  }

  function finishLetterImmediately() {
    clearTimeout(typingTimer);
    typingDone = true;
    letterContent.textContent = LETTER_TEXT;
    letterCursor.classList.add('is-done');
    if (btnSkipType) btnSkipType.style.visibility = 'hidden';
    if (btnTo2027) btnTo2027.disabled = false;
    cosmos.triggerLetterSpark(1.5);
  }

  function startTypewriter() {
    clearTimeout(typingTimer);
    typingDone = false;
    letterContent.textContent = '';
    letterCursor.classList.remove('is-done');
    if (btnSkipType) btnSkipType.style.visibility = 'visible';
    if (btnTo2027) btnTo2027.disabled = true;

    let i = 0;
    const step = () => {
      if (typingDone) return;
      if (i >= LETTER_TEXT.length) {
        finishLetterImmediately();
        return;
      }

      const ch = LETTER_TEXT[i];
      letterContent.textContent += ch;
      i += 1;

      // Scroll smoothly with the writing cursor
      if (letterScroll && i % 10 === 0) {
        letterScroll.scrollTop = letterScroll.scrollHeight;
      }

      // Soft reactive starlight spark on punctuation / line breaks
      if (ch === '.' || ch === '\n' || ch === '—') {
        cosmos.triggerLetterSpark(0.65);
      }

      let delay = 22;
      if (ch === '\n') delay = 190;
      else if (ch === '.' || ch === '—') delay = 175;
      else if (ch === ',') delay = 85;
      else if (ch === ' ') delay = 18;

      typingTimer = setTimeout(step, delay);
    };

    step();
  }

  if (envelope) {
    envelope.addEventListener('click', openEnvelope);
    envelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  if (btnSkipType) {
    btnSkipType.addEventListener('click', () => {
      finishLetterImmediately();
    });
  }

  // --------------------------------------------------------------------------
  // Scene 6: The Final Surprise
  // --------------------------------------------------------------------------
  const finaleStar = document.getElementById('finale-star');
  const finaleTriggerWrap = document.getElementById('finale-trigger-wrap');
  const finaleReveal = document.getElementById('finale-reveal');
  const btnReplay = document.getElementById('btn-replay');
  const btnReread = document.getElementById('btn-reread');

  function resetFinaleVisuals() {
    if (finaleTriggerWrap) finaleTriggerWrap.classList.remove('is-hidden');
    if (finaleReveal) finaleReveal.hidden = true;
  }

  if (finaleStar) {
    finaleStar.addEventListener('click', (e) => {
      e.stopPropagation();
      cosmos.triggerFinaleReveal();
      audio.playFinale();
      finaleTriggerWrap.classList.add('is-hidden');
      setTimeout(() => {
        finaleReveal.hidden = false;
      }, 420);
    });
  }

  if (btnReread) {
    btnReread.addEventListener('click', () => {
      goToScene(3);
      if (letterOpened && letterCard.hidden) {
        letterCard.hidden = false;
      }
    });
  }

  if (btnReplay) {
    btnReplay.addEventListener('click', () => {
      // Reset envelope state cleanly for a fresh replay
      letterOpened = false;
      typingDone = false;
      clearTimeout(typingTimer);
      envelope.classList.remove('is-opening');
      envelopeWrap.classList.remove('is-dismissed');
      letterCard.hidden = true;
      letterContent.textContent = '';
      if (btnTo2027) btnTo2027.disabled = true;
      if (btnSkipType) btnSkipType.style.visibility = 'visible';

      resetFinaleVisuals();
      goToScene(0);
    });
  }

  // --------------------------------------------------------------------------
  // Global Tap / Click Starlight & 2027 Custom Bursts
  // --------------------------------------------------------------------------
  document.addEventListener('click', (e) => {
    // Ignore button / interactive clicks
    if (e.target.closest('button, .envelope, .letter-card')) return;

    if (currentScene === 4) {
      cosmos.spawnBurst(e.clientX, e.clientY, 0.85 + Math.random() * 0.35);
      audio.playCelebrationBurst();
    } else {
      cosmos.spawnRipple(e.clientX, e.clientY);
      audio.playStarTap();
    }
  });

  // --------------------------------------------------------------------------
  // Hidden Easter Eggs
  // --------------------------------------------------------------------------
  const secretStarBtn = document.getElementById('secret-star-btn');
  if (secretStarBtn) {
    secretStarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const rect = secretStarBtn.getBoundingClientRect();
      cosmos.spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 0.55);
      audio.playChime(1046.5, 0.08, 2.5);
      showWhisper('You noticed the quietest star—just like you always notice what matters.', 4600);
    });
  }

  const brandMark = document.getElementById('brand-mark');
  let brandTaps = 0;
  let brandTapTimer = null;
  if (brandMark) {
    brandMark.addEventListener('click', (e) => {
      e.stopPropagation();
      brandTaps += 1;
      clearTimeout(brandTapTimer);
      brandTapTimer = setTimeout(() => {
        brandTaps = 0;
      }, 900);

      if (brandTaps >= 3) {
        brandTaps = 0;
        audio.playChime(880, 0.08, 2.4);
        showWhisper('No matter how many years pass, some souls stay aligned.', 4400);
      }
    });
  }

  // Keyboard arrow navigation for unlocked scenes
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentScene < maxUnlocked) {
      goToScene(currentScene + 1);
    } else if (e.key === 'ArrowLeft' && currentScene > 0) {
      goToScene(currentScene - 1);
    }
  });
});
