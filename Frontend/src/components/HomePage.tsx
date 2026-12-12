"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ArrowRight,
  Check,
  Scan,
  ChevronRight,
  Box,
  Globe,
  Headphones,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import AnimatedText from "./AnimatedText";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchCategories } from "../redux/Slice/categorySlice";
import { fetchProducts } from "../redux/Slice/productSlice";
import { fetchAllBlogs } from "../redux/Slice/BlogSlice";
import { useLanguage } from "../utils/LanguageContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomePage() {
  const { language, t } = useLanguage();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const mainRef = useRef<HTMLDivElement>(null);

  const { list: products, loading: productsLoading } = useAppSelector((state) => state.products);
  const { list: categories, loading: categoriesLoading } = useAppSelector((state) => state.categories);
  const { list: blogs, loading: blogsLoading } = useAppSelector((state) => state.blogs);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
    dispatch(fetchAllBlogs({ page: 1, limit: 6 }));
  }, [dispatch]);

  // Tab State in Search Widget
  const [activeTab, setActiveTab] = useState<"vehicle" | "vin">("vehicle");

  // Filter state for Vehicle Search
  const [selectedBrand, setSelectedBrand] = useState("BMW");
  const [selectedModel, setSelectedModel] = useState("");
  const [oemInput, setOemInput] = useState("");

  // Live Auto-Suggest Search States
  const [liveSuggestions, setLiveSuggestions] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  // Debounced live search
  useEffect(() => {
    const trimmed = oemInput.trim();
    if (trimmed.length < 2) {
      setLiveSuggestions([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const handler = setTimeout(async () => {
      try {
        const { default: api } = await import("../utils/api");
        const res = await api.get("/product", {
          params: { search: trimmed, limit: 10 },
        });
        if (res.data && res.data.data) {
          setLiveSuggestions(res.data.data);
        } else {
          setLiveSuggestions([]);
        }
      } catch (err) {
        console.error("Live search error:", err);
        setLiveSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(handler);
  }, [oemInput]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleVehicleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowDropdown(false);
    const params = new URLSearchParams();
    if (selectedBrand) params.set("brand", selectedBrand);
    if (selectedModel) params.set("model", selectedModel);
    if (oemInput.trim()) params.set("search", oemInput.trim());

    router.push(`/products?${params.toString()}`);
  };

  // GSAP SCROLLTRIGGER ANIMATIONS
  useGSAP(
    () => {
      if (typeof window !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
      }
      // 1. Hero Content Entrance
      const heroContent = mainRef.current?.querySelector(".gsap-hero-content");
      if (heroContent) {
        gsap.fromTo(
          heroContent,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.1 }
        );
      }

      // 2. Premium Brands Cards Animation
      const brandHeader = mainRef.current?.querySelector(".gsap-brand-header");
      const brandCards = mainRef.current?.querySelectorAll(".gsap-brand-card");
      if (brandHeader && brandCards && brandCards.length > 0) {
        const brandTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#vehicle-search-widget",
            start: "top 85%",
            once: true,
          },
        });
        brandTl
          .fromTo(
            brandHeader,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
          )
          .fromTo(
            brandCards,
            { opacity: 0, y: 40, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.3"
          );
      }

      // 3. Categories Grid Animation
      const catHeader = mainRef.current?.querySelector(".gsap-cat-header");
      const catCards = mainRef.current?.querySelectorAll(".gsap-cat-card");
      if (catHeader && catCards && catCards.length > 0) {
        const catTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#categories-section",
            start: "top 85%",
            once: true,
          },
        });
        catTl
          .fromTo(
            catHeader,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
          )
          .fromTo(
            catCards,
            { opacity: 0, y: 35, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.3"
          );
      }

      // 4. Most Selling Parts Animation
      const mspHeader = mainRef.current?.querySelector(".gsap-msp-header");
      const mspCards = mainRef.current?.querySelectorAll(".gsap-msp-card");
      if (mspHeader && mspCards && mspCards.length > 0) {
        const mspTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#msp-section",
            start: "top 85%",
            once: true,
          },
        });
        mspTl
          .fromTo(
            mspHeader,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
          )
          .fromTo(
            mspCards,
            { opacity: 0, y: 40, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.3"
          );
      }

      // 5. Compatibility Verification Section (Split Horizon Left/Right)
      const compatImg = mainRef.current?.querySelector(".gsap-compat-img");
      const compatContent = mainRef.current?.querySelector(".gsap-compat-content");
      const compatItems = mainRef.current?.querySelectorAll(".gsap-compat-item");
      if (compatImg && compatContent) {
        const compatTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#compat-section",
            start: "top 82%",
            once: true,
          },
        });
        compatTl
          .fromTo(
            compatImg,
            { opacity: 0, x: -45, scale: 0.96 },
            { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: "power2.out" }
          )
          .fromTo(
            compatContent,
            { opacity: 0, x: 45 },
            { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" },
            "-=0.5"
          );
        if (compatItems && compatItems.length > 0) {
          compatTl.fromTo(
            compatItems,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.05,
              ease: "power2.out",
            },
            "-=0.3"
          );
        }
      }

      // 6. Simple Process Steps Animation
      const processHeader = mainRef.current?.querySelector(".gsap-process-header");
      const processSteps = mainRef.current?.querySelectorAll(".gsap-process-step");
      if (processHeader && processSteps && processSteps.length > 0) {
        const processTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#process-section",
            start: "top 85%",
            once: true,
          },
        });
        processTl
          .fromTo(
            processHeader,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
          )
          .fromTo(
            processSteps,
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.3"
          );
      }

      // 7. Automotive Guides / Knowledge Base Animation
      const guideHeader = mainRef.current?.querySelector(".gsap-guide-header");
      const guideCards = mainRef.current?.querySelectorAll(".gsap-guide-card");
      if (guideHeader && guideCards && guideCards.length > 0) {
        const guideTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#guides-section",
            start: "top 85%",
            once: true,
          },
        });
        guideTl
          .fromTo(
            guideHeader,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
          )
          .fromTo(
            guideCards,
            { opacity: 0, y: 40, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.3"
          );
      }

      // 8. Value Pillars Animation
      const pillarsSection = mainRef.current?.querySelector("#pillars-section");
      const pillars = mainRef.current?.querySelectorAll(".gsap-pillar-item");
      if (pillarsSection && pillars && pillars.length > 0) {
        try {
          gsap.fromTo(
            Array.from(pillars),
            { opacity: 0, y: 25 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.12,
              ease: "power2.out",
              scrollTrigger: {
                trigger: pillarsSection,
                start: "top 90%",
                once: true,
              },
            }
          );
        } catch {
          // Ignore ScrollTrigger initialization race
        }
      }

      // 9. Need Help Section Animation
      const helpSection = mainRef.current?.querySelector("#help-section");
      const helpBox = mainRef.current?.querySelector(".gsap-help-box");
      if (helpSection && helpBox) {
        gsap.fromTo(
          helpBox,
          { opacity: 0, scale: 0.97, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: helpSection,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: mainRef }
  );

  // Brand Cards matching Figma "Replacement by make and model"
  const brandCards = [
    {
      name: "BMW",
      num: "01",
      desc: t.home.brandBmwDesc,
      image: "/1889c8da558725682709642aeaf212caab3ad5e6.jpg",
      logo: "/B-M-W.png",
      brandParam: "BMW",
      containerStyle: "w-[72px] h-[72px] sm:w-[80px] sm:h-[80px] rounded-full bg-black/40 border border-white/20 p-2 shadow-xl",
      logoStyle: "w-full h-full object-contain scale-110 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]",
    },
    {
      name: "Mercedes-Benz",
      num: "02",
      desc: t.home.brandMercedesDesc,
      image: "/13d46830bc0c8f31c49b6fb7035b8c4135d3134c.jpg",
      logo: "/Benz.png",
      brandParam: "Mercedes-Benz",
      containerStyle: "w-[72px] h-[72px] sm:w-[80px] sm:h-[80px] rounded-full bg-black/40 border border-white/20 p-2 shadow-xl",
      logoStyle: "w-full h-full object-contain scale-110 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]",
    },
    {
      name: "Audi",
      num: "03",
      desc: t.home.brandAudiDesc,
      image: "/08b2b9be9642bbf6c5b41bc55de409ebd418d294.jpg",
      logo: "/Audi.png",
      brandParam: "Audi",
      containerStyle: "w-[120px] h-[62px] rounded-[40px] bg-[#000000]/80 px-4 py-1.5 shadow-xl flex items-center justify-center",
      logoStyle: "w-full h-full object-contain scale-125",
    },
    {
      name: "Range Rover",
      num: "04",
      desc: t.home.brandRangeRoverDesc,
      image: "/2b8b934ac924c6a627a96fbf63e3f9026d394379.jpg",
      logo: "/Land-Rover.png",
      brandParam: "Range Rover",
      containerStyle: "w-[130px] h-[70px] rounded-[260px] bg-white px-2 py-1 shadow-xl flex items-center justify-center overflow-hidden",
      logoStyle: "w-full h-full object-contain scale-125",
    },
  ];

  // Dynamic Categories from Backend (Admin Panel)
  const defaultCategoryImages = [
    "/7a633909f37ebad7ba458ab83b64e97d182de499.png",
    "/f93de2dfa9c809df119e34582c3f80a56d2e7e69.png",
    "/a92783c40197d1e216cf1371a696c41a78daff2a.png",
    "/9b7be6140818a0c881d657f179c827d267409917.png",
    "/5dd349e4eaad559c6d2ec0c7249e247ac00dc1b0.png",
    "/9b7be6140818a0c881d657f179c827d267409917.png",
  ];

  const dynamicCategories = (categories && Array.isArray(categories) ? categories : []).map((cat: any, idx: number) => ({
    id: cat.id,
    name: (language === "pl" && cat.namePl) ? cat.namePl : (cat.name || cat.title || "Category"),
    href: `/products?categoryId=${cat.id}`,
    image: cat.image || defaultCategoryImages[idx % defaultCategoryImages.length],
  }));

  const topCategories = dynamicCategories.slice(0, 2);
  const bottomCategories = dynamicCategories.slice(2);

  const categoryCardStyles = {
    title: "text-[19px] sm:text-[20px] font-bold text-white mb-1.5 group-hover:text-[#00C2CB] transition-colors",
    action: "inline-flex items-center gap-1.5 text-[14px] sm:text-[15px] font-semibold text-[#33FDFF] group-hover:text-[#00E5FF] transition-colors",
    actionText: t.home.discoverCategory,
  };

  return (
    <main ref={mainRef} className="min-h-screen bg-[#0B0F19] text-[#F8FAFC] font-sans antialiased selection:bg-[#00C2CB] selection:text-[#0B0F19] overflow-x-hidden">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center border-b border-[#26354A] z-30">
        {/* Full Hero Image matching reference image exactly */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/6e01705d37bba339a4a45c329968238c33c1ef92.png"
            alt={t.home.heroImageAlt}
            className="w-full h-full object-cover object-[center_right] sm:object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(10, 11, 13, 0.65) 0%, rgba(10, 11, 13, 0) 45%), linear-gradient(90deg, #081516 0%, rgba(8, 21, 22, 0.78) 38%, rgba(8, 21, 22, 0.12) 72%, rgba(8, 21, 22, 0.34) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-24">
          <div className="gsap-hero-content max-w-2xl">
            {/* Main Hero Headline with Letter-by-Letter Reveal */}
            <AnimatedText
              text={t.home.heroTitle}
              variant="typewriter-char"
              as="h1"
              autoPlay={true}
              duration={0.5}
              stagger={0.02}
              className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold text-white tracking-tight leading-[1.08] mb-6"
            />

            {/* Description Paragraph with Smooth Typewriter Reveal */}
            <AnimatedText
              text={t.home.heroDesc}
              variant="smooth-paragraph"
              as="p"
              autoPlay={true}
              delay={0.4}
              duration={0.45}
              stagger={0.015}
              className="text-[#CFD0D2] text-sm sm:text-base lg:text-[17px] font-normal leading-relaxed mb-8 max-w-xl"
            />

            {/* Search Input Bar with Cyan Search parts button & Live Dropdown */}
            <div ref={searchWrapperRef} className="relative mb-4 max-w-[520px]">
              <form onSubmit={handleVehicleSearch}>
                <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center bg-[#07111e]/90 border border-[#23354E] rounded-xl p-1.5 focus-within:border-[#00C2CB] shadow-2xl backdrop-blur-md transition-all gap-1.5 sm:gap-0">
                  <div className="flex items-center flex-1 min-w-0">
                    <Search size={18} className="text-[#94A3B8] ml-3 mr-2 shrink-0" />
                    <input
                      type="text"
                      value={oemInput}
                      onFocus={() => setShowDropdown(true)}
                      onChange={(e) => {
                        setOemInput(e.target.value);
                        setShowDropdown(true);
                      }}
                      placeholder={t.home.searchPlaceholder}
                      className="w-full bg-transparent text-white placeholder-[#8A9EB5] text-sm sm:text-[15px] focus:outline-none px-2 py-2.5 sm:py-2"
                    />
                    {isSearching && (
                      <div className="mr-3 shrink-0">
                        <div className="w-4 h-4 border-2 border-[#33FDFF] border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#33FDFF] hover:bg-[#00f5ff] text-[#0B0F19] text-sm font-bold px-6 py-3 sm:py-3.5 rounded-lg shrink-0 transition-colors cursor-pointer shadow-md text-center"
                  >
                    {t.home.searchButton}
                  </button>
                </div>
              </form>

              {/* Live Search Results Dropdown */}
              {showDropdown && oemInput.trim().length >= 2 && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-[#0C1524] border border-[#23354E] rounded-xl shadow-2xl overflow-hidden z-[100] backdrop-blur-xl divide-y divide-[#1D2B3F]">
                  {isSearching ? (
                    <div className="p-4 text-center text-sm text-[#8A9EB5]">
                      {t.home.searchingParts}
                    </div>
                  ) : liveSuggestions.length > 0 ? (
                    <>
                      <div className="max-h-[480px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#23354E] scrollbar-track-transparent">
                        {liveSuggestions.map((item: any) => (
                          <div
                            key={item.id}
                            onClick={() => {
                              setShowDropdown(false);
                              router.push(`/products/${item.id}`);
                            }}
                            className="p-3.5 hover:bg-[#142338] transition-colors cursor-pointer flex items-center gap-3.5"
                          >
                            <div className="w-12 h-12 rounded-lg bg-black/40 overflow-hidden shrink-0 border border-white/5 flex items-center justify-center">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Search size={18} className="text-[#8A9EB5]" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-white text-sm font-semibold truncate">
                                {item.title}
                              </h4>
                              <div className="flex items-center gap-2 mt-0.5 text-xs text-[#8A9EB5]">
                                {item.oemNumber && (
                                  <span className="font-mono text-[#33FDFF]">
                                    OEM: {item.oemNumber}
                                  </span>
                                )}
                                {item.make && <span>• {item.make}</span>}
                                {item.model && <span>{item.model}</span>}
                              </div>
                            </div>
                            <ChevronRight size={16} className="text-[#8A9EB5] shrink-0" />
                          </div>
                        ))}
                      </div>
                      <div
                        onClick={handleVehicleSearch}
                        className="p-3 text-center text-xs font-bold text-[#33FDFF] hover:bg-[#142338] transition-colors cursor-pointer"
                      >
                        {t.home.viewAllResultsFor} &quot;{oemInput}&quot; →
                      </div>
                    </>
                  ) : (
                    <div className="p-4 text-center text-sm text-[#8A9EB5]">
                      {t.home.noPartsFoundFor} &quot;{oemInput}&quot;. {t.home.tryOemOrModel}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Check by VIN button */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => router.push("/vin-verification")}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0C1524]/80 hover:bg-[#142034] border border-[#23354E] text-[#D1DCE8] hover:text-white text-sm font-medium transition-all backdrop-blur-sm cursor-pointer"
              >
                <Scan size={16} className="text-[#8A9EB5]" />
                <span>{t.home.checkByVin}</span>
                <ChevronRight size={15} className="text-[#8A9EB5] ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* VEHICLE / VIN FILTER WIDGET */}
      {/* ========================================================================= */}
      <section id="vehicle-search-widget" className="relative w-full border-b border-[#26354A] bg-[#081516]">
        <div className="pt-6 sm:pt-8 pb-10 sm:pb-12 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="gsap-brand-header flex flex-col items-start justify-between mb-4 sm:mb-6">
            <span className="text-[#33FDFF] font-bold text-[14px] uppercase tracking-[0.2em] mb-2.5">
              {t.home.brandsKicker}
            </span>
            <AnimatedText
              text={t.home.brandsTitle}
              variant="typewriter-char"
              as="h2"
              trigger="#vehicle-search-widget"
              duration={0.45}
              stagger={0.02}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-bold text-white tracking-tight"
            />
          </div>

          {/* 4 Brand Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 items-stretch">
            {brandCards.map((b) => (
              <Link
                key={b.name}
                href={`/products?brand=${encodeURIComponent(b.brandParam)}`}
                className="gsap-brand-card group relative rounded-[8px] overflow-hidden border border-[#1E293B]/80 hover:border-[#00E5EE]/70 bg-[#0B1522] h-[355px] sm:h-[365px] flex flex-col justify-between p-4 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-950/25"
              >
                {/* Card Background Car Photo */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={b.image}
                    alt={b.name}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${b.name === "BMW" ? "object-[center_top]" : "object-center"}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/25 pointer-events-none" />
                </div>

                {/* Top Row: Prominent Larger Brand Logos on top-left + Index number on top-right */}
                <div className="relative z-10 flex items-start justify-between w-full">
                  <div
                    className={`flex items-center justify-center shrink-0 ${b.containerStyle}`}
                  >
                    <img
                      src={b.logo}
                      alt={`${b.name} Logo`}
                      className={b.logoStyle}
                    />
                  </div>
                  {b.num && (
                    <span className="text-[11px] sm:text-xs font-mono text-white/60 tracking-wider">
                      {b.num}
                    </span>
                  )}
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 mt-auto">
                  <h3 className="text-[25px] font-bold text-white mb-1 leading-snug group-hover:text-[#00E5EE] transition-colors">
                    {b.name}
                  </h3>
                  <p className="text-[#D2D3D4] text-[14px] sm:text-[15px] leading-[1.35] mb-2.5 line-clamp-2 max-w-[220px]">
                    {b.desc}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-[14px] sm:text-[15px] font-semibold text-[#00E5EE] group-hover:text-[#3bf7ff] transition-colors">
                    <span>{t.home.browseParts}</span>
                    <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. PARTS BY CATEGORY SECTION */}
      {/* ========================================================================= */}
      <section id="categories-section" className="w-full border-b border-[#26354A] bg-[#000000]">
        <div className="py-16 sm:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="gsap-cat-header mb-8">
            <p className="text-[#33FDFF] font-bold text-[14px] uppercase tracking-[0.2em] mb-2">
              {t.home.categoriesKicker}
            </p>
            <AnimatedText
              text={t.home.categoriesTitle}
              variant="typewriter-char"
              as="h2"
              trigger="#categories-section"
              duration={0.45}
              stagger={0.02}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-bold text-white tracking-tight"
            />
          </div>

          {/* Dynamic Categories Grid from Backend */}
          {dynamicCategories.length > 0 ? (
            <div className="space-y-3.5">
              {/* Top Row: First 2 Categories */}
              {topCategories.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {topCategories.map((cat: any) => (
                    <Link
                      key={cat.id || cat.name}
                      href={cat.href}
                      className="gsap-cat-card group relative overflow-hidden border border-[#23354E]/60 bg-[#0B1522] h-[210px] sm:h-[240px] flex flex-col justify-end p-6 transition-all duration-300 hover:border-[#00C2CB] hover:shadow-xl hover:shadow-cyan-950/30"
                    >
                      <div className="absolute inset-0 z-0">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      </div>
                      <div className="relative z-10">
                        <h3 className={categoryCardStyles.title}>
                          {cat.name}
                        </h3>
                        <div className={categoryCardStyles.action}>
                          <span>{categoryCardStyles.actionText}</span>
                          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Bottom Row: Remaining Categories from Admin */}
              {bottomCategories.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                  {bottomCategories.map((cat: any) => (
                    <Link
                      key={cat.id || cat.name}
                      href={cat.href}
                      className="gsap-cat-card group relative overflow-hidden border border-[#23354E]/60 bg-[#0B1522] h-[190px] sm:h-[210px] flex flex-col justify-end p-5 transition-all duration-300 hover:border-[#00C2CB] hover:shadow-xl hover:shadow-cyan-950/30"
                    >
                      <div className="absolute inset-0 z-0">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                      </div>
                      <div className="relative z-10">
                        <h3 className={categoryCardStyles.title}>
                          {cat.name}
                        </h3>
                        <div className={categoryCardStyles.action}>
                          <span>{categoryCardStyles.actionText}</span>
                          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="py-16 text-center text-slate-400 bg-[#070e12] border border-white/5 p-8 rounded">
              <p className="text-base text-slate-300">{t.home.noCategories}</p>
              <p className="text-xs text-slate-500 mt-1">{t.home.noCategoriesHint}</p>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. MOST SELLING PARTS */}
      {/* ========================================================================= */}
      <section id="msp-section" className="w-full border-b border-[#26354A]/40 bg-[#081516]">
        <div className="pt-20 pb-24 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="gsap-msp-header flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-9">
            <div>
              <p className="text-[#33FDFF] font-bold text-[14px] uppercase tracking-[0.2em] mb-2.5">
                {t.home.recommendedKicker}
              </p>
              <AnimatedText
                text={t.home.recommendedTitle}
                variant="typewriter-char"
                as="h2"
                trigger="#msp-section"
                duration={0.45}
                stagger={0.02}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-extrabold text-white tracking-tight leading-none"
              />
            </div>
            <Link
              href="/products"
              className="bg-white hover:bg-slate-100 text-[#0B0F19] text-[14px] font-bold px-5 py-2.5 rounded shadow transition-all cursor-pointer"
            >
              {t.home.viewAll}
            </Link>
          </div>

          {/* Dynamic Products from Backend */}
          {products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.slice(0, 4).map((p: any, idx: number) => {
                const specs = Array.isArray(p.specifications) ? p.specifications : [];
                const findSpec = (keyword: string) =>
                  specs.find((s: any) => s.name?.toLowerCase().includes(keyword))?.value;

                const title = (language === "pl" && p.titlePl) ? p.titlePl : (p.title || p.name || 'Automotive Replacement Part');
                const badge = p.make?.toUpperCase() || (p.tag ? p.tag.toUpperCase() : 'OEM');
                const vehicle = p.model || findSpec('model') || findSpec('version') || 'OEM Specification';
                const number = p.oemNumber || findSpec('oem') || findSpec('number') || 'OEM: Available';
                const finish = p.finish || findSpec('finish') || 'To be painted';
                const image = p.image || p.images?.[0] || p.thumbnail || '/products/bumper_assy_row_1.jpeg';
                const productId = p.id || p._id || idx + 1;

                return (
                  <div
                    key={productId}
                    className="gsap-msp-card bg-white rounded-none overflow-hidden flex flex-col justify-between text-[#111827] shadow-xl border border-white/10"
                  >
                    {/* Product Photo with Badge */}
                    <div className="relative h-44 sm:h-[185px] w-full bg-black overflow-hidden">
                      <Link href={`/products/${productId}`} className="block w-full h-full">
                        <img
                          src={image}
                          alt={title}
                          className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                      </Link>
                      <div className="absolute bottom-2.5 left-2.5 pointer-events-none">
                        <span className="bg-[#11161f]/40 backdrop-blur-sm text-[#00E5EE] text-[10px] font-bold px-2 py-0.5 border-[#00E5EE]/40 uppercase tracking-wider">
                          {badge}
                        </span>
                      </div>
                    </div>

                    {/* Product Info Table */}
                    <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                      <div>
                        <h4 className="text-[15px] font-bold text-slate-900 mb-4 min-h-[42px] leading-snug line-clamp-2">
                          <Link href={`/products/${productId}`} className="hover:text-[#00C2CB] transition-colors">
                            {title}
                          </Link>
                        </h4>

                        <div className="space-y-2.5 border-t border-slate-100 pt-3 text-[12px] text-[#11161f] mb-6">
                          <div className="flex items-center justify-between">
                            <span className="text-[#686B70]">{t.home.vehicleLabel}</span>
                            <span className="font-semibold text-[#11161f] truncate max-w-[150px]">{vehicle}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#686B70]">{t.home.numberLabel}</span>
                            <span className="font-mono text-[#11161f] truncate max-w-[150px]">{number}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#686B70]">{t.home.finishLabel}</span>
                            <span className="font-semibold text-[#11161f] truncate max-w-[150px]">{finish}</span>
                          </div>
                        </div>
                      </div>

                      {/* Cyan Inquire Button */}
                      <Link
                        href={`/inquiry?part=${encodeURIComponent(title)}&oem=${encodeURIComponent(number)}&model=${encodeURIComponent(vehicle)}`}
                        className="w-full bg-[#33FDFF] hover:bg-[#00c8d1] text-[#111214] text-[15px] font-bold py-3 px-3 rounded text-center transition-colors shadow-sm block"
                      >
                        {t.home.inquirePart}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-16 text-center text-slate-400 bg-[#070e12] border border-white/5 p-8 rounded">
              <p className="text-base text-slate-300">{t.home.noPartsListed}</p>
              <p className="text-xs text-slate-500 mt-1">{t.home.noPartsListedHint}</p>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. COMPATIBILITY VERIFICATION */}
      {/* ========================================================================= */}
      <section id="compat-section" className="w-full border-b border-[#26354A]/40 bg-[#000000]">
        <div className="py-16 sm:py-24 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Car Front-End Image */}
            <div className="gsap-compat-img lg:col-span-5 relative overflow-hidden border border-white/10 bg-[#0d141e] aspect-square flex items-center justify-center shadow-2xl group">
              <img
                src="/compatibility_bmw_m5.jpg"
                alt="BMW M5 Front End Compatibility Verification"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-5 border border-white/20 pointer-events-none rounded-sm" />

              <div className="absolute top-[32%] right-6 bg-[#161a23]/90 backdrop-blur-md px-3 py-1.5 rounded border border-white/10 flex items-center gap-2 shadow-xl">
                <span className="text-[10px] font-mono font-bold text-slate-300 tracking-wider">PDC</span>
                <span className="text-[10px] font-mono font-bold text-[#00E5EE] tracking-wider">CHECK</span>
              </div>
              <div className="absolute bottom-[28%] left-8 bg-[#161a23]/90 backdrop-blur-md px-3 py-1.5 rounded border border-white/10 flex items-center gap-2 shadow-xl">
                <span className="text-[10px] font-mono font-bold text-slate-300 tracking-wider">OEM</span>
                <span className="text-[10px] font-mono font-bold text-[#00E5EE] tracking-wider">MATCH</span>
              </div>
            </div>

            {/* Right Column: Compatibility Checklist & Copy */}
            <div className="gsap-compat-content lg:col-span-7 flex flex-col justify-center">
              <span className="text-[#33FDFF] font-bold text-[14px] uppercase tracking-[0.2em] mb-2.5">
                {t.home.compatKicker}
              </span>
              <AnimatedText
                text={t.home.compatTitle}
                variant="typewriter-char"
                as="h2"
                trigger="#compat-section"
                duration={0.45}
                stagger={0.02}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-medium text-white tracking-tight leading-[1.15] mb-4"
              />
              <AnimatedText
                text={t.home.compatDesc}
                variant="smooth-paragraph"
                as="p"
                trigger="#compat-section"
                duration={0.4}
                stagger={0.015}
                className="text-[#E6E8E8] text-sm sm:text-base md:text-[18px] leading-relaxed mb-8 max-w-xl"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 mb-8">
                {t.home.compatCheckItems.map((item, idx) => (
                  <div key={idx} className="gsap-compat-item flex items-center gap-2.5 text-[14px] text-[#FFFFFF] font-regular">
                    <Check size={14} className="text-[#00E5EE] shrink-0" strokeWidth={2.5} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact-us?subject=Compatibility+Verification"
                  className="bg-[#33FDFF] hover:bg-[#00c8d1] text-[#0B0F19] px-7 py-3 rounded-md text-[14px] sm:text-[16px] font-bold shadow-md transition-all cursor-pointer"
                >
                  {t.home.verifyPart}
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-1.5 text-[#F3F3F3] hover:text-white px-4 py-3 text-[14px] sm:text-[14px] font-bold transition-colors"
                >
                  <span>{t.home.contactAdvisor}</span>
                  <ChevronRight size={14} className="text-slate-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. SIMPLE PROCESS */}
      {/* ========================================================================= */}
      <section id="process-section" className="w-full bg-[#081516]">
        <div className="pt-20 pb-24 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-process-header mb-14">
            <p className="text-[#33FDFF] font-bold text-[14px] uppercase tracking-[0.2em] mb-3">
              {t.home.processKicker}
            </p>
            <AnimatedText
              text={t.home.processTitle}
              variant="typewriter-char"
              as="h2"
              trigger="#process-section"
              duration={0.45}
              stagger={0.02}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-medium text-white tracking-tight leading-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            {t.home.processSteps.map((item, idx) => (
              <div
                key={idx}
                className="gsap-process-step border-l border-white/10 pl-6 sm:pl-7 pr-4 py-2 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[#33FDFF] font-mono font-extrabold text-[13px] uppercase tracking-widest block mb-8">
                    {item.step}
                  </span>
                  <h3 className="text-[#FFFFFF] font-semibold text-[20px] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#686B70] font-regular leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. AUTOMOTIVE GUIDES (Knowledge Base) */}
      {/* ========================================================================= */}
      <section id="guides-section" className="pt-20 pb-28 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gsap-guide-header mb-12">
          <p className="text-[#33FDFF] font-bold text-[14px] uppercase tracking-[0.2em] mb-2.5">
            {t.home.guidesKicker}
          </p>
          <AnimatedText
            text={t.home.guidesTitle}
            variant="typewriter-char"
            as="h2"
            trigger="#guides-section"
            duration={0.45}
            stagger={0.02}
            className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight mb-2"
          />
          <AnimatedText
            text={t.home.guidesDesc}
            variant="smooth-paragraph"
            as="p"
            trigger="#guides-section"
            duration={0.4}
            stagger={0.015}
            className="text-[#686B70] text-xs sm:text-sm mt-1"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {blogsLoading ? (
            // Loading skeleton
            Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 animate-pulse h-[400px] flex flex-col justify-between"
              >
                <div className="h-[210px] bg-white/10" />
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-white/10 w-1/3" />
                  <div className="h-6 bg-white/10 w-3/4" />
                  <div className="h-4 bg-white/10 w-full" />
                </div>
              </div>
            ))
          ) : blogs && blogs.length > 0 ? (
            blogs.slice(0, 3).map((blog: any, idx: number) => {
              const formattedDate = blog.publishedDate
                ? new Date(blog.publishedDate).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                }).replace(/\//g, ".")
                : blog.createdAt
                  ? new Date(blog.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  }).replace(/\//g, ".")
                  : "";

              const categoryName = blog.category?.name || "KNOWLEDGE BASE";
              const badgeText = formattedDate ? `${categoryName} • ${formattedDate}` : categoryName;

              // Strip HTML tags for clean card description preview
              const rawTitle = language === "pl" && blog.titlePl ? blog.titlePl : blog.title;
              const rawDesc = language === "pl" && blog.descriptionPl ? blog.descriptionPl : blog.description;
              const cleanDesc = rawDesc
                ? rawDesc.replace(/<[^>]*>/g, "").trim()
                : "";

              const displayImage = blog.image || "/1889c8da558725682709642aeaf212caab3ad5e6.jpg";

              return (
                <div
                  key={blog.id || idx}
                  className="gsap-guide-card bg-white rounded-none overflow-hidden shadow-lg flex flex-col justify-between group"
                >
                  <div className="h-[210px] sm:h-[220px] overflow-hidden bg-black relative text-[17px] font-medium">
                    <img
                      src={displayImage}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white text-[#0B0F19]">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#9CA2A2] uppercase tracking-wider block mb-3">
                        {badgeText}
                      </span>
                      <h3 className="text-[17px] sm:text-lg font-medium text-[#111214] mb-3 leading-snug line-clamp-2">
                        {rawTitle}
                      </h3>
                      <p className="text-[14px] text-[#686B70] leading-relaxed mb-6 line-clamp-2">
                        {cleanDesc}
                      </p>
                    </div>
                    <Link
                      href={`/news/${blog.id}`}
                      className="inline-flex items-center gap-2 text-[14px] font-bold text-[#111214] hover:text-[#00c8d1] transition-colors mt-auto"
                    >
                      <span>{t.home.readArticle}</span>
                      <ArrowRight size={13} className="text-slate-900" />
                    </Link>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-12 text-center text-[#8A9EB5]">
              {t.home.noGuides}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. VALUE PILLARS */}
      {/* ========================================================================= */}
      <section id="pillars-section" className="w-full bg-[#081516] border-y border-white/10 py-8 sm:py-10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 items-stretch">
            {[
              {
                icon: Box,
                title: t.home.pillars[0].title,
                desc: t.home.pillars[0].desc,
              },
              {
                icon: Globe,
                title: t.home.pillars[1].title,
                desc: t.home.pillars[1].desc,
              },
              {
                icon: Headphones,
                title: t.home.pillars[2].title,
                desc: t.home.pillars[2].desc,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`gsap-pillar-item flex items-center justify-start md:justify-center px-4 sm:px-6 py-2 ${idx !== 0 ? "md:border-l md:border-white/15" : ""
                  }`}
              >
                <div className="flex items-center gap-4 py-1 max-w-sm w-full mx-auto md:mx-0">
                  <div className="w-10 h-10 rounded-lg bg-[#00E5EE]/10 border border-[#00E5EE]/20 flex items-center justify-center shrink-0">
                    <item.icon size={20} className="text-[#00E5EE]" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[15px] sm:text-[16px] font-bold text-white mb-0.5">
                      {item.title}
                    </h4>
                    <p className="text-[13px] sm:text-[14px] text-[#686B70] font-regular leading-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. NEED HELP? */}
      {/* ========================================================================= */}
      <section id="help-section" className="w-full text-center bg-[#081516]">
        <div className="pt-20 pb-28 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-help-box max-w-3xl mx-auto flex flex-col items-center">
            <span className="text-[#33FDFF] font-bold text-[14px] uppercase tracking-[0.2em] mb-3 block">
              {t.home.helpKicker}
            </span>
            <AnimatedText
              text={t.home.helpTitle}
              variant="typewriter-char"
              as="h2"
              trigger="#help-section"
              duration={0.45}
              stagger={0.02}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-extrabold text-white tracking-tight mb-4 leading-tight"
            />
            <AnimatedText
              text={t.home.helpDesc}
              variant="smooth-paragraph"
              as="p"
              trigger="#help-section"
              duration={0.4}
              stagger={0.015}
              className="text-[#9CA2A2] text-[14px] font-regular sm:text-sm leading-relaxed mb-8 max-w-xl"
            />

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/products"
                className="bg-[#00E5EE] hover:bg-[#00c8d1] text-[#081516] px-7 py-3 rounded text-[14px] sm:text-[15px] font-bold shadow-md transition-all cursor-pointer min-w-[120px]"
              >
                {t.home.findPart}
              </Link>
              <Link
                href="/contact-us"
                className="bg-white hover:bg-slate-100 text-[#111214] px-7 py-3 rounded text-[14px] sm:text-[15px] font-bold shadow-md transition-all cursor-pointer min-w-[120px]"
              >
                {t.home.contactUs}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
