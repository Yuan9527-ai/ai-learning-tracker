import axios from 'axios';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

async function trackTrendingProjects() {
  console.log('🔍 正在追踪热门 AI 项目...\n');
  
  const response = await axios.get(
    'https://api.github.com/search/repositories?q=ai+agent+stars:>100&sort=stars&per_page=20',
    {
      headers: GITHUB_TOKEN ? { Authorization: `token ${GITHUB_TOKEN}` } : {}
    }
  );
  
  const projects = response.data.items.map((repo: any) => ({
    name: repo.full_name,
    stars: repo.stargazers_count,
    language: repo.language,
    description: repo.description?.substring(0, 100),
    url: repo.html_url,
    updated: repo.updated_at
  }));
  
  console.log(`✅ 找到 ${projects.length} 个热门项目\n`);
  console.log('📊 TOP 10:\n');
  
  projects.slice(0, 10).forEach((p: any, i: number) => {
    console.log(`${i + 1}. ${p.name} (⭐${p.stars.toLocaleString()})`);
    console.log(`   ${p.description}`);
    console.log(`   Language: ${p.language} | Updated: ${new Date(p.updated).toLocaleDateString()}\n`);
  });
  
  return projects;
}

trackTrendingProjects().catch(console.error);
