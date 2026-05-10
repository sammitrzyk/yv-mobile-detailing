"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  service?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Before",
  afterLabel = "After",
  service,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(40);
  const [isDragging, setIsDragging] = useState(false);
  const [hinted, setHinted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  }, []);

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      setIsDragging(true);
      setHinted(true);
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      setIsDragging(true);
      setHinted(true);
      updatePosition(e.touches[0].clientX);
    },
    [updatePosition]
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (isDragging) updatePosition(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (isDragging) updatePosition(e.touches[0].clientX);
    };
    const onEnd = () => setIsDragging(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onEnd);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onEnd);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onEnd);
    };
  }, [isDragging, updatePosition]);

  return (
    <div
      ref={containerRef}
      className={`ba-container${isDragging ? " ba-container--dragging" : ""}`}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      {/* After (right side — full width, sits behind) */}
      <div className="ba-layer">
        <Image
          src={afterSrc}
          alt={`${service ?? ""} ${afterLabel}`}
          fill
          className="ba-img object-cover"
          sizes="(max-width:768px) 100vw, 70vw"
          priority
        />
      </div>

      {/* Before (left side — clipped) */}
      <div
        className="ba-layer ba-layer--before"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={`${service ?? ""} ${beforeLabel}`}
          fill
          className="ba-img object-cover"
          sizes="(max-width:768px) 100vw, 70vw"
          priority
        />
      </div>

      {/* Labels */}
      <span className="ba-label ba-label--before">{beforeLabel}</span>
      <span className="ba-label ba-label--after">{afterLabel}</span>

      {/* Divider line + handle */}
      <div className="ba-divider" style={{ left: `${position}%` }}>
        <div className={`ba-handle${isDragging ? " ba-handle--active" : ""}`}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <path
              d="M7 4L2 11L7 18M15 4L20 11L15 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Drag hint overlay — fades once user interacts */}
      {!hinted && (
        <div className="ba-hint">
          <span className="ba-hint-text">Drag to compare</span>
        </div>
      )}
    </div>
  );
}
