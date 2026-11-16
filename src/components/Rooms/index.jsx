import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { getCategoryUnit } from '@/lib/categories';
import TatamiPlan from '../TatamiPlan';
import './index.css';

/**
 * Categories, drawn as the mats of one 4.5-tatami floor plan, with a
 * plain list for reading and desktop room switching.
 */
export default function Rooms({ stats, activeSlug = '', className = '' }) {
  return (
    <section className={className ? `rooms ${className}` : 'rooms'}>
      <h2 className="rooms-title meta">分类</h2>
      <div className="rooms-body">
        <div className="rooms-plan">
          <TatamiPlan stats={stats} activeSlug={activeSlug} />
        </div>
        <ul className="rooms-list">
          {siteConfig.categories.map((category) => {
            const isActive = activeSlug === category.slug;

            return (
              <li key={category.slug}>
                <Link
                  href={`/category/${category.slug}`}
                  className="rooms-link"
                  data-active={isActive || undefined}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="rooms-label">{category.label}</span>
                  <span className="rooms-count meta">{stats[category.slug]} {getCategoryUnit(category)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
