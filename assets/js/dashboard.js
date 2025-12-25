import * as api from "./api.js";
import { saveSnapshot, getGrowth } from "./storage.js";
import { initChart } from "./charts.js";

const cardsContainer = document.getElementById("cards");
const profiles = JSON.parse(localStorage.getItem("profiles")) || {};
let totalDevScore = 0;

// 1. DevScore Calculator
function addToScore(points) {
    totalDevScore += points;
    const hero = document.getElementById("hero-score");
    const scoreEl = document.getElementById("dev-score-value");
    
    hero.classList.remove("hidden");
    // Animate the number
    let start = parseInt(scoreEl.innerText);
    const end = Math.floor(totalDevScore);
    
    gsap.to(scoreEl, {
        innerHTML: end,
        duration: 2,
        snap: { innerHTML: 1 }
    });
}

// 2. Rich Card Creator
function createRichCard(platform, data, growth) {
  let contentHtml = '';
  let iconHtml = '';
  let scorePoints = 0;

  // CUSTOMIZE CARD BASED ON PLATFORM
  if (platform === 'github') {
     iconHtml = '🐱';
     scorePoints = (data.followers * 2) + (data.stars * 10) + (data.forks * 5);
     contentHtml = `
        <div class="flex items-center gap-3 mb-4">
            <img src="${data.avatar}" class="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-600">
            <div>
                <h3 class="text-2xl font-bold text-slate-900 dark:text-white">${data.followers}</h3>
                <p class="text-xs text-gray-500">Followers</p>
            </div>
        </div>
        <div class="grid grid-cols-2 gap-2 text-center border-t border-gray-100 dark:border-gray-700 pt-3">
            <div><span class="block font-bold">⭐ ${data.stars}</span><span class="text-[10px] text-gray-400">Stars</span></div>
            <div><span class="block font-bold">🍴 ${data.forks}</span><span class="text-[10px] text-gray-400">Forks</span></div>
        </div>
     `;
  } 
  else if (platform === 'stackoverflow') {
     iconHtml = '🟧';
     scorePoints = (data.reputation * 0.5) + (data.badges.gold * 100);
     contentHtml = `
        <div class="flex items-center gap-3 mb-4">
            <img src="${data.avatar}" class="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-600">
            <div>
                <h3 class="text-2xl font-bold text-slate-900 dark:text-white">${data.reputation}</h3>
                <p class="text-xs text-gray-500">Reputation</p>
            </div>
        </div>
        <div class="flex justify-between text-xs mt-2 px-1">
            <span class="text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">● ${data.badges.gold} Gold</span>
            <span class="text-gray-600 bg-gray-200 px-2 py-1 rounded-full">● ${data.badges.silver} Silv</span>
        </div>
     `;
  }
  else if (platform === 'npm') {
     iconHtml = '📦';
     scorePoints = (data.packageCount * 50) + (data.qualityScore * 2);
     contentHtml = `
        <div class="mb-2">
            <h3 class="text-3xl font-bold text-slate-900 dark:text-white">${data.packageCount}</h3>
            <p class="text-xs text-gray-500">Packages</p>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mt-3">
            <div class="bg-red-600 h-2.5 rounded-full" style="width: ${data.qualityScore}%"></div>
        </div>
        <p class="text-[10px] text-right mt-1 text-gray-400">${data.qualityScore}% Quality Score</p>
     `;
  }
  else if (platform === 'devto') {
     iconHtml = '📝';
     scorePoints = (data.articleCount * 10) + (data.totalLikes * 1);
     contentHtml = `
        <div class="flex items-center gap-3 mb-4">
            <img src="${data.avatar}" class="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-600">
            <div>
                <h3 class="text-2xl font-bold text-slate-900 dark:text-white">${data.articleCount}</h3>
                <p class="text-xs text-gray-500">Articles</p>
            </div>
        </div>
        <div class="text-sm bg-gray-50 dark:bg-gray-800 p-2 rounded text-center">
            ❤️ <b>${data.totalLikes}</b> Total Reactions
        </div>
     `;
  }

  // Update Score
  addToScore(scorePoints);

  // Render HTML
  const html = `
  <div class="bg-white dark:bg-surface p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div class="flex justify-between items-start mb-2">
        <div class="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-xl">${iconHtml}</div>
        <span class="text-xs font-mono text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded">7d: +${growth}</span>
    </div>
    ${contentHtml}
  </div>`;
  
  cardsContainer.insertAdjacentHTML('beforeend', html);
}

function showSkeleton() {
  const skel = `<div class="bg-white dark:bg-surface p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm animate-pulse h-48"></div>`;
  cardsContainer.innerHTML = skel.repeat(4);
}

// 3. Main Logic
(async () => {
  showSkeleton();
  
  setTimeout(async () => {
    cardsContainer.innerHTML = ""; 

    // GitHub
    if (profiles.github) {
      try {
        const data = await api.fetchGitHub(profiles.github);
        saveSnapshot("github", data.followers); // Tracking followers for chart
        createRichCard("github", data, getGrowth("github"));
      } catch (e) { console.error(e); }
    }

    // StackOverflow
    if (profiles.stackoverflow) {
      try {
        const data = await api.fetchStackOverflow(profiles.stackoverflow);
        saveSnapshot("stackoverflow", data.reputation);
        createRichCard("stackoverflow", data, getGrowth("stackoverflow"));
      } catch (e) { console.error(e); }
    }

    // NPM
    if (profiles.npm) {
      try {
        const data = await api.fetchNPM(profiles.npm);
        saveSnapshot("npm", data.packageCount);
        createRichCard("npm", data, getGrowth("npm"));
      } catch (e) { console.error(e); }
    }
    
    // Dev.to
    if (profiles.devto) {
      try {
        const data = await api.fetchDevTo(profiles.devto);
        saveSnapshot("devto", data.articleCount);
        createRichCard("devto", data, getGrowth("devto"));
      } catch (e) { console.error(e); }
    }

    initChart();
    gsap.from("#cards > div", { opacity: 0, y: 10, stagger: 0.1, duration: 0.4, ease: "power2.out" });
    gsap.from("#hero-score", { opacity: 0, scale: 0.9, duration: 0.6, ease: "back.out(1.7)" });

  }, 500); 
})();