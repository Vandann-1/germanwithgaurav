import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BlogArticle } from "@/data/blogData";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface BlogCardProps {
  article: BlogArticle;
}

export function BlogCard({ article }: BlogCardProps) {
  return (
    <article className="flex flex-col justify-between bg-[#fffdf7] rounded-2xl border border-[#fde68a] shadow-xs hover:shadow-md hover:border-[#dc2626] transition-all duration-200 overflow-hidden group">
      <div>
        {/* Featured Image */}
        <div className="relative aspect-[16/10] w-full bg-[#fef9c3] overflow-hidden">
          <Image
            src={article.featuredImage}
            alt={article.imageAlt || article.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover group-hover:scale-103 transition-transform duration-300"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 bg-[#dc2626] text-[#ffcc00] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
            {article.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-3 text-xs text-[#6b7280] mb-2.5">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#dc2626]" />
              <span>{article.publishedDate}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#eab308]" />
              <span>{article.readTime}</span>
            </span>
          </div>

          <h3 className="text-lg font-bold text-[#111111] tracking-tight leading-snug group-hover:text-[#dc2626] transition-colors line-clamp-2">
            <Link href={`/blog/${article.slug}`}>
              {article.title}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-[#4b5563] mt-2.5 line-clamp-3 leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </div>

      {/* Footer link */}
      <div className="px-6 pb-6 pt-0">
        <Link
          href={`/blog/${article.slug}`}
          className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-extrabold uppercase tracking-wider text-[var(--color-secondary)] group-hover:text-[var(--color-primary)] transition-colors"
        >
          <span>Read Guide: {article.title.split(":")[0]}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
