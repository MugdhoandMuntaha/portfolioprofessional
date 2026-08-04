import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, Code2, Activity, ExternalLink, Calendar } from "lucide-react";
import { GithubIcon } from "./ui/Icons";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { usePersonalInfo } from "../hooks/useSupabaseData";

function StatCard({ icon: Icon, label, value, color, delay }) {
  return (
    <ScrollReveal direction="up" delay={delay}>
      <div className="group p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-indigo-200 dark:hover:border-indigo-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5 text-center">
        <div className={`inline-flex p-3 rounded-xl ${color} mb-3 group-hover:scale-110 transition-transform`}>
          <Icon size={20} />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-gray-900 dark:text-white font-heading"
        >
          {value}
        </motion.p>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-1">{label}</p>
      </div>
    </ScrollReveal>
  );
}

function RepoCard({ repo, index }) {
  return (
    <ScrollReveal direction="up" delay={index * 0.05}>
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-indigo-200 dark:hover:border-indigo-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-0.5"
      >
        <div className="flex items-start justify-between mb-2">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors truncate pr-2">
            {repo.name}
          </h4>
          <ExternalLink size={14} className="text-gray-400 dark:text-gray-500 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3 min-h-[2rem]">
          {repo.description || "No description"}
        </p>
        <div className="flex items-center gap-3 text-xs">
          {repo.language && (
            <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              {repo.language}
            </span>
          )}
          <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <Star size={12} /> {repo.stargazers_count}
          </span>
          <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <GitFork size={12} /> {repo.forks_count}
          </span>
        </div>
      </a>
    </ScrollReveal>
  );
}

export default function GitHubStats() {
  const { data: personal } = usePersonalInfo();
  const [stats, setStats] = useState(null);
  const [topRepos, setTopRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Extract GitHub username from URL
  const getUsername = useCallback(() => {
    const url = personal?.social?.github;
    if (!url) return null;
    const parts = url.replace(/\/$/, "").split("/");
    return parts[parts.length - 1];
  }, [personal]);

  useEffect(() => {
    const username = getUsername();
    if (!username) {
      setLoading(false);
      return;
    }

    const fetchGitHubData = async () => {
      try {
        // Fetch user profile
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) throw new Error("GitHub API error");
        const userData = await userRes.json();

        // Fetch repos (sorted by stars)
        const reposRes = await fetch(
          `https://api.github.com/users/${username}/repos?sort=stars&direction=desc&per_page=100`
        );
        if (!reposRes.ok) throw new Error("GitHub repos API error");
        const reposData = await reposRes.json();

        // Compute aggregate stats
        const totalStars = reposData.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        const totalForks = reposData.reduce((sum, r) => sum + (r.forks_count || 0), 0);
        const languages = [...new Set(reposData.map((r) => r.language).filter(Boolean))];

        setStats({
          publicRepos: userData.public_repos,
          followers: userData.followers,
          totalStars,
          totalForks,
          languageCount: languages.length,
          profileUrl: userData.html_url,
          avatarUrl: userData.avatar_url,
          memberSince: new Date(userData.created_at).getFullYear(),
        });

        // Top 6 repos by stars
        setTopRepos(reposData.filter((r) => !r.fork).slice(0, 6));
      } catch (err) {
        console.error("GitHub stats fetch failed:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, [getUsername]);

  // Don't render if no GitHub URL or error
  if (!personal?.social?.github || error) return null;
  if (loading) return null;
  if (!stats) return null;

  return (
    <section
      id="github"
      className="py-24 md:py-32 bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/5 to-violet-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          title="GitHub Activity"
          subtitle="Real-time stats from my open-source contributions"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          <StatCard
            icon={Code2}
            label="Public Repos"
            value={stats.publicRepos}
            color="bg-indigo-50 dark:bg-indigo-500/10 text-indigo-500"
            delay={0}
          />
          <StatCard
            icon={Star}
            label="Total Stars"
            value={stats.totalStars}
            color="bg-amber-50 dark:bg-amber-500/10 text-amber-500"
            delay={0.05}
          />
          <StatCard
            icon={GitFork}
            label="Total Forks"
            value={stats.totalForks}
            color="bg-violet-50 dark:bg-violet-500/10 text-violet-500"
            delay={0.1}
          />
          <StatCard
            icon={Activity}
            label="Languages Used"
            value={stats.languageCount}
            color="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500"
            delay={0.15}
          />
        </div>

        {/* GitHub Contribution Graph (embedded image) */}
        <ScrollReveal>
          <div className="mb-12 rounded-2xl overflow-hidden border border-gray-100 dark:border-white/10 bg-white dark:bg-white/5 p-4">
            <div className="flex items-center gap-2 mb-3">
              <GithubIcon size={16} className="text-gray-500 dark:text-gray-400" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                Contribution Graph
              </h3>
              <span className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1 ml-auto">
                <Calendar size={12} /> Since {stats.memberSince}
              </span>
            </div>
            <img
              src={`https://ghchart.rshah.org/${getUsername()}`}
              alt="GitHub contribution graph"
              loading="lazy"
              className="w-full rounded-lg dark:invert dark:opacity-80 dark:hue-rotate-180"
            />
          </div>
        </ScrollReveal>

        {/* Top Repos */}
        {topRepos.length > 0 && (
          <>
            <ScrollReveal>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2 font-heading">
                <Star size={18} className="text-amber-500" />
                Top Repositories
              </h3>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {topRepos.map((repo, i) => (
                <RepoCard key={repo.id} repo={repo} index={i} />
              ))}
            </div>
          </>
        )}

        {/* CTA */}
        <ScrollReveal>
          <div className="text-center">
            <a
              href={stats.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 dark:bg-white/10 text-white text-sm font-semibold hover:bg-gray-800 dark:hover:bg-white/20 transition-all duration-300 border border-gray-700 dark:border-white/10 shadow-lg"
            >
              <GithubIcon size={18} />
              View Full Profile
              <ExternalLink size={14} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
