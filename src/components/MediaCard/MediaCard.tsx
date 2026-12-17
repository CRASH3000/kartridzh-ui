import type { ComponentProps } from 'react';
import { joinClasses } from '../../shared/joinClasses.js';
import styles from './MediaCard.module.css';

export interface CardImage {
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
}

export interface CardRating {
  score: number;
  outOf: number;
  source: string;
}

export interface MediaCardProps extends Omit<ComponentProps<'article'>, 'title' | 'children'> {
  title: string;
  image?: CardImage;
  eyebrow?: string;
  description?: string;
  metadata?: string;
  href?: string;
  onFollow?: ComponentProps<'a'>['onClick'];
  rank?: number;
  rating?: CardRating;
  layout?: 'vertical' | 'horizontal';
  variant?: 'framed' | 'editorial';
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export function MediaCard({
  title,
  image,
  eyebrow,
  description,
  metadata,
  href,
  onFollow,
  rank,
  rating,
  layout = 'vertical',
  variant = 'framed',
  headingLevel = 3,
  className,
  ...props
}: MediaCardProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <article
      {...props}
      className={joinClasses(styles.card, className)}
      data-layout={layout}
      data-variant={variant}
      data-has-image={image !== undefined || undefined}
    >
      <div className={styles.layout}>
        {image && (
          <div className={styles.media} data-fit={image.fit ?? 'cover'}>
            <img className={styles.image} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
          </div>
        )}
        <div className={styles.body}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <Heading className={styles.title}>
            {rank !== undefined && <span className={styles.rank}>№ {rank}</span>}
            {href ? <a className={styles.link} href={href} onClick={onFollow}>{title}</a> : title}
          </Heading>
          {description && <p className={styles.description}>{description}</p>}
          {(metadata || rating) && (
            <footer className={styles.footer}>
              {metadata && <span>{metadata}</span>}
              {rating && (
                <span className={styles.rating}>
                  <strong>{rating.score}<span>/{rating.outOf}</span></strong>
                  {rating.source}
                </span>
              )}
            </footer>
          )}
        </div>
      </div>
    </article>
  );
}
