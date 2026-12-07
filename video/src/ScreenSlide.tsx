import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface StateFrame {
  image: string;
  atFrame: number;
}

export interface CameraKeyframe {
  frame: number;
  scale: number;
  /** Focus point in normalized 0..1 coordinates of the 1440x900 screen */
  originX: number;
  originY: number;
}

export interface CursorAction {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  moveStartFrame: number;
  clickFrame: number;
  sfx?: 'click' | 'pop' | 'success' | 'alert';
}

export interface HighlightBox {
  /** Normalized 0..1 box on the 1440x900 screen */
  x: number;
  y: number;
  w: number;
  h: number;
  startFrame: number;
  endFrame: number;
  color: string;
  label?: string;
}

export interface ScreenSlideProps {
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  captionPosition?: 'bottom-left' | 'bottom-right' | 'top-left';
  frames: StateFrame[];
  camera: CameraKeyframe[];
  cursors?: CursorAction[];
  highlights?: HighlightBox[];
  extraSfx?: Array<{ frame: number; name: 'click' | 'pop' | 'success' | 'alert' | 'whoosh'; volume?: number }>;
}

const FONT_FAMILY =
  '"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';

const STAGE_W = 1664;
const STAGE_H = 1040; // Exact 16:10 aspect matching 1440x900

export const ScreenSlide: React.FC<ScreenSlideProps> = ({
  badge,
  badgeColor,
  title,
  subtitle,
  captionPosition = 'bottom-left',
  frames,
  camera,
  cursors = [],
  highlights = [],
  extraSfx = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pick active state screenshot
  let activeImage = frames[0].image;
  for (const st of frames) {
    if (frame >= st.atFrame) {
      activeImage = st.image;
    }
  }

  // Smooth camera interpolation across keyframes
  const camFrames = camera.map((k) => k.frame);
  const scale =
    camera.length > 1
      ? interpolate(frame, camFrames, camera.map((k) => k.scale), {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : camera[0]?.scale ?? 1;
  const originX =
    camera.length > 1
      ? interpolate(frame, camFrames, camera.map((k) => k.originX), {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : camera[0]?.originX ?? 0.5;
  const originY =
    camera.length > 1
      ? interpolate(frame, camFrames, camera.map((k) => k.originY), {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : camera[0]?.originY ?? 0.5;

  // Caption entrance
  const captionSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 18, stiffness: 140 },
  });
  const captionTranslateY = interpolate(captionSpring, [0, 1], [18, 0]);

  const captionStyle: React.CSSProperties =
    captionPosition === 'bottom-right'
      ? { right: 44, bottom: 34 }
      : captionPosition === 'top-left'
      ? { left: 44, top: 34 }
      : { left: 44, bottom: 34 };

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #f4f6f9 0%, #e9edf3 100%)',
        fontFamily: FONT_FAMILY,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Audio cues for cursor clicks */}
      {cursors.map((c, idx) =>
        c.sfx ? (
          <Sequence key={`csfx-${idx}`} from={c.clickFrame} durationInFrames={35}>
            <Audio src={staticFile(`sfx/${c.sfx}.wav`)} volume={0.72} />
          </Sequence>
        ) : null
      )}

      {/* Extra audio cues */}
      {extraSfx.map((s, idx) => (
        <Sequence key={`esfx-${idx}`} from={s.frame} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${s.name}.wav`)} volume={s.volume ?? 0.65} />
        </Sequence>
      ))}

      {/* Desktop App Window */}
      <div
        style={{
          width: STAGE_W,
          height: STAGE_H,
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 24px 64px rgba(15, 23, 42, 0.16), 0 0 0 1px rgba(15, 23, 42, 0.08)',
          background: '#ffffff',
          position: 'relative',
        }}
      >
        {/* Zoomable screen canvas */}
        <div
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            transform: `scale(${scale})`,
            transformOrigin: `${originX * 100}% ${originY * 100}%`,
          }}
        >
          <Img
            src={staticFile(`screens/${activeImage}`)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />

          {/* Highlight callout boxes in screen coordinate space */}
          {highlights.map((box, idx) => {
            if (frame < box.startFrame || frame > box.endFrame) return null;
            const fadeIn = interpolate(frame, [box.startFrame, box.startFrame + 8], [0, 1], {
              extrapolateRight: 'clamp',
            });
            const fadeOut = interpolate(frame, [box.endFrame - 8, box.endFrame], [1, 0], {
              extrapolateLeft: 'clamp',
            });
            const opacity = Math.min(fadeIn, fadeOut);
            return (
              <div
                key={`hl-${idx}`}
                style={{
                  position: 'absolute',
                  left: `${box.x * 100}%`,
                  top: `${box.y * 100}%`,
                  width: `${box.w * 100}%`,
                  height: `${box.h * 100}%`,
                  border: `3px solid ${box.color}`,
                  borderRadius: 10,
                  boxShadow: `0 0 0 4px ${box.color}28, 0 8px 24px rgba(0,0,0,0.12)`,
                  opacity,
                  pointerEvents: 'none',
                }}
              >
                {box.label ? (
                  <div
                    style={{
                      position: 'absolute',
                      top: -32,
                      left: 0,
                      background: box.color,
                      color: '#ffffff',
                      fontSize: 14,
                      fontWeight: 700,
                      padding: '4px 11px',
                      borderRadius: 6,
                      whiteSpace: 'nowrap',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.16)',
                    }}
                  >
                    {box.label}
                  </div>
                ) : null}
              </div>
            );
          })}

          {/* Animated macOS-like crisp cursor + click ripple */}
          {cursors.map((c, idx) => {
            const visibleStart = c.moveStartFrame - 4;
            const visibleEnd = c.clickFrame + 22;
            if (frame < visibleStart || frame > visibleEnd) return null;

            const moveProg = spring({
              frame: Math.max(0, frame - c.moveStartFrame),
              fps,
              config: { damping: 18, stiffness: 120 },
              durationInFrames: Math.max(10, c.clickFrame - c.moveStartFrame),
            });
            const cx = interpolate(moveProg, [0, 1], [c.fromX, c.toX]);
            const cy = interpolate(moveProg, [0, 1], [c.fromY, c.toY]);

            const fadeIn = interpolate(frame, [visibleStart, visibleStart + 6], [0, 1], {
              extrapolateRight: 'clamp',
            });
            const fadeOut = interpolate(frame, [visibleEnd - 8, visibleEnd], [1, 0], {
              extrapolateLeft: 'clamp',
            });
            const opacity = Math.min(fadeIn, fadeOut);

            const isClicking = frame >= c.clickFrame && frame <= c.clickFrame + 14;
            const rippleProg = isClicking
              ? interpolate(frame, [c.clickFrame, c.clickFrame + 14], [0, 1], {
                  extrapolateRight: 'clamp',
                })
              : 0;
            const clickPress =
              frame >= c.clickFrame && frame <= c.clickFrame + 5 ? 0.86 : 1;

            return (
              <div
                key={`cur-${idx}`}
                style={{
                  position: 'absolute',
                  left: `${cx * 100}%`,
                  top: `${cy * 100}%`,
                  opacity,
                  pointerEvents: 'none',
                  zIndex: 20,
                }}
              >
                {isClicking ? (
                  <div
                    style={{
                      position: 'absolute',
                      left: -24,
                      top: -24,
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      border: '3px solid #c93b3b',
                      background: 'rgba(201, 59, 59, 0.16)',
                      transform: `scale(${0.4 + rippleProg * 1.15})`,
                      opacity: 1 - rippleProg,
                    }}
                  />
                ) : null}
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 28 28"
                  style={{
                    transform: `translate(-4px, -3px) scale(${clickPress})`,
                    filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.32))',
                  }}
                >
                  <path
                    d="M5 3 L23 13.5 L15 15.6 L11.5 23.5 Z"
                    fill="#181c1f"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Glass Caption Capsule (auto-positioned away from focus) */}
      <div
        style={{
          position: 'absolute',
          ...captionStyle,
          maxWidth: 680,
          padding: '16px 22px',
          borderRadius: 14,
          background: 'rgba(24, 28, 31, 0.88)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 14px 36px rgba(15, 23, 42, 0.28)',
          backdropFilter: 'blur(12px)',
          opacity: captionSpring,
          transform: `translateY(${captionTranslateY}px)`,
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          zIndex: 30,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              background: badgeColor,
              color: '#ffffff',
              fontSize: 13,
              fontWeight: 700,
              padding: '3px 10px',
              borderRadius: 99,
              letterSpacing: '0.02em',
            }}
          >
            {badge}
          </span>
          <span style={{ fontSize: 21, fontWeight: 700, letterSpacing: '-0.01em' }}>
            {title}
          </span>
        </div>
        <div style={{ fontSize: 15, color: '#d6dde5', lineHeight: 1.45 }}>
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};
