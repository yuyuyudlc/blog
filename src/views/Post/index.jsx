import { notFound } from 'next/navigation';
import { ArticleBody, LoopNav } from '@/components';
import { siteConfig } from '@/config/site';
import { getGiscusConfig } from '@/lib/giscus-config.mjs';
import { isPhotoCategory } from '@/lib/categories';
import { estimateReadingTime, renderMarkdown } from '@/lib/markdown';
import {
  getAllPosts,
  getArticles,
  getCategoryByLabel,
  getLoopPosts,
  getPostBySlug,
} from '@/lib/posts';
import { serializeJsonLd, toAbsoluteUrl } from '@/lib/seo';
import Photo from '@/views/Photo';
import {
  ArticleHeader,
  CodeCopy,
  Comments,
  ImagePreview,
  Toc,
} from './components';
import './index.css';

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = getPostBySlug(slug);

  if (!entry) {
    return {
      title: siteConfig.title,
    };
  }

  const { post } = entry;
  const category = getCategoryByLabel(post.category);
  const isPhoto = isPhotoCategory(category);
  const title = `${post.title} | ${siteConfig.name}`;
  const description = post.summary || siteConfig.description;
  const canonical = `/posts/${post.slug}`;
  const coverImage = post.coverImage || siteConfig.authorAvatar;
  const coverAlt = post.coverAlt || post.title;
  const tags = Array.isArray(post.tags) ? post.tags : [];

  return {
    title,
    description,
    keywords: tags.length > 0 ? tags : undefined,
    alternates: {
      canonical,
    },
    openGraph: {
      type: isPhoto ? 'website' : 'article',
      locale: 'zh_CN',
      url: canonical,
      siteName: siteConfig.name,
      title: post.title,
      description,
      ...(isPhoto
        ? {}
        : {
            publishedTime: post.date,
            authors: [siteConfig.author],
            tags,
          }),
      images: [
        {
          url: coverImage,
          alt: coverAlt,
        },
      ],
    },
    twitter: {
      card: post.coverImage ? 'summary_large_image' : 'summary',
      title: post.title,
      description,
      images: [coverImage],
    },
  };
}

function buildPostJsonLd(post, isPhoto) {
  const url = toAbsoluteUrl(`/posts/${post.slug}`);
  const tags = Array.isArray(post.tags) ? post.tags : [];
  const image = post.coverImage ? toAbsoluteUrl(post.coverImage) : undefined;

  if (isPhoto) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Photograph',
      name: post.title,
      description: post.summary || post.title,
      dateCreated: post.date,
      url,
      ...(image ? { contentUrl: image, image } : {}),
      ...(post.location ? { contentLocation: { '@type': 'Place', name: post.location } } : {}),
      creator: {
        '@type': 'Person',
        name: siteConfig.author,
        url: toAbsoluteUrl('/about'),
      },
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary || siteConfig.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'zh-CN',
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    ...(image ? { image } : {}),
    ...(tags.length > 0 ? { keywords: tags.join(', ') } : {}),
    articleSection: post.category,
    author: {
      '@type': 'Person',
      name: siteConfig.author,
      url: toAbsoluteUrl('/about'),
    },
    publisher: {
      '@type': 'Person',
      name: siteConfig.author,
      url: siteConfig.url,
    },
  };
}

export default async function Post({ params }) {
  const { slug } = await params;
  const entry = getPostBySlug(slug);

  if (!entry) {
    notFound();
  }

  const { post, content } = entry;
  const category = getCategoryByLabel(post.category);
  const { contentHtml, headings } = renderMarkdown(content);
  const isPhoto = isPhotoCategory(category);
  const jsonLd = buildPostJsonLd(post, isPhoto);

  if (isPhoto) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
        <Photo post={post} category={category} contentHtml={contentHtml} />
      </>
    );
  }

  const { older, newer } = getLoopPosts(slug, getArticles());
  const hasToc = headings.length > 0;

  return (
    <article className={hasToc ? 'post-view post-view-with-toc' : 'post-view'}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleHeader post={post} category={category} readingTime={estimateReadingTime(content)} />

      <div className="post-view-layout">
        <div className="post-view-main">
          <ArticleBody html={contentHtml} />

          {post.tags.length > 0 && (
            <p className="post-view-tags meta">
              {post.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </p>
          )}
        </div>

        <Toc headings={headings} />
      </div>

      <LoopNav older={older} newer={newer} />
      <Comments config={getGiscusConfig()} />

      <CodeCopy />
      <ImagePreview />
    </article>
  );
}
