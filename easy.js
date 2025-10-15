const EasyMode = (function () {
  let score = 0;
  let intervalId = null;

  function spawnDot() {
    const scoreDisplay = document.getElementById("score");
    const gameArea = document.getElementById("gameArea");
    if (!scoreDisplay || !gameArea) return;

    const dot = document.createElement("div");
    dot.className = "dot";
    dot.style.top = Math.random() * (gameArea.clientHeight - 45) + "px";
    dot.style.left = Math.random() * (gameArea.clientWidth - 45) + "px";

    dot.addEventListener("click", () => {
      score++;
      scoreDisplay.textContent = `Score: ${score}`;
      dot.remove();
      spawnDot();
    });

    gameArea.appendChild(dot);
    setTimeout(() => dot.remove(), 2000);
  }

  return {
    start() {
      score = 0;
      const scoreDisplay = document.getElementById("score");
      if (scoreDisplay) scoreDisplay.textContent = `Score: ${score}`;
      spawnDot();
      intervalId = setInterval(spawnDot, 2500);
      console.log("Easy Mode started 💖");
    },
    stop() {
      clearInterval(intervalId);
      document.querySelectorAll("#gameArea .dot").forEach(d => d.remove());
      console.log("Easy Mode stopped 💖");
    }
  };
})();



