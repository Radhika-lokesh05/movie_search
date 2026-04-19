/**
 * SkeletonCard — Animated skeleton placeholder shown while movies load
 */
import styles from './SkeletonCard.module.css';

export default function SkeletonCard({ count = 6 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={styles.card} role="presentation">
          <div className={styles.poster} />
          <div className={styles.info}>
            <div className={`${styles.line} ${styles.title}`} />
            <div className={`${styles.line} ${styles.meta}`} />
          </div>
        </div>
      ))}
    </>
  );
}
