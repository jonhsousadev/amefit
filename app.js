const PREPARATION_SEC = 10;
const RING_CIRCUMFERENCE = 2 * Math.PI * 96;

let workouts = [];
let currentWorkout = null;
let ROUTINE = [];

const els = {
  body: document.body,
  activitySelector: document.getElementById("activity-selector"),
  activityList: document.getElementById("activity-list"),
  activityStatus: document.getElementById("activity-status"),
  infoDialog: document.getElementById("info-dialog"),
  infoDialogKicker: document.getElementById("info-dialog-kicker"),
  infoDialogTitle: document.getElementById("info-dialog-title"),
  infoObjectiveLabel: document.getElementById("info-objective-label"),
  infoObjective: document.getElementById("info-objective"),
  infoDescriptionLabel: document.getElementById("info-description-label"),
  infoDescription: document.getElementById("info-description"),
  infoNextSection: document.getElementById("info-next-section"),
  infoNext: document.getElementById("info-next"),
  closeInfoDialogBtn: document.getElementById("close-info-dialog"),
  exerciseInfoBtn: document.getElementById("exercise-info-btn"),
  workoutView: document.getElementById("workout-view"),
  workoutName: document.getElementById("workout-name"),
  workoutObjective: document.getElementById("workout-objective"),
  seriesBadge: document.getElementById("series-badge"),
  stepCounter: document.getElementById("step-counter"),
  totalClock: document.getElementById("total-clock"),
  modeLabel: document.getElementById("mode-label"),
  exerciseTitle: document.getElementById("exercise-title"),
  exerciseDesc: document.getElementById("exercise-desc"),
  workoutProgress: document.getElementById("workout-progress"),
  workoutProgressFill: document.getElementById("workout-progress-fill"),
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
  resetAllBtn: document.getElementById("reset-all-btn"),
  chooseActivityBtn: document.getElementById("choose-activity-btn")
};

let audioCtx = null;
let wakeLock = null;
let rafId = null;

let stepIndex = 0;
let isRest = false;
let isPreparing = false;
let currentBlockDurationSec = 0;
let remainingMs = 0;
let lastFrameTime = null;
let lastWholeSec = 0;
let isRunning = false;
let isPaused = false;
let isFinished = false;
let lastSeries = null;

function validateWorkouts(data) {
  const validPhases = new Set(["phase-red", "phase-blue", "phase-amethyst"]);
  if (!Array.isArray(data?.workouts) || data.workouts.length === 0) {
    throw new Error("O arquivo não contém treinos.");
  }

  for (const workout of data.workouts) {
    if (
      typeof workout.id !== "string" ||
      typeof workout.day !== "string" ||
      typeof workout.title !== "string" ||
      typeof workout.name !== "string" ||
      typeof workout.description !== "string" ||
      typeof workout.objective !== "string" ||
      !validPhases.has(workout.phaseClass) ||
      !Array.isArray(workout.exercises) ||
      workout.exercises.length === 0 ||
      (workout.rounds !== undefined && (!Number.isInteger(workout.rounds) || workout.rounds < 1))
    ) {
      throw new Error("Há um treino com dados incompletos.");
    }

    if (
      workout.rounds &&
      (!workout.exercises.some((exercise) => exercise.block === "main") ||
        !workout.exercises.some((exercise) => exercise.block === "finisher"))
    ) {
      throw new Error(`O treino "${workout.title}" precisa de bloco principal e finalizador.`);
    }

    for (const exercise of workout.exercises) {
      if (
        typeof exercise.series !== "string" ||
        typeof exercise.title !== "string" ||
        typeof exercise.desc !== "string" ||
        !validPhases.has(exercise.phaseClass) ||
        !Number.isInteger(exercise.workSec) ||
        exercise.workSec <= 0 ||
        !Number.isInteger(exercise.restSec) ||
        exercise.restSec < 0
      ) {
        throw new Error(`O treino "${workout.title}" contém um exercício inválido.`);
      }
    }
  }
}

function getWorkoutRoutine(workout) {
  const phases = [
    { name: "Azul", phaseClass: "phase-blue" },
    { name: "Violeta", phaseClass: "phase-amethyst" },
    { name: "Vermelha", phaseClass: "phase-red" }
  ];

  if (workout.rounds) {
    const mainExercises = workout.exercises.filter((exercise) => exercise.block === "main");
    const finishers = workout.exercises.filter((exercise) => exercise.block === "finisher");
    const mainRoutine = Array.from({ length: workout.rounds }, (_, roundIndex) => {
      const phaseIndex = roundIndex === 0 ? 0 : roundIndex === workout.rounds - 1 ? 2 : 1;
      const phase = phases[phaseIndex];

      return mainExercises.map((exercise, exerciseIndex) => {
        const isRoundEnd = exerciseIndex === mainExercises.length - 1;
        const isLastRound = roundIndex === workout.rounds - 1;

        return {
          ...exercise,
          series: `Série ${roundIndex + 1}/${workout.rounds} • ${phase.name}`,
          phaseClass: phase.phaseClass,
          restSec: isRoundEnd ? (isLastRound ? 0 : 15) : exercise.restSec
        };
      });
    }).flat();

    return mainRoutine.concat(finishers.map((exercise) => ({
      ...exercise,
      phaseClass: "phase-red",
      restSec: 0
    })));
  }

  return workout.exercises.map((exercise, index) => {
    const phaseIndex = Math.min(2, Math.floor(index * phases.length / workout.exercises.length));
    const phase = phases[phaseIndex];
    return {
      ...exercise,
      series: `Fase ${phase.name}`,
      phaseClass: phase.phaseClass
    };
  });
}

function renderActivityCards() {
  els.activityList.replaceChildren();

  workouts.forEach((workout) => {
    const card = document.createElement("article");
    const details = document.createElement("div");
    const day = document.createElement("span");
    const title = document.createElement("strong");
    const duration = document.createElement("span");
    const actions = document.createElement("div");
    const selectButton = document.createElement("button");
    const infoButton = createInfoIconButton(`Objetivo e detalhes de ${workout.title}`);
    const durationSec = getWorkoutRoutine(workout).reduce(
      (total, exercise) => total + exercise.workSec + exercise.restSec,
      0
    );

    card.className = "activity-card";
    details.className = "activity-card-details";
    day.className = "activity-day";
    day.textContent = workout.day;
    title.textContent = workout.title;
    duration.className = "activity-duration";
    duration.textContent = `Duração aprox.: ${formatClock(durationSec)}`;
    actions.className = "activity-card-actions";
    selectButton.type = "button";
    selectButton.className = "activity-card-start";
    selectButton.textContent = "Abrir treino";
    selectButton.addEventListener("click", () => selectWorkout(workout));
    infoButton.addEventListener("click", () => openInfoDialog({
      kicker: workout.day,
      title: workout.title,
      objective: workout.objective,
      objectiveLabel: "Objetivo",
      description: workout.description,
      descriptionLabel: "Sobre o treino",
      next: `${formatClock(durationSec)} de duração aproximada`
    }));
    actions.append(selectButton, infoButton);
    details.append(day, title, duration);
    card.append(details, actions);
    els.activityList.append(card);
  });
}

function createInfoIconButton(label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-ghost btn-icon info-icon-btn";
  button.setAttribute("aria-label", label);
  button.title = label;
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>';
  return button;
}

function openInfoDialog({ kicker, title, objective, objectiveLabel, description, descriptionLabel, next }) {
  ensureAudio();
  soundSelect();
  els.infoDialogKicker.textContent = kicker;
  els.infoDialogTitle.textContent = title;
  els.infoObjective.textContent = objective;
  els.infoObjectiveLabel.textContent = objectiveLabel;
  els.infoDescription.textContent = description;
  els.infoDescriptionLabel.textContent = descriptionLabel;
  els.infoNext.textContent = next || "";
  els.infoNextSection.hidden = !next;
  els.infoDialog.showModal();
}

async function loadWorkouts() {
  els.activityStatus.textContent = "Carregando treinos...";
  els.activityList.replaceChildren();

  try {
    const response = await fetch("./workouts.json");
    if (!response.ok) {
      throw new Error(`Falha ao carregar os treinos (HTTP ${response.status}).`);
    }

    const data = await response.json();
    validateWorkouts(data);
    workouts = data.workouts;
    els.activityStatus.textContent = "";
    renderActivityCards();
  } catch (error) {
    console.error("Não foi possível carregar workouts.json.", error);
    els.activityStatus.textContent =
      `Não foi possível carregar os treinos: ${error.message} Confira se workouts.json está disponível e abra o app por um servidor HTTP.`;
  }
}

function selectWorkout(workout) {
  ensureAudio();
  soundSelect();
  currentWorkout = workout;
  ROUTINE = getWorkoutRoutine(workout);
  els.activitySelector.hidden = true;
  els.workoutView.hidden = false;
  els.workoutName.textContent = workout.name;
  els.workoutObjective.textContent = `Objetivo: ${workout.objective}`;
  resetAllWorkout();
}

function showActivitySelection() {
  if (isRunning && !window.confirm("Sair agora vai zerar o treino atual. Deseja continuar?")) {
    return;
  }

  ensureAudio();
  soundSelect();
  resetAllWorkout();
  els.workoutView.hidden = true;
  els.activitySelector.hidden = false;
  els.body.className = "phase-amethyst";
}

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

function playTone(freq, durationSec = 0.2, type = "sine", gainPeak = 0.28, delaySec = 0) {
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
  playTone(587.33, 0.18, "triangle", 0.28, 0);
  playTone(880, 0.28, "triangle", 0.32, 0.15);
}

function soundStartWorkout() {
  playTone(440, 0.2, "sine", 0.28, 0);
  playTone(659.25, 0.24, "triangle", 0.32, 0.14);
  playTone(880, 0.32, "triangle", 0.36, 0.3);
}

function soundPause() {
  playTone(440, 0.2, "sine", 0.3, 0);
  playTone(349.23, 0.24, "sine", 0.28, 0.12);
}

function soundResume() {
  playTone(587.33, 0.16, "triangle", 0.3, 0);
  playTone(783.99, 0.24, "triangle", 0.34, 0.12);
}

function soundReset() {
  playTone(523.25, 0.16, "sine", 0.28, 0);
  playTone(392, 0.22, "sine", 0.3, 0.13);
}

function soundSelect() {
  playTone(659.25, 0.16, "triangle", 0.3, 0);
  playTone(880, 0.24, "triangle", 0.32, 0.12);
}

function soundStartRest() {
  playTone(523.25, 0.2, "sine", 0.26, 0);
  playTone(392.0, 0.28, "sine", 0.24, 0.16);
}

function soundCountdownTick() {
  playTone(740, 0.12, "sine", 0.22, 0);
}

function soundSeriesChange() {
  playTone(523.25, 0.18, "triangle", 0.28, 0);
  playTone(659.25, 0.18, "triangle", 0.3, 0.14);
  playTone(783.99, 0.32, "triangle", 0.34, 0.28);
}

function soundFinish() {
  playTone(523.25, 0.2, "triangle", 0.28, 0);
  playTone(659.25, 0.2, "triangle", 0.3, 0.16);
  playTone(783.99, 0.2, "triangle", 0.32, 0.32);
  playTone(1046.5, 0.44, "triangle", 0.36, 0.48);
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

function updateWorkoutProgress() {
  const totalSec = ROUTINE.reduce(
    (total, exercise) => total + exercise.workSec + exercise.restSec,
    0
  );
  const preparationSec = isPreparing ? remainingMs / 1000 : 0;
  const workoutRemainingSec = Math.max(0, getRemainingWorkoutSec() - preparationSec);
  const progress = totalSec > 0
    ? Math.max(0, Math.min(1, 1 - workoutRemainingSec / totalSec))
    : 0;
  const percent = Math.round(progress * 100);

  els.workoutProgressFill.style.width = `${progress * 100}%`;
  els.workoutProgress.setAttribute("aria-valuenow", String(percent));
  els.workoutProgress.setAttribute("aria-valuetext", `${percent}% concluído`);
}

function render() {
  els.totalClock.textContent = formatClock(getRemainingWorkoutSec());
  updateWorkoutProgress();
  renderRemainingExercises();

  if (isFinished) {
    els.body.className = currentWorkout.phaseClass;
    els.seriesBadge.textContent = "Concluído";
    els.stepCounter.textContent = `${ROUTINE.length} / ${ROUTINE.length}`;
    els.modeLabel.textContent = "TREINO FINALIZADO";
    els.exerciseTitle.textContent = "Mandou bem!";
    els.exerciseDesc.textContent = `Você concluiu ${currentWorkout.name} no Spectral Complex.`;
    els.timerDisplay.textContent = "00:00";
    els.subTimerLabel.textContent = "Finalizado";
    els.nextPreview.textContent = "";
    updateRingProgress(0);
    els.startBtn.disabled = false;
    els.startBtn.textContent = "Iniciar Novamente";
    els.pauseBtn.disabled = true;
    els.pauseBtn.setAttribute("aria-label", "Pausar");
    els.pauseBtn.title = "Pausar";
    els.pauseBtn.classList.remove("is-resume");
    els.restartStepBtn.disabled = true;
    els.nextStepBtn.disabled = true;
    return;
  }

  const current = ROUTINE[stepIndex];
  const nextItem = ROUTINE[stepIndex + 1];
  const remainingSecFloat = remainingMs / 1000;
  const progressRatio = currentBlockDurationSec > 0 ? remainingSecFloat / currentBlockDurationSec : 0;

  const focusClass = isRunning ? " is-focused" : "";
  els.body.className = `${current.phaseClass}${isRest ? " is-rest" : ""}${focusClass}`;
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
  const pauseLabel = isPaused ? "Retomar" : "Pausar";
  els.pauseBtn.setAttribute("aria-label", pauseLabel);
  els.pauseBtn.title = pauseLabel;
  els.pauseBtn.classList.toggle("is-resume", isPaused);
  els.restartStepBtn.disabled = false;
  els.nextStepBtn.disabled = !isRunning;
  const nextStepLabel = isPreparing
    ? "Pular preparação"
    : isRest ? "Próximo exercício" : "Ir para descanso";
  els.nextStepBtn.setAttribute("aria-label", nextStepLabel);
  els.nextStepBtn.title = nextStepLabel;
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
    soundStartWorkout();
  } else if (isPaused) {
    soundResume();
  }
  isPaused = false;

  if (!rafId) {
    startLoop();
  }

  render();
}

function togglePause() {
  if (!isRunning || isFinished) return;
  ensureAudio();

  isPaused = !isPaused;
  if (isPaused) {
    soundPause();
    stopLoop();
    releaseWakeLock();
  } else {
    soundResume();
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
  } else {
    soundSelect();
  }

  render();
}

function advanceToNextPhase() {
  ensureAudio();
  const shouldPlay = isRunning && !isPaused;
  if (!shouldPlay) soundSelect();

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
els.resetAllBtn.addEventListener("click", () => {
  ensureAudio();
  soundReset();
  resetAllWorkout();
});
els.chooseActivityBtn.addEventListener("click", showActivitySelection);
els.exerciseInfoBtn.addEventListener("click", () => {
  const current = ROUTINE[stepIndex];
  const next = ROUTINE[stepIndex + 1];
  openInfoDialog({
    kicker: current.series,
    title: isRest ? "Descanso" : current.title,
    objective: currentWorkout.objective,
    objectiveLabel: "Objetivo do treino",
    description: isRest ? "Recupere o fôlego antes do próximo exercício." : current.desc,
    descriptionLabel: "Como executar",
    next: next ? next.title : "Último exercício do treino"
  });
});
els.closeInfoDialogBtn.addEventListener("click", () => els.infoDialog.close());
els.infoDialog.addEventListener("close", () => {
  ensureAudio();
  soundSelect();
});
els.infoDialog.addEventListener("click", (event) => {
  if (event.target === els.infoDialog) els.infoDialog.close();
});

document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    if (!currentWorkout) return;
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

loadWorkouts();