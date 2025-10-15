const HardMode = (function () {
  let score = 0;
  let intervalId = null;

  function spawnDot() {
    const scoreDisplay = document.getElementById("score");
    const gameArea = document.getElementById("gameArea");
    if (!scoreDisplay || !gameArea) return;

    const dot = document.createElement("div");
    dot.className = "dot";
    dot.style.top = Math.random() * (gameArea.clientHeight - 35) + "px";
    dot.style.left = Math.random() * (gameArea.clientWidth - 35) + "px";

    dot.addEventListener("click", () => {
      score += 2;
      scoreDisplay.textContent = `Score: ${score}`;
      dot.remove();
      spawnDot();
    });

    gameArea.appendChild(dot);
    setTimeout(() => dot.remove(), 900);
  }

  return {
    start() {
      score = 0;
      const scoreDisplay = document.getElementById("score");
      if (scoreDisplay) scoreDisplay.textContent = `Score: ${score}`;
      spawnDot();
      intervalId = setInterval(spawnDot, 1200);
      console.log("Hard Mode started 💥💅");
    },
    stop() {
      clearInterval(intervalId);
      document.querySelectorAll("#gameArea .dot").forEach(d => d.remove());
      console.log("Hard Mode stopped 💥💅");
    }
  };
})();


