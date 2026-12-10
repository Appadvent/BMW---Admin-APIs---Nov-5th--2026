"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import AnimatedText from "./AnimatedText";
import { useLanguage } from "../utils/LanguageContext";
import api from "../utils/api";

interface NewsDetailPageProps {
  id: string;
}

export default function NewsDetailPage({ id }: NewsDetailPageProps) {
  const { language, t } = useLanguage();
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    const loadBlog = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await api.get(`/blog/blogs/${id}`);
        if (active) {
          if (res.data?.data) {
            setBlog(res.data.data);
          } else {
            setNotFound(true);
          }
        }
      } catch {
        if (active) {
          setNotFound(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    if (id) {
      loadBlog();
    }
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-[#070e12] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-28 animate-pulse">
          <div className="h-4 bg-white/10 w-48 mb-6 rounded" />
          <div className="w-full h-[280px] sm:h-[380px] md:h-[460px] bg-white/10 mb-8" />
          <div className="h-4 bg-white/10 w-40 mb-4 rounded" />
          <div className="h-8 bg-white/10 w-2/3 mb-6 rounded" />
          <div className="space-y-3 max-w-3xl">
            <div className="h-4 bg-white/10 w-full rounded" />
            <div className="h-4 bg-white/10 w-5/6 rounded" />
            <div className="h-4 bg-white/10 w-4/6 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !blog) {
    return (
      <div className="w-full min-h-screen bg-[#070e12] text-white flex flex-col items-center justify-center px-4 py-24">
        <p className="text-lg text-slate-300 mb-6">{t.news.noBlogsFound}</p>
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E5EE] hover:underline"
        >
          <ArrowLeft size={16} />
          <span>{t.news.blogs}</span>
        </Link>
      </div>
    );
  }

  const displayTitle =
    language === "pl" && blog.titlePl ? blog.titlePl : blog.title || t.news.titleFallback;
  const displayDescription =
    language === "pl" && blog.descriptionPl
      ? blog.descriptionPl
      : blog.description || "";

  const dateSource = blog.publishedDate || blog.createdAt;
  const formattedDate = dateSource
    ? new Date(dateSource)
        .toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })
        .replace(/\//g, ".")
    : "";

  const categoryName = blog.category?.name || t.news.knowledgeBaseFallback;
  const badgeText = formattedDate ? `${categoryName} • ${formattedDate}` : categoryName;
  const displayImage = blog.image || "/1889c8da558725682709642aeaf212caab3ad5e6.jpg";

  return (
    <div className="w-full min-h-screen bg-[#070e12] text-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-28">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-[#00E5EE] mb-6 flex-wrap">
          <Link href="/" className="hover:underline">
            {t.news.home}
          </Link>
          <span className="text-[#00E5EE]/60">|</span>
          <Link href="/news" className="hover:underline">
            {t.news.blogs}
          </Link>
          <span className="text-[#00E5EE]/60">|</span>
          <span className="text-[#00E5EE] truncate max-w-[320px] sm:max-w-none">
            {displayTitle}
          </span>
        </div>

        {/* Hero Image Section */}
        <div className="w-full h-[280px] sm:h-[380px] md:h-[460px] lg:h-[500px] overflow-hidden rounded-none bg-black mb-8 sm:mb-10 relative">
          <img
            src={displayImage}
            alt={displayTitle}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Article Body Content Container */}
        <div className="max-w-[1240px]">
          <span
            style={{
              fontFamily: "var(--font-manrope), 'Manrope', sans-serif",
              fontSize: "12px",
              lineHeight: "18.7px",
              letterSpacing: "0px",
            }}
            className="text-[#9CA2A2] uppercase tracking-wider block mb-3 font-medium"
          >
            {badgeText}
          </span>

          <AnimatedText
            key={displayTitle}
            text={displayTitle}
            variant="typewriter-char"
            as="h1"
            start="top 85%"
            duration={0.45}
            stagger={0.02}
            style={{
              fontFamily: "var(--font-manrope), 'Manrope', sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              lineHeight: "36px",
              letterSpacing: "0px",
            }}
            className="text-white mb-6"
          />

          <div
            className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-[#B0B8C1] prose-p:leading-relaxed prose-a:text-[#00E5EE] prose-strong:text-white prose-li:text-[#B0B8C1] text-[14px] leading-[22px] mb-8"
            dangerouslySetInnerHTML={{ __html: displayDescription }}
          />

          <div className="pt-4">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#00E5EE] hover:text-[#38ef7d] transition-colors"
            >
              <span>{t.news.blogs}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
