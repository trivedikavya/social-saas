export function saveProfiles() {
  const github = document.getElementById("github")?.value.trim();
  const stackoverflow = document.getElementById("stackoverflow")?.value.trim();
  const npm = document.getElementById("npm")?.value.trim();
  const devto = document.getElementById("devto")?.value.trim();

  if (!github && !stackoverflow && !npm && !devto) {
    alert("Please enter at least one username!");
    return;
  }

  const profiles = { github, stackoverflow, npm, devto };
  localStorage.setItem("profiles", JSON.stringify(profiles));
  window.location.href = "dashboard.html";
}

export function saveSnapshot(key, value) {
  const k = `snap_${key}`;
  const arr = JSON.parse(localStorage.getItem(k)) || [];
  
  const today = new Date().toDateString();
  if (arr.length === 0 || arr[arr.length - 1].date !== today) {
    arr.push({ date: today, value });
  } else {
    arr[arr.length - 1].value = value;
  }

  if (arr.length > 7) arr.shift();
  localStorage.setItem(k, JSON.stringify(arr));
}

export function getGrowth(key) {
  const arr = JSON.parse(localStorage.getItem(`snap_${key}`)) || [];
  if (arr.length < 2) return 0;
  return arr[arr.length - 1].value - arr[0].value;
}