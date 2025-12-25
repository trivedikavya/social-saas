// assets/js/api.js

// 1. GitHub: Get Followers + Stars + Fork Count
export const fetchGitHub = async (user) => {
  const profileRes = await fetch(`https://api.github.com/users/${user}`);
  if (!profileRes.ok) throw new Error("GitHub user not found");
  const profile = await profileRes.json();

  // Fetch Repos (limit to 100 for performance)
  const reposRes = await fetch(`https://api.github.com/users/${user}/repos?per_page=100`);
  const repos = await reposRes.json();
  
  const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);
  const totalForks = repos.reduce((acc, repo) => acc + repo.forks_count, 0);

  return {
    followers: profile.followers,
    stars: totalStars,
    forks: totalForks,
    avatar: profile.avatar_url,
    bio: profile.bio
  };
};

// 2. StackOverflow: Get Reputation + Badges
export const fetchStackOverflow = async (user) => {
  const res = await fetch(`https://api.stackexchange.com/2.3/users?order=desc&sort=reputation&inname=${user}&site=stackoverflow`);
  const data = await res.json();
  if (!data.items || data.items.length === 0) throw new Error("SO user not found");
  
  const userData = data.items[0];
  return {
    reputation: userData.reputation,
    badges: userData.badge_counts, // { gold, silver, bronze }
    link: userData.link,
    avatar: userData.profile_image
  };
};

// 3. NPM: Get Package Count + Quality Score
export const fetchNPM = async (user) => {
  const res = await fetch(`https://api.npms.io/v2/search?q=maintainer:${user}`);
  const data = await res.json();
  
  // Calculate avg quality
  const avgScore = data.results.length ? (data.results.reduce((acc, item) => acc + item.score.final, 0) / data.results.length) : 0;
  
  return { 
    packageCount: data.total,
    topPackage: data.results[0]?.package?.name || "None",
    qualityScore: Math.floor(avgScore * 100)
  }; 
};

// 4. Dev.to: Get Articles + Total Likes
export const fetchDevTo = async (user) => {
  const res = await fetch(`https://dev.to/api/articles?username=${user}`);
  if (!res.ok) throw new Error("Dev.to user not found");
  const articles = await res.json();

  const totalReactions = articles.reduce((acc, article) => acc + article.positive_reactions_count, 0);

  return {
    articleCount: articles.length,
    totalLikes: totalReactions,
    latestTitle: articles[0]?.title || "No articles",
    avatar: articles[0]?.user?.profile_image
  };
};