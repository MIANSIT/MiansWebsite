import type { MDXComponents } from "mdx/types";
import Link from "next/link";

// Required by @next/mdx in the App Router. Maps Markdown elements in
// content/blog/*.mdx to the site's typography and theme variables.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => (
      <h2
        className='font-poppins font-semibold text-2xl sm:text-3xl leading-tight mt-12 mb-4'
        style={{ color: "var(--text-primary)" }}
        {...props}
      />
    ),
    h3: (props) => (
      <h3
        className='font-poppins font-semibold text-xl leading-snug mt-8 mb-3'
        style={{ color: "var(--text-primary)" }}
        {...props}
      />
    ),
    p: (props) => (
      <p
        className='font-hind text-base leading-relaxed mb-6'
        style={{ color: "var(--text-secondary)" }}
        {...props}
      />
    ),
    ul: (props) => (
      <ul
        className='font-hind text-base leading-relaxed mb-6 pl-6 list-disc space-y-2'
        style={{ color: "var(--text-secondary)" }}
        {...props}
      />
    ),
    ol: (props) => (
      <ol
        className='font-hind text-base leading-relaxed mb-6 pl-6 list-decimal space-y-2'
        style={{ color: "var(--text-secondary)" }}
        {...props}
      />
    ),
    strong: (props) => (
      <strong style={{ color: "var(--text-primary)" }} {...props} />
    ),
    blockquote: (props) => (
      <blockquote
        className='border-l-2 pl-5 my-8 font-hind text-lg italic'
        style={{
          borderColor: "var(--text-primary)",
          color: "var(--text-primary)",
        }}
        {...props}
      />
    ),
    code: (props) => (
      <code
        className='font-mono text-[0.9em] px-1.5 py-0.5 border'
        style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
        {...props}
      />
    ),
    pre: (props) => (
      <pre
        className='font-mono text-sm leading-relaxed border p-5 my-8 overflow-x-auto [&>code]:border-0 [&>code]:p-0 [&>code]:bg-transparent'
        style={{
          borderColor: "var(--border)",
          background: "var(--bg-card)",
          color: "var(--text-primary)",
        }}
        {...props}
      />
    ),
    hr: () => (
      <hr className='my-12 border-t' style={{ borderColor: "var(--border)" }} />
    ),
    a: ({ href = "", ...props }) => {
      const className = "underline underline-offset-4";
      const style = { color: "var(--text-primary)" };
      return href.startsWith("/") ? (
        <Link href={href} className={className} style={style} {...props} />
      ) : (
        <a
          href={href}
          target='_blank'
          rel='noopener noreferrer'
          className={className}
          style={style}
          {...props}
        />
      );
    },
    ...components,
  };
}
