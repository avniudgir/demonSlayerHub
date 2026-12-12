"use strict";

// Character data is kept in one array so cards, filters and details stay in sync.
const characters = [
  { id:"tanjiro", name:"Tanjiro Kamado", category:"Demon Slayer", style:"Water Breathing", age:"15", personality:"Kind, determined and deeply empathetic.", affiliation:"Demon Slayer Corps", rank:"Mizunoto", technique:"Water Breathing", combat:"Balanced swordsmanship with strong senses.", abilities:"Enhanced smell, selfless state and adaptive movement.", weapon:"Nichirin Blade", bio:"A compassionate swordsman who seeks a cure for his sister Nezuko while hunting the demon who destroyed his family.", seed:"tanjiro-red-check" },
  { id:"nezuko", name:"Nezuko Kamado", category:"Demon Slayer", style:"Blood Demon Art", age:"14", personality:"Gentle, protective and fiercely loyal.", affiliation:"Demon Slayer Corps ally", rank:"Special demon", technique:"Blood Demon Art", combat:"Explosive kicks and flexible demon strength.", abilities:"Blood Burst, size change, regeneration and sunlight resistance.", weapon:"None", bio:"Tanjiro's sister, transformed into a demon but retains her humanity and fights to protect people.", seed:"nezuko-pink-bamboo" },
  { id:"zenitsu", name:"Zenitsu Agatsuma", category:"Demon Slayer", style:"Thunder Breathing", age:"16", personality:"Cowardly when awake, fearless when unconscious.", affiliation:"Demon Slayer Corps", rank:"Mizunoto", technique:"Thunder Breathing", combat:"Lightning-fast single-step attacks.", abilities:"Thunderclap and Flash, heightened hearing and reflexes.", weapon:"Nichirin Blade", bio:"A nervous young swordsman whose fear fades when he falls asleep, letting his instinct take over.", seed:"zenitsu-yellow" },
  { id:"inosuke", name:"Inosuke Hashibira", category:"Demon Slayer", style:"Beast Breathing", age:"15", personality:"Wild, competitive and surprisingly perceptive.", affiliation:"Demon Slayer Corps", rank:"Mizunoto", technique:"Beast Breathing", combat:"Dual blades and unpredictable animal-like movements.", abilities:"Flexible joints, enhanced touch and aggressive instincts.", weapon:"Two Nichirin Blades", bio:"Raised in the mountains, Inosuke uses self-created Beast Breathing and a boar mask to challenge every opponent.", seed:"inosuke-boar-blue" },
  { id:"kanao", name:"Kanao Tsuyuri", category:"Demon Slayer", style:"Flower Breathing", age:"16", personality:"Quiet, observant and emotionally resilient.", affiliation:"Demon Slayer Corps", rank:"Tsuguko", technique:"Flower Breathing", combat:"Graceful, precise attacks using exceptional vision.", abilities:"Final Selection eye technique and extraordinary focus.", weapon:"Nichirin Blade", bio:"A gifted survivor who learns to choose her own path and becomes a powerful Flower Breathing swordswoman.", seed:"kanao-purple-butterfly" },
  { id:"genya", name:"Genya Shinazugawa", category:"Demon Slayer", style:"Demon Power", age:"16", personality:"Rough, blunt and secretly caring.", affiliation:"Demon Slayer Corps", rank:"Mizunoto", technique:"Demon Power", combat:"Gunfire combined with sword attacks.", abilities:"Can temporarily consume demons to gain their power.", weapon:"Nichirin Gun and Blade", bio:"A determined Demon Slayer who cannot use Breathing Styles and relies on weapons and a rare demon-eating ability.", seed:"genya-dark-green" },
  { id:"giyu", name:"Giyu Tomioka", category:"Hashira", style:"Water Breathing", age:"19", personality:"Quiet, reserved and strong-willed.", affiliation:"Demon Slayer Corps", rank:"Water Hashira", technique:"Water Breathing", combat:"Calm, efficient swordsmanship.", abilities:"Eleventh Form: Dead Calm and precise reflexes.", weapon:"Nichirin Blade", bio:"The solemn Water Hashira who saved Tanjiro and Nezuko and values a strict code of justice.", seed:"giyu-water-blue" },
  { id:"rengoku", name:"Kyojuro Rengoku", category:"Hashira", style:"Flame Breathing", age:"20", personality:"Bright, honorable and relentlessly optimistic.", affiliation:"Demon Slayer Corps", rank:"Flame Hashira", technique:"Flame Breathing", combat:"Fast, powerful sword strikes with fiery momentum.", abilities:"Ninth Form: Rengoku and exceptional endurance.", weapon:"Nichirin Blade", bio:"A cheerful Flame Hashira whose unshakable resolve inspires those around him.", seed:"rengoku-flame-yellow" },
  { id:"shinobu", name:"Shinobu Kocho", category:"Hashira", style:"Insect Breathing", age:"18", personality:"Polite, witty and quietly intense.", affiliation:"Demon Slayer Corps", rank:"Insect Hashira", technique:"Insect Breathing", combat:"Rapid thrusts with a slim stinger blade.", abilities:"Wisteria poison and extreme speed.", weapon:"Insect Nichirin Katana", bio:"The Insect Hashira uses poison instead of raw strength to defeat demons, carrying a deep personal mission.", seed:"shinobu-purple-butterfly" },
  { id:"tengen", name:"Tengen Uzui", category:"Hashira", style:"Sound Breathing", age:"23", personality:"Flashy, confident and deeply protective.", affiliation:"Demon Slayer Corps", rank:"Sound Hashira", technique:"Sound Breathing", combat:"Dual blades guided by rhythm and sound.", abilities:"Musical score analysis and explosive combat.", weapon:"Two Cleaver-like Nichirin Blades", bio:"A former shinobi who brings flamboyant style and careful tactics to the battlefield.", seed:"tengen-sound-white" },
  { id:"mitsuri", name:"Mitsuri Kanroji", category:"Hashira", style:"Love Breathing", age:"19", personality:"Warm, cheerful and emotionally open.", affiliation:"Demon Slayer Corps", rank:"Love Hashira", technique:"Love Breathing", combat:"Flexible blade attacks using incredible strength.", abilities:"Supernatural flexibility and whip-like sword control.", weapon:"Nichirin Whip Blade", bio:"The Love Hashira combines immense physical power with a joyful heart and a uniquely flexible weapon.", seed:"mitsuri-love-pink" },
  { id:"muichiro", name:"Muichiro Tokito", category:"Hashira", style:"Mist Breathing", age:"14", personality:"Distant, focused and naturally talented.", affiliation:"Demon Slayer Corps", rank:"Mist Hashira", technique:"Mist Breathing", combat:"Unpredictable attacks hidden by mist-like movement.", abilities:"Exceptional concentration and fast learning.", weapon:"Nichirin Blade", bio:"A prodigious Mist Hashira whose calm focus hides a painful past and remarkable skill.", seed:"muichiro-mist-teal" },
  { id:"obanai", name:"Obanai Iguro", category:"Hashira", style:"Serpent Breathing", age:"21", personality:"Strict, guarded and fiercely loyal.", affiliation:"Demon Slayer Corps", rank:"Serpent Hashira", technique:"Serpent Breathing", combat:"Curving, twisting attacks like a serpent.", abilities:"Sharp instincts and precise sword control.", weapon:"Nichirin Blade", bio:"The Serpent Hashira uses a warped blade and guarded demeanor to protect his companions.", seed:"obanai-serpent-black" },
  { id:"sanemi", name:"Sanemi Shinazugawa", category:"Hashira", style:"Wind Breathing", age:"21", personality:"Aggressive, blunt and fiercely protective.", affiliation:"Demon Slayer Corps", rank:"Wind Hashira", technique:"Wind Breathing", combat:"Relentless slashes driven by raw force.", abilities:"Rare blood, high pain tolerance and explosive speed.", weapon:"Nichirin Blade", bio:"The Wind Hashira is a brutal fighter whose anger masks a deep devotion to his family.", seed:"sanemi-wind-green" },
  { id:"gyomei", name:"Gyomei Himejima", category:"Hashira", style:"Stone Breathing", age:"27", personality:"Gentle, spiritual and deeply compassionate.", affiliation:"Demon Slayer Corps", rank:"Stone Hashira", technique:"Stone Breathing", combat:"Heavy chained weapons with immense strength.", abilities:"Unmatched strength, senses and endurance.", weapon:"Spiked Flail and Axe", bio:"The strongest Hashira combines giant weapons, intense faith and a gentle heart.", seed:"gyomei-stone-gray" },
  { id:"muzan", name:"Muzan Kibutsuji", category:"Demon", style:"Blood Demon Art", age:"Unknown", personality:"Cold, calculating and obsessively self-preserving.", affiliation:"Demons", rank:"Progenitor Demon", technique:"Blood Demon Art", combat:"Rapid transformations and brutal close-range attacks.", abilities:"Shape-shifting, regeneration, blood control and demon creation.", weapon:"Whip-like Limbs", bio:"The original demon who created the others and seeks a cure for his only weakness: sunlight.", seed:"muzan-demon-black" },
  { id:"akaza", name:"Akaza", category:"Demon", style:"Blood Demon Art", age:"Unknown", personality:"Proud, disciplined and obsessed with strength.", affiliation:"Demons", rank:"Upper Rank Three", technique:"Blood Demon Art", combat:"Martial arts enhanced by shockwave energy.", abilities:"Destructive Death, compass needles and rapid regeneration.", weapon:"Bare Hands", bio:"A powerful Upper Rank demon who values strong fighters and refuses to attack the weak.", seed:"akaza-demon-blue" },
  { id:"doma", name:"Doma", category:"Demon", style:"Blood Demon Art", age:"Unknown", personality:"Cheerful on the surface, emotionally detached.", affiliation:"Demons", rank:"Upper Rank Two", technique:"Blood Demon Art", combat:"Elegant attacks using freezing air.", abilities:"Cryokinesis, poisonous ice and near-perfect regeneration.", weapon:"Fans", bio:"A charming but cruel Upper Rank demon who uses ice-based arts and hides emptiness behind a smile.", seed:"doma-demon-rainbow" },
  { id:"kokushibo", name:"Kokushibo", category:"Demon", style:"Moon Breathing", age:"Unknown", personality:"Stoic, ambitious and intensely disciplined.", affiliation:"Demons", rank:"Upper Rank One", technique:"Moon Breathing", combat:"Long, crescent-shaped sword attacks.", abilities:"Six eyes, flesh blade and powerful regeneration.", weapon:"Flesh Nichirin Blade", bio:"A former swordsman and the highest-ranking demon, combining centuries of skill with Moon Breathing.", seed:"kokushibo-demon-purple" },
  { id:"rui", name:"Rui", category:"Demon", style:"Blood Demon Art", age:"Unknown", personality:"Childlike, possessive and emotionally unstable.", affiliation:"Demons", rank:"Lower Rank Five", technique:"Blood Demon Art", combat:"Thread-based traps and slicing attacks.", abilities:"Unbreakable threads and ability to create demon families.", weapon:"Blood Threads", bio:"A Lower Rank demon whose threads cut through flesh and whose obsession with family drives his cruelty.", seed:"rui-demon-white" }
];

const breathingStyles = [
  { name:"Water Breathing", color:"#4fa7d8", kanji:"水", users:"Tanjiro Kamado · Giyu Tomioka", desc:"Fluid forms that flow like water, helping a swordsman stay balanced and adapt to an opponent." },
  { name:"Flame Breathing", color:"#ff633d", kanji:"炎", users:"Kyojuro Rengoku", desc:"Bold, explosive forms built around forward momentum and overwhelming heat." },
  { name:"Thunder Breathing", color:"#f8d22f", kanji:"雷", users:"Zenitsu Agatsuma", desc:"A fast style focused on explosive first steps and near-instantaneous strikes." },
  { name:"Wind Breathing", color:"#77c968", kanji:"風", users:"Sanemi Shinazugawa", desc:"Wild, cutting forms that resemble fierce gusts and unpredictable slashes." },
  { name:"Stone Breathing", color:"#b7a080", kanji:"石", users:"Gyomei Himejima", desc:"A grounded style using heavy weapons, steady footwork and tremendous strength." },
  { name:"Mist Breathing", color:"#74c9c3", kanji:"霞", users:"Muichiro Tokito", desc:"Unclear, deceptive forms that hide a sword's exact direction and timing." },
  { name:"Love Breathing", color:"#f27dad", kanji:"恋", users:"Mitsuri Kanroji", desc:"Flexible forms that turn a whip-like blade into flowing, unpredictable attacks." },
  { name:"Serpent Breathing", color:"#6eaa63", kanji:"蛇", users:"Obanai Iguro", desc:"Twisting forms that curve around guards and strike from unusual angles." },
  { name:"Sound Breathing", color:"#d068da", kanji:"音", users:"Tengen Uzui", desc:"Rhythmic combat that reads patterns and combines speed with explosive weapons." },
  { name:"Insect Breathing", color:"#9a62cf", kanji:"蟲", users:"Shinobu Kocho", desc:"Quick, precise thrusts designed to deliver poison through a slim sword." },
  { name:"Sun Breathing", color:"#ff9e2f", kanji:"日", users:"Tanjiro Kamado", desc:"The original style, combining thirteen fluid forms with powerful, sun-like motion." },
  { name:"Moon Breathing", color:"#8c73ff", kanji:"月", users:"Kokushibo", desc:"Crescent-shaped attacks with long, unpredictable arcs and overwhelming reach." }
];

const characterImages = {
  akaza:"akaza.avif",
  doma:"doma.webp",
  genya:"genya.jpg",
  giyu:"giyu.jpg",
  gyomei:"gyomei.jpg",
  inosuke:"inosuke.jpeg",
  kanao:"kanao.jpg",
  kokushibo:"kokushibo.jpg",
  mitsuri:"mitsuri.jpg",
  muichiro:"muichiro.jfif",
  muzan:"muzan.webp",
  nezuko:"nezuko.avif",
  obanai:"obanai.jpg",
  rengoku:"rengoku.png",
  rui:"rui.webp",
  sanemi:"sanemi.jpg",
  shinobu:"shinobu.jpg",
  tanjiro:"tanjiro.jpg",
  tengen:"tengen.jpg",
  zenitsu:"zenitsu.avif"
};

const characterGrid = document.getElementById("characterGrid");
const featuredGrid = document.getElementById("featuredGrid");
const demonGrid = document.getElementById("demonGrid");
const styleGrid = document.getElementById("styleGrid");
const searchInput = document.getElementById("searchInput");
const styleFilter = document.getElementById("styleFilter");
const categoryFilters = document.getElementById("categoryFilters");
const favoritesFilter = document.getElementById("favoritesFilter");
const modal = document.getElementById("characterModal");
const modalContent = document.getElementById("modalContent");
let activeCategory = "all";
let favoritesOnly = false;
let favorites = JSON.parse(localStorage.getItem("demonSlayerFavorites") || "[]");

function characterImage(id) {
  return `assets/${characterImages[id]}`;
}

function cardTemplate(character, compact = false) {
  const isFavorite = favorites.includes(character.id);
  return `
    <article class="character-card ${compact ? "compact" : ""}" data-id="${character.id}">
      <div class="character-image">
        <img src="${characterImage(character.id)}" alt="${character.name}" loading="lazy">
        <span class="category-tag">${character.category}</span>
        <button class="favorite-button ${isFavorite ? "active" : ""}" data-favorite="${character.id}" aria-label="${isFavorite ? "Remove" : "Add"} ${character.name} ${isFavorite ? "from" : "to"} favorites">${isFavorite ? "♥" : "♡"}</button>
      </div>
      <div class="card-body">
        <h3>${character.name}</h3>
        <p>${character.personality}</p>
        <div class="card-footer">
          <span>${character.style}</span>
          <button class="details-button" data-details="${character.id}">View Details →</button>
        </div>
      </div>
    </article>`;
}

function renderCharacters() {
  const query = searchInput.value.trim().toLowerCase();
  const style = styleFilter.value;
  const filtered = characters.filter(character => {
    const matchesCategory = activeCategory === "all" || character.category === activeCategory;
    const matchesSearch = character.name.toLowerCase().includes(query);
    const matchesStyle = style === "all" || character.style === style;
    const matchesFavorite = !favoritesOnly || favorites.includes(character.id);
    return matchesCategory && matchesSearch && matchesStyle && matchesFavorite;
  });
  characterGrid.innerHTML = filtered.map(character => cardTemplate(character)).join("");
  document.getElementById("emptyState").hidden = filtered.length > 0;
  document.getElementById("resultsText").textContent = `Showing ${filtered.length} of ${characters.length} characters`;
}

function renderFeatured() {
  const featured = ["tanjiro", "rengoku", "muzan"].map(id => characters.find(item => item.id === id));
  featuredGrid.innerHTML = featured.map((character, index) => `
    <article class="featured-card" data-details="${character.id}">
      <img src="${characterImage(character.id)}" alt="${character.name}" loading="lazy">
      <span class="card-number">0${index + 1}</span>
      <div class="card-copy"><p class="eyebrow">${character.category}</p><h3>${character.name}</h3><p>${character.style}</p></div>
    </article>`).join("");
}

function renderDemons() {
  demonGrid.innerHTML = characters.filter(item => item.category === "Demon").map(item => cardTemplate(item)).join("");
}

function renderStyles() {
  styleGrid.innerHTML = breathingStyles.map(style => `
    <article class="style-card" style="--style-color:${style.color}" data-kanji="${style.kanji}">
      <h3>${style.name}</h3>
      <p>${style.desc}</p>
      <small>${style.users}</small>
    </article>`).join("");
}

function populateStyleFilter() {
  const styles = [...new Set(characters.map(item => item.style))].sort();
  styleFilter.innerHTML += styles.map(style => `<option value="${style}">${style}</option>`).join("");
}

function openModal(id) {
  const character = characters.find(item => item.id === id);
  if (!character) return;
  const isDemon = character.category === "Demon";
  modalContent.innerHTML = `
    <div class="modal-grid">
      <div class="modal-image"><img src="${characterImage(character.id)}" alt="${character.name}"></div>
      <div class="modal-details">
        <p class="eyebrow">${character.category}</p>
        <h2 id="modalName">${character.name}</h2>
        <p class="bio">${character.bio}</p>
        <div class="detail-grid">
          <div class="detail-item"><small>Age</small><strong>${character.age}</strong></div>
          <div class="detail-item"><small>Affiliation</small><strong>${character.affiliation}</strong></div>
          <div class="detail-item"><small>Rank / Title</small><strong>${character.rank}</strong></div>
          <div class="detail-item"><small>Personality</small><strong>${character.personality}</strong></div>
          <div class="detail-item"><small>${isDemon ? "Blood Demon Art" : "Breathing Technique"}</small><strong>${character.technique}</strong></div>
          <div class="detail-item"><small>Weapon</small><strong>${character.weapon}</strong></div>
        </div>
        <div class="ability-box">
          <h3>Combat Style</h3><p>${character.combat}</p>
        </div>
        <div class="ability-box" style="margin-top:12px">
          <h3>Special Abilities</h3><p>${character.abilities}</p>
        </div>
      </div>
    </div>`;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  localStorage.setItem("demonSlayerFavorites", JSON.stringify(favorites));
  renderCharacters();
  renderDemons();
}

document.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");
  if (favoriteButton) {
    event.stopPropagation();
    toggleFavorite(favoriteButton.dataset.favorite);
  } else if (detailsButton) {
    openModal(detailsButton.dataset.details);
  } else if (event.target.matches("[data-close-modal]")) {
    closeModal();
  }
});

searchInput.addEventListener("input", renderCharacters);
styleFilter.addEventListener("change", renderCharacters);
categoryFilters.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  categoryFilters.querySelectorAll("button").forEach(item => item.classList.toggle("active", item === button));
  renderCharacters();
});

favoritesFilter.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  favoritesFilter.classList.toggle("active", favoritesOnly);
  favoritesFilter.setAttribute("aria-pressed", favoritesOnly);
  favoritesFilter.textContent = favoritesOnly ? "♥ Favorites only" : "♡ Favorites only";
  renderCharacters();
});

document.getElementById("showHashira").addEventListener("click", () => {
  activeCategory = "Hashira";
  categoryFilters.querySelectorAll("button").forEach(button => button.classList.toggle("active", button.dataset.category === "Hashira"));
  renderCharacters();
  document.getElementById("characters").scrollIntoView({ behavior:"smooth" });
});

document.getElementById("themeToggle").addEventListener("click", event => {
  const light = document.body.classList.toggle("light");
  localStorage.setItem("demonSlayerTheme", light ? "light" : "dark");
  event.currentTarget.querySelector(".theme-icon").textContent = light ? "☀" : "☾";
  event.currentTarget.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
});

document.getElementById("menuButton").addEventListener("click", event => {
  const nav = document.getElementById("nav");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});

document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  document.getElementById("nav").classList.remove("open");
}));

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 550);
  document.getElementById("header").classList.toggle("scrolled", window.scrollY > 40);
});
backToTop.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold:.12 });

function init() {
  document.getElementById("characterCount").textContent = characters.length;
  populateStyleFilter();
  renderCharacters();
  renderFeatured();
  renderDemons();
  renderStyles();
  const savedTheme = localStorage.getItem("demonSlayerTheme");
  if (savedTheme === "light") {
    document.body.classList.add("light");
    document.querySelector(".theme-icon").textContent = "☀";
  }
  document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));
  window.addEventListener("load", () => setTimeout(() => document.getElementById("loader").classList.add("hidden"), 450));
}

init();
