import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { coursesData } from "@/data/coursesData";
import { CoursePage } from "@/components/CoursePage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return coursesData.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = coursesData.find((c) => c.slug === slug);

  if (!course) {
    return {
      title: "Course Not Found | German With Gaurav",
    };
  }

  const pageTitle = `German ${course.level} Course Online | German With Gaurav`;
  const pageDescription = `Online ${course.level} German course in small batches of 5–7 with Gaurav Raghuvanshi. 100+ live hours & Goethe ${course.level} exam prep. Book a free demo.`;
  const canonicalUrl = `https://germanwithgaurav.com/courses/${course.slug}`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: "https://germanwithgaurav.com/images/official-gwg-banner.jpg",
          width: 1200,
          height: 630,
          alt: course.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: ["https://germanwithgaurav.com/images/official-gwg-banner.jpg"],
    },
  };
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const course = coursesData.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  return <CoursePage course={course} />;
}
