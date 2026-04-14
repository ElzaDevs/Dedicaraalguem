/*Song */
const song = {
    title: "Always 💗",
    file: "always.mp3",
  
    lyrics: [
      { time: 0, text: "Yeah I will love you, baby..." },
      { time: 10, text: "Always..." },
      { time: 14, text: "And I'll be there, forever and a day..." },
      { time: 24, text: "Always..." },
  
      { time: 28, text: "I'll be there till the stars don't shine..." },
      { time: 32, text: "Till the heavens burst and the words don't rhyme..." },
      { time: 34, text: "I know when I die, you'll be on my mind..." },
      { time: 37, text: "And I'll love you, always..." }
    ]
  };
  
  // elementos
  const audio = document.getElementById("audio");
  const playBtn = document.getElementById("play");
  const lyricsEl = document.getElementById("lyrics");
  const title = document.getElementById("title");
  
  let started = false;
  
  // iniciar
  audio.src = song.file;
  title.textContent = song.title;
  
  // ▶️ play / ⏸ pause
  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      playBtn.textContent = "⏸";
      lyricsEl.style.opacity = 1;
      started = true;
    } else {
      audio.pause();
      playBtn.textContent = "▶";
    }
  });
  
  // 🔁 sincronização suave (sem pular)
  audio.addEventListener("timeupdate", () => {
    if (!started || audio.paused) return;
  
    const time = audio.currentTime;
    let currentText = "";
  
    for (let i = 0; i < song.lyrics.length; i++) {
      if (time >= song.lyrics[i].time) {
        currentText = song.lyrics[i].text;
      }
    }
  
    lyricsEl.innerText = currentText;
  
    // 💖 destaque "Always"
    if (currentText.toLowerCase().includes("always")) {
      lyricsEl.classList.add("highlight");
    } else {
      lyricsEl.classList.remove("highlight");
    }
  });
  
  // 🔁 reiniciar ao voltar pro início
  audio.addEventListener("seeked", () => {
    if (audio.currentTime < 1) {
      lyricsEl.innerText = "";
    }
  });
  
  // 🔁 quando termina
  audio.addEventListener("ended", () => {
    lyricsEl.innerText = "";
    lyricsEl.style.opacity = 0;
    playBtn.textContent = "▶";
    started = false;
  });
  /*BG STAR*/
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  let stars = [];
  
  // criar estrelas
  for (let i = 0; i < 150; i++) {
      stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2,
          speed: Math.random() * 1.5 + 0.2
      });
  }
  
  // estrela cadente
  let shootingStar = {
      x: 0,
      y: 0,
      speedX: 8,
      speedY: 4,
      active: false
  };
  
  function drawStars() {
  
      // fundo com gradiente (galáxia)
      const gradient = ctx.createRadialGradient(
          canvas.width/2, canvas.height/2, 0,
          canvas.width/2, canvas.height/2, canvas.width
      );
      gradient.addColorStop(0, "#0a0a2a");
      gradient.addColorStop(1, "#000000");
  
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
  
      // desenhar estrelas
      stars.forEach(star => {
  
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
  
          // cores reais de estrelas
          const colors = ["#ffffff", "#ffe9c4", "#d4fbff"];
          ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
  
          // brilho
          ctx.shadowBlur = 8;
          ctx.shadowColor = "white";
  
          ctx.fill();
  
          ctx.shadowBlur = 0;
  
          // movimento (parallax)
          star.y += star.speed;
  
          if (star.y > canvas.height) {
              star.y = 0;
              star.x = Math.random() * canvas.width;
          }
      });
  
      // ativar estrela cadente aleatoriamente
      if (!shootingStar.active && Math.random() < 0.003) {
          shootingStar.active = true;
          shootingStar.x = Math.random() * canvas.width;
          shootingStar.y = 0;
      }
  
      // desenhar estrela cadente
      if (shootingStar.active) {
  
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(shootingStar.x - 60, shootingStar.y - 30);
          ctx.strokeStyle = "white";
          ctx.lineWidth = 2;
          ctx.stroke();
  
          shootingStar.x += shootingStar.speedX;
          shootingStar.y += shootingStar.speedY;
  
          if (shootingStar.y > canvas.height) {
              shootingStar.active = false;
          }
      }
  
      requestAnimationFrame(drawStars);
  }
  
  drawStars();
  
  // responsivo
  window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
  });






















