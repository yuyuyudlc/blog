import Image from 'next/image';
import Link from 'next/link';
import { ArticleBody, RandomPostButton } from '@/components';
import { siteConfig } from '@/config/site';
import { getContentPage } from '@/lib/pages';
import { getAllPosts } from '@/lib/posts';
import './index.css';

export const metadata = {
  title: `关于 | ${siteConfig.name}`,
  description: `关于 ${siteConfig.author} 与 ${siteConfig.name}。`,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: 'profile',
    url: '/about',
    title: `关于 | ${siteConfig.name}`,
    description: `关于 ${siteConfig.author} 与 ${siteConfig.name}。`,
  },
};

export default function About() {
  const { data, contentHtml } = getContentPage('about');
  const slugs = getAllPosts().map((post) => post.slug);
  const { about } = siteConfig;
  const title = data.title || siteConfig.author;
  const subtitle = data.subtitle ?? about.subtitle;

  return (
    <article className="about-view">
      <header className="about-header">
        <div className="about-avatar">
          <Image
            src={siteConfig.authorAvatar}
            alt={title}
            fill
            sizes="(max-width: 640px) 80px, 104px"
            className="about-avatar-image"
            priority
          />
        </div>

        <div className="about-identity">
          <p className="meta">关于</p>
          <h1 className="about-title">{title}</h1>
          {subtitle && <p className="about-subtitle">{subtitle}</p>}
        </div>
      </header>

      {contentHtml && (
        <section className="about-section about-prose" aria-label="自我介绍">
          <ArticleBody html={contentHtml} />
        </section>
      )}

      <section className="about-section" aria-label="链接与导航">
        <h2 className="about-section-title meta">更多</h2>
        <dl className="about-links">
          {about.links.map((item) => (
            <div key={item.href} className="about-link-row">
              <dt className="meta">{item.label}</dt>
              <dd>
                <a href={item.href} target="_blank" rel="noreferrer" className="text-link">
                  {item.text}
                </a>
              </dd>
            </div>
          ))}
          <div className="about-link-row">
            <dt className="meta">全部归档</dt>
            <dd>
              <Link href="/archive" className="text-link">
                按年份浏览文章
              </Link>
            </dd>
          </div>
          <div className="about-link-row">
            <dt className="meta">随便看看</dt>
            <dd>
              <RandomPostButton slugs={slugs} label="随机打开一篇" />
            </dd>
          </div>
        </dl>
      </section>
    </article>
  );
}
