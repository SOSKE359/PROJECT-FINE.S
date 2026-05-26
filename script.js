(() => {
  "use strict";

  const SAVE_KEY = "ashen-veil-save";
  const MAX_LEVEL = 19;
  const TIMER_SECONDS = 19;

  const lobby = document.getElementById("lobby");
  const gameContainer = document.getElementById("game-container");
  const gameOverEl = document.getElementById("gameOver");
  const outcomePanel = document.getElementById("outcomePanel");
  const outcomeEyebrow = document.getElementById("outcomeEyebrow");
  const outcomeText = document.getElementById("outcomeText");
  const outcomeActionBtn = document.getElementById("outcomeActionBtn");
  const outcomeCard = outcomePanel?.querySelector(".outcome__card");
  const lobbyMusic = document.getElementById("lobbyMusic");
  const tapHint = document.getElementById("tapHint");
  const toast = document.getElementById("toast");
  const settingsModal = document.getElementById("settingsModal");
  const musicVolume = document.getElementById("musicVolume");
  const closeSettings = document.getElementById("closeSettings");
  const newGameBtn = document.getElementById("newGameBtn");
  const menuButtons = document.querySelectorAll(".menu-item");

  const levelDisplay = document.getElementById("levelDisplay");
  const timerDisplay = document.getElementById("timerDisplay");
  const encounterLabel = document.getElementById("encounterLabel");
  const questionText = document.getElementById("questionText");
  const attackBtn = document.getElementById("attackBtn");
  const tryAgainBtn = document.getElementById("tryAgainBtn");
  const gameOverReason = document.getElementById("gameOverReason");

  const answerButtons = [
    document.getElementById("answerLeftAbove"),
    document.getElementById("answerRightAbove"),
    document.getElementById("answerLeftDown"),
    document.getElementById("answerRightDown"),
  ].filter(Boolean);

  /**
   * Edit questions here. Options map to grid slots in order:
   * [0] Left Above, [1] Right Above, [2] Left Down, [3] Right Down
   */
  const QUESTIONS = [
    {
      level: 1,
      
      question: "WHICH HAIR COLOUR DOES MAISHA PREFER?",
      options: [
        { text: "Red", outcome: "WRONG", isCorrect: false },
        { text: "Green", outcome: "WRONG", isCorrect: false },
        { text: "Blue", outcome: "HELL YEAH", isCorrect: true },
        { text: "Yellow", outcome: "WRONG", isCorrect: false },
      ],
    },
    {
      level: 2,
     
      question: "WHICH ONE IS  MAISHA'S FAVORITE ANIME?.",
      options: [
        { text: "NANA", outcome: "COOL!", isCorrect: true },
        { text: "NARUTO", outcome: "Dattebayo?💔", isCorrect: false },
        { text: "BLEACH", outcome: "HOPE SHE WATCHED TS MASTERPIECE", isCorrect: false },
        { text: "MY HERO ACADEMIA", outcome: "VRO SERIOUSLY??", isCorrect: false },
      ],
    },
    {
      level: 3,
      
      question: "WHAT TYPE OF ANIME DOES MAISHA WATCH?.",
      options: [
        { text: "BL", outcome: "CORRECT", isCorrect:  true },
        { text: "ACTION", outcome: "CORRECT", isCorrect: true },
        { text: "SUPER NATURAL", outcome: "CORRECT", isCorrect: true },
        { text: "ROMANCE", outcome: "CORRECT", isCorrect: true },
      ],
    },
    {
      level: 4,
     
      question: "WHO CAN DEFEAT SUKUNA?",
      options: [
        { text: "GOJO SATORU", outcome: "HAVE A BREAK  HAVE A KITKAT", isCorrect: false },
        { text: "HERO HUNTER GAROU", outcome: "YEEESSS", isCorrect: true },
        { text: "MESSI", outcome: "YESSS", isCorrect: true },
        { text: "MAISHA", outcome: "VRO SERIOSLY", isCorrect: false },
      ],
    },
    {
      level: 5,
      question: "WHO CAN MOG MAISHA?",
      
      options: [
        { text: "MADISON BEER", outcome: "WRONG", isCorrect: false },
        { text: "MAKI", outcome: "WRONG", isCorrect: false },
        { text: "MAKIMA", outcome: "WRONG", isCorrect: false },
        { text: "MEGAN FOX", outcome: "WRONG", isCorrect: false },
      ],
    },
    {
      level: 6,
      
      question: "WHAT IS THE NAME THE KING?",
      options: [
        { text: "PAKETA", outcome: "WRONG", isCorrect: false },
        { text: "NANAMI", outcome: "WRONG", isCorrect: false },
        { text: "AZRATH", outcome: "RIGHT", isCorrect: true },
        { text: "AFNAN", outcome: "WOW", isCorrect: false },
      ],
    },
    {
      level: 7,
      
      question: "WHICH CLUB MAISHA SUPPORT?",
      options: [
        { text: "REAL MARDRID", outcome: "MAISHA DOES'NT SUPPORT VARDRID!", isCorrect: false },
        { text: "FC BARCELONA", outcome: "YOU R DAMN RIGHT", isCorrect: true },
        { text: "AC MILAN", outcome: "COOL", isCorrect: true  },
        { text: "INTER MILAN", outcome: "HELL NO", isCorrect: false },
      ],
    },
    {
      level: 8,
      
      question: "WHO IS MAISHA'S FRIEND?",
      options: [
        { text: "ICHIGO", outcome: "WRONG", isCorrect: false },
        { text: "BEABADOOBEE", outcome: "WRONG", isCorrect: false },
        { text: "SAZID", outcome: "WRONG", isCorrect: false },
        { text: "SAMEHA", outcome: "NICE", isCorrect: true },
      ],
    },
    {
      level: 9,
     
      question: "WHAT IS 500 + 207?",
      options: [
        { text: "66", outcome: "YOUR MATH SCORE WON'T BE THE ANSWER 🥀", isCorrect: false },
        { text: "707", outcome: "CORRECT!", isCorrect: true },
        { text: "68", outcome: "WRONG", isCorrect: false },
        { text: "770", outcome: "WRONG", isCorrect: false },
      ],
    },
    {
      level: 10,
      question: "WHAT IS THE AMOTIC NUMBER OF POTASSIUM",
      options: [
        { text: "19", outcome: "RIGHT", isCorrect: true },
        { text: "20", outcome: "WRONG", isCorrect: false },
        { text: "21", outcome: "VRO!", isCorrect: false },
        { text: "22", outcome: "🙏🏽", isCorrect: false },
      ],
    },
    {
      level: 11,
      question: "WHY DID THE APPLE FALL ON NEWTON'S HEAD?",
      options: [
        { text: "BECAUSE THE APPLE WAS GAY", outcome: "HOW CAN AN APPLE COULD BE GAY?", isCorrect: false },
        { text: "BECAUSE THE APPLE WAS LONELY", outcome: "AWESOME", isCorrect: true },
        { text: "BEACUSE THE APPLE LOVES NEWTON", outcome: "THE APPLE WASEN'T GAY 🥀💔", isCorrect: false },
        { text: "DUE TO THE GRAVITATIONAL FORCE", outcome: "TS ISN'T THE RIYAL REASON", isCorrect: false },
      ],
    },
    {
      level: 12,
      tagline: "A SPACESHIP   LANDED IN A VILLAGE AT MIDNIGHT WITH 10 FEMALE, 2 KIDS, 5 SENIOURS AND 1 MALE ZOMBIE. EVERYONE CAME OUTSIDE TO WATCH.",
      question: " WHAT WAS THE PRICE OF TOMATOES THAT DAY? ",
      options: [
        { text: "19$", outcome: "RIGHT, BECAUSE THE NUMBER OF ZOMBIES IN THAT SPACESHIP IS 19 🗿", isCorrect: true },
        { text: "5$", outcome: "NOPE", isCorrect: false },
        { text: "67$", outcome: "NO", isCorrect: false },
        { text: "1$", outcome: "WRONG", isCorrect: false },
      ],
    },
    {
      level: 13,
      
      question: "MAISHA LOOKS LIKE",
      options: [
        { text: "MAI", outcome: "NO", isCorrect: false },
        { text: "JENNA ORTEGA", outcome: "NAH", isCorrect: false },
        { text: "FUTABA YOSHIOKA", outcome: "U R DAMN RIGHT", isCorrect: true },
        { text: "OSARAGI", outcome: "NOPE", isCorrect: false },
      ],
    },
    {
      level: 14,
      question: "WHAT WILL MAISHA DO? WHEN THE INSPECTOR COMES? (SHAWARMA KIOSK) ",
      options: [
        { text: "SHE WILL LEAVE THE SHOP", outcome: "NO", isCorrect: false },
        { text: "SHE WILL CLOSE THE SHUTTER", outcome: "THAT WON'T WORK OUT", isCorrect: false },
        { text: "SHE WILL LEAVE THE SERVER", outcome: "SHE WOULD NEVER DO THAT", isCorrect: false },
        { text: "SHE WILL DO 1 VS 1 WITH THE INSPECTOR", outcome: "U R DAMN RIGHT", isCorrect: true },
      ],
    },
    {
      level: 15,
      question: "WHICH ONE IS MAISHA'S FIRST ANIME?",
      options: [
        { text: "DORAEMON", outcome: "DEVELOPER DOESN'T KNOW, SO EVERY OPTION WILL BE CORRECT", isCorrect: true },
        { text: "SHINCHAN", outcome: "DEVELOPER DOESN'T KNOW, SO EVERY OPTION WILL BE CORRECT", isCorrect: true },
        { text: "POKEMON", outcome: "DEVELOPER DOESN'T KNOW, SO EVERY OPTION WILL BE CORRECT", isCorrect: true },
        { text: "NANA", outcome: "DEVELOPER DOESN'T KNOW, SO EVERY OPTION WILL BE CORRECT", isCorrect: true },
      ],
    },
    {
      level: 16,
      question: "WHAT JOB DOES ALEKSANDER OFFER EMMA? (VELI)",
      options: [
        { text: "A PERSONAL FASHION STYLISH FOR HIS DAILY POLICE UNIFORMS", outcome: "WRONG", isCorrect: false },
        { text: "A TEA PREPARATION ASSISTANT AT THE CIVIL PROTECTION OFFICE", outcome: "WRONG", isCorrect: false },
        { text: "A TELEPHONE SWITCHBOARD OPERATOR POSITION AT HIS STATION", outcome: "RIGHT", isCorrect: true },
        { text: "A CIGARETTE CLERK AT HIS FAVORITE RETRO STREETS", outcome: "WRONG", isCorrect: false },
      ],
    },
    {
      level: 17,
     
      question: "WHY DOES NO ONE COMPARE MAISHA TO THE MOON?",
      options: [
        { text: "CUZ MAISHA AND THE MOON ARE FROM DIFFERENT WORLDS", outcome: "WRONG", isCorrect: false },
        { text: "CUZ SHE DOESN'T LIKE BEING COMPARED TO THE MOON", outcome: "WRONG", isCorrect: false },
        { text: "CUZ THE MOON DOESN'T MATCH HER CHARM", outcome: "WRONG", isCorrect: false },
        { text: "CUZ THE MOON ISN'T PRETTY ENOUGH TO BE COMPARED WITH MAISHA", outcome: "U R DAMN RIGHT", isCorrect: true },
      ],
    },
    {
      level: 18,
     
      question: "WHICH ONE DESCRIBES MAISHA?",
      options: [
        { text: "SUHASHINI", outcome: "NO", isCorrect: false },
        { text: "SUBHASHINI", outcome: "NO", isCorrect: false },
        { text: "SUKESHINI", outcome: "NO", isCorrect: false },
        { text: "ALL OF THEM", outcome: "RIGHT", isCorrect: true },
      ],
    },
    {
      level: 19,
      question: "MAISHA IS ?/10.",
      options: [
        { text: "9/10", outcome: "WRONG", isCorrect: false },
        { text: "8.5/10", outcome: "WRONG", isCorrect: false },
        { text: "9.5/10", outcome: "WRONG", isCorrect: false },
        { text: "8/10", outcome: "WRONG", isCorrect: false },
      ],
    },
  ];
  





























    

  let audioStarted = false;
  let toastTimer = null;
  let outcomeMode = null;

  const game = {
    active: false,
    level: 1,
    timeLeft: TIMER_SECONDS,
    timerId: null,
    locked: false,
  };

  if (musicVolume && lobbyMusic) {
    lobbyMusic.volume = Number(musicVolume.value);
    lobbyMusic.setAttribute("playsinline", "");
    lobbyMusic.setAttribute("webkit-playsinline", "");
  }

  function getQuestionForLevel(level) {
    return QUESTIONS.find((q) => q.level === level) || QUESTIONS[QUESTIONS.length - 1];
  }

  function questionHasCorrectOption(encounter) {
    return encounter.options.some((opt) => opt.isCorrect);
  }

  function isSurvivalEncounter(encounter) {
    return encounter.mode === "survival";
  }

  function showToast(message, durationMs = 2800) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, durationMs);
  }








  function startLobbyMusic() {
    if (audioStarted) {
      if (lobbyMusic.paused) {
        lobbyMusic.play().catch(() => {});
      }
      return;
    }























    audioStarted = true; 
    lobby.classList.add("is-audio-ready");
    tapHint.classList.add("lobby__tap-hint--hidden");

    const playAttempt = lobbyMusic.play();
    if (playAttempt && typeof playAttempt.then === "function") {
      playAttempt.catch(() => {
        showToast("Tap the screen to enable music");
        audioStarted = false;
        lobby.classList.remove("is-audio-ready");
      });
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        SAVE_KEY,
        JSON.stringify({
          startedAt: Date.now(),
          level: game.level,
        })
      );
    } catch {
      /* storage unavailable */
    }
  }

  function hasSaveData() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      return typeof data.level === "number" && data.level >= 1;
    } catch {
      return false;
    }
  }

  function getSavedLevel() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return 1;
      const data = JSON.parse(raw);
      return Math.min(MAX_LEVEL, Math.max(1, Number(data.level) || 1));
    } catch {
      return 1;
    }
  }

  function clearTimer() {
    if (game.timerId !== null) {
      clearInterval(game.timerId);
      game.timerId = null;
    }
  }

  function updateTimerDisplay() {
    if (!timerDisplay) return;
    timerDisplay.textContent = String(game.timeLeft);
    timerDisplay.classList.toggle("is-urgent", game.timeLeft <= 5);
    timerDisplay.classList.remove("is-tick");
    void timerDisplay.offsetWidth;
    timerDisplay.classList.add("is-tick");
  }

  function setAnswersEnabled(enabled) {
    answerButtons.forEach((btn) => {
      btn.disabled = !enabled;
      btn.classList.remove("is-correct", "is-wrong");
    });
  }

  function hideOutcome() {
    outcomeMode = null;
    outcomePanel.classList.remove("is-visible");
    outcomePanel.setAttribute("hidden", "");
    outcomePanel.setAttribute("aria-hidden", "true");
    outcomeCard?.classList.remove("outcome__card--correct", "outcome__card--wrong");
  }

  function showOutcomeOverlay(message, isCorrect) {
    if (!outcomePanel || !outcomeText || !outcomeActionBtn) return;

    game.locked = true;
    setAnswersEnabled(false);
    hideGameOver();

    outcomeMode = isCorrect ? "next" : "retry";

    outcomeEyebrow.textContent = isCorrect ? "Victory" : "Penalty";
    outcomeText.textContent = message;

    outcomeCard?.classList.remove("outcome__card--correct", "outcome__card--wrong");
    outcomeCard?.classList.add(isCorrect ? "outcome__card--correct" : "outcome__card--wrong");

    outcomeActionBtn.textContent = isCorrect ? "Next Level" : "Try Again";
    outcomeActionBtn.className = `outcome__btn ${
      isCorrect ? "outcome__btn--next" : "outcome__btn--retry"
    }`;

    outcomePanel.removeAttribute("hidden");
    outcomePanel.setAttribute("aria-hidden", "false");
    outcomePanel.classList.add("is-visible");
  }

  function showOutcome(option, isCorrect) {
    showOutcomeOverlay(option.outcome, isCorrect);
  }

  function loadEncounter() {
    hideOutcome();
    const encounter = getQuestionForLevel(game.level);

    const survival = isSurvivalEncounter(encounter);

    if (!survival && !questionHasCorrectOption(encounter)) {
      console.warn(`Level ${game.level} has no correct option — players cannot advance.`);
    }

    encounterLabel.textContent = encounter.tagline || `Level ${game.level}`;
    questionText.textContent = encounter.question;

    answerButtons.forEach((btn, slot) => {
      const option = encounter.options[slot];
      if (!option) return;

      btn.querySelector(".answer-btn__text").textContent = option.text;
      btn.dataset.optionIndex = String(slot);
    });

    game.locked = false;
    setAnswersEnabled(!survival);
    levelDisplay.textContent = `${game.level}/${MAX_LEVEL}`;
  }

  function startTimer() {
    clearTimer();
    game.timeLeft = TIMER_SECONDS;
    updateTimerDisplay();

    game.timerId = setInterval(() => {
      if (!game.active || game.locked) return;

      game.timeLeft -= 1;
      updateTimerDisplay();

      if (game.timeLeft <= 0) {
        clearTimer();

        if (game.level === 5) {
          showOutcomeOverlay("EVEN A 10/10 CAN'T MOG MAISHA", true);
        } else if (game.level === 19) {
          showOutcomeOverlay("MAISHA IS 11/10", true);
        } else {
          showOutcomeOverlay("COOKED!", false);
        }
        return;
      }
    
    }, 1000);
  }

  function hideGameOver() {
    gameOverEl.classList.remove("is-visible");
    gameOverEl.setAttribute("hidden", "");
    gameOverEl.setAttribute("aria-hidden", "true");
  }

  function triggerGameOver(reason) {
    if (!game.active) return;

    game.active = false;
    game.locked = true;
    clearTimer();
    hideOutcome();
    setAnswersEnabled(false);

    gameOverReason.textContent = reason;
    gameOverEl.removeAttribute("hidden");
    gameOverEl.setAttribute("aria-hidden", "false");
    gameOverEl.classList.add("is-visible");
  }

  function transitionToGame() {
    lobby.classList.add("is-leaving");

    window.setTimeout(() => {
      lobby.classList.add("is-gone");
      gameContainer.removeAttribute("hidden");
      gameContainer.classList.add("is-active");
    }, 520);
  }

  function transitionToLobby() {
    hideGameOver();
    hideOutcome();
    gameContainer.classList.remove("is-active");

    window.setTimeout(() => {
      gameContainer.setAttribute("hidden", "");
      lobby.classList.remove("is-leaving", "is-gone");
    }, 480);
  }

  function startGameplay(startLevel = 1) {
    hideGameOver();
    hideOutcome();
    game.active = true;
    game.level = startLevel;
    game.locked = false;

    loadEncounter();
    startTimer();
    saveProgress();
  }

  function enterGame(startLevel = 1) {
    startLobbyMusic();
    transitionToGame();

    window.setTimeout(() => {
      startGameplay(startLevel);
    }, 600);
  }

  function advanceLevel() {
    hideOutcome();

    if (game.level >= MAX_LEVEL) {
      game.active = false;
      clearTimer();
      setAnswersEnabled(false);
      showToast(`You conquered all ${MAX_LEVEL} levels!`);
      window.setTimeout(() => transitionToLobby(), 2200);
      return;
    }

    game.level += 1;
    game.locked = false;
    saveProgress();
    loadEncounter();
    startTimer();
  }

  function retryCurrentLevel() {
    hideOutcome();
    game.locked = false;
    loadEncounter();
    startTimer();
  }

  function handleAnswer(button) {
    if (!game.active || game.locked) return;

    const encounter = getQuestionForLevel(game.level);

    if (isSurvivalEncounter(encounter)) {
      showToast("Don't tap — survive the clock!");
      return;
    }

    const optionIndex = Number(button.dataset.optionIndex);
    const option = encounter.options[optionIndex];

    if (!option) return;

    game.locked = true;
    clearTimer();
    setAnswersEnabled(false);

    if (option.isCorrect) {
      button.classList.add("is-correct");
    } else {
      button.classList.add("is-wrong");
    }

    showOutcome(option, option.isCorrect);
  }

  function showSettingsDecorationOverlay() {
    showOutcomeOverlay("TS IS ONLY FOR DECORATION 🥀", true);
    outcomeMode = "dismiss";
    if (outcomeEyebrow) outcomeEyebrow.textContent = "Settings";
    if (outcomeActionBtn) outcomeActionBtn.textContent = "Close";
  }

  function handleOutcomeAction() {
    if (outcomeMode === "dismiss") {
      hideOutcome();
      if (settingsModal?.open) {
        settingsModal.close();
      }
      game.locked = false;
      return;
    }

    if (outcomeMode === "next") {
      advanceLevel();
    } else if (outcomeMode === "retry") {
      retryCurrentLevel();
    }
  }

  function initSettingsDecoration() {
    if (!settingsModal) return;

    const settingsCard = settingsModal.querySelector(".modal__card");
    let shownThisSession = false;

    const resetSession = () => {
      shownThisSession = false;
    };

    const triggerDecoration = () => {
      if (shownThisSession || !settingsModal.open) return;
      shownThisSession = true;
      showSettingsDecorationOverlay();
    };

    settingsModal.addEventListener("close", resetSession);
    settingsModal.addEventListener("cancel", resetSession);

    if (musicVolume) {
      musicVolume.addEventListener("input", triggerDecoration);
      musicVolume.addEventListener("pointerdown", triggerDecoration);
    }

    if (settingsCard) {
      settingsCard.addEventListener("click", (event) => {
        if (event.target === closeSettings || event.target.closest("#closeSettings")) {
          return;
        }
        if (event.target === musicVolume) {
          return;
        }
        triggerDecoration();
      });
    }
  }

  function handleAttack() {
    if (!game.active || game.locked) return;

    attackBtn.classList.remove("is-flash");
    void attackBtn.offsetWidth;
    attackBtn.classList.add("is-flash");

    if (game.timeLeft < TIMER_SECONDS) {
      game.timeLeft = Math.min(TIMER_SECONDS, game.timeLeft + 2);
      updateTimerDisplay();
    }
  }

  function resetToLevelOne() {
    hideGameOver();
    hideOutcome();
    game.level = 1;
    game.locked = false;
    game.active = true;
    loadEncounter();
    startTimer();
    saveProgress();
  }

  function handleMenuAction(action) {
    const normalized = action.toLowerCase();

    switch (normalized) {
      case "continue":
        if (hasSaveData()) {
          startLobbyMusic();
          enterGame(getSavedLevel());
        } else {
          showToast("No saved journey found");
        }
        break;

      case "new-game":
        enterGame(1);
        break;

      case "settings":
        startLobbyMusic();
        if (typeof settingsModal.showModal === "function") {
          settingsModal.showModal();
        }
        break;

      
        




        case 'story':
          const storyOverlay = document.getElementById('storyOverlay');
          if (storyOverlay) {
              storyOverlay.classList.remove('hidden');
          }
          startLobbyMusic(); // Keeps the lobby music playing while reading
          break;










        case 'exit':
          const shutdownScreen = document.getElementById('shutdownOverlay');
          if (shutdownScreen) {
              // Remove the hidden class so it exists on the screen
              shutdownScreen.classList.remove('hidden');
              
              // Add a tiny delay to trigger the CSS fade-in transition
              setTimeout(() => {
                  shutdownScreen.classList.add('active');
              }, 100);
      
              // Stop all background music and sounds
              if (typeof stopAllAudio === 'function') {
                  stopAllAudio(); // Use this if you have a master stop function
              }
              
              // Attempt to close the window (Works only if they installed it as an app)
              setTimeout(() => {
                  window.close();
              }, 3000); // Tries to close after 3 seconds of looking at the shutdown text
          }
          break;

    }












  }




  function onFirstInteraction() {
    startLobbyMusic();
  }

  lobby.addEventListener("touchstart", onFirstInteraction, { passive: true });
  lobby.addEventListener("pointerdown", onFirstInteraction, { passive: true });
  lobby.addEventListener("click", onFirstInteraction, { passive: true });

  newGameBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    handleMenuAction("new-game");
  });

  menuButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const action = button.dataset.action;
      if (action === "new-game") return;

      event.stopPropagation();
      startLobbyMusic();
      handleMenuAction(action);
    });
  });

  answerButtons.forEach((button) => {
    button.addEventListener("click", () => handleAnswer(button));
  });

  if (attackBtn) {
    attackBtn.addEventListener("click", handleAttack);
  }

  if (outcomeActionBtn) {
    outcomeActionBtn.addEventListener("click", handleOutcomeAction);
  }

  if (tryAgainBtn) {
    tryAgainBtn.addEventListener("click", () => {
      resetToLevelOne();
    });
  }

  if (musicVolume && lobbyMusic) {
    musicVolume.addEventListener("input", () => {
      lobbyMusic.volume = Number(musicVolume.value);
    });
  }

  initSettingsDecoration();

  if (closeSettings && settingsModal) {
    closeSettings.addEventListener("click", () => {
      settingsModal.close();
    });

    settingsModal.addEventListener("click", (event) => {
      if (event.target === settingsModal) {
        settingsModal.close();
      }
    });
  }

  document.addEventListener(
    "gesturestart",
    (event) => {
      event.preventDefault();
    },
    { passive: false }
  );

  if (hasSaveData()) {
    const continueBtn = document.querySelector('[data-action="continue"]');
    if (continueBtn) {
      continueBtn.classList.add("is-active");
    }
  }






















})();











