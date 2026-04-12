const accounts = [
  {
    name: "YouTube",
    image: "assets/youtube.png",
    speed: 5,
    jump: 4,
    attack: 5,
    description: "Gaming videos, highlights, long-form content, and the main home for your biggest drops.",
    playLink: "https://www.youtube.com/@Scorpi_Playz",
    reviewLink: "https://www.youtube.com/@Scorpi_Playz",
    previewType: "youtube",
    previews: [
      {
        title: "Short 01",
        subtitle: "@Scorpi_Playz",
        link: "https://www.youtube.com/shorts/qed-enH5tNQ",
        thumbnail: "https://img.youtube.com/vi/qed-enH5tNQ/hqdefault.jpg"
      },
      {
        title: "Short 02",
        subtitle: "@Scorpi_Playz",
        link: "https://www.youtube.com/shorts/gA-cbI3SrEk",
        thumbnail: "https://img.youtube.com/vi/gA-cbI3SrEk/hqdefault.jpg"
      },
      {
        title: "Short 03",
        subtitle: "@Scorpi_Playz",
        link: "https://www.youtube.com/shorts/P5KC2bFa6uw",
        thumbnail: "https://img.youtube.com/vi/P5KC2bFa6uw/hqdefault.jpg"
      }
    ]
  },
  {
    name: "Kick",
    image: "assets/kick.png",
    speed: 4,
    jump: 3,
    attack: 4,
    description: "Live streams, direct community interaction, and fast-paced sessions built around real-time energy.",
    playLink: "https://kick.com/scorpi-playz",
    reviewLink: "https://kick.com/scorpi-playz",
    previewType: null,
    previews: []
  },
  {
    name: "Instagram",
    image: "assets/instagram.png",
    speed: 3,
    jump: 5,
    attack: 3,
    description: "Photos, reels, updates, and branded content that keeps your audience close between streams.",
    playLink: "https://www.instagram.com/scorpi_playz/",
    reviewLink: "https://www.instagram.com/scorpi_playz/",
    previewType: null,
    previews: []
  },
  {
    name: "TikTok",
    image: "assets/tiktok.png",
    speed: 5,
    jump: 5,
    attack: 4,
    description: "Short clips, viral moments, and rapid-fire edits designed for discovery and replay value.",
    playLink: "https://www.tiktok.com/@scorpi_playz",
    reviewLink: "https://www.tiktok.com/@scorpi_playz",
    previewType: null,
    previews: []
  },
  {
    name: "Twitch",
    image: "assets/twitch.png",
    speed: 4,
    jump: 4,
    attack: 5,
    description: "Live gameplay, direct chat interaction, and stream sessions built around the community.",
    playLink: "https://www.twitch.tv/scorpiplayz",
    reviewLink: "https://www.twitch.tv/scorpiplayz",
    previewType: null,
    previews: []
  }
];

const heroImage = document.getElementById("heroImage");
const heroName = document.getElementById("heroName");
const heroDesc = document.getElementById("heroDesc");
const speedPips = document.getElementById("speedPips");
const jumpPips = document.getElementById("jumpPips");
const attackPips = document.getElementById("attackPips");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const reviewBtn = document.getElementById("reviewBtn");
const clickSound = document.getElementById("clickSound");
const accountPreview = document.getElementById("accountPreview");
const previewToggle = document.getElementById("previewToggle");
const previewPanel = document.getElementById("previewPanel");
const previewGrid = document.getElementById("previewGrid");

let currentHeroIndex = 0;
const soundEnabled = true;
let previewsOpen = false;

function playClickSound() {
  if (!soundEnabled || !clickSound) {
    return;
  }

  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
}

function buildPips(container, value, max = 5) {
  container.innerHTML = "";

  for (let index = 0; index < max; index += 1) {
    const pip = document.createElement("span");
    pip.className = `pip${index < value ? " active" : ""}`;
    container.appendChild(pip);
  }
}

function renderPreviewPanel(account) {
  previewGrid.innerHTML = "";

  if (account.previewType !== "youtube") {
    accountPreview.hidden = true;
    heroName.hidden = false;
    previewsOpen = false;
    previewPanel.hidden = true;
    previewToggle.setAttribute("aria-expanded", "false");
    return;
  }

  accountPreview.hidden = false;
  heroName.hidden = previewsOpen;
  previewPanel.hidden = !previewsOpen;
  previewToggle.setAttribute("aria-expanded", previewsOpen ? "true" : "false");
  previewToggle.setAttribute("aria-label", previewsOpen ? "Hide YouTube shorts preview" : "Show YouTube shorts preview");
  accountPreview.classList.toggle("is-open", previewsOpen);

  account.previews.forEach((preview) => {
    const link = document.createElement("a");
    link.className = "preview-card";
    link.href = preview.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    if (preview.thumbnail) {
      const image = document.createElement("img");
      image.className = "preview-thumb";
      image.src = preview.thumbnail;
      image.alt = preview.title;
      image.loading = "lazy";
      link.appendChild(image);
    }

    previewGrid.appendChild(link);
  });
}

function renderHero() {
  const hero = accounts[currentHeroIndex];

  heroImage.classList.add("swap");

  window.setTimeout(() => {
    heroImage.src = hero.image;
    heroImage.alt = hero.name;
    heroName.textContent = hero.name;
    heroDesc.textContent = hero.description;

    buildPips(speedPips, hero.speed);
    buildPips(jumpPips, hero.jump);
    buildPips(attackPips, hero.attack);
    renderPreviewPanel(hero);

    heroImage.classList.remove("swap");
  }, 140);
}

function stepHero(direction) {
  currentHeroIndex = (currentHeroIndex + direction + accounts.length) % accounts.length;
  previewsOpen = false;
  playClickSound();
  renderHero();
}

prevBtn.addEventListener("click", () => stepHero(-1));
nextBtn.addEventListener("click", () => stepHero(1));

reviewBtn.addEventListener("click", () => {
  window.open(accounts[currentHeroIndex].reviewLink, "_blank", "noopener,noreferrer");
});

previewToggle.addEventListener("click", () => {
  if (accounts[currentHeroIndex].previewType !== "youtube") {
    return;
  }

  previewsOpen = !previewsOpen;
  renderHero();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    stepHero(-1);
  }

  if (event.key === "ArrowRight") {
    stepHero(1);
  }
});

renderHero();
