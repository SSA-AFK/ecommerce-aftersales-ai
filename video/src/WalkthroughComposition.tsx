import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { ScreenSlide } from './ScreenSlide';
import coords from './cursorCoords.json';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// 6 scenes with 12-frame transitions (5 transitions * 12 = 60 frames overlap)
const D_INTRO = 115; // ~3.8s
const D_DASH = 115; // ~3.8s
const D_R1 = 275; // ~9.2s (order/logistics + refund modal + done)
const D_R2 = 215; // ~7.2s (missing photo draft + streaming KB)
const D_R3 = 135; // ~4.5s (unconfirmed intercept)
const D_PROD = 205; // ~6.8s (4x2 grid + SKU 600 -> 900)
const D_OUTRO = 115; // ~3.8s
const TRANS = 12;

export const TOTAL_DURATION_FRAMES =
  D_INTRO + D_DASH + D_R1 + D_R2 + D_R3 + D_PROD + D_OUTRO - TRANS * 6; // 1103 frames (~36.8s)

const FONT_FAMILY =
  '"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';

const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s1 = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const s2 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 18, stiffness: 120 } });
  const s3 = spring({ frame: Math.max(0, frame - 28), fps, config: { damping: 18, stiffness: 120 } });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 32%, #ffffff 0%, #eef2f6 100%)',
        fontFamily: FONT_FAMILY,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 96,
      }}
    >
      <Sequence from={6} durationInFrames={35}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.45} />
      </Sequence>
      <div
        style={{
          maxWidth: 1180,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 26,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 99,
            background: '#fef0f0',
            border: '1px solid #f6c8c8',
            color: '#b42323',
            fontSize: 18,
            fontWeight: 700,
            opacity: s1,
            transform: `translateY(${interpolate(s1, [0, 1], [16, 0])}px)`,
          }}
        >
          <span>AI 产品与交互设计原型</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span>多渠道电商售后场景</span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 74,
            fontWeight: 800,
            color: '#181c1f',
            letterSpacing: '-0.025em',
            lineHeight: 1.15,
            opacity: s2,
            transform: `translateY(${interpolate(s2, [0, 1], [22, 0])}px)`,
          }}
        >
          电商售后 AI 客服工作台
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: 28,
            color: '#4e5969',
            lineHeight: 1.5,
            maxWidth: 940,
            opacity: s2,
            transform: `translateY(${interpolate(s2, [0, 1], [18, 0])}px)`,
          }}
        >
          告别多后台来回切换与黑盒自动退款：一屏核验订单、物流轨迹与破损实拍，
          <br />
          让 AI 负责取证与起草，人工始终掌握最终确认权。
        </p>

        <div
          style={{
            display: 'flex',
            gap: 16,
            marginTop: 12,
            opacity: s3,
            transform: `translateY(${interpolate(s3, [0, 1], [16, 0])}px)`,
          }}
        >
          {[
            { text: '经营与售后仪表盘', bg: '#ffffff', color: '#1f2329', bd: '#d0d5dd' },
            { text: 'R1 / R2 / R3 双证据规则引擎', bg: '#eff6ff', color: '#1d4ed8', bd: '#bfdbfe' },
            { text: '流式知识库 + 卖方商品中心', bg: '#e8f8ee', color: '#1b6b3e', bd: '#bce5cb' },
          ].map((pill) => (
            <span
              key={pill.text}
              style={{
                padding: '10px 20px',
                borderRadius: 10,
                background: pill.bg,
                color: pill.color,
                border: `1.5px solid ${pill.bd}`,
                fontSize: 18,
                fontWeight: 600,
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
              }}
            >
              {pill.text}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const s2 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 18, stiffness: 110 } });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #181c1f 0%, #242a30 100%)',
        fontFamily: FONT_FAMILY,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 96,
        color: '#ffffff',
      }}
    >
      <Sequence from={6} durationInFrames={55}>
        <Audio src={staticFile('sfx/outro.wav')} volume={0.65} />
      </Sequence>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 24,
          maxWidth: 1100,
        }}
      >
        <span
          style={{
            padding: '7px 18px',
            borderRadius: 99,
            background: 'rgba(201, 59, 59, 0.22)',
            border: '1px solid rgba(246, 200, 200, 0.35)',
            color: '#fecaca',
            fontSize: 17,
            fontWeight: 700,
            opacity: s1,
          }}
        >
          可追溯的人机分工 · 零依赖单文件可交互原型
        </span>
        <h2
          style={{
            margin: 0,
            fontSize: 60,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            opacity: s1,
            transform: `translateY(${interpolate(s1, [0, 1], [18, 0])}px)`,
          }}
        >
          AI 负责取证与起草，人工掌握最终确认权
        </h2>
        <div
          style={{
            marginTop: 10,
            padding: '14px 28px',
            borderRadius: 12,
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            fontSize: 22,
            fontWeight: 600,
            color: '#e2e8f0',
            letterSpacing: '0.01em',
            opacity: s2,
            transform: `translateY(${interpolate(s2, [0, 1], [14, 0])}px)`,
          }}
        >
          github.com/SSA-AFK/ecommerce-aftersales-ai
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const WalkthroughComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, frame / TOTAL_DURATION_FRAMES));

  return (
    <AbsoluteFill style={{ background: '#f4f6f9' }}>
      <TransitionSeries>
        {/* 1. 痛点开场 */}
        <TransitionSeries.Sequence durationInFrames={D_INTRO}>
          <IntroScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* 2. 经营与售后仪表盘 */}
        <TransitionSeries.Sequence durationInFrames={D_DASH}>
          <ScreenSlide
            badge="01 · 经营仪表盘"
            badgeColor="#c93b3b"
            title="经营趋势与售后队列一屏掌控"
            subtitle="实时汇总多渠道订单收入、品类占比与待处理破损工单，点击工单直达会话处理。"
            captionPosition="bottom-left"
            frames={[{ image: '01-dashboard.png', atFrame: 0 }]}
            camera={[
              { frame: 0, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 40, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 95, scale: 1.18, originX: 0.52, originY: 0.25 },
            ]}
            extraSfx={[{ frame: 2, name: 'whoosh', volume: 0.35 }]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* 3. R1 完整闭环：双证据核验 + 确认弹窗 + 退款完成与留痕 */}
        <TransitionSeries.Sequence durationInFrames={D_R1}>
          <ScreenSlide
            badge="02 · R1 双证齐全闭环"
            badgeColor="#1b6b3e"
            title="订单、顺丰 3 步轨迹与破损实拍一屏核验"
            subtitle="确认双证据无误后，客服二次弹窗提交退款并同步完成售后登记留痕。"
            captionPosition="bottom-left"
            frames={[
              { image: '02-r1-detail.png', atFrame: 0 },
              { image: '03-r1-refund-dialog.png', atFrame: 138 },
              { image: '04-r1-done.png', atFrame: 204 },
            ]}
            camera={[
              { frame: 0, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 36, scale: 1.38, originX: 0.92, originY: 0.58 },
              { frame: 100, scale: 1.38, originX: 0.92, originY: 0.58 },
              { frame: 132, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 215, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 255, scale: 1.24, originX: 0.62, originY: 0.52 },
            ]}
            highlights={[
              {
                x: 0.76,
                y: 0.47,
                w: 0.23,
                h: 0.33,
                startFrame: 35,
                endFrame: 105,
                color: '#1b6b3e',
                label: '顺丰已签收 · 3 步轨迹',
              },
            ]}
            cursors={[
              {
                fromX: 0.65,
                fromY: 0.62,
                toX: coords.refundBtn.x,
                toY: coords.refundBtn.y,
                moveStartFrame: 108,
                clickFrame: 136,
                sfx: 'pop',
              },
              {
                fromX: coords.refundBtn.x,
                fromY: coords.refundBtn.y,
                toX: coords.refundConfirmBtn.x,
                toY: coords.refundConfirmBtn.y,
                moveStartFrame: 175,
                clickFrame: 202,
                sfx: 'success',
              },
            ]}
            extraSfx={[{ frame: 2, name: 'whoosh', volume: 0.32 }]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* 4. R2 缺图引导 + 知识库流式问答 */}
        <TransitionSeries.Sequence durationInFrames={D_R2}>
          <ScreenSlide
            badge="03 · R2 缺图引导 + 知识库"
            badgeColor="#b45309"
            title="缺图不盲退：起草补图话术 + 流式查规范"
            subtitle="已签收但缺少破损实拍时，自动生成可编辑补图草稿，右侧知识库结合工单上下文实时作答。"
            captionPosition="bottom-left"
            frames={[
              { image: '05-r2-before.png', atFrame: 0 },
              { image: '05-r2-draft.png', atFrame: 58 },
              { image: '06-r2-kb.png', atFrame: 118 },
            ]}
            camera={[
              { frame: 0, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 66, scale: 1.24, originX: 0.55, originY: 0.88 },
              { frame: 108, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 145, scale: 1.36, originX: 0.94, originY: 0.45 },
              { frame: 205, scale: 1.36, originX: 0.94, originY: 0.45 },
            ]}
            cursors={[
              {
                fromX: 0.65,
                fromY: 0.5,
                toX: coords.useDraftBtn.x,
                toY: coords.useDraftBtn.y,
                moveStartFrame: 28,
                clickFrame: 56,
                sfx: 'click',
              },
              {
                fromX: coords.useDraftBtn.x,
                fromY: coords.useDraftBtn.y,
                toX: coords.kbTabBtn.x,
                toY: coords.kbTabBtn.y,
                moveStartFrame: 92,
                clickFrame: 116,
                sfx: 'pop',
              },
            ]}
            extraSfx={[{ frame: 2, name: 'whoosh', volume: 0.32 }]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* 5. R3 边界拦截对比 */}
        <TransitionSeries.Sequence durationInFrames={D_R3}>
          <ScreenSlide
            badge="04 · R3 边界拦截"
            badgeColor="#b42323"
            title="未签收或仅拍外箱压瘪，主动转人工复核"
            subtitle="明确识别高风险异常工单边界，不越权自动退款，交由人工复核登记防资损。"
            captionPosition="bottom-left"
            frames={[{ image: '07-r3-intercept.png', atFrame: 0 }]}
            camera={[
              { frame: 0, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 32, scale: 1.34, originX: 0.88, originY: 0.56 },
              { frame: 120, scale: 1.34, originX: 0.88, originY: 0.56 },
            ]}
            highlights={[
              {
                x: 0.76,
                y: 0.45,
                w: 0.23,
                h: 0.26,
                startFrame: 28,
                endFrame: 122,
                color: '#b42323',
                label: '驿站暂存 · 未签收拦截',
              },
            ]}
            extraSfx={[{ frame: 28, name: 'alert', volume: 0.65 }]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* 6. 卖方商品中心与多规格 SKU 联动 */}
        <TransitionSeries.Sequence durationInFrames={D_PROD}>
          <ScreenSlide
            badge="05 · 卖方商品中心"
            badgeColor="#1d4ed8"
            title="4 列商品库 · 多规格 SKU 与售后要点联动"
            subtitle="统一维护茶壶、水杯、衣架 8 款商品的规格售价、库存与易碎核验标准，支持模拟加购预览。"
            captionPosition="bottom-left"
            frames={[
              { image: '08-products-grid.png', atFrame: 0 },
              { image: '09-product-sku-600.png', atFrame: 66 },
              { image: '10-product-sku-900.png', atFrame: 136 },
            ]}
            camera={[
              { frame: 0, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 66, scale: 1.0, originX: 0.5, originY: 0.5 },
              { frame: 96, scale: 1.35, originX: 0.92, originY: 0.52 },
              { frame: 195, scale: 1.35, originX: 0.92, originY: 0.52 },
            ]}
            cursors={[
              {
                fromX: 0.55,
                fromY: 0.65,
                toX: coords.potDetailBtn.x,
                toY: coords.potDetailBtn.y,
                moveStartFrame: 36,
                clickFrame: 64,
                sfx: 'pop',
              },
              {
                fromX: 0.72,
                fromY: 0.45,
                toX: coords.sku900Btn.x,
                toY: coords.sku900Btn.y,
                moveStartFrame: 108,
                clickFrame: 134,
                sfx: 'click',
              },
            ]}
            extraSfx={[{ frame: 2, name: 'whoosh', volume: 0.35 }]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* 7. 收尾定格 */}
        <TransitionSeries.Sequence durationInFrames={D_OUTRO}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Top thin progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: 'rgba(15, 23, 42, 0.08)',
          zIndex: 50,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress * 100}%`,
            background: '#c93b3b',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
