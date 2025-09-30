class AimTrainer {
  constructor() {
    this.canvas = document.getElementById("game-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.crosshair = document.getElementById("crosshair");

    this.gameState = "menu";
    this.score = 0;
    this.hits = 0;
    this.shots = 0;
    this.reactionTimes = [];
    this.gameTime = 30;
    this.timeLeft = this.gameTime;
    this.difficulty = 2;

    this.targets = [];
    this.targetId = 0;

    this.difficultySettings = {
      1: {
        targetSize: { min: 60, max: 80 },
        spawnRate: 1500,
        targetLifespan: 3000,
        maxTargets: 3,
      },
      2: {
        targetSize: { min: 40, max: 60 },
        spawnRate: 1200,
        targetLifespan: 2500,
        maxTargets: 4,
      },
      3: {
        targetSize: { min: 25, max: 40 },
        spawnRate: 800,
        targetLifespan: 1800,
        maxTargets: 5,
      },
    };

    this.animationId = null;
    this.lastTime = 0;
    this.gameTimer = null;
    this.spawnTimer = null;

    this.init();
  }

  init() {
    this.resizeCanvas();
    this.bindEvents();
    this.showScreen("start-screen");

    this.updateDifficultyLabel();
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  bindEvents() {
    window.addEventListener("resize", () => this.resizeCanvas());

    document
      .getElementById("start-btn")
      .addEventListener("click", () => this.startGame());

    const difficultySlider = document.getElementById("difficulty");
    difficultySlider.addEventListener("input", (e) => {
      this.difficulty = parseInt(e.target.value);
      this.updateDifficultyLabel();
    });

    document
      .getElementById("pause-btn")
      .addEventListener("click", () => this.pauseGame());
    document
      .getElementById("resume-btn")
      .addEventListener("click", () => this.resumeGame());
    document
      .getElementById("play-again-btn")
      .addEventListener("click", () => this.startGame());
    document
      .getElementById("menu-btn")
      .addEventListener("click", () => this.showMenu());
    document
      .getElementById("pause-menu-btn")
      .addEventListener("click", () => this.showMenu());

    this.canvas.addEventListener("click", (e) => this.handleCanvasClick(e));
    this.canvas.addEventListener("mousemove", (e) => this.updateCrosshair(e));

    document.addEventListener("keydown", (e) => {
      if (e.code === "Escape" && this.gameState === "playing") {
        this.pauseGame();
      } else if (e.code === "Space" && this.gameState === "paused") {
        this.resumeGame();
      }
    });
  }

  updateDifficultyLabel() {
    const labels = { 1: "Easy", 2: "Medium", 3: "Hard" };
    document.getElementById("difficulty-label").textContent =
      labels[this.difficulty];
  }

  showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((screen) => {
      screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    if (screenId === "game-screen") {
      this.crosshair.style.display = "block";
      document.body.style.cursor = "none";
    } else {
      this.crosshair.style.display = "none";
      document.body.style.cursor = "auto";
    }
  }

  updateCrosshair(e) {
    if (this.gameState === "playing") {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      this.crosshair.style.left = `${e.clientX}px`;
      this.crosshair.style.top = `${e.clientY}px`;
    }
  }

  startGame() {
    this.gameState = "playing";
    this.score = 0;
    this.hits = 0;
    this.shots = 0;
    this.reactionTimes = [];
    this.timeLeft = this.gameTime;
    this.targets = [];
    this.targetId = 0;

    this.showScreen("game-screen");
    this.updateUI();

    this.gameTimer = setInterval(() => {
      this.timeLeft--;
      this.updateUI();

      if (this.timeLeft <= 0) {
        this.endGame();
      }
    }, 1000);

    this.startSpawning();

    this.gameLoop();
  }

  startSpawning() {
    const settings = this.difficultySettings[this.difficulty];

    this.spawnTimer = setInterval(() => {
      if (
        this.targets.length < settings.maxTargets &&
        this.gameState === "playing"
      ) {
        this.spawnTarget();
      }
    }, settings.spawnRate);
  }

  spawnTarget() {
    const settings = this.difficultySettings[this.difficulty];
    const size =
      Math.random() * (settings.targetSize.max - settings.targetSize.min) +
      settings.targetSize.min;
    const margin = size / 2 + 20;

    const target = {
      id: this.targetId++,
      x: Math.random() * (this.canvas.width - 2 * margin) + margin,
      y: Math.random() * (this.canvas.height - 2 * margin) + margin,
      radius: size / 2,
      spawnTime: Date.now(),
      lifespan: settings.targetLifespan,
      color: this.getRandomTargetColor(),
      pulsePhase: 0,
    };

    this.targets.push(target);
  }

  getRandomTargetColor() {
    const colors = [
      "#ff4444",
      "#44ff44",
      "#4444ff",
      "#ffff44",
      "#ff44ff",
      "#44ffff",
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  handleCanvasClick(e) {
    if (this.gameState !== "playing") return;

    const rect = this.canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    this.shots++;

    let hit = false;

    for (let i = this.targets.length - 1; i >= 0; i--) {
      const target = this.targets[i];
      const distance = Math.sqrt(
        Math.pow(clickX - target.x, 2) + Math.pow(clickY - target.y, 2)
      );

      if (distance <= target.radius) {
        hit = true;
        this.hits++;

        const reactionTime = Date.now() - target.spawnTime;
        this.reactionTimes.push(reactionTime);

        const timeBonus = Math.max(0, 1000 - reactionTime) / 10;
        const sizeBonus = (100 - target.radius) / 2;
        const scoreGain = Math.round(100 + timeBonus + sizeBonus);
        this.score += scoreGain;

        this.showHitEffect(target.x, target.y, scoreGain);
        this.targets.splice(i, 1);
        break;
      }
    }

    if (!hit) {
      this.showMissEffect(clickX, clickY);
    }

    this.updateUI();
  }

  showHitEffect(x, y, score) {
    const effect = document.createElement("div");
    effect.className = "hit-effect";
    effect.style.cssText = `
            position: absolute;
            left: ${x + this.canvas.getBoundingClientRect().left}px;
            top: ${y + this.canvas.getBoundingClientRect().top}px;
            color: #00ff00;
            font-size: 20px;
            font-weight: bold;
            pointer-events: none;
            z-index: 1000;
            transform: translate(-50%, -50%);
            text-shadow: 0 0 10px #00ff00;
        `;
    effect.textContent = `+${score}`;

    document.body.appendChild(effect);

    setTimeout(() => {
      effect.style.transition = "all 0.5s ease-out";
      effect.style.transform = "translate(-50%, -150%) scale(1.5)";
      effect.style.opacity = "0";

      setTimeout(() => {
        document.body.removeChild(effect);
      }, 500);
    }, 50);
  }

  showMissEffect(x, y) {
    const effect = document.createElement("div");
    effect.className = "miss-effect";
    effect.style.cssText = `
            position: absolute;
            left: ${x + this.canvas.getBoundingClientRect().left}px;
            top: ${y + this.canvas.getBoundingClientRect().top}px;
            color: #ff0000;
            font-size: 16px;
            font-weight: bold;
            pointer-events: none;
            z-index: 1000;
            transform: translate(-50%, -50%);
            text-shadow: 0 0 10px #ff0000;
        `;
    effect.textContent = "MISS";

    document.body.appendChild(effect);

    setTimeout(() => {
      effect.style.transition = "all 0.3s ease-out";
      effect.style.opacity = "0";

      setTimeout(() => {
        document.body.removeChild(effect);
      }, 300);
    }, 50);
  }

  updateUI() {
    document.getElementById("score").textContent = this.score;
    document.getElementById("timer").textContent = this.timeLeft;

    const accuracy =
      this.shots > 0 ? Math.round((this.hits / this.shots) * 100) : 0;
    document.getElementById("accuracy").textContent = `${accuracy}%`;
  }

  gameLoop() {
    if (this.gameState !== "playing") return;

    this.clearCanvas();
    this.updateTargets();
    this.renderTargets();

    this.animationId = requestAnimationFrame(() => this.gameLoop());
  }

  clearCanvas() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.fillStyle = "rgba(255, 255, 255, 0.02)";
    for (let i = 0; i < this.canvas.width; i += 50) {
      for (let j = 0; j < this.canvas.height; j += 50) {
        if ((i + j) % 100 === 0) {
          this.ctx.fillRect(i, j, 1, 1);
        }
      }
    }
  }

  updateTargets() {
    const currentTime = Date.now();

    this.targets = this.targets.filter((target) => {
      const age = currentTime - target.spawnTime;
      if (age > target.lifespan) {
        this.showMissEffect(target.x, target.y);
        return false;
      }
      return true;
    });

    this.targets.forEach((target) => {
      target.pulsePhase += 0.1;
    });
  }

  renderTargets() {
    this.targets.forEach((target) => {
      const currentTime = Date.now();
      const age = currentTime - target.spawnTime;
      const lifeProgress = age / target.lifespan;

      const pulseScale = 1 + Math.sin(target.pulsePhase) * 0.1;
      const radius = target.radius * pulseScale;

      const intensity = 1 - lifeProgress;

      const gradient = this.ctx.createRadialGradient(
        target.x,
        target.y,
        0,
        target.x,
        target.y,
        radius
      );
      gradient.addColorStop(
        0,
        `${target.color}${Math.floor(intensity * 255)
          .toString(16)
          .padStart(2, "0")}`
      );
      gradient.addColorStop(1, `${target.color}20`);

      this.ctx.fillStyle = gradient;
      this.ctx.beginPath();
      this.ctx.arc(target.x, target.y, radius, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.strokeStyle = target.color;
      this.ctx.lineWidth = 2;
      this.ctx.stroke();

      this.ctx.fillStyle = "#ffffff";
      this.ctx.beginPath();
      this.ctx.arc(target.x, target.y, 3, 0, Math.PI * 2);
      this.ctx.fill();
    });
  }

  pauseGame() {
    if (this.gameState !== "playing") return;

    this.gameState = "paused";
    this.showScreen("pause-screen");

    clearInterval(this.gameTimer);
    clearInterval(this.spawnTimer);

    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  resumeGame() {
    if (this.gameState !== "paused") return;

    this.gameState = "playing";
    this.showScreen("game-screen");

    this.gameTimer = setInterval(() => {
      this.timeLeft--;
      this.updateUI();

      if (this.timeLeft <= 0) {
        this.endGame();
      }
    }, 1000);

    this.startSpawning();
    this.gameLoop();
  }

  endGame() {
    this.gameState = "gameOver";

    clearInterval(this.gameTimer);
    clearInterval(this.spawnTimer);
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    const accuracy =
      this.shots > 0 ? Math.round((this.hits / this.shots) * 100) : 0;
    const avgReaction =
      this.reactionTimes.length > 0
        ? Math.round(
            this.reactionTimes.reduce((a, b) => a + b, 0) /
              this.reactionTimes.length
          )
        : 0;

    document.getElementById("final-score").textContent = this.score;
    document.getElementById("final-accuracy").textContent = `${accuracy}%`;
    document.getElementById("avg-reaction").textContent = `${avgReaction}ms`;
    document.getElementById("targets-hit").textContent = this.hits;

    this.showScreen("game-over-screen");
  }

  showMenu() {
    this.gameState = "menu";

    clearInterval(this.gameTimer);
    clearInterval(this.spawnTimer);
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    this.targets = [];

    this.showScreen("start-screen");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const game = new AimTrainer();

  window.aimTrainer = game;
});
