import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const FONT_FAMILY =
  '"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';

export const BRAND_RED = '#c93b3b';
export const BRAND_RED_SOFT = '#fef0f0';
export const BRAND_RED_LINE = '#f6c8c8';
export const INK = '#181c1f';
export const INK_SUB = '#4e5969';
export const MUTED = '#64748b';
export const BLUE = '#2563eb';
export const BLUE_SOFT = '#eff6ff';
export const BLUE_LINE = '#bfdbfe';
export const GREEN = '#16a34a';
export const GREEN_DARK = '#1b6b3e';
export const GREEN_SOFT = '#e8f8ee';
export const GREEN_LINE = '#bce5cb';
export const AMBER = '#d97706';
export const AMBER_SOFT = '#fff7ed';
export const AMBER_LINE = '#fed7aa';

export const BrandLogoMark: React.FC<{ size?: number; done?: boolean }> = ({
  size = 44,
  done = false,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: done
        ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
        : 'linear-gradient(135deg, #d94646 0%, #b42323 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: done
        ? '0 6px 18px rgba(22, 163, 74, 0.28)'
        : '0 6px 18px rgba(201, 59, 59, 0.28)',
      flexShrink: 0,
    }}
  >
    {done ? (
      <svg width={size * 0.52} height={size * 0.52} viewBox="0 0 24 24" fill="none">
        <path
          d="M5 12.5 L10 17.5 L19 7.5"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ) : (
      <svg width={size * 0.52} height={size * 0.52} viewBox="0 0 24 24" fill="none">
        <path
          d="M4 8.5 12 4l8 4.5v8.8L12 22l-8-4.7V8.5ZM4 8.5l8 4.6 8-4.6M12 13.1V22"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )}
  </div>
);

export const AgentStatusBar: React.FC<{
  text: string;
  done?: boolean;
  opacity?: number;
}> = ({ text, done = false, opacity = 1 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 66,
        left: 112,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        opacity,
        zIndex: 40,
      }}
    >
      <BrandLogoMark size={46} done={done} />
      <div
        style={{
          padding: '10px 24px',
          borderRadius: 99,
          background: '#ffffff',
          border: `2px solid ${done ? '#86efac' : '#f3b4b4'}`,
          boxShadow: done
            ? '0 8px 24px rgba(22, 163, 74, 0.12)'
            : '0 8px 24px rgba(201, 59, 59, 0.12)',
          fontSize: 22,
          fontWeight: 600,
          color: INK,
          letterSpacing: '-0.01em',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const HighlightSweep: React.FC<{
  children: React.ReactNode;
  startFrame: number;
  color?: string;
}> = ({ children, startFrame, color = '#fde68a' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 24, stiffness: 110 },
  });
  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 4px' }}>
      <span
        style={{
          position: 'absolute',
          left: 0,
          bottom: 2,
          top: 2,
          width: `${prog * 100}%`,
          background: color,
          borderRadius: 4,
          zIndex: 0,
        }}
      />
      <span style={{ position: 'relative', zIndex: 1, fontWeight: 700 }}>{children}</span>
    </span>
  );
};

export const RuleArcBadge: React.FC<{
  code: string;
  label: string;
  color: string;
  percent: number;
  startFrame: number;
}> = ({ code, label, color, percent, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 20, stiffness: 90 },
  });
  const r = 34;
  const arcLen = Math.PI * r; // semi-circle
  const dashOffset = arcLen * (1 - prog * percent);

  return (
    <div
      style={{
        width: 96,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flexShrink: 0,
      }}
    >
      <svg width="88" height="54" viewBox="0 0 88 54">
        <path
          d="M 10 46 A 34 34 0 0 1 78 46"
          fill="none"
          stroke="#e6e8ec"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 10 46 A 34 34 0 0 1 78 46"
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={arcLen}
          strokeDashoffset={dashOffset}
        />
        <text
          x="44"
          y="42"
          textAnchor="middle"
          fontSize="20"
          fontWeight="800"
          fill={color}
          fontFamily={FONT_FAMILY}
        >
          {code}
        </text>
      </svg>
      <span style={{ fontSize: 13, fontWeight: 600, color: MUTED, marginTop: -2 }}>
        {label}
      </span>
    </div>
  );
};

export const TypewriterText: React.FC<{
  text: string;
  startFrame: number;
  charsPerSecond?: number;
  style?: React.CSSProperties;
}> = ({ text, startFrame, charsPerSecond = 16, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = Math.max(0, frame - startFrame);
  const count = Math.min(text.length, Math.floor((elapsed / fps) * charsPerSecond));
  const done = count >= text.length;
  const caretOpacity = done ? (Math.floor(frame / 18) % 2 === 0 ? 0.85 : 0) : 1;

  return (
    <span style={style}>
      {text.slice(0, count)}
      <span
        style={{
          display: 'inline-block',
          width: 3,
          height: '0.95em',
          background: BRAND_RED,
          marginLeft: 3,
          verticalAlign: '-0.12em',
          borderRadius: 2,
          opacity: frame >= startFrame ? caretOpacity : 0,
        }}
      />
    </span>
  );
};

export const FloatingCursor: React.FC<{
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  moveStart: number;
  clickFrame: number;
}> = ({ fromX, fromY, toX, toY, moveStart, clickFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const visStart = moveStart - 10;
  const visEnd = clickFrame + 32;
  if (frame < visStart || frame > visEnd) return null;

  const moveProg = spring({
    frame: Math.max(0, frame - moveStart),
    fps,
    config: { damping: 22, stiffness: 120 },
  });
  const x = interpolate(moveProg, [0, 1], [fromX, toX]);
  const y = interpolate(moveProg, [0, 1], [fromY, toY]);

  const fadeIn = interpolate(frame, [visStart, visStart + 10], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [visEnd - 12, visEnd], [1, 0], {
    extrapolateLeft: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  const ripple =
    frame >= clickFrame && frame <= clickFrame + 24
      ? interpolate(frame, [clickFrame, clickFrame + 24], [0, 1], { extrapolateRight: 'clamp' })
      : null;
  const press = frame >= clickFrame && frame <= clickFrame + 8 ? 0.85 : 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        opacity,
        pointerEvents: 'none',
        zIndex: 60,
      }}
    >
      {ripple !== null ? (
        <div
          style={{
            position: 'absolute',
            left: -26,
            top: -26,
            width: 52,
            height: 52,
            borderRadius: '50%',
            border: `3px solid ${BRAND_RED}`,
            background: 'rgba(201, 59, 59, 0.14)',
            transform: `scale(${0.35 + ripple * 1.25})`,
            opacity: 1 - ripple,
          }}
        />
      ) : null}
      <svg
        width="34"
        height="34"
        viewBox="0 0 28 28"
        style={{
          transform: `translate(-4px, -3px) scale(${press})`,
          filter: 'drop-shadow(0 4px 8px rgba(15,23,42,0.28))',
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
};
