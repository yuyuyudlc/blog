import Link from 'next/link';
import './index.css';

function LoopLink({ label, target, align = 'start' }) {
  return (
    <li className={`loop-nav-item loop-nav-item-${align}`}>
      <Link href={`/posts/${target.post.slug}`} className="loop-nav-link">
        <span className="loop-nav-label meta">{label}</span>
        <span className="loop-nav-title">{target.post.title}</span>
      </Link>
    </li>
  );
}

export default function LoopNav({ older, newer, isPhoto = false, backHref = '/' }) {
  const unit = isPhoto ? '张' : '篇';
  const prevLabel = older?.wrapped ? `← 回到最新一${unit}` : `← 上一${unit}`;
  const nextLabel = newer?.wrapped ? `回到最早一${unit} →` : `下一${unit} →`;

  return (
    <nav className={isPhoto ? 'loop-nav loop-nav-photo' : 'loop-nav'} aria-label={isPhoto ? '照片导航' : '文章导航'}>
      {older ? (
        <ul>
          <LoopLink label={prevLabel} target={older} align="start" />
          <LoopLink label={nextLabel} target={newer} align="end" />
        </ul>
      ) : (
        <p className="meta">
          {`目前只有这一${unit}。`}
          <Link href={backHref} className="text-link">{isPhoto ? '返回全部照片' : '回到首页'}</Link>
        </p>
      )}
    </nav>
  );
}
