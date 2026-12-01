window.GitHubSync = {
  async fetchPublicRepos(username) {
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`);
      if (!res.ok) return [];
      const data = await res.json();
      return data
        .filter((repo) => !repo.fork)
        .map((repo) => ({
          name: repo.name,
          description: repo.description || "Open-source repository on GitHub.",
          stars: repo.stargazers_count,
          language: repo.language || "Code",
          url: repo.html_url
        }));
    } catch {
      return [];
    }
  }
};
