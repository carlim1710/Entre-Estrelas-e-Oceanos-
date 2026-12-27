const sky = document.getElementById("sky");
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

const stars = document.querySelectorAll(".star-point");

let currentChapter = 0;
let discovered = 1;
let musicPlaying = false;
let changingScene = false;

// CONTEÚDO DOS CAPÍTULOS
const chapters = [
  {
    title: "Uma sexta-feira qualquer.",
    text: `
      <p>Em 2023, numa sexta-feira que parecia ser apenas mais um dia comum, nossos caminhos se cruzaram.</p>
      <p>Não existia roteiro, expectativa ou qualquer grande planejamento. Era só mais um encontro inesperado pela internet.</p>
      <p>Engraçado pensar que algumas histórias importantes começam justamente assim: sem avisar.</p>
    `
  },
  {
    title: "O que ficou pelo caminho.",
    text: `
      <p>Com o tempo, vieram conversas, brincadeiras, momentos inesperados e lembranças que ganharam seu próprio lugar.</p>
      <p>Mesmo através de uma tela, uma amizade pode fazer diferença. E acho que essa é uma das coisas mais bonitas da nossa história.</p>
      <p>Alguns momentos podem parecer pequenos, mas isso não significa que sejam insignificantes.</p>
    `
  },
  {
    title: "Distância não apaga histórias.",
    text: `
      <p>A gente não precisa estar no mesmo lugar para desejar coisas boas um ao outro.</p>
      <p>Existem amizades que encontram seu espaço mesmo com quilômetros de distância, horários diferentes e a correria da vida.</p>
      <p>E espero que a nossa continue encontrando motivos para existir.</p>
    `
  },
  {
    title: "Um novo ano, novos caminhos.",
    text: `
      <p>Que 2027 seja gentil com você.</p>
      <p>Que não faltem oportunidades, coragem para tentar, pessoas que te valorizem e motivos para ter orgulho de si mesma.</p>
      <p>Que você descubra lugares novos, realize sonhos e tenha muitos dias que mereçam ser lembrados.</p>
    `
  },
  {
    title: "Ainda há muito céu pela frente.",
    text: `
      <p>Não sei quantas histórias ainda vamos construir, nem como serão os próximos capítulos.</p>
      <p>Mas espero que a vida reserve boas surpresas para você e que ainda existam muitas conversas, risadas e momentos especiais pela frente.</p>
      <p>Obrigado por fazer parte dessa história.</p>
    `
  }
];

// ESTRELAS DO FUNDO
function createSky() {
  if (!sky) return;

  sky.innerHTML = "";

  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.className = "sky-star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";

    if (Math.random() > 0.8) {
      star.style.width = "3px";
      star.style.height = "3px";
    }

    sky.appendChild(star);
  }
}

createSky();

// TROCAR CENAS
function showScene(id) {
  const current = document.querySelector(".scene.active");
  const next = document.getElementById(id);

  if (!next || current === next || changingScene) return;

  changingScene = true;

  if (current) {
    current.classList.add("leaving");

    setTimeout(() => {
      current.classList.remove("active", "leaving");
      next.classList.add("active");

      changingScene = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 400);
  } else {
    next.classList.add("active");
    changingScene = false;
  }
}

// MÚSICA
async function startMusic() {
  try {
    await music.play();

    musicPlaying = true;
    musicButton.hidden = false;
    musicButton.textContent = "♫";
    musicButton.setAttribute("aria-label", "Pausar música");

  } catch (error) {
    musicPlaying = false;
    musicButton.hidden = true;

    console.info("Não foi possível iniciar a música. Confira assets/music.mp3.");
  }
}

musicButton.addEventListener("click", async () => {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;

    musicButton.textContent = "♪";
    musicButton.setAttribute("aria-label", "Continuar música");

  } else {
    await startMusic();
  }
});

// INICIAR JORNADA
document.getElementById("startButton").addEventListener("click", () => {
  startMusic();
  showScene("map");
});

// ATUALIZAR MAPA
function updateMap() {
  stars.forEach((star, index) => {
    const unlocked = index < discovered;

    star.classList.toggle("unlocked", unlocked);
    star.classList.toggle("locked", !unlocked);

    star.disabled = !unlocked;
  });

  document.querySelectorAll(".seg").forEach((line, i) => {
    line.classList.toggle("on", i < discovered - 1);
  });

  document.getElementById("progressLabel").textContent =
    `${discovered} de 5 estrelas descobertas`;
}

// ABRIR CAPÍTULO
function openChapter(index) {
  if (index < 0 || index >= discovered || index >= chapters.length) return;

  currentChapter = index;

  const chapter = chapters[index];

  document.getElementById("chapterNumber").textContent =
    `CAPÍTULO ${String(index + 1).padStart(2, "0")}`;

  document.getElementById("chapterTitle").textContent =
    chapter.title;

  document.getElementById("chapterText").innerHTML =
    chapter.text;

  // FOTOS: cada uma aparece apenas uma vez
  const memory = document.getElementById("memoryPhoto");
  const image = document.getElementById("memoryImage");
  const caption = document.getElementById("memoryCaption");

  memory.hidden = true;

  if (index === 0 || index === 4) {
    memory.hidden = false;

    image.src = index === 0
      ? "assets/foto1.jpg"
      : "assets/foto2.jpg";

    caption.textContent = index === 0
      ? "Uma sexta-feira qualquer. O início de uma história inesperada."
      : "Algumas lembranças merecem continuar fazendo parte da nossa história.";
  }

  // BOTÃO DO CAPÍTULO
  const continueButton = document.getElementById("continueButton");

  continueButton.innerHTML = index === 4
    ? 'Mergulhar no oceano <span>→</span>'
    : 'Voltar às estrelas <span>→</span>';

  showScene("chapter");
}

// CLIQUE NAS ESTRELAS
stars.forEach((star) => {
  star.addEventListener("click", () => {
    const index = Number(star.dataset.chapter);
    openChapter(index);
  });
});

// CONTINUAR DEPOIS DO CAPÍTULO
document.getElementById("continueButton").addEventListener("click", () => {
  if (currentChapter === 4) {
    showScene("ocean");
    return;
  }

  discovered = Math.max(discovered, currentChapter + 2);

  updateMap();
  showScene("map");
  shootingStar();
});

// OCEANO PARA O FINAL
document.getElementById("oceanContinue").addEventListener("click", () => {
  showScene("lights");
});

// LUZES DA AMIZADE
const lanterns = document.querySelectorAll(".lantern");
lanterns.forEach((lantern) => {
  lantern.addEventListener("click", () => {
    lantern.classList.add("lit");
    document.getElementById("lanternText").textContent = lantern.dataset.msg;
  });
});
document.getElementById("lightsContinue").addEventListener("click", () => {
  showScene("final");
});

// ESTRELA CADENTE
function shootingStar() {
  const star = document.createElement("span");
  star.className = "shooting";
  star.style.top = 5 + Math.random() * 30 + "%";
  star.addEventListener("animationend", () => star.remove());
  sky.appendChild(star);
}
setInterval(shootingStar, 9000);

// RECOMEÇAR
document.getElementById("restartButton").addEventListener("click", () => {
  currentChapter = 0;
  discovered = 1;
  lanterns.forEach((lantern) => lantern.classList.remove("lit"));
  document.getElementById("lanternText").textContent = "Cada luz guarda um recado.";

  updateMap();
  showScene("intro");

  music.pause();
  music.currentTime = 0;
  musicPlaying = false;

  musicButton.hidden = true;
  musicButton.textContent = "♫";
  musicButton.setAttribute("aria-label", "Pausar música");
});

// INICIALIZAÇÃO
updateMap();
