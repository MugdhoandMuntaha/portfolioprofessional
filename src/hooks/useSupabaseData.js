import { useState, useEffect, useCallback } from "react";
import {
  fetchPersonalInfo,
  fetchHeroSubtitles,
  fetchSkillCategories,
  fetchProjects,
  fetchExperiences,
  fetchPublications,
  fetchActiveVirtualIdCard,
  fetchVirtualIdCards,
  fetchMarketplaceApps,
  DEFAULT_MARKETPLACE_APPS,
} from "../utils/supabaseClient";

// Generic hook factory
function useSupabaseFetch(fetchFn, defaultValue = null) {
  const [data, setData] = useState(defaultValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      console.error("Supabase fetch error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [fetchFn]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
}

export const DEFAULT_PERSONAL_INFO = {
  name: "Shah Md Al Junaid",
  firstName: "Junaid",
  role: "Machine Learning Engineer & Full Stack Developer",
  tagline: "Build the Machines by Machines",
  bio: "I am a Machine Learning Engineer and Computer Science student at Bangladesh Army University of Science and Technology (BAUST) driven by the challenge of making artificial intelligence accessible, functional, and highly performant. Over five years of experience building robust full-stack architectures.",
  email: "junaedalmugdho@gmail.com",
  location: "Rangpur, Bangladesh",
  education: {
    degree: "B.Sc in CSE",
    university: "Bangladesh Army University of Science and Technology (BAUST)",
    year: "2024 - Present",
    gpa: "3.85/4.00",
  },
  social: {
    github: "https://github.com/MugdhoandMuntaha",
    linkedin: "https://www.linkedin.com/in/shah-md-al-junaid-5b9b93402",
    twitter: "https://x.com/junaidmugdho",
  },
  interests: ["Machine Learning", "Full Stack Web Developer", "AI/ML", "Cybersecurity", "BAUST"],
};

export const DEFAULT_HERO_SUBTITLES = [
  "Machine Learning Engineer",
  "Full Stack Developer",
  "BAUST CSE Student",
  "AI Systems Architect",
];

// ============================
// Individual Data Hooks
// ============================

export function usePersonalInfo() {
  const result = useSupabaseFetch(fetchPersonalInfo, null);
  
  const mappedData = result.data ? {
    id: result.data.id,
    name: result.data.name,
    firstName: result.data.first_name,
    role: result.data.role,
    tagline: result.data.tagline,
    bio: result.data.bio,
    email: result.data.email,
    location: result.data.location,
    resumeUrl: result.data.resume_url,
    careerGoals: result.data.career_goals,
    education: {
      degree: result.data.education_degree,
      university: result.data.education_university,
      year: result.data.education_year,
      gpa: result.data.education_gpa,
    },
    social: {
      github: result.data.github_url,
      linkedin: result.data.linkedin_url,
      twitter: result.data.twitter_url,
    },
    interests: result.data.interests || [],
  } : DEFAULT_PERSONAL_INFO;

  return {
    ...result,
    loading: false, // Always have instant fallback data available so crawlers and visitors never get empty skeletons
    data: mappedData,
  };
}

export function useHeroSubtitles() {
  const result = useSupabaseFetch(fetchHeroSubtitles, []);
  const list = (result.data || []).map((s) => s.text);
  return {
    ...result,
    loading: false,
    subtitles: list.length > 0 ? list : DEFAULT_HERO_SUBTITLES,
  };
}

export function useSkills() {
  const result = useSupabaseFetch(fetchSkillCategories, []);
  // Transform to match the component's expected format
  return {
    ...result,
    categories: (result.data || []).map((cat) => ({
      id: cat.id,
      title: cat.title,
      icon: cat.icon,
      skills: (cat.skills || []).map((s) => ({
        name: s.name,
        level: s.level,
      })),
    })),
  };
}

export function useProjects() {
  const result = useSupabaseFetch(fetchProjects, []);
  // Transform snake_case to camelCase for components
  return {
    ...result,
    projects: (result.data || []).map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      shortDescription: p.short_description,
      techStack: p.tech_stack || [],
      category: p.category,
      githubUrl: p.github_url,
      liveUrl: p.live_url,
      image: p.image_url,
      featured: p.featured,
      role: p.role || "",
      problemStatement: p.problem_statement || "",
      approach: p.approach || "",
      results: p.results || "",
      embedUrl: p.embed_url || "",
      galleryImages: p.gallery_images || [],
    })),
  };
}

export function useExperiences() {
  return useSupabaseFetch(fetchExperiences, []);
}

export function usePublications() {
  const result = useSupabaseFetch(fetchPublications, []);
  return {
    ...result,
    publications: (result.data || []).map((p) => ({
      id: p.id,
      title: p.title,
      type: p.type,
      category: p.category,
      authors: p.authors,
      venue: p.venue,
      publisher: p.publisher,
      year: p.year,
      doi: p.doi,
      isbn: p.isbn,
      url: p.url,
      pdfUrl: p.pdf_url,
      citations: p.citations || 0,
      isPeerReviewed: p.is_peer_reviewed ?? true,
      isOpenAccess: p.is_open_access ?? true,
      abstract: p.abstract,
      keyContributions: p.key_contributions || "",
      createdAt: p.created_at,
    })),
  };
}

export function useActiveVirtualIdCard() {
  const result = useSupabaseFetch(fetchActiveVirtualIdCard, null);
  
  const mappedData = result.data ? {
    id: result.data.id,
    name: result.data.name,
    firstName: result.data.first_name,
    role: result.data.role,
    photoUrl: result.data.photo_url,
    email: result.data.email,
    location: result.data.location,
    education: {
      degree: result.data.education_degree,
      university: result.data.education_university,
      year: result.data.education_year,
      gpa: result.data.education_gpa,
    },
    social: {
      github: result.data.github_url,
      linkedin: result.data.linkedin_url,
      twitter: result.data.twitter_url,
    },
    interests: result.data.interests || [],
    isActive: result.data.is_active,
  } : null;

  return {
    ...result,
    data: mappedData,
  };
}

export function useVirtualIdCards() {
  const result = useSupabaseFetch(fetchVirtualIdCards, []);
  
  const mappedList = (result.data || []).map(card => ({
    id: card.id,
    name: card.name,
    firstName: card.first_name,
    role: card.role,
    photoUrl: card.photo_url,
    email: card.email,
    location: card.location,
    education: {
      degree: card.education_degree,
      university: card.education_university,
      year: card.education_year,
      gpa: card.education_gpa,
    },
    social: {
      github: card.github_url,
      linkedin: card.linkedin_url,
      twitter: card.twitter_url,
    },
    interests: card.interests || [],
    isActive: card.is_active,
    createdAt: card.created_at,
  }));

  return {
    ...result,
    cards: mappedList,
  };
}

export function useMarketplaceApps() {
  const result = useSupabaseFetch(fetchMarketplaceApps, DEFAULT_MARKETPLACE_APPS);

  const rawList = result.data && result.data.length > 0 ? result.data : DEFAULT_MARKETPLACE_APPS;

  const mappedList = rawList.map((app) => ({
    id: app.id,
    title: app.title,
    slug: app.slug,
    tagline: app.tagline,
    description: app.description,
    category: app.category,
    platform: app.platform,
    version: app.version,
    size: app.size,
    downloads: app.downloads,
    rating: Number(app.rating) || 4.9,
    reviewCount: Number(app.review_count) || (app.reviews ? app.reviews.length : 0),
    iconUrl: app.icon_url,
    bannerUrl: app.banner_url,
    screenshots: app.screenshots || [],
    features: app.features || [],
    tags: app.tags || [],
    apkUrl: app.apk_url,
    liveUrl: app.live_url,
    githubUrl: app.github_url,
    featured: Boolean(app.featured),
    isEditorsChoice: Boolean(app.is_editors_choice),
    contentRating: app.content_rating || "Everyone",
    changelog: app.changelog || { version: app.version, date: "2025", notes: ["Stable release"] },
    reviews: app.reviews || [],
    sortOrder: app.sort_order ?? 0,
    createdAt: app.created_at,
  }));

  return {
    ...result,
    loading: false, // Instant hydration with rich defaults
    apps: mappedList,
  };
}

