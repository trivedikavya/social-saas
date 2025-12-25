// NOTE: In a real production app, never expose keys in frontend code.
// Ideally, use a proxy server. For this demo, we use a placeholder.
export const YOUTUBE_API_KEY = "YOUR_REAL_API_KEY_HERE"; 

export const fetchGitHub = async (user) => {
  const res = await fetch(`https://api.github.com/users/${user}`);
  if (!res.ok) throw new Error("GitHub Failed");
  return res.json();
};

export const fetchYouTube = async (id) => {
  const res = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${id}&key=${YOUTUBE_API_KEY}`);
  if (!res.ok) throw new Error("YouTube Failed");
  return res.json();
};

export const fetchDevTo = async (user) => {
    // Dev.to returns articles by username
    const res = await fetch(`https://dev.to/api/articles?username=${user}`);
    if (!res.ok) throw new Error("Dev.to Failed");
    return res.json();
};