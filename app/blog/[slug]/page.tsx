import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllPosts, getPost } from "@/lib/blog";
import { caseStudies } from "@/app/case-studies/data";

// Only the slugs returned by generateStaticParams exist (static export).
export const dynamicParams = false;

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateStaticParams() {
  return (await getAllPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const result = await getPost(params.slug);
  if (!result) return {};
  const { post } = result;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
      tags: [post.category],
    },
    twitter: {
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const result = await getPost(params.slug);
  if (!result) notFound();
  const { post, Content } = result;
  const caseStudy = post.caseStudy
    ? caseStudies.find((cs) => cs.slug === post.caseStudy)
    : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
      url: "https://www.miansofficial.com",
    },
    publisher: {
      "@type": "Organization",
      name: "MIANS",
      url: "https://www.miansofficial.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.miansofficial.com/logos/logo.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.miansofficial.com/blog/${post.slug}`,
    },
    articleSection: post.category,
  };

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Article Header */}
      <section className='pt-28 md:pt-36 pb-8 md:pb-12 px-6 relative overflow-hidden grid-bg'>
        <div className='max-w-3xl mx-auto relative'>
          <Link
            href='/blog'
            className='inline-flex items-center gap-2 font-hind text-sm mb-8 hover:gap-3 transition-all'
            style={{ color: "var(--text-secondary)" }}
          >
            <svg
              className='w-4 h-4'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M7 16l-4-4m0 0l4-4m-4 4h18'
              />
            </svg>
            Back to Blog
          </Link>

          <div className='flex items-center gap-3 mb-4'>
            <span
              className='font-hind text-xs tracking-widest uppercase px-2 py-1 border'
              style={{
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              {post.category}
            </span>
            <span
              className='font-hind text-xs'
              style={{ color: "var(--text-muted)" }}
            >
              {post.readTime}
            </span>
          </div>

          <h1
            className='font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4'
            style={{ color: "var(--text-primary)" }}
          >
            {post.title}
          </h1>

          <div className='flex items-center gap-4'>
            <span
              className='font-hind text-sm'
              style={{ color: "var(--text-secondary)" }}
            >
              {post.author}
            </span>
            <span style={{ color: "var(--text-muted)" }}>·</span>
            <time
              className='font-hind text-sm'
              style={{ color: "var(--text-muted)" }}
              dateTime={post.date}
            >
              {formatDate(post.date)}
            </time>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className='py-12 px-6'>
        <div className='max-w-3xl mx-auto'>
          <div>
            <Content />
          </div>

          {caseStudy && (
            <Link
              href={`/case-studies/${caseStudy.slug}`}
              className='group mt-12 block border p-6 transition-colors hover:border-[var(--border-hover)]'
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-card)",
              }}
            >
              <span
                className='font-hind text-xs tracking-widest uppercase'
                style={{ color: "var(--text-muted)" }}
              >
                Related case study · {caseStudy.category}
              </span>
              <p
                className='font-poppins font-semibold text-lg mt-2 mb-2'
                style={{ color: "var(--text-primary)" }}
              >
                {caseStudy.title}
              </p>
              <p
                className='font-hind text-sm leading-relaxed mb-3'
                style={{ color: "var(--text-secondary)" }}
              >
                {caseStudy.tagline}
              </p>
              <span
                className='font-hind text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all'
                style={{ color: "var(--text-primary)" }}
              >
                Read the case study →
              </span>
            </Link>
          )}

          {/* Share / CTA */}
          <div
            className='mt-16 pt-8 border-t'
            style={{ borderColor: "var(--border)" }}
          >
            <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6'>
              <div>
                <p
                  className='font-poppins font-semibold text-lg mb-1'
                  style={{ color: "var(--text-primary)" }}
                >
                  Planning something similar?
                </p>
                <p
                  className='font-hind text-sm'
                  style={{ color: "var(--text-secondary)" }}
                >
                  Tell us about your project. We reply within 24 hours.
                </p>
              </div>
              <Link
                href='/contact'
                className='btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold'
              >
                Start a Project
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M17 8l4 4m0 0l-4 4m4-4H3'
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
