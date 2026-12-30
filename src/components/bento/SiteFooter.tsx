"use client";

import { useEffect, useRef, useState } from "react";

// Big clipped wordmark over an ambient gradient mesh. Both rise in when the footer scrolls into view.
const SiteFooter = () => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={ref}
      data-visible={visible}
      className="site-footer relative isolate mt-24 h-[clamp(9rem,30vw,24rem)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="footer-banner absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_75%_at_20%_95%,rgba(16,185,129,0.45),transparent_70%),radial-gradient(ellipse_65%_80%_at_52%_100%,rgba(139,92,246,0.5),transparent_72%),radial-gradient(ellipse_55%_70%_at_82%_90%,rgba(244,63,94,0.42),transparent_70%)]"
      />

      <p
        aria-hidden="true"
        className="footer-name absolute inset-x-0 bottom-0 select-none text-center text-[clamp(6rem,26vw,20rem)] font-semibold leading-none tracking-[-0.06em]"
      >
        arpit
      </p>
    </footer>
  );
};

export default SiteFooter;
