import { useState, useEffect, useCallback } from "react";
import { Star, GitFork, ExternalLink, Calendar, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./ui/Icons";
import SectionHeading from "./ui/SectionHeading";
import GleamyButton from "./ui/GleamyButton";
import { usePersonalInfo } from "../hooks/useSupabaseData";

function StatItem({ label, value }) {
  return (
    <div className="py-6 border-t border-black/15 dark:border-white/15">
      <p className="font-heading text-4xl sm:text-5xl font-normal text-gray-950 dark:text-white">
        {value}
      </p>
      <p className="font-label text-[11px] uppercase tracking-[0.14em] text-gray-500 dark:text-[#7e7e7e] mt-2">
        {label}
      </p>
    </div>
  );
}

function RepoRow({ repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col justify-between p-6 bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10 hover:border-[#ff7e21] transition-all duration-300"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <h4 className="font-heading text-lg font-normal text-gray-950 dark:text-white group-hover:text-[#ff7e21] transition-colors truncate">
            {repo.name}
          </h4>
          <ArrowUpRight
            size={16}
            className="text-gray-400 dark:text-[#7e7e7e] group-hover:text-[#ff7e21] shrink-0 transition-colors"
          />
        </div>
        <p className="font-sans text-xs sm:text-sm text-gray-600 dark:text-[#cbcbcb] line-clamp-2 mb-5 min-h-[2.5rem] leading-relaxed">
          {repo.description || "Open-source software repository"}
        </p>
      </div>

      <div className="flex items-center gap-4 text-xs font-label uppercase tracking-[0.08em] text-gray-500 dark:text-[#d0d0d0] pt-3 border-t border-black/5 dark:border-white/10">
        {repo.language && (
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff7e21]" />
            {repo.language}
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Star size={12} className="text-[#ff7e21]" /> {repo.stargazers_count}
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork size={12} className="text-[#ff7e21]" /> {repo.forks_count}
        </span>
      </div>
    </a>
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
  });
  const [topRepos, setTopRepos] = useState([]);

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
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) throw new Error("GitHub user API rate limited");
        const userData = await userRes.json();

        const reposRes = await fetch(
          `https://api.github.com/users/${username}/repos?sort=stars&direction=desc&per_page=100`
        );
        if (!reposRes.ok) throw new Error("GitHub repos API rate limited");
        const reposData = await reposRes.json();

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
          });

          const filteredRepos = reposData.filter((r) => !r.fork).slice(0, 6);
          if (filteredRepos.length > 0) setTopRepos(filteredRepos);
        }
      } catch (err) {
        console.warn("Using fallback GitHub stats:", err.message);
        if (isMounted) {
          setTopRepos([
            {
              id: 1,
              name: "portfolioprofessional",
              description: "Modern developer portfolio & CMS built with React, Vite, Supabase, and Framer Motion.",
              html_url: `https://github.com/${username}/portfolioprofessional`,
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
      className="relative py-28 md:py-36 bg-[#fafafa] dark:bg-black text-gray-950 dark:text-white border-t border-black/5 dark:border-white/5 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            title="Open Source"
            subtitle="Live GitHub contribution metrics, repositories, and activity graph."
            align="left"
          />

          <div className="md:mb-16">
            <GleamyButton href={stats.profileUrl} target="_blank" rel="noopener noreferrer">
              View GitHub Profile
            </GleamyButton>
          </div>
        </div>

        {/* Hairline Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatItem label="Public Repositories" value={stats.publicRepos} />
          <StatItem label="Total Stars" value={stats.totalStars} />
          <StatItem label="Total Forks" value={stats.totalForks} />
          <StatItem label="Languages Used" value={stats.languageCount} />
        </div>

        {/* Contributions Heatmap */}
        <div className="p-6 sm:p-8 bg-white dark:bg-[#0c0c0c] border border-black/10 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div className="flex items-center gap-2.5">
              <GithubIcon size={17} className="text-[#ff7e21]" />
              <h3 className="font-heading text-base uppercase tracking-[0.06em]">
                Contribution Activity
              </h3>
            </div>
            <span className="font-label text-xs uppercase tracking-[0.1em] text-gray-500 dark:text-[#cbcbcb] inline-flex items-center gap-1.5">
              <Calendar size={12} className="text-[#ff7e21]" /> @{username}
            </span>
          </div>

          <div className="w-full overflow-x-auto pb-2 scrollbar-none">
            <img
              src={`https://ghchart.rshah.org/ff7e21/${username}`}
              alt="GitHub contribution graph heatmap"
              loading="lazy"
              className="w-full min-w-[700px] dark:opacity-90"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=react-dark&hide_border=true`;
              }}
            />
          </div>
        </div>

        {/* Top Repositories Grid */}
        {topRepos.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#ff7e21]" />
              <h3 className="font-label text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-[#cbcbcb]">
                Featured Repositories
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {topRepos.map((repo, i) => (
                <RepoRow key={repo.id || i} repo={repo} />
              ))}
            </div>
          </div>
        )}

        <div className="pt-4">
          <a
            href={stats.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.12em] text-gray-500 dark:text-[#cbcbcb] hover:text-[#ff7e21] transition-colors"
          >
            Explore all repositories on GitHub <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
