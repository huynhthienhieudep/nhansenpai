
/* =====================================================
   GA CUỐI
   GAME GUI CONTROLLER
   ===================================================== */

(function () {
  "use strict";

  const Story = window.StoryEngine;

  if (!Story) {
    console.error("StoryEngine chưa được khởi tạo!");
    return;
  }

  /* =========================
     DOM REFERENCES
     ========================= */

  const $ = id => document.getElementById(id);

  const backgroundLayer = $("background-layer");
  const characterLayer = $("character-layer");

  const dialogueBox = $("dialogue-box");
  const dialogueSpeaker = $("dialogue-speaker");
  const dialogueText = $("dialogue-text");
  const choiceContainer = $("choice-container");
  const nextButton = $("next-button");

  const modalOverlay = $("modal-overlay");
  const modalTitle = $("modal-title");
  const modalContent = $("modal-content");
  const modalClose = $("modal-close");

  const autoButton = $("auto-button");
  const logButton = $("log-button");
  const menuButton = $("menu-button");
  const settingsButton = $("settings-button");

  /* =========================
     CONFIGURATION
     ========================= */

  const CONFIG = {
    typingSpeed: 30,
    autoDelay: 1800,
    autoSpeed: 1
  };

  /* =========================
     GUI STATE
     ========================= */

  const GUI = {
    auto: false,
    typing: false,
    typingTimer: null,
    autoTimer: null,

    fullText: "",
    displayedText: "",
    typingIndex: 0,

    scene: null
  };


  /* =========================
     BACKGROUND PRESETS
     ========================= */

  const BACKGROUNDS = {
    station_night: {
      image: "assets/backgrounds/station_night.jpg",
      fallback: "linear-gradient(135deg, #101b2b, #26364b, #080d18)"
    },

    platform: {
      image: "assets/backgrounds/platform.jpg",
      fallback: "linear-gradient(135deg, #182535, #34465a, #101725)"
    },

    train: {
      image: "assets/backgrounds/train.jpg",
      fallback: "linear-gradient(135deg, #25283a, #564c51, #171b29)"
    },

    train_inside: {
      image: "assets/backgrounds/train_inside.jpg",
      fallback: "linear-gradient(135deg, #302b32, #66534a, #1b1a24)"
    },

    train_dark: {
      image: "assets/backgrounds/train_dark.jpg",
      fallback: "linear-gradient(135deg, #080a12, #202333, #080912)"
    },

    window: {
      image: "assets/backgrounds/window.jpg",
      fallback: "linear-gradient(135deg, #1c2638, #46536a, #101726)"
    },

    memory: {
      image: "assets/backgrounds/memory.jpg",
      fallback: "linear-gradient(135deg, #493e50, #8a6b73, #252638)"
    },

    station_dawn: {
      image: "assets/backgrounds/station_dawn.jpg",
      fallback: "linear-gradient(135deg, #53647a, #b3a0a0, #303c54)"
    }
  };


  /* =========================
     INITIALIZATION
     ========================= */

  function init() {
    bindEvents();
    Story.startGame();

    const scene = Story.getCurrentScene();
    renderScene(scene);
  }


  /* =========================
     EVENT LISTENERS
     ========================= */

  function bindEvents() {

    nextButton.addEventListener("click", handleNext);

    autoButton.addEventListener("click", toggleAuto);

    logButton.addEventListener("click", showLog);

    menuButton.addEventListener("click", showMenu);

    settingsButton.addEventListener("click", showSettings);

    modalClose.addEventListener("click", closeModal);

    modalOverlay.addEventListener("click", event => {
      if (event.target === modalOverlay) {
        closeModal();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.code === "Space" || event.code === "Enter") {
        if (!modalOverlay.classList.contains("hidden")) return;

        event.preventDefault();
        handleNext();
      }

      if (event.code === "Escape") {
        closeModal();
      }
    });
  }


  /* =========================
     RENDER SCENE
     ========================= */

  function renderScene(scene) {
    if (!scene) return;

    stopTyping();
    GUI.scene = scene;

    renderBackground(scene.background);
    renderCharacter(scene.character);
    renderDialogue(scene);

    if (scene.finished) {
      stopAuto();
      nextButton.style.display = "none";
    }

    updateAutoButton();
  }


  /* =========================
     BACKGROUND RENDERER
     ========================= */

  function renderBackground(backgroundId) {
    const background = BACKGROUNDS[backgroundId];

    if (!background) {
      backgroundLayer.style.backgroundImage = "";
      return;
    }

    backgroundLayer.style.backgroundImage =
      `url("${background.image}")`;

    backgroundLayer.style.backgroundColor = "#101725";

    const img = new Image();

    img.onload = () => {
      if (
        GUI.scene &&
        GUI.scene.background === backgroundId
      ) {
        backgroundLayer.style.backgroundImage =
          `url("${background.image}")`;
      }
    };

    img.onerror = () => {
      if (
        GUI.scene &&
        GUI.scene.background === backgroundId
      ) {
        backgroundLayer.style.backgroundImage =
          background.fallback;
      }
    };

    img.src = background.image;
  }


  /* =========================
     CHARACTER RENDERER
     ========================= */

  function renderCharacter(characterId) {
    characterLayer.innerHTML = "";

    if (!characterId) return;

    const character = Story.getCharacter(characterId);

    if (!character) return;

    const sprite = document.createElement("div");

    sprite.className = "character-sprite";

    sprite.dataset.character = characterId;

    sprite.style.setProperty(
      "--character-color",
      character.color
    );

    // Có thể thay bằng ảnh sprite thật sau này.
    // Nếu chưa có ảnh, GUI vẫn hiển thị tên nhân vật.

    sprite.setAttribute("aria-label", character.name);

    characterLayer.appendChild(sprite);
  }


  /* =========================
     DIALOGUE RENDERER
     ========================= */

  function renderDialogue(scene) {
    dialogueSpeaker.textContent = scene.speaker;

    dialogueText.textContent = "";

    choiceContainer.innerHTML = "";

    nextButton.style.display = "none";

    GUI.fullText = scene.text;
    GUI.displayedText = "";
    GUI.typingIndex = 0;

    typeText(scene.text);

    if (scene.choices.length > 0) {
      renderChoices(scene.choices);
    } else if (scene.hasNext) {
      nextButton.style.display = "block";
    } else if (scene.finished) {
      renderEnding(scene.ending);
    }
  }


  /* =========================
     TYPEWRITER EFFECT
     ========================= */

  function typeText(text) {
    stopTyping();

    GUI.fullText = text;
    GUI.typingIndex = 0;
    GUI.typing = true;

    GUI.typingTimer = setInterval(() => {

      GUI.typingIndex++;

      GUI.displayedText = GUI.fullText.slice(
        0,
        GUI.typingIndex
      );

      dialogueText.textContent = GUI.displayedText;

      if (GUI.typingIndex >= GUI.fullText.length) {
        completeTyping();
      }

    }, CONFIG.typingSpeed);
  }


  function completeTyping() {
    stopTyping();

    dialogueText.textContent = GUI.fullText;

    if (GUI.scene && GUI.scene.choices.length === 0) {
      nextButton.style.display =
        GUI.scene.hasNext ? "block" : "none";
    }

    if (GUI.scene && GUI.scene.finished) {
      renderEnding(GUI.scene.ending);
    }
  }


  function stopTyping() {
    if (GUI.typingTimer) {
      clearInterval(GUI.typingTimer);
      GUI.typingTimer = null;
    }

    GUI.typing = false;
  }


  /* =========================
     CHOICE RENDERER
     ========================= */

  function renderChoices(choices) {
    choiceContainer.innerHTML = "";

    choices.forEach(choice => {
      const button = document.createElement("button");

      button.className = "choice-button";
      button.textContent = choice.text;

      button.dataset.choice = choice.id;

      button.addEventListener("click", () => {
        handleChoice(choice.id);
      });

      choiceContainer.appendChild(button);
    });
  }


  /* =========================
     PLAYER INPUT
     ========================= */

  function handleNext() {
    if (modalOverlay && !modalOverlay.classList.contains("hidden")) {
      return;
    }

    if (GUI.typing) {
      completeTyping();
      return;
    }

    if (!GUI.scene || !GUI.scene.hasNext) {
      return;
    }

    stopAuto();

    const nextScene = Story.advance();

    if (nextScene) {
      renderScene(nextScene);
    }
  }


  function handleChoice(choiceId) {
    stopAuto();
    stopTyping();

    const nextScene = Story.makeChoice(choiceId);

    if (nextScene) {
      renderScene(nextScene);
    }
  }


  /* =========================
     AUTO MODE
     ========================= */

  function toggleAuto() {
    if (GUI.auto) {
      stopAuto();
    } else {
      startAuto();
    }
  }


  function startAuto() {
    GUI.auto = true;

    updateAutoButton();
    scheduleAuto();
  }


  function stopAuto() {
    GUI.auto = false;

    if (GUI.autoTimer) {
      clearTimeout(GUI.autoTimer);
      GUI.autoTimer = null;
    }

    updateAutoButton();
  }


  function scheduleAuto() {
    if (!GUI.auto) return;

    if (!GUI.scene) return;

    if (GUI.scene.finished || GUI.scene.choices.length > 0) {
      stopAuto();
      return;
    }

    GUI.autoTimer = setTimeout(() => {

      if (!GUI.auto) return;

      if (GUI.typing) {
        completeTyping();
        scheduleAuto();
        return;
      }

      handleNext();

      if (GUI.auto) {
        scheduleAuto();
      }

    }, CONFIG.autoDelay / CONFIG.autoSpeed);
  }


  function updateAutoButton() {
    autoButton.classList.toggle("active", GUI.auto);

    autoButton.textContent = GUI.auto ? "AUTO ON" : "AUTO";
  }


  /* =========================
     LOG SYSTEM
     ========================= */

  function showLog() {
    stopAuto();

    const history = Story.getHistory();

    modalTitle.textContent = "Lịch sử hội thoại";

    modalContent.innerHTML = "";

    const container = document.createElement("div");

    container.className = "log-list";

    history.forEach(item => {
      const entry = document.createElement("article");

      entry.className = "log-entry";

      const speaker = document.createElement("strong");
      speaker.textContent = item.speaker;

      const text = document.createElement("p");
      text.textContent = item.text;

      entry.append(speaker, text);

      container.appendChild(entry);
    });

    modalContent.appendChild(container);

    openModal();
  }


  /* =========================
     MENU SYSTEM
     ========================= */

  function showMenu() {
    stopAuto();

    modalTitle.textContent = "Menu";

    modalContent.innerHTML = "";

    const description = document.createElement("p");

    description.textContent =
      "GA CUỐI - Chuyến tàu không có trong lịch trình.";

    const restartButton = createButton(
      "Bắt đầu lại",
      () => {
        closeModal();
        stopAuto();
        Story.startGame();
        renderScene(Story.getCurrentScene());
      }
    );

    const resumeButton = createButton(
      "Tiếp tục",
      closeModal
    );

    modalContent.append(
      description,
      restartButton,
      resumeButton
    );

    openModal();
  }


  /* =========================
     SETTINGS SYSTEM
     ========================= */

  function showSettings() {
    stopAuto();

    modalTitle.textContent = "Cài đặt";

    modalContent.innerHTML = "";

    const typingLabel = document.createElement("label");

    typingLabel.textContent =
      "Tốc độ hiển thị chữ";

    const typingSelect = document.createElement("select");

    [
      { label: "Chậm", value: 55 },
      { label: "Bình thường", value: 30 },
      { label: "Nhanh", value: 12 },
      { label: "Tức thì", value: 1 }
    ].forEach(option => {
      const item = document.createElement("option");

      item.value = option.value;
      item.textContent = option.label;

      if (CONFIG.typingSpeed === option.value) {
        item.selected = true;
      }

      typingSelect.appendChild(item);
    });

    typingSelect.addEventListener("change", () => {
      CONFIG.typingSpeed = Number(typingSelect.value);
    });


    const autoLabel = document.createElement("label");

    autoLabel.textContent = "Tốc độ AUTO";

    const autoSelect = document.createElement("select");

    [
      { label: "Chậm", value: 0.7 },
      { label: "Bình thường", value: 1 },
      { label: "Nhanh", value: 1.5 },
      { label: "Rất nhanh", value: 2 }
    ].forEach(option => {
      const item = document.createElement("option");

      item.value = option.value;
      item.textContent = option.label;

      if (CONFIG.autoSpeed === option.value) {
        item.selected = true;
      }

      autoSelect.appendChild(item);
    });

    autoSelect.addEventListener("change", () => {
      CONFIG.autoSpeed = Number(autoSelect.value);

      if (GUI.auto) {
        scheduleAuto();
      }
    });


    const closeButton = createButton(
      "Lưu và đóng",
      closeModal
    );

    modalContent.append(
      typingLabel,
      typingSelect,
      autoLabel,
      autoSelect,
      closeButton
    );

    openModal();
  }


  /* =========================
     ENDING SCREEN
     ========================= */

  function renderEnding(endingName) {
    nextButton.style.display = "none";

    if (choiceContainer.querySelector(".ending-message")) {
      return;
    }

    const message = document.createElement("div");

    message.className = "ending-message";

    message.textContent = "✦ KẾT THÚC: " + endingName + " ✦";

    const restartButton = createButton(
      "Chơi lại",
      () => {
        Story.startGame();
        closeModal();
        renderScene(Story.getCurrentScene());
      }
    );

    choiceContainer.append(
      message,
      restartButton
    );
  }


  /* =========================
     MODAL HELPERS
     ========================= */

  function createButton(text, callback) {
    const button = document.createElement("button");

    button.className = "modal-action-button";
    button.textContent = text;

    button.addEventListener("click", callback);

    return button;
  }


  function openModal() {
    modalOverlay.classList.remove("hidden");
  }


  function closeModal() {
    modalOverlay.classList.add("hidden");
  }


  /* =========================
     START GAME
     ========================= */

  document.addEventListener("DOMContentLoaded", init);

})();

