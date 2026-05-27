import Image from "next/image";
import styles from "./HeroArtwork.module.css";

export function HeroArtwork() {
  return (
    <div className={styles.artwork} aria-label="Banking dashboard preview">
      <Image
        className={styles.personPhoto}
        src="/assets/hero-person.png"
        alt="Smiling customer using mobile banking"
        width={363}
        height={301}
        sizes="(max-width: 720px) 82vw, 363px"
        priority
        draggable={false}
      />
      <Image
        className={styles.recentActivity}
        src="/assets/recent-activity.png"
        alt="Recent activity card showing a work payment"
        width={397}
        height={183}
        sizes="(max-width: 430px) 210px, (max-width: 720px) 61vw, 254px"
        priority
        draggable={false}
      />
      <Image
        className={styles.balanceCard}
        src="/assets/balance-card.png"
        alt="Mobile banking card showing a total balance of 42,295 dollars"
        width={425}
        height={390}
        sizes="(max-width: 430px) 176px, (max-width: 720px) 49vw, 211px"
        priority
        draggable={false}
      />
    </div>
  );
}
