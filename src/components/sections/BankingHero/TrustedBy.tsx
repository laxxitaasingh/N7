import Image from "next/image";
import type { PartnerLogo } from "@/lib/content";
import styles from "./TrustedBy.module.css";

type TrustedByProps = {
  logos: PartnerLogo[];
};

export function TrustedBy({ logos }: TrustedByProps) {
  return (
    <div className={styles.trustedBlock} aria-label="Trusted by partner brands">
      <p>Trusted By:</p>
      <div className={styles.logoStrip}>
        {logos.map((logo) => (
          <Image
            key={logo.alt}
            className={logo.variant === "compact" ? styles.compactLogo : undefined}
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            sizes="(max-width: 720px) 34vw, 110px"
          />
        ))}
      </div>
    </div>
  );
}
