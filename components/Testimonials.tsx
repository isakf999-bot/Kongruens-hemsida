import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Grain } from "@/components/Atmosphere";
import { FocusText } from "@/components/FocusText";
import { Reveal } from "@/components/Reveal";
import { VideoPlayer } from "@/components/VideoPlayer";
import { testimonials } from "@/lib/content";
import styles from "./Testimonials.module.css";

/** Interviews with participants of Paradigmskiftet, on the home page and the course page. */
export function Testimonials({ courseLink = false, className }: { courseLink?: boolean; className?: string }) {
  return (
    <section className={className ? `${styles.band} ${className}` : styles.band} aria-labelledby="intervjuer-rubrik">
      <Grain className={styles.grain} />
      <div className={styles.inner}>
        <Reveal plain className={styles.head}>
          <h2 id="intervjuer-rubrik">
            <FocusText text="Se vad kursdeltagare säger om kursen Paradigmskiftet" step={45} />
          </h2>
          {courseLink ? (
            <Link href="/paradigmskiftet" className={`link-rule ${styles.more}`}>
              Läs om kursen
              <ArrowUpRight aria-hidden="true" strokeWidth={1.75} />
            </Link>
          ) : null}
        </Reveal>
        <div className={styles.videos}>
          {testimonials.map((t, i) => (
            <Reveal key={t.video} delay={i * 90}>
              <figure className={styles.item}>
                <VideoPlayer src={t.video} poster={t.poster} title={`Intervju med ${t.name}`} />
                <figcaption>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.role}>
                    {t.role} · {t.duration}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
