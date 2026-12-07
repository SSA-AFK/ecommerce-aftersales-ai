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
import {
  AMBER,
  AMBER_LINE,
  AMBER_SOFT,
  AgentStatusBar,
  BLUE,
  BLUE_LINE,
  BLUE_SOFT,
  BRAND_RED,
  BRAND_RED_LINE,
  BRAND_RED_SOFT,
  BrandLogoMark,
  FONT_FAMILY,
  FloatingCursor,
  GREEN,
  GREEN_DARK,
  GREEN_LINE,
  GREEN_SOFT,
  HighlightSweep,
  INK,
  INK_SUB,
  MUTED,
  RuleArcBadge,
  TypewriterText,
} from './MotionPrimitives';

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// Timeline at 60fps (total 38.0s = 2280 frames)
const S1_START = 0;
const S1_DUR = 195; // 0.0 - 3.25s: Brand intro
const S2_START = 185;
const S2_DUR = 265; // 3.08 - 7.5s: Buyer request typewriter
const S3_START = 440;
const S3_DUR = 420; // 7.33 - 14.33s: Dual-pane evidence scan
const S4_START = 850;
const S4_DUR = 450; // 14.17 - 21.67s: R1/R2/R3 triage cards
const S5_START = 1290;
const S5_DUR = 360; // 21.5 - 27.5s: Human confirmation & registration
const S6_START = 1640;
const S6_DUR = 340; // 27.33 - 33.0s: Product center & SKU switch
const S7_START = 1970;
const S7_DUR = 310; // 32.83 - 38.0s: Fanned outcome cards

export const TOTAL_DURATION_FRAMES = S7_START + S7_DUR; // 2280 frames

const SceneEnvelope: React.FC<{
  duration: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  children: React.ReactNode;
}> = ({ duration, fadeInFrames = 18, fadeOutFrames = 18, children }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exit = interpolate(frame, [duration - fadeOutFrames, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ty = interpolate(frame, [0, fadeInFrames], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }) - interpolate(frame, [duration - fadeOutFrames, duration], [0, 16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enter, exit),
        transform: `translateY(${ty}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/* ================= SCENE 1: MINIMAL BRAND INTRO ================= */
const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sBrand = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 20, stiffness: 130 } });
  const sLine1 = spring({ frame: Math.max(0, frame - 36), fps, config: { damping: 20, stiffness: 120 } });
  const sLine2 = spring({ frame: Math.max(0, frame - 62), fps, config: { damping: 18, stiffness: 130 } });

  return (
    <SceneEnvelope duration={S1_DUR} fadeInFrames={14} fadeOutFrames={20}>
      <Sequence from={10} durationInFrames={45}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.45} />
      </Sequence>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 34,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: sBrand,
              transform: `scale(${interpolate(sBrand, [0, 1], [0.92, 1])})`,
            }}
          >
            <BrandLogoMark size={56} />
            <span style={{ fontSize: 44, fontWeight: 800, color: INK, letterSpacing: '-0.02em' }}>
              售后 AI 工作台
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 18,
              fontSize: 54,
              fontWeight: 500,
              color: INK,
              letterSpacing: '-0.02em',
            }}
          >
            <span
              style={{
                opacity: sLine1,
                transform: `translateY(${interpolate(sLine1, [0, 1], [22, 0])}px)`,
              }}
            >
              让多渠道破损售后
            </span>
            <span
              style={{
                fontWeight: 800,
                color: BRAND_RED,
                opacity: sLine2,
                transform: `translateY(${interpolate(sLine2, [0, 1], [22, 0])}px)`,
              }}
            >
              证据可追溯、人工来定稿
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </SceneEnvelope>
  );
};

/* ================= SCENE 2: BUYER REQUEST CARD ================= */
const Scene2Request: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 22, stiffness: 120 } });
  const photoIn = spring({ frame: Math.max(0, frame - 115), fps, config: { damping: 18, stiffness: 130 } });
  const sendPressed = frame >= 205 && frame <= 220;

  return (
    <SceneEnvelope duration={S2_DUR} fadeInFrames={18} fadeOutFrames={20}>
      <Sequence from={118} durationInFrames={35}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.5} />
      </Sequence>
      <Sequence from={205} durationInFrames={35}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.65} />
      </Sequence>

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
        }}
      >
        <div
          style={{
            width: 1120,
            padding: '44px 48px 40px',
            borderRadius: 28,
            background: '#ffffff',
            border: '2px solid rgba(201, 59, 59, 0.24)',
            boxShadow:
              '0 24px 70px rgba(201, 59, 59, 0.11), 0 6px 24px rgba(15, 23, 42, 0.05)',
            transform: `scale(${interpolate(cardIn, [0, 1], [0.94, 1])})`,
            opacity: cardIn,
            position: 'relative',
          }}
        >
          {/* Channel pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <Img
              src={staticFile('demo-assets/brands/taobao.png')}
              style={{ width: 28, height: 28, borderRadius: 6 }}
            />
            <span style={{ fontSize: 19, fontWeight: 700, color: INK }}>淘宝店铺 · 林女士</span>
            <span
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: BRAND_RED,
                background: BRAND_RED_SOFT,
                padding: '4px 12px',
                borderRadius: 99,
              }}
            >
              申请破损退款 · ¥69.00
            </span>
          </div>

          {/* Typewriter text */}
          <div style={{ fontSize: 34, color: INK, lineHeight: 1.5, minHeight: 102, fontWeight: 500 }}>
            <TypewriterText
              text="今天收到砂釉陶瓷马克杯，拆箱发现杯柄已经断了，照片发您了，想申请退款。"
              startFrame={22}
              charsPerSecond={19}
            />
          </div>

          {/* Attached photo + Send button row */}
          <div
            style={{
              marginTop: 26,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '10px 16px 10px 10px',
                borderRadius: 16,
                background: '#f8fafc',
                border: '1.5px solid #e2e8f0',
                opacity: photoIn,
                transform: `translateY(${interpolate(photoIn, [0, 1], [16, 0])}px)`,
              }}
            >
              <Img
                src={staticFile('demo-assets/damage-evidence.png')}
                style={{ width: 88, height: 66, borderRadius: 10, objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: INK }}>商品破损实拍.png</div>
                <div style={{ fontSize: 14, color: MUTED, marginTop: 2 }}>订单 DD-1203-4816 · 刚上传</div>
              </div>
            </div>

            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: BRAND_RED,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 24px rgba(201, 59, 59, 0.34)',
                transform: `scale(${sendPressed ? 0.88 : 1})`,
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 19V5m-6 6 6-6 6 6"
                  stroke="#ffffff"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <FloatingCursor
          fromX={1120}
          fromY={790}
          toX={1435}
          toY={655}
          moveStart={165}
          clickFrame={205}
        />
      </AbsoluteFill>
    </SceneEnvelope>
  );
};

/* ================= SCENE 3: DUAL-PANE EVIDENCE SCAN ================= */
const Scene3EvidenceScan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftCard = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 22, stiffness: 120 } });
  const c1 = spring({ frame: Math.max(0, frame - 65), fps, config: { damping: 20, stiffness: 125 } });
  const c2 = spring({ frame: Math.max(0, frame - 145), fps, config: { damping: 20, stiffness: 125 } });
  const c3 = spring({ frame: Math.max(0, frame - 235), fps, config: { damping: 20, stiffness: 125 } });

  return (
    <SceneEnvelope duration={S3_DUR} fadeInFrames={18} fadeOutFrames={20}>
      <Sequence from={65} durationInFrames={35}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.48} />
      </Sequence>
      <Sequence from={145} durationInFrames={35}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.48} />
      </Sequence>
      <Sequence from={235} durationInFrames={45}>
        <Audio src={staticFile('sfx/success.wav')} volume={0.55} />
      </Sequence>

      <AbsoluteFill
        style={{
          padding: '158px 112px 72px',
          display: 'grid',
          gridTemplateColumns: '0.95fr 1.05fr',
          gap: 56,
          alignItems: 'start',
          fontFamily: FONT_FAMILY,
        }}
      >
        {/* Left: Raw Evidence Document Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 24,
            padding: 34,
            border: '1.5px solid #e6e8ec',
            boxShadow: '0 18px 50px rgba(15, 23, 42, 0.08)',
            opacity: leftCard,
            transform: `translateY(${interpolate(leftCard, [0, 1], [28, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Img
                src={staticFile('demo-assets/brands/taobao.png')}
                style={{ width: 26, height: 26, borderRadius: 6 }}
              />
              <span style={{ fontSize: 20, fontWeight: 700, color: INK }}>工单 SH-1205-018 · 林女士</span>
            </div>
            <span style={{ fontSize: 15, color: MUTED }}>12-05 10:24</span>
          </div>

          <div
            style={{
              padding: '18px 20px',
              borderRadius: 16,
              background: '#f8fafc',
              border: '1px solid #e6e8ec',
              fontSize: 20,
              lineHeight: 1.7,
              color: INK,
            }}
          >
            「今天收到砂釉陶瓷马克杯，拆箱发现
            <HighlightSweep startFrame={42} color="#fecaca">
              杯柄已经断了
            </HighlightSweep>
            ，订单号{' '}
            <HighlightSweep startFrame={95} color="#dbeafe">
              DD-1203-4816
            </HighlightSweep>
            ，想申请退款。」
          </div>

          <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', border: '1.5px solid #e2e8f0' }}>
            <Img
              src={staticFile('demo-assets/damage-evidence.png')}
              style={{ width: '100%', height: 390, objectFit: 'cover', display: 'block' }}
            />
            {frame >= 220 ? (
              <div
                style={{
                  position: 'absolute',
                  right: 18,
                  bottom: 18,
                  padding: '8px 16px',
                  borderRadius: 99,
                  background: 'rgba(22, 163, 74, 0.92)',
                  color: '#ffffff',
                  fontSize: 16,
                  fontWeight: 700,
                  boxShadow: '0 6px 18px rgba(0,0,0,0.2)',
                }}
              >
                ✓ 识别到商品本体杯柄断裂
              </div>
            ) : null}
          </div>
        </div>

        {/* Right: Structured Verification Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: BRAND_RED }}>✦ 多源证据结构化核验</span>
            <span style={{ fontSize: 16, color: MUTED }}>砂釉陶瓷马克杯 · 米白色</span>
          </div>

          {/* Card 1: Order */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 20,
              padding: '24px 28px',
              border: '1.5px solid #e6e8ec',
              boxShadow: '0 12px 34px rgba(15, 23, 42, 0.06)',
              opacity: c1,
              transform: `translateY(${interpolate(c1, [0, 1], [26, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: BLUE }}>订单核验</span>
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: GREEN,
                  color: '#fff',
                  fontSize: 13,
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ✓
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', rowGap: 10, fontSize: 18 }}>
              <span style={{ color: MUTED }}>订单实付</span>
              <strong style={{ color: INK }}>支付宝 · 实付 ¥69.00 × 1（含运费险）</strong>
              <span style={{ color: MUTED }}>收件信息</span>
              <strong style={{ color: INK }}>林*静 138****4912 · 上海市静安区</strong>
            </div>
          </div>

          {/* Card 2: Logistics */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 20,
              padding: '24px 28px',
              border: '1.5px solid #e6e8ec',
              boxShadow: '0 12px 34px rgba(15, 23, 42, 0.06)',
              opacity: c2,
              transform: `translateY(${interpolate(c2, [0, 1], [26, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: GREEN_DARK }}>顺丰物流轨迹</span>
              <span
                style={{
                  padding: '2px 10px',
                  borderRadius: 99,
                  background: GREEN_SOFT,
                  color: GREEN_DARK,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                本人已签收 · signed
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 17 }}>
              <div style={{ color: INK, fontWeight: 600 }}>● 12-05 09:18 · 快件已签收（顺丰 SF1498203847162）</div>
              <div style={{ color: INK_SUB }}>○ 12-05 07:45 · 上海市静安区营业点派送中</div>
              <div style={{ color: MUTED }}>○ 12-04 08:30 · 义乌陶瓷云仓打包出库，顺丰揽收</div>
            </div>
          </div>

          {/* Card 3: Verdict */}
          <div
            style={{
              background: GREEN_SOFT,
              borderRadius: 20,
              padding: '22px 28px',
              border: `2px solid ${GREEN_LINE}`,
              boxShadow: '0 12px 32px rgba(22, 163, 74, 0.12)',
              opacity: c3,
              transform: `translateY(${interpolate(c3, [0, 1], [26, 0])}px)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 21, fontWeight: 800, color: GREEN_DARK }}>命中规则 R1 · 建议提交退款</div>
              <div style={{ fontSize: 16, color: '#166534', marginTop: 4 }}>
                双证据齐全（已签收 + 商品本体清晰破损），等待客服二次确认
              </div>
            </div>
            <span style={{ fontSize: 28, fontWeight: 800, color: GREEN_DARK }}>¥69.00</span>
          </div>
        </div>
      </AbsoluteFill>
    </SceneEnvelope>
  );
};

/* ================= SCENE 4: R1 / R2 / R3 TRIAGE CARDS ================= */
const Scene4Triage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillsIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 22, stiffness: 130 } });
  const r1 = spring({ frame: Math.max(0, frame - 32), fps, config: { damping: 20, stiffness: 120 } });
  const r2 = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 20, stiffness: 120 } });
  const r3 = spring({ frame: Math.max(0, frame - 215), fps, config: { damping: 20, stiffness: 120 } });

  const cards = [
    {
      anim: r1,
      start: 42,
      brand: 'taobao.png',
      shop: '淘宝店铺 · 林女士 · SH-1205-018',
      title: '砂釉陶瓷马克杯（杯柄断裂）',
      tag: '推荐直退',
      tagBg: GREEN_DARK,
      chips: ['顺丰已签收', '本体破损实拍', '实付 ¥69'],
      quote: 'AI 依据：物流签收记录与商品本体破损照片双证齐全，建议核对后直接提交退款申请。',
      code: 'R1',
      arcLabel: '建议直退',
      color: GREEN_DARK,
      pct: 1.0,
      border: GREEN_LINE,
    },
    {
      anim: r2,
      start: 130,
      brand: 'douyin.png',
      shop: '抖音小店 · 周先生 · SH-1205-023',
      title: '砂釉陶瓷马克杯（缺少破损照片）',
      tag: '引导补图',
      tagBg: AMBER,
      chips: ['中通已签收', '未上传附件', '自动起草话术'],
      quote: 'AI 草稿：“您好，请补拍一张能看见商品本体和破损部位的照片，收到后第一时间为您办理。”',
      code: 'R2',
      arcLabel: '待补照片',
      color: AMBER,
      pct: 0.62,
      border: AMBER_LINE,
    },
    {
      anim: r3,
      start: 225,
      brand: 'jd.png',
      shop: '京东店铺 · 陈女士 · SH-1205-031',
      title: '手工粗陶咖啡杯（驿站暂存 · 仅拍外箱）',
      tag: '边界拦截',
      tagBg: BRAND_RED,
      chips: ['未签收', '外箱压瘪无本体照', '转人工复核'],
      quote: 'AI 拦截：当前未确认签收且照片未见商品本体破损，不建议自动退款，已交由人工复核登记。',
      code: 'R3',
      arcLabel: '人工复核',
      color: BRAND_RED,
      pct: 0.34,
      border: BRAND_RED_LINE,
    },
  ];

  return (
    <SceneEnvelope duration={S4_DUR} fadeInFrames={18} fadeOutFrames={20}>
      <Sequence from={34} durationInFrames={35}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.48} />
      </Sequence>
      <Sequence from={122} durationInFrames={35}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.48} />
      </Sequence>
      <Sequence from={220} durationInFrames={45}>
        <Audio src={staticFile('sfx/alert.wav')} volume={0.62} />
      </Sequence>

      <AbsoluteFill
        style={{
          padding: '150px 150px 56px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          fontFamily: FONT_FAMILY,
        }}
      >
        {/* Filter pills */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: pillsIn,
          }}
        >
          <div style={{ display: 'flex', gap: 10 }}>
            {['淘宝店铺', '抖音小店', '京东店铺', '双证据校验', '拦截无据盲退'].map((p, i) => (
              <span
                key={p}
                style={{
                  padding: '7px 16px',
                  borderRadius: 99,
                  background: i === 4 ? AMBER_SOFT : '#ffffff',
                  border: `1.5px solid ${i === 4 ? AMBER_LINE : '#e2e8f0'}`,
                  color: i === 4 ? AMBER : INK_SUB,
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                {p}
              </span>
            ))}
          </div>
          <span style={{ fontSize: 17, color: MUTED }}>
            已按规则分流 <strong style={{ color: BRAND_RED, fontSize: 22 }}>3</strong> 笔跨渠道工单
          </span>
        </div>

        {/* 3 Large Comparison Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {cards.map((c) => (
            <div
              key={c.code}
              style={{
                background: '#ffffff',
                borderRadius: 22,
                padding: '22px 30px',
                border: `2px solid ${c.border}`,
                boxShadow: '0 14px 36px rgba(15, 23, 42, 0.06)',
                opacity: c.anim,
                transform: `translateY(${interpolate(c.anim, [0, 1], [32, 0])}px)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 28,
              }}
            >
              <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flex: 1, minWidth: 0 }}>
                <Img
                  src={staticFile(`demo-assets/brands/${c.brand}`)}
                  style={{ width: 52, height: 52, borderRadius: 12, flexShrink: 0, marginTop: 4 }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
                  <span style={{ fontSize: 15, color: MUTED }}>{c.shop}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 24, fontWeight: 800, color: INK }}>{c.title}</span>
                    <span
                      style={{
                        padding: '3px 11px',
                        borderRadius: 6,
                        background: c.tagBg,
                        color: '#ffffff',
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {c.tag}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {c.chips.map((ch) => (
                      <span
                        key={ch}
                        style={{
                          padding: '3px 10px',
                          borderRadius: 6,
                          background: BLUE_SOFT,
                          color: BLUE,
                          fontSize: 13.5,
                          fontWeight: 600,
                        }}
                      >
                        {ch}
                      </span>
                    ))}
                  </div>
                  <div style={{ fontSize: 16, color: INK_SUB, lineHeight: 1.5, marginTop: 2 }}>
                    {c.quote}
                  </div>
                </div>
              </div>

              <RuleArcBadge
                code={c.code}
                label={c.arcLabel}
                color={c.color}
                percent={c.pct}
                startFrame={c.start}
              />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </SceneEnvelope>
  );
};

/* ================= SCENE 5: HUMAN CONFIRMATION & REGISTRATION ================= */
const Scene5HumanConfirm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftIn = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 20, stiffness: 120 } });
  const confirmed = frame >= 150;
  const confirmSpring = spring({ frame: Math.max(0, frame - 150), fps, config: { damping: 18, stiffness: 130 } });
  const regIn = spring({ frame: Math.max(0, frame - 185), fps, config: { damping: 20, stiffness: 120 } });
  const kbIn = spring({ frame: Math.max(0, frame - 230), fps, config: { damping: 20, stiffness: 120 } });

  return (
    <SceneEnvelope duration={S5_DUR} fadeInFrames={18} fadeOutFrames={20}>
      <Sequence from={148} durationInFrames={35}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.65} />
      </Sequence>
      <Sequence from={154} durationInFrames={50}>
        <Audio src={staticFile('sfx/success.wav')} volume={0.65} />
      </Sequence>
      <Sequence from={190} durationInFrames={35}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.48} />
      </Sequence>

      <AbsoluteFill
        style={{
          padding: '166px 136px 80px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 48,
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
        }}
      >
        {/* Left: Refund confirmation modal */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 24,
            padding: 36,
            border: `2px solid ${confirmed ? GREEN_LINE : '#e2e8f0'}`,
            boxShadow: confirmed
              ? '0 22px 60px rgba(22, 163, 74, 0.14)'
              : '0 22px 60px rgba(15, 23, 42, 0.09)',
            opacity: leftIn,
            transform: `translateY(${interpolate(leftIn, [0, 1], [28, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 25, fontWeight: 800, color: INK }}>
              {confirmed ? '退款申请已提交' : '确认提交退款申请'}
            </span>
            <span
              style={{
                padding: '5px 14px',
                borderRadius: 99,
                background: confirmed ? GREEN_SOFT : BRAND_RED_SOFT,
                color: confirmed ? GREEN_DARK : BRAND_RED,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              {confirmed ? '✓ 人工已确认' : '等待客服兜底确认'}
            </span>
          </div>

          <div
            style={{
              background: '#f8fafc',
              borderRadius: 16,
              padding: '18px 22px',
              border: '1px solid #e6e8ec',
              display: 'grid',
              rowGap: 14,
              fontSize: 18,
            }}
          >
            {[
              ['工单编号', 'SH-1205-018'],
              ['买家与渠道', '林女士 · 淘宝店铺'],
              ['核验依据', '物流已签收 · 破损照片已核验'],
              ['退款金额', '¥69.00'],
            ].map(([k, v], i) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: MUTED }}>{k}</span>
                <strong style={{ color: i === 3 ? BRAND_RED : INK, fontSize: i === 3 ? 22 : 18 }}>
                  {v}
                </strong>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'flex-end', marginTop: 6 }}>
            <div
              style={{
                padding: '13px 26px',
                borderRadius: 12,
                border: '1.5px solid #d0d5dd',
                color: INK_SUB,
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              取消
            </div>
            <div
              style={{
                padding: '13px 32px',
                borderRadius: 12,
                background: confirmed ? GREEN : BRAND_RED,
                color: '#ffffff',
                fontSize: 18,
                fontWeight: 700,
                boxShadow: confirmed
                  ? '0 8px 20px rgba(22,163,74,0.3)'
                  : '0 8px 20px rgba(201,59,59,0.3)',
                transform: `scale(${confirmed ? 1 + 0.04 * (1 - confirmSpring) : 1})`,
              }}
            >
              {confirmed ? '✓ 已提交退款' : '确认提交退款'}
            </div>
          </div>
        </div>

        {/* Right: Registration & Streaming KB */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              background: '#ffffff',
              borderRadius: 22,
              padding: '26px 30px',
              border: `2px solid ${BLUE_LINE}`,
              boxShadow: '0 16px 42px rgba(37, 99, 235, 0.09)',
              opacity: regIn,
              transform: `translateY(${interpolate(regIn, [0, 1], [28, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: BLUE }}>工单售后登记 · 留痕成功</span>
              <span style={{ fontSize: 15, color: MUTED }}>10:27</span>
            </div>
            <div style={{ fontSize: 17, color: INK, fontWeight: 600 }}>
              破损赔付登记 · 责任归属：快递物流承运方
            </div>
            <div style={{ fontSize: 16, color: INK_SUB, marginTop: 8, lineHeight: 1.55 }}>
              已核验顺丰单号 SF1498203847162 与杯柄断裂实拍，同步向物流发起破损理赔并写入会话时间线。
            </div>
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: 22,
              padding: '26px 30px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 14px 36px rgba(15, 23, 42, 0.06)',
              opacity: kbIn,
              transform: `translateY(${interpolate(kbIn, [0, 1], [28, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span
                style={{
                  padding: '3px 10px',
                  borderRadius: 6,
                  background: '#f1f5f9',
                  color: INK,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                知识库助手 · KB-03
              </span>
              <span style={{ fontSize: 15, color: MUTED }}>易碎陶瓷赔付规范</span>
            </div>
            <div style={{ fontSize: 17, color: INK_SUB, lineHeight: 1.6 }}>
              签收 48 小时内杯柄断裂、杯身裂纹等运输破损，核验清晰实拍后支持全额直退免寄回；异常件支持一键填入标准对客话术。
            </div>
          </div>
        </div>

        <FloatingCursor
          fromX={560}
          fromY={810}
          toX={775}
          toY={720}
          moveStart={95}
          clickFrame={148}
        />
      </AbsoluteFill>
    </SceneEnvelope>
  );
};

/* ================= SCENE 6: PRODUCT CENTER & SKU SWITCH ================= */
const Scene6Products: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const switched = frame >= 185;
  const priceSpring = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 20, stiffness: 120 },
  });
  const displayPrice = interpolate(priceSpring, [0, 1], [129, 159]);
  const displayStock = Math.round(interpolate(priceSpring, [0, 1], [210, 145]));

  const catalog = [
    { name: '砂釉陶瓷马克杯', cat: '陶瓷水具', price: '¥69 起', img: 'sku-cup-01.jpg', active: false },
    { name: '高硼硅玻璃滤茶壶', cat: '茶具茶壶', price: '¥129 起', img: 'sku-pot-01.jpg', active: true },
    { name: '榉木防滑西装衣架', cat: '居家衣架', price: '¥79 起', img: 'sku-hng-01.jpg', active: false },
    { name: '316 不锈钢保温杯', cat: '陶瓷水具', price: '¥109 起', img: 'sku-cup-04.jpg', active: false },
  ];

  const rightCard = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 20, stiffness: 120 } });

  return (
    <SceneEnvelope duration={S6_DUR} fadeInFrames={18} fadeOutFrames={20}>
      <Sequence from={46} durationInFrames={35}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.48} />
      </Sequence>
      <Sequence from={184} durationInFrames={35}>
        <Audio src={staticFile('sfx/click.wav')} volume={0.65} />
      </Sequence>

      <AbsoluteFill
        style={{
          padding: '158px 112px 72px',
          display: 'grid',
          gridTemplateColumns: '1.05fr 0.95fr',
          gap: 48,
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
        }}
      >
        {/* Left: 2x2 Real Product Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {catalog.map((p, idx) => {
            const pIn = spring({
              frame: Math.max(0, frame - 10 - idx * 10),
              fps,
              config: { damping: 20, stiffness: 130 },
            });
            return (
              <div
                key={p.name}
                style={{
                  background: '#ffffff',
                  borderRadius: 20,
                  overflow: 'hidden',
                  border: p.active ? `2.5px solid ${BRAND_RED}` : '1.5px solid #e6e8ec',
                  boxShadow: p.active
                    ? '0 18px 42px rgba(201, 59, 59, 0.16)'
                    : '0 10px 28px rgba(15, 23, 42, 0.06)',
                  opacity: pIn,
                  transform: `translateY(${interpolate(pIn, [0, 1], [24, 0])}px)`,
                }}
              >
                <Img
                  src={staticFile(`demo-assets/products/${p.img}`)}
                  style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }}
                />
                <div style={{ padding: '16px 18px' }}>
                  <div style={{ fontSize: 14, color: MUTED }}>{p.cat}</div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: INK, marginTop: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: BRAND_RED, marginTop: 6 }}>{p.price}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Focused SKU Detail & After-sales Policy Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 24,
            padding: 34,
            border: '1.5px solid #e2e8f0',
            boxShadow: '0 22px 60px rgba(15, 23, 42, 0.09)',
            opacity: rightCard,
            transform: `translateX(${interpolate(rightCard, [0, 1], [36, 0])}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
            <Img
              src={staticFile('demo-assets/products/sku-pot-01.jpg')}
              style={{ width: 106, height: 84, borderRadius: 14, objectFit: 'cover' }}
            />
            <div>
              <div style={{ fontSize: 14, color: MUTED }}>
                {switched ? 'SKU-POT-01-900' : 'SKU-POT-01-600'} · 茶具茶壶
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, color: INK, marginTop: 4 }}>高硼硅玻璃滤茶壶</div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '16px 20px',
              borderRadius: 16,
              background: '#f8fafc',
              border: '1px solid #e6e8ec',
            }}
          >
            <div>
              <div style={{ fontSize: 14, color: MUTED }}>当前规格售价</div>
              <div style={{ fontSize: 36, fontWeight: 800, color: BRAND_RED }}>
                ¥{displayPrice.toFixed(2)}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, color: MUTED }}>可用库存</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: INK }}>{displayStock} 件</div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: MUTED, marginBottom: 10 }}>
              多规格 SKU 切换（价格与库存实时联动）
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div
                style={{
                  padding: '10px 18px',
                  borderRadius: 10,
                  border: `2px solid ${!switched ? BRAND_RED : '#d0d5dd'}`,
                  background: !switched ? BRAND_RED_SOFT : '#ffffff',
                  color: !switched ? BRAND_RED : INK,
                  fontSize: 17,
                  fontWeight: 700,
                }}
              >
                600ml · ¥129
              </div>
              <div
                style={{
                  padding: '10px 18px',
                  borderRadius: 10,
                  border: `2px solid ${switched ? BRAND_RED : '#d0d5dd'}`,
                  background: switched ? BRAND_RED_SOFT : '#ffffff',
                  color: switched ? BRAND_RED : INK,
                  fontSize: 17,
                  fontWeight: 700,
                }}
              >
                900ml 家庭装 · ¥159
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '16px 18px',
              borderRadius: 14,
              background: BLUE_SOFT,
              border: `1.5px solid ${BLUE_LINE}`,
              color: BLUE,
              fontSize: 16,
              lineHeight: 1.55,
            }}
          >
            <strong>卖方售后核验要点：</strong>易碎玻璃 · 核验壶嘴/壶把断裂实拍，运输破损免寄回直接补发或退款。
          </div>
        </div>

        <FloatingCursor
          fromX={1160}
          fromY={760}
          toX={1380}
          toY={622}
          moveStart={135}
          clickFrame={184}
        />
      </AbsoluteFill>
    </SceneEnvelope>
  );
};

/* ================= SCENE 7: FANNED OUTCOME CARDS ================= */
const Scene7Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const centerIn = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 18, stiffness: 110 } });
  const wingsIn = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 18, stiffness: 105 } });

  return (
    <SceneEnvelope duration={S7_DUR} fadeInFrames={18} fadeOutFrames={12}>
      <Sequence from={16} durationInFrames={65}>
        <Audio src={staticFile('sfx/outro.wav')} volume={0.62} />
      </Sequence>

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: FONT_FAMILY,
          paddingTop: 60,
        }}
      >
        <div style={{ position: 'relative', width: 1500, height: 460, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {/* Left Wing Card */}
          <div
            style={{
              position: 'absolute',
              left: 60,
              width: 440,
              padding: '34px 30px',
              borderRadius: 24,
              background: '#fff7ed',
              border: '2px solid #fed7aa',
              boxShadow: '0 20px 50px rgba(217, 119, 6, 0.14)',
              transform: `translateX(${interpolate(wingsIn, [0, 1], [120, 0])}px) rotate(${interpolate(wingsIn, [0, 1], [0, -7])}deg)`,
              opacity: wingsIn,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 700, color: AMBER, letterSpacing: '0.06em' }}>R2 缺图闭环</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: INK, marginTop: 10 }}>补图话术自动起草</div>
            <div style={{ fontSize: 16, color: INK_SUB, marginTop: 10 }}>
              缺材料不盲退，知识库上下文实时辅助
            </div>
          </div>

          {/* Right Wing Card */}
          <div
            style={{
              position: 'absolute',
              right: 60,
              width: 440,
              padding: '34px 30px',
              borderRadius: 24,
              background: '#fef0f0',
              border: '2px solid #f6c8c8',
              boxShadow: '0 20px 50px rgba(201, 59, 59, 0.14)',
              transform: `translateX(${interpolate(wingsIn, [0, 1], [-120, 0])}px) rotate(${interpolate(wingsIn, [0, 1], [0, 7])}deg)`,
              opacity: wingsIn,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 700, color: BRAND_RED, letterSpacing: '0.06em' }}>R3 边界拦截</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: INK, marginTop: 10 }}>异常件转人工复核</div>
            <div style={{ fontSize: 16, color: INK_SUB, marginTop: 10 }}>
              未签收 / 仅拍外箱主动防资损
            </div>
          </div>

          {/* Center Hero Card */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              width: 820,
              padding: '54px 56px',
              borderRadius: 28,
              background: 'linear-gradient(135deg, #181c1f 0%, #262d35 100%)',
              boxShadow: '0 32px 80px rgba(15, 23, 42, 0.28)',
              color: '#ffffff',
              textAlign: 'center',
              opacity: centerIn,
              transform: `scale(${interpolate(centerIn, [0, 1], [0.9, 1])})`,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 700, color: '#fca5a5', letterSpacing: '0.1em' }}>
              HUMAN-IN-THE-LOOP WORKBENCH
            </div>
            <div style={{ fontSize: 44, fontWeight: 800, marginTop: 14, letterSpacing: '-0.02em' }}>
              电商售后 AI 客服工作台
            </div>
            <div style={{ fontSize: 21, color: '#cbd5e1', marginTop: 14 }}>
              AI 负责取证、分流与起草 · 人工掌握最终确认权
            </div>
            <div
              style={{
                height: 1,
                background: 'rgba(255,255,255,0.14)',
                margin: '28px 0 22px',
              }}
            />
            <div style={{ fontSize: 18, fontWeight: 600, color: '#e2e8f0' }}>
              github.com/SSA-AFK/ecommerce-aftersales-ai
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </SceneEnvelope>
  );
};

/* ================= MAIN COMPOSITION ================= */
export const WalkthroughComposition: React.FC = () => {
  const frame = useCurrentFrame();

  // Persistent top status pill (smooth continuous presence from Scene 3 -> Scene 7)
  let statusText = '';
  let statusDone = false;
  if (frame >= S3_START && frame < S4_START) {
    statusText = '正在交叉核验订单、物流轨迹与破损实拍…';
  } else if (frame >= S4_START && frame < S5_START) {
    statusText = '正在按 R1 / R2 / R3 规则分流多渠道工单…';
  } else if (frame >= S5_START && frame < S6_START) {
    statusText = '人工二次确认退款并同步售后理赔登记…';
  } else if (frame >= S6_START && frame < S7_START) {
    statusText = '正在同步卖方商品中心 8 款 SKU 与售后标准…';
  } else if (frame >= S7_START) {
    statusText = '全流程闭环 · 人工始终掌握最终确认权';
    statusDone = true;
  }

  const barOpacity =
    frame < S3_START
      ? 0
      : interpolate(frame, [S3_START, S3_START + 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 42%, #ffffff 0%, #f4f7fb 100%)',
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* Persistent Agent Status Pill */}
      {statusText ? (
        <AgentStatusBar text={statusText} done={statusDone} opacity={barOpacity} />
      ) : null}

      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1Intro />
      </Sequence>

      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2Request />
      </Sequence>

      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3EvidenceScan />
      </Sequence>

      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4Triage />
      </Sequence>

      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5HumanConfirm />
      </Sequence>

      <Sequence from={S6_START} durationInFrames={S6_DUR}>
        <Scene6Products />
      </Sequence>

      <Sequence from={S7_START} durationInFrames={S7_DUR}>
        <Scene7Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
