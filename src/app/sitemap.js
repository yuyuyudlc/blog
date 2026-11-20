import { siteConfig } from '@/config/site';
import { getAllPosts, getArticles, isPhotoPost } from '@/lib/posts';
import { toAbsoluteUrl } from '@/lib/seo';

function toValidDate(dateString) {
  if (!dateString) {
    return undefined;
  }

  const parsed = new Date(dateString);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap() {
  const allPosts = getAllPosts();
  const articles = getArticles(allPosts);
  const latestPostDate = toValidDate(allPosts[0]?.date);
  const latestArticleDate = toValidDate(articles[0]?.date);

  const staticRoutes = [
    {
      url: toAbsoluteUrl('/'),
      lastModified: latestPostDate,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: toAbsoluteUrl('/archive'),
      lastModified: latestArticleDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: toAbsoluteUrl('/about'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  const categoryRoutes = siteConfig.categories.map((category) => {
    const latestInCategory = allPosts.find((post) => post.category === category.label);
    return {
      url: toAbsoluteUrl(`/category/${category.slug}`),
      lastModified: toValidDate(latestInCategory?.date),
      changeFrequency: 'weekly',
      priority: 0.7,
    };
  });

  const postRoutes = allPosts.map((post) => ({
    url: toAbsoluteUrl(`/posts/${post.slug}`),
    lastModified: toValidDate(post.date),
    changeFrequency: 'monthly',
    priority: isPhotoPost(post) ? 0.7 : 0.9,
  }));

  return [...staticRoutes, ...categoryRoutes, ...postRoutes];
}
