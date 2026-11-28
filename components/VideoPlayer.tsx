"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { track } from "@/lib/track";
import styles from "./Testimonials.module.css";

/**
 * A video that loads nothing until it is played. The poster carries a single
 * play button; after the first press the browser's own controls take over.
 * Starting one video pauses any other on the page.
 */
export function VideoPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    const video = ref.current;
    if (!video) return;
    video.controls = true;
    video.play().catch(() => {
      // Autoplay refused: the controls are visible, so a second press plays it.
    });
    video.focus();
    track("video_play", { video: title, page: window.location.pathname });
  };

  const pauseOthers = () => {
    document.querySelectorAll("video").forEach((v) => {
      if (v !== ref.current) v.pause();
    });
  };

  return (
    <div className={styles.player}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        width={1280}
        height={720}
        aria-label={title}
        onPlay={pauseOthers}
      />
      {started ? null : (
        <button type="button" className={styles.play} onClick={start}>
          <span className={styles.playIcon} aria-hidden="true">
            <Play strokeWidth={1.75} />
          </span>
          <span className="srOnly">Spela upp {title}</span>
        </button>
      )}
    </div>
  );
}
