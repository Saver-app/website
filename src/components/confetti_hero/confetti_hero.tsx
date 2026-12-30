import type { ReactNode } from "react";

import itemStyles from "@/components/app_items/app_items.module.css";
import styles from "./confetti_hero.module.css";

interface ConfettiHeroProps {
  title: ReactNode;
  subtitle: string;
  action: ReactNode;
  /** The phone behind the cards. It fills the slot, which has its proportions. */
  phone: ReactNode;
  /** One card for each part of Saver, lying over the phone. */
  task: ReactNode;
  bookmark: ReactNode;
  habit: ReactNode;
}

/* Three pieces, each tucked half behind an edge of the phone. */
const CONFETTI = ["yellow_bookmark", "blue_plus", "green_star"] as const;

export function ConfettiHero({
  title,
  subtitle,
  action,
  phone,
  task,
  bookmark,
  habit,
}: ConfettiHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={styles.panel}>
        <div className={styles.content}>
          <h1 id="home-hero-title">{title}</h1>
          <p>{subtitle}</p>
          <div className={styles.action}>{action}</div>
        </div>

        <div className={`${styles.media} ${itemStyles.itemsLight}`}>
          {CONFETTI.map((piece) => (
            <span
              key={piece}
              className={`${styles.piece} ${styles[piece]}`}
              style={{
                backgroundImage: `url("/assets/confetti/${piece}.svg")`,
              }}
              aria-hidden="true"
            />
          ))}
          <div className={styles.phone}>{phone}</div>
          <div className={`${styles.card} ${styles.task}`}>{task}</div>
          <div className={`${styles.card} ${styles.bookmark}`}>{bookmark}</div>
          <div className={`${styles.card} ${styles.habit}`}>{habit}</div>
        </div>
      </div>
    </section>
  );
}
