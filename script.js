const form = document.querySelector("#password-form");
    const input = document.querySelector("#passcode");
    const error = document.querySelector("#password-error");
    const entryScreen = document.querySelector("#entry-screen");
    const surpriseScreen = document.querySelector("#surprise-screen");
    const experience = document.querySelector("#experience");
    const toast = document.querySelector("#toast");
    let toastTimer;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (input.value !== "2112") {
        error.textContent = "Not quite, birthday girl — try the date of your special day 💕";
        input.select();
        return;
      }
      error.textContent = "";
      entryScreen.hidden = true;
      surpriseScreen.hidden = false;
      experience.classList.add("visible");
      window.scrollTo({ top: 0, behavior: "smooth" });
      showerConfetti(38);
    });

    input.addEventListener("input", () => { error.textContent = ""; });

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add("visible");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
    }

    function showerConfetti(amount) {
      const colors = ["#d97887", "#e7b66b", "#9cad90", "#c89bc9", "#f0a9a0", "#f5d7a2"];
      for (let i = 0; i < amount; i += 1) {
        const piece = document.createElement("span");
        piece.className = "confetti";
        piece.textContent = ["✿", "♥", "✦", "·"][i % 4];
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.color = colors[i % colors.length];
        piece.style.fontSize = `${12 + Math.random() * 15}px`;
        piece.style.setProperty("--drift", `${(Math.random() - .5) * 190}px`);
        piece.style.setProperty("--duration", `${2 + Math.random() * 2}s`);
        document.body.append(piece);
        window.setTimeout(() => piece.remove(), 4200);
      }
    }

    document.querySelectorAll(".balloon").forEach((balloon) => {
      balloon.addEventListener("click", () => {
        balloon.classList.add("popped");
        balloon.setAttribute("aria-label", "Popped balloon");
        showerConfetti(9);
        if (document.querySelectorAll(".balloon:not(.popped)").length === 0) {
          document.querySelector("#balloon-hint").textContent = "All popped! A whole sky full of love for you 💖";
          showToast("Birthday wish released: may your year be full of happy little surprises!");
        }
      }, { once: true });
    });

    document.querySelector("#love-button").addEventListener("click", () => {
      showerConfetti(22);
      showToast("Sending the biggest birthday hug straight to you, Neha! 💐");
    });

    document.querySelector("#again-button").addEventListener("click", () => {
      document.querySelector("#love-notes").scrollIntoView({ behavior: "smooth", block: "start" });
    });
