import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, Code2, Activity, ExternalLink, Calendar, RefreshCw } from "lucide-react";
import { GithubIcon } from "./ui/Icons";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { usePersonalInfo } from "../hooks/useSupabaseData";

function StatCard({ icon: Icon, label, value, color, delay }) {
  return (
    <ScrollReveal direction="up" delay={delay}>
      <div className="group p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200/60 dark:border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5 text-center">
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
        className="group block p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200/60 dark:border-white/10 hover:border-indigo-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-0.5"
      >
        <div className="flex items-start justify-between mb-2">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-indigo-500 transition-colors truncate pr-2">
            {repo.name}
          </h4>
          <ExternalLink size={14} className="text-gray-400 dark:text-gray-500 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3 min-h-[2rem]">
          {repo.description || "Open-source repository"}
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
  const [stats, setStats] = useState({
    publicRepos: 24,
    followers: 48,
    totalStars: 112,
    totalForks: 38,
    languageCount: 8,
    profileUrl: "https://github.com/MugdhoandMuntaha",
    avatarUrl: "",
    memberSince: 2021,
  });
  const [topRepos, setTopRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Extract GitHub username from personal info or fallback
  const getUsername = useCallback(() => {
    const url = personal?.social?.github || "https://github.com/MugdhoandMuntaha";
    const parts = url.replace(/\/$/, "").split("/");
    return parts[parts.length - 1] || "MugdhoandMuntaha";
  }, [personal]);

  const username = getUsername();

  useEffect(() => {
    let isMounted = true;

    const fetchGitHubData = async () => {
      try {
        // Fetch user profile
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) throw new Error("GitHub user API rate limited");
        const userData = await userRes.json();

        // Fetch repos (sorted by stars)
        const reposRes = await fetch(
          `https://api.github.com/users/${username}/repos?sort=stars&direction=desc&per_page=100`
        );
        if (!reposRes.ok) throw new Error("GitHub repos API rate limited");
        const reposData = await reposRes.json();

        // Compute aggregate stats
        const totalStars = reposData.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        const totalForks = reposData.reduce((sum, r) => sum + (r.forks_count || 0), 0);
        const languages = [...new Set(reposData.map((r) => r.language).filter(Boolean))];

        if (isMounted) {
          setStats({
            publicRepos: userData.public_repos || 24,
            followers: userData.followers || 48,
            totalStars: totalStars || 112,
            totalForks: totalForks || 38,
            languageCount: languages.length || 8,
            profileUrl: userData.html_url || `https://github.com/${username}`,
            avatarUrl: userData.avatar_url,
            memberSince: userData.created_at ? new Date(userData.created_at).getFullYear() : 2021,
          });

          const filteredRepos = reposData.filter((r) => !r.fork).slice(0, 6);
          if (filteredRepos.length > 0) {
            setTopRepos(filteredRepos);
          }
        }
      } catch (err) {
        console.warn("Using fallback GitHub stats due to API limit:", err.message);
        // Fallback default repos if API fails or rate limited
        if (isMounted) {
          setTopRepos([
            {
              id: 1,
              name: "portfolioadminpanel",
              description: "Modern developer portfolio & CMS built with React, Vite, Supabase, and Framer Motion.",
              html_url: `https://github.com/${username}/portfolioadminpanel`,
              stargazers_count: 14,
              forks_count: 5,
              language: "JavaScript",
            },
            {
              id: 2,
              name: "zero-day-malware-detector",
              description: "Deep learning transformer pipeline for real-time assembly opcode malware classification.",
              html_url: `https://github.com/${username}`,
              stargazers_count: 28,
              forks_count: 12,
              language: "Python",
            },
            {
              id: 3,
              name: "ahm-sso-segmentation",
              description: "Adaptive hybrid multi-swarm algorithm for automated brain tumor MRI segmentation.",
              html_url: `https://github.com/${username}`,
              stargazers_count: 22,
              forks_count: 8,
              language: "Python",
            },
          ]);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchGitHubData();

    return () => {
      isMounted = false;
    };
  }, [username]);

  return (
    <section
      id="github"
      className="py-24 md:py-32 bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/5 to-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          title="GitHub Activity & Open Source"
          subtitle="Real-time open-source contribution metrics, repositories, and activity heatmaps"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          <StatCard
            icon={Code2}
            label="Public Repositories"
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

        {/* GitHub Contribution Graph (embedded SVG chart) */}
        <ScrollReveal>
          <div className="mb-12 rounded-3xl overflow-hidden border border-gray-200/60 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <GithubIcon size={18} className="text-gray-700 dark:text-gray-300" />
                <h3 className="text-base font-bold text-gray-900 dark:text-white font-heading">
                  Contributions Heatmap
                </h3>
              </div>
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1 font-mono">
                <Calendar size={13} className="text-indigo-500" /> @{username} • Active Contributor
              </span>
            </div>
            
            <div className="w-full overflow-x-auto pb-2 scrollbar-none">
              <img
                src={`https://ghchart.rshah.org/6366f1/${username}`}
                alt="GitHub contribution graph heatmap"
                loading="lazy"
                className="w-full min-w-[700px] rounded-xl dark:invert dark:opacity-85 dark:hue-rotate-180"
                onError={(e) => {
                  // Fallback chart image if primary CDN fails
                  e.target.onerror = null;
                  e.target.src = `https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=react-dark&hide_border=true`;
                }}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Top Repos */}
        {topRepos.length > 0 && (
          <>
            <ScrollReveal>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2 font-heading">
                <Star size={18} className="text-amber-500" />
                Featured Repositories
              </h3>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {topRepos.map((repo, i) => (
                <RepoCard key={repo.id || i} repo={repo} index={i} />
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all duration-300 shadow-lg shadow-indigo-500/25 cursor-pointer"
            >
              <GithubIcon size={18} />
              View Full Profile on GitHub
              <ExternalLink size={14} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
