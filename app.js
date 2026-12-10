const WORK_SEC = 45;
const REST_SEC = 15;
const CARDIO_WORK_SEC = 50;
const CARDIO_REST_SEC = 10;
const PREPARATION_SEC = 10;
const RING_CIRCUMFERENCE = 2 * Math.PI * 96;

const ROUTINE = [
  // Série Vermelha (5 min)
  {
    series: "Série Vermelha",
    phaseClass: "phase-red",
    title: "Dumbbell Swing",
    desc: "Dois halteres de 5 kg juntos (~10 kg). Impulsione o quadril à frente e mantenha o tronco firme.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Vermelha",
    phaseClass: "phase-red",
    title: "Gorilla Cross-Body Row",
    desc: "Tronco inclinado e coluna neutra. Alterne a puxada de cada halter de 5 kg em direção ao quadril oposto.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Vermelha",
    phaseClass: "phase-red",
    title: "Goblet Squat",
    desc: "Segure os dois halteres juntos junto ao peito, desça com controle e suba empurrando o chão.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Vermelha",
    phaseClass: "phase-red",
    title: "Flexão Pelican (Base 5)",
    desc: "Execute as flexões Pelican com cadência limpa para ativar peitoral, ombros e estabilidade.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Vermelha",
    phaseClass: "phase-red",
    title: "Dumbbell Swing",
    desc: "Segunda passagem no swing com os dois halteres de 5 kg, mantendo ritmo constante e respiração.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },

  // Série Azul (5 min)
  {
    series: "Série Azul",
    phaseClass: "phase-blue",
    title: "Clean & Press",
    desc: "Com um halter de 5 kg em cada mão, leve aos ombros e empurre acima da cabeça com controle.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Azul",
    phaseClass: "phase-blue",
    title: "Halo",
    desc: "Segure os dois halteres juntos e circunde a cabeça alternando os lados com abdômen firme.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Azul",
    phaseClass: "phase-blue",
    title: "Russian Twist",
    desc: "Com os halteres juntos à frente do corpo, gire o tronco de um lado ao outro sem perder a postura.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Azul",
    phaseClass: "phase-blue",
    title: "Flexão Pelican (Base 10)",
    desc: "Mantenha controle técnico e pausa breve na fase mais exigente para elevar a tensão muscular.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Azul",
    phaseClass: "phase-blue",
    title: "Clean & Press",
    desc: "Repita a sequência de arranco e desenvolvimento mantendo postura estável e cadência firme.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },

  // Série Ametista (5 min)
  {
    series: "Série Ametista",
    phaseClass: "phase-amethyst",
    title: "Thruster",
    desc: "Agache com os halteres nos ombros e, ao subir, empurre direto acima da cabeça em movimento contínuo.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Ametista",
    phaseClass: "phase-amethyst",
    title: "Renegade Row + Flexão",
    desc: "Faça 1 flexão e 1 remada de cada lado estabilizando o core e o quadril sem balançar.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Ametista",
    phaseClass: "phase-amethyst",
    title: "Flexão Pelican (Base 15)",
    desc: "Fechamento muscular da série com máxima qualidade técnica; quebre em blocos curtos se precisar.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Ametista",
    phaseClass: "phase-amethyst",
    title: "Thruster",
    desc: "Mantenha a intensidade no agachamento + desenvolvimento para consolidar o pico metabólico.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },
  {
    series: "Série Ametista",
    phaseClass: "phase-amethyst",
    title: "Renegade Row + Flexão",
    desc: "Último bloco de força antes do cardio final, mantendo controle firme até o sinal de descanso.",
    workSec: WORK_SEC,
    restSec: REST_SEC
  },

  // Finalizador Cardio (5 min: 50s atividade / 10s descanso)
  {
    series: "Série Ametista • Cardio",
    phaseClass: "phase-amethyst",
    title: "Polichinelos (Round 1)",
    desc: "Sem halteres. Ritmo contínuo e respiração controlada durante os 50 segundos.",
    workSec: CARDIO_WORK_SEC,
    restSec: CARDIO_REST_SEC
  },
  {
    series: "Série Ametista • Cardio",
    phaseClass: "phase-amethyst",
    title: "Polichinelos (Round 2)",
    desc: "Mantenha a amplitude dos braços e pernas sem perder o ritmo.",
    workSec: CARDIO_WORK_SEC,
    restSec: CARDIO_REST_SEC
  },
  {
    series: "Série Ametista • Cardio",
    phaseClass: "phase-amethyst",
    title: "Polichinelos (Round 3)",
    desc: "Metade do cardio: respire pelo nariz e solte o ar de forma ritmada.",
    workSec: CARDIO_WORK_SEC,
    restSec: CARDIO_REST_SEC
  },
  {
    series: "Série Ametista • Cardio",
    phaseClass: "phase-amethyst",
    title: "Polichinelos (Round 4)",
    desc: "Segure a cadência firme até o fim dos 50 segundos.",
    workSec: CARDIO_WORK_SEC,
    restSec: CARDIO_REST_SEC
  },
  {
    series: "Série Ametista • Cardio",
    phaseClass: "phase-amethyst",
    title: "Polichinelos (Round 5)",
    desc: "Último minuto de descarga cardiovascular para fechar os 20 minutos.",
    workSec: CARDIO_WORK_SEC,
    restSec: 0
  }
];

const els = {
  body: document.body,
  seriesBadge: document.getElementById("series-badge"),
  stepCounter: document.getElementById("step-counter"),
  totalClock: document.getElementById("total-clock"),
  modeLabel: document.getElementById("mode-label"),
  exerciseTitle: document.getElementById("exercise-title"),
  exerciseDesc: document.getElementById("exercise-desc"),
  ringIndicator: document.getElementById("ring-indicator"),
  timerDisplay: document.getElementById("timer-display"),
  subTimerLabel: document.getElementById("sub-timer-label"),
  nextPreview: document.getElementById("next-preview"),
  remainingExercises: document.getElementById("remaining-exercises"),
  remainingExercisesSummary: document.getElementById("remaining-exercises-summary"),
  startBtn: document.getElementById("start-btn"),
  pauseBtn: document.getElementById("pause-btn"),
  restartStepBtn: document.getElementById("restart-step-btn"),
  nextStepBtn: document.getElementById("next-step-btn"),
  resetAllBtn: document.getElementById("reset-all-btn")
};

let audioCtx = null;
let wakeLock = null;
let rafId = null;

let stepIndex = 0;
let isRest = false;
let isPreparing = false;
let currentBlockDurationSec = ROUTINE[0].workSec;
let remainingMs = ROUTINE[0].workSec * 1000;
let lastFrameTime = null;
let lastWholeSec = ROUTINE[0].workSec;
let isRunning = false;
let isPaused = false;
let isFinished = false;
let lastSeries = ROUTINE[0].series;

function getRemainingWorkoutSec() {
  if (isFinished) return 0;

  const current = ROUTINE[stepIndex];
  const currentRemainingSec = remainingMs / 1000;
  let futureSec = 0;

  if (isPreparing) {
    futureSec += current.workSec + current.restSec;
  } else if (!isRest) {
    futureSec += current.restSec;
  }

  for (let i = stepIndex + 1; i < ROUTINE.length; i++) {
    futureSec += ROUTINE[i].workSec + ROUTINE[i].restSec;
  }

  return currentRemainingSec + futureSec;
}

function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playTone(freq, durationSec = 0.16, type = "sine", gainPeak = 0.16, delaySec = 0) {
  if (!audioCtx) return;
  const startAt = audioCtx.currentTime + delaySec;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startAt);

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(gainPeak, startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(startAt);
  osc.stop(startAt + durationSec + 0.02);
}

function soundStartWork() {
  playTone(587.33, 0.14, "triangle", 0.18, 0);
  playTone(880, 0.22, "triangle", 0.2, 0.15);
}

function soundStartRest() {
  playTone(523.25, 0.16, "sine", 0.16, 0);
  playTone(392.0, 0.24, "sine", 0.16, 0.16);
}

function soundCountdownTick() {
  playTone(740, 0.09, "sine", 0.12, 0);
}

function soundSeriesChange() {
  playTone(523.25, 0.15, "triangle", 0.18, 0);
  playTone(659.25, 0.15, "triangle", 0.18, 0.14);
  playTone(783.99, 0.28, "triangle", 0.2, 0.28);
}

function soundFinish() {
  playTone(523.25, 0.16, "triangle", 0.18, 0);
  playTone(659.25, 0.16, "triangle", 0.18, 0.16);
  playTone(783.99, 0.16, "triangle", 0.18, 0.32);
  playTone(1046.5, 0.38, "triangle", 0.22, 0.48);
}

async function requestWakeLock() {
  try {
    if ("wakeLock" in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => {
        wakeLock = null;
      });
    }
  } catch (_) {
    // Ignora caso o navegador não permita bloqueio de tela
  }
}

function releaseWakeLock() {
  if (wakeLock) {
    wakeLock.release().catch(() => {});
    wakeLock = null;
  }
}

function updateRingProgress(ratio) {
  const clamped = Math.max(0, Math.min(1, ratio));
  const offset = RING_CIRCUMFERENCE * (1 - clamped);
  els.ringIndicator.style.strokeDashoffset = offset.toFixed(2);
}

function render() {
  els.totalClock.textContent = formatClock(getRemainingWorkoutSec());
  renderRemainingExercises();

  if (isFinished) {
    els.body.className = "phase-amethyst";
    els.seriesBadge.textContent = "Concluído";
    els.stepCounter.textContent = `${ROUTINE.length} / ${ROUTINE.length}`;
    els.modeLabel.textContent = "TREINO FINALIZADO";
els.exerciseTitle.textContent = "Mandou bem!";
    els.exerciseDesc.textContent = "Você concluiu Espectro Complex no Amefit.";
    els.timerDisplay.textContent = "00:00";
    els.subTimerLabel.textContent = "Finalizado";
    els.nextPreview.textContent = "";
    updateRingProgress(0);
    els.startBtn.disabled = false;
    els.startBtn.textContent = "Iniciar Novamente";
    els.pauseBtn.disabled = true;
    els.pauseBtn.textContent = "Pausar";
    els.restartStepBtn.disabled = true;
    els.nextStepBtn.disabled = true;
    return;
  }

  const current = ROUTINE[stepIndex];
  const nextItem = ROUTINE[stepIndex + 1];
  const remainingSecFloat = remainingMs / 1000;
  const progressRatio = currentBlockDurationSec > 0 ? remainingSecFloat / currentBlockDurationSec : 0;

  els.body.className = `${current.phaseClass}${isRest ? " is-rest" : ""}`;
  els.seriesBadge.textContent = current.series;
  els.stepCounter.textContent = `${stepIndex + 1} / ${ROUTINE.length}`;
  els.timerDisplay.textContent = formatClock(remainingSecFloat);
  updateRingProgress(progressRatio);

  if (!isRunning) {
    els.modeLabel.textContent = "PRONTO PARA INICIAR";
  } else if (isPaused) {
    els.modeLabel.textContent = "PAUSADO";
  } else if (isPreparing) {
    els.modeLabel.textContent = "PREPARAÇÃO";
  } else if (isRest) {
    els.modeLabel.textContent = "DESCANSO";
  } else {
    els.modeLabel.textContent = "ATIVIDADE";
  }

  if (isPreparing) {
    els.subTimerLabel.textContent = "Preparação";
    els.exerciseTitle.textContent = current.title;
    els.exerciseDesc.textContent = "Prepare-se. O exercício começa em instantes.";
    els.nextPreview.textContent = `A seguir: ${current.title}`;
  } else if (isRest) {
    els.subTimerLabel.textContent = "Descanso";
    els.exerciseTitle.textContent = "Descanso";
    els.exerciseDesc.textContent = nextItem
      ? `Recupere o fôlego e prepare-se para ${nextItem.title}.`
      : "Recupere o fôlego.";
    els.nextPreview.textContent = nextItem ? `A seguir: ${nextItem.title}` : "";
  } else {
    els.subTimerLabel.textContent = "Atividade";
    els.exerciseTitle.textContent = current.title;
    els.exerciseDesc.textContent = current.desc;
    els.nextPreview.textContent = nextItem ? `Próximo: ${nextItem.title}` : "Último bloco do treino";
  }

  els.startBtn.disabled = isRunning && !isPaused;
  els.startBtn.textContent = isPaused ? "Retomar" : "Começar exercício";
  els.pauseBtn.disabled = !isRunning;
  els.pauseBtn.textContent = isPaused ? "Retomar" : "Pausar";
  els.restartStepBtn.disabled = false;
  els.nextStepBtn.disabled = !isRunning;
  els.nextStepBtn.textContent = isPreparing
    ? "Pular preparação"
    : isRest ? "Próximo exercício" : "Ir para descanso";
}

function renderRemainingExercises() {
  const firstRemainingIndex = isRest ? stepIndex + 1 : stepIndex;
  const remaining = isFinished ? [] : ROUTINE.slice(firstRemainingIndex);
  els.remainingExercisesSummary.textContent = `Exercícios restantes (${remaining.length})`;
  els.remainingExercises.replaceChildren();

  remaining.forEach((item, index) => {
    const exercise = document.createElement("li");
    const title = document.createElement("span");
    const series = document.createElement("small");

    title.textContent = item.title;
    series.textContent = item.series;
    exercise.append(title, series);

    if (index === 0) {
      exercise.classList.add("current-exercise");
      title.textContent = `${item.title}${isPreparing ? " • Preparação" : isRest ? "" : " • Agora"}`;
    }

    els.remainingExercises.append(exercise);
  });
}

function loadStep(index, startInRest = false, playAudio = false) {
  if (index >= ROUTINE.length) {
    isRunning = false;
    isPaused = false;
    isFinished = true;
    stopLoop();
    releaseWakeLock();
    if (playAudio) soundFinish();
    render();
    return;
  }

  stepIndex = index;
  const item = ROUTINE[stepIndex];
  const seriesChanged = item.series !== lastSeries;
  lastSeries = item.series;

  isRest = startInRest && item.restSec > 0;
  isPreparing = false;
  currentBlockDurationSec = isRest ? item.restSec : item.workSec;
  remainingMs = currentBlockDurationSec * 1000;
  lastWholeSec = Math.ceil(remainingMs / 1000);
  lastFrameTime = performance.now();

  if (playAudio) {
    if (isRest) {
      soundStartRest();
    } else if (seriesChanged) {
      soundSeriesChange();
      setTimeout(soundStartWork, 450);
    } else {
      soundStartWork();
    }
  }

  render();
}

function advanceBlock() {
  const current = ROUTINE[stepIndex];

  if (isPreparing) {
    isPreparing = false;
    currentBlockDurationSec = current.workSec;
    remainingMs = current.workSec * 1000;
    lastWholeSec = Math.ceil(remainingMs / 1000);
    lastFrameTime = null;
    soundStartWork();
    render();
    return;
  }

  if (!isRest && current.restSec > 0) {
    isRest = true;
    currentBlockDurationSec = current.restSec;
    remainingMs = current.restSec * 1000;
    lastWholeSec = Math.ceil(remainingMs / 1000);
    soundStartRest();
    render();
    return;
  }

  loadStep(stepIndex + 1, false, true);
}

function loop(now) {
  if (!isRunning || isPaused || isFinished) return;

  if (lastFrameTime === null) {
    lastFrameTime = now;
  }

  const deltaMs = now - lastFrameTime;
  lastFrameTime = now;
  remainingMs -= deltaMs;

  const currentWholeSec = Math.max(0, Math.ceil(remainingMs / 1000));
  if (currentWholeSec !== lastWholeSec) {
    lastWholeSec = currentWholeSec;
    if (currentWholeSec > 0 && currentWholeSec <= 3) {
      soundCountdownTick();
    }
  }

  if (remainingMs <= 0) {
    remainingMs = 0;
    render();
    advanceBlock();
    if (isFinished) return;
  } else {
    render();
  }

  rafId = requestAnimationFrame(loop);
}

function startLoop() {
  if (!rafId) {
    lastFrameTime = performance.now();
    rafId = requestAnimationFrame(loop);
  }
}

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  lastFrameTime = null;
}

function startWorkout() {
  ensureAudio();
  requestWakeLock();

  if (isFinished) {
    resetAllWorkout();
  }

  if (!isRunning) {
    isRunning = true;
    isPreparing = true;
    isRest = false;
    currentBlockDurationSec = PREPARATION_SEC;
    remainingMs = PREPARATION_SEC * 1000;
    lastWholeSec = PREPARATION_SEC;
  }
  isPaused = false;

  if (!rafId) {
    if (!isPreparing) soundStartWork();
    startLoop();
  }

  render();
}

function togglePause() {
  if (!isRunning || isFinished) return;
  ensureAudio();

  isPaused = !isPaused;
  if (isPaused) {
    stopLoop();
    releaseWakeLock();
  } else {
    requestWakeLock();
    startLoop();
  }
  render();
}

function restartCurrentBlock() {
  if (isFinished) return;
  ensureAudio();

  const item = ROUTINE[stepIndex];
  currentBlockDurationSec = isPreparing
    ? PREPARATION_SEC
    : isRest ? item.restSec : item.workSec;
  remainingMs = currentBlockDurationSec * 1000;
  lastWholeSec = Math.ceil(remainingMs / 1000);
  lastFrameTime = performance.now();

  if (isRunning && !isPaused && !isPreparing) {
    if (isRest) {
      soundStartRest();
    } else {
      soundStartWork();
    }
  }

  render();
}

function advanceToNextPhase() {
  ensureAudio();
  const shouldPlay = isRunning && !isPaused;

  if (isPreparing) {
    isPreparing = false;
    const current = ROUTINE[stepIndex];
    currentBlockDurationSec = current.workSec;
    remainingMs = current.workSec * 1000;
    lastWholeSec = Math.ceil(remainingMs / 1000);
    lastFrameTime = performance.now();
    if (shouldPlay) soundStartWork();
    render();
    return;
  }

  const current = ROUTINE[stepIndex];
  if (!isRest && current.restSec > 0) {
    isRest = true;
    currentBlockDurationSec = current.restSec;
    remainingMs = current.restSec * 1000;
    lastWholeSec = Math.ceil(remainingMs / 1000);
    lastFrameTime = performance.now();
    if (shouldPlay) soundStartRest();
    render();
    return;
  }

  loadStep(stepIndex + 1, false, shouldPlay);
}

function resetAllWorkout() {
  stopLoop();
  releaseWakeLock();

  stepIndex = 0;
  isRest = false;
  isPreparing = false;
  isRunning = false;
  isPaused = false;
  isFinished = false;
  lastSeries = ROUTINE[0].series;

  const first = ROUTINE[0];
  currentBlockDurationSec = first.workSec;
  remainingMs = first.workSec * 1000;
  lastWholeSec = Math.ceil(remainingMs / 1000);

  render();
}

els.startBtn.addEventListener("click", startWorkout);
els.pauseBtn.addEventListener("click", togglePause);
els.restartStepBtn.addEventListener("click", restartCurrentBlock);
els.nextStepBtn.addEventListener("click", advanceToNextPhase);
els.resetAllBtn.addEventListener("click", resetAllWorkout);

document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    if (!isRunning) {
      startWorkout();
    } else {
      togglePause();
    }
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && isRunning && !isPaused) {
    requestWakeLock();
  }
});

render();