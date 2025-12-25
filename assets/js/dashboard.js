import * as api from "./api.js";
import { saveSnapshot, getGrowth } from "./storage.js";
import { initChart, updateChart } from "./charts.js";

const cardsContainer = document.getElementById("cards");
const profiles = JSON.parse(localStorage.getItem("profiles")) || {};

// Reusable Card Component
function createCard(platform, label, value, growth, icon) {
  const isPositive = growth >= 0;
  const color = platformColors[platform] || 'text-gray-500';
  
  const html = `
  <div class="bg-surface p-6 rounded-xl border border-gray-800 shadow-lg transform hover:-translate-y-1 transition duration-300">
    <div class="flex justify-between items-start mb-4">
      <div class="p-3 rounded-lg bg-dark ${color} text-2xl">${icon}</div>
      <span class="text-xs font-mono text-gray-500 px-2 py-1 bg-dark rounded">+${growth} (7d)</span>
    </div>
    <p class="text-gray-400 text-sm mb-1">${label}</p>
    <h3 class="text-3xl font-bold text-white">${value.toLocaleString()}</h3>
  </div>`;
  
  cardsContainer.innerHTML += html;
}

const platformColors = {
  github: 'text-white',
  youtube: 'text-red-500',
  npm: 'text-red-600',
  devto: 'text-black bg-white'
};

// Main Execution
(async () => {
  // Clear loading state
  cardsContainer.innerHTML = "";

  // 1. GitHub
  if (profiles.github) {
    try {
      const data = await api.fetchGitHub(profiles.github);
      const count = data.followers;
      saveSnapshot("github", count);
      createCard("github", "GitHub Followers", count, getGrowth("github"), "🐱");
    } catch (e) { console.error("GitHub Error", e); }
  }

  // 2. YouTube
  if (profiles.youtube) {
    try {
      const data = await api.fetchYouTube(profiles.youtube);
      const count = Number(data.items[0].statistics.subscriberCount);
      saveSnapshot("youtube", count);
      createCard("youtube", "Subscribers", count, getGrowth("youtube"), "▶️");
    } catch (e) { console.error("YouTube Error", e); }
  }

  // 3. NPM
  if (profiles.npm) {
    try {
        // NPM doesn't have a simple public "follower" API without scraping, 
        // usually we check download counts for packages. 
        // For this demo, we might skip or use a proxy.
        // Or fetch specific package downloads if user entered a package name.
    } catch (e) {}
  }
  
  // 4. Dev.to
  if (profiles.devto) {
    try {
      const data = await api.fetchDevTo(profiles.devto);
      // Dev.to API is tricky for follower counts (often private).
      // We can display "Articles Published" instead.
      // Assuming data is an array of articles
      const count = data.length; 
      saveSnapshot("devto", count);
      createCard("devto", "Articles", count, getGrowth("devto"), "DEV");
    } catch (e) {}
  }

  // Initialize Animations
  gsap.from("#cards > div", { opacity: 0, y: 20, stagger: 0.1, duration: 0.6, ease: "power2.out" });
  
  // Initialize Chart
  initChart();
})();