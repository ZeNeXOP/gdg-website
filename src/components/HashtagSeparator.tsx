import { useEffect, useRef } from "react";
import "./HashtagSeparator.css";

interface HashtagSeparatorProps {
  tags: string[];
}

export default function HashtagSeparator({ tags }: HashtagSeparatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scroll = () => {
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft += 1;
      }
    };

    const interval = setInterval(scroll, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hashtag-separator-container">
      <div className="hashtag-separator" ref={containerRef}>
        {[...tags, ...tags].map((tag, index) => (
          <span key={index} className="hashtag-tag">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}

