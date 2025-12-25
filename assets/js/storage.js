function saveProfiles() {
  const profiles = {
    github: github.value,
    gitlab: gitlab.value,
    npm: npm.value,
    devto: devto.value,
    youtube: youtube.value
  };
  localStorage.setItem("profiles", JSON.stringify(profiles));
  location.href = "dashboard.html";
}

function saveSnapshot(key, value) {
  const k = `snap_${key}`;
  const arr = JSON.parse(localStorage.getItem(k)) || [];
  arr.push({ date: new Date().toDateString(), value });
  if (arr.length > 7) arr.shift();
  localStorage.setItem(k, JSON.stringify(arr));
}

function getGrowth(key) {
  const arr = JSON.parse(localStorage.getItem(`snap_${key}`)) || [];
  if (arr.length < 2) return 0;
  return arr[arr.length - 1].value - arr[0].value;
}
