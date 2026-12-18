"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Search,
  User,
  X,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
  type BlogPost,
} from "@/data/blog";
import { Badge } from "@/components/ui/Badge";

export function BlogClient() {
  const [category, setCategory] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePost(null);
    };
    if (activePost) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePost]);

  const filtered = BLOG_POSTS.filter((post) => {
    const matchCat = category === "All" || post.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.author.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const featured =
    category === "All" && !query.trim() ? filtered.find((p) => p.featured) : undefined;
  const gridPosts = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  return (
    <section className="py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#FF552E] text-[#171719] shadow-sm"
                      : "glass-pill text-[#C8BCA8] hover:text-[#F2EADD]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9F9585]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="glass-input w-full rounded-full pl-10 pr-4 py-2.5 text-sm"
            />
          </div>
        </div>

        {/* Featured Post */}
        {featured && (
          <article
            onClick={() => setActivePost(featured)}
            className="group glass-card-strong cursor-pointer mb-12 overflow-hidden rounded-3xl transition-all duration-300 hover:border-[#FF552E]/45"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 relative overflow-hidden bg-[#111113]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  width={960}
                  height={600}
                  className="h-full min-h-[280px] w-full object-cover brightness-[0.88] transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#FF552E] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#171719]">
                  Featured Guide
                </span>
              </div>
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#9F9585]">
                  <Badge variant="teal">{featured.category}</Badge>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {featured.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F2EADD] leading-tight group-hover:text-[#FF7856] transition-colors">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#C8BCA8]">
                  {featured.excerpt}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#C8BCA8]">
                    <User className="h-4 w-4 text-[#FF552E]" />
                    <span className="font-bold text-[#F2EADD]">{featured.author}</span>
                    <span>· {featured.authorRole}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF7856] group-hover:text-[#F2EADD]">
                    Read Article
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Articles Grid */}
        {gridPosts.length === 0 ? (
          <div className="glass-card rounded-3xl py-16 px-6 text-center space-y-3">
            <p className="text-lg font-bold text-[#F2EADD]">No articles match your filter</p>
            <p className="text-sm text-[#9F9585]">
              Try clearing your search term or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="rounded-full bg-[#FF552E] px-6 py-2.5 text-sm font-bold text-[#171719] hover:bg-[#FF7856] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {gridPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => setActivePost(post)}
                className="group glass-card cursor-pointer flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF552E]/45"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#111113]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={500}
                    className="h-full w-full object-cover brightness-[0.88] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="glass">{post.category}</Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs text-[#9F9585] mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#F2EADD] leading-snug mb-2.5 group-hover:text-[#FF7856] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#C8BCA8] mb-5 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="pt-4 border-t border-[#F2EADD]/10 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#C8BCA8]">{post.author}</span>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-[#FF7856] group-hover:text-[#F2EADD]">
                      Read
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in"
          onClick={() => setActivePost(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto custom-scroll rounded-3xl bg-[#1A1A1D] border border-[#F2EADD]/18 shadow-2xl text-[#F2EADD]"
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="sticky top-4 float-right mr-4 mt-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#171719]/90 border border-[#F2EADD]/20 text-[#F2EADD] shadow-md hover:bg-[#FF552E] hover:text-[#171719] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#111113] -mt-14">
              <Image
                src={activePost.image}
                alt={activePost.title}
                width={960}
                height={540}
                className="h-full w-full object-cover brightness-[0.9]"
              />
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#9F9585]">
                  <Badge variant="teal">{activePost.category}</Badge>
                  <span>{activePost.date}</span>
                  <span>·</span>
                  <span>{activePost.readTime}</span>
                </div>
                <h2
                  id="article-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold text-[#F2EADD] leading-tight"
                >
                  {activePost.title}
                </h2>
                <p className="text-sm font-medium text-[#C8BCA8]">
                  By <strong className="text-[#F2EADD]">{activePost.author}</strong> —{" "}
                  {activePost.authorRole}
                </p>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#E5DAC8]">
                {activePost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="rounded-2xl bg-[#FF552E]/10 border border-[#FF552E]/30 p-6 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF7856]">
                  Key Takeaways
                </h3>
                <ul className="space-y-2">
                  {activePost.keyTakeaways.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 text-sm text-[#F2EADD]">
                      <CheckCircle2 className="h-4 w-4 text-[#FF552E] shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#F2EADD]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-sm text-[#C8BCA8]">
                  Want help implementing this strategy?
                </span>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF552E] px-6 py-3 text-sm font-bold text-[#171719] hover:bg-[#FF7856] transition-colors"
                >
                  Talk to Our Team
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
