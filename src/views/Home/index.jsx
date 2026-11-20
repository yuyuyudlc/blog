import { Pagination, PostList, Rooms } from '@/components';
import { siteConfig } from '@/config/site';
import { paginatePosts } from '@/lib/post-pagination.mjs';
import { getAllPosts, getArticles, getCategoryStats } from '@/lib/posts';
import { Intro } from './components';
import './index.css';

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: '/',
  },
};

export default async function Home({ searchParams }) {
  const query = await searchParams;
  const allPosts = getAllPosts();
  const page = paginatePosts(getArticles(allPosts), query.page);
  const isFirstPage = page.currentPage === 1;

  return (
    <div className={isFirstPage ? 'home-view home-view-first' : 'home-view home-view-paged'}>
      {isFirstPage && <Intro />}
      {isFirstPage && <Rooms stats={getCategoryStats(allPosts)} className="home-view-rooms" />}
      <div className="home-view-posts">
        <PostList
          title={isFirstPage ? '最近文章' : `文章 · 第 ${page.currentPage} 页`}
          posts={page.posts}
          action={isFirstPage ? { href: '/archive', label: '全部归档 →' } : null}
          emptyText="还没有文章。"
        />
        <Pagination currentPage={page.currentPage} totalPages={page.totalPages} basePath="/" />
      </div>
    </div>
  );
}
