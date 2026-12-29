import { useState, useEffect } from 'react';
import { githubService } from '@/services/githubService';
import { FormattedRepository, GitHubUser } from '@/types/github';
import { GITHUB_CONFIG } from '@/config/github';

export const useGitHub = () => {
  const [featuredRepos, setFeaturedRepos] = useState<FormattedRepository[]>([]);
  const [userInfo, setUserInfo] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFeaturedRepositories = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const repos = await githubService.getPublicRepositories(1, GITHUB_CONFIG.MAX_REPOS);
      const formattedRepos = GITHUB_CONFIG.FEATURED.flatMap(({ name, description }) => {
        const repo = repos.find(item => item.name === name);
        return repo ? [githubService.formatRepositoryForDisplay({ ...repo, description })] : [];
      });
      
      setFeaturedRepos(formattedRepos);
    } catch (err) {
      setError('Erro ao carregar projetos');
      console.error('Erro ao buscar projetos:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserInfo = async () => {
    try {
      const user = await githubService.getUserInfo();
      setUserInfo(user);
    } catch (err) {
      console.error('Erro ao buscar informações do usuário:', err);
    }
  };

  useEffect(() => {
    fetchFeaturedRepositories();
    fetchUserInfo();
  }, []);

  const refreshData = () => {
    fetchFeaturedRepositories();
    fetchUserInfo();
  };

  return {
    featuredRepos,
    userInfo,
    loading,
    error,
    refreshData
  };
};
