import { Lang } from '../i18n';
import { SocialTemplateSpec } from '../tokensData';

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function triggerDownload(url: string, filename: string) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

export async function downloadSvgAsPng(
  svgPath: string,
  width: number,
  height: number,
  outFilename: string,
  darkBackdrop = false
) {
  const img = await loadImage(svgPath);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (darkBackdrop) {
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, width, height);
  }
  const pad = Math.round(Math.min(width, height) * 0.06);
  const availW = width - pad * 2;
  const availH = height - pad * 2;
  const scale = Math.min(availW / img.width, availH / img.height);
  const drawW = img.width * scale;
  const drawH = img.height * scale;
  ctx.drawImage(img, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH);

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    triggerDownload(url, outFilename);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }, 'image/png');
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawMinimalGrid(ctx: CanvasRenderingContext2D, w: number, h: number, step: number) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  for (let x = step; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawRadialMatteGlow(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.42, Math.max(w, h) * 0.65);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.055)');
  g.addColorStop(0.55, 'rgba(255, 255, 255, 0.015)');
  g.addColorStop(1, 'rgba(9, 9, 11, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

/**
 * Pure Flat Monochrome Social Media PNG Exporter
 * Matte obsidian/graphite (#09090B - #141519), crisp silver hairlines, white typography, zero color clutter.
 */
export async function exportSocialTemplatePng(
  spec: SocialTemplateSpec,
  _lang: Lang,
  headline: string,
  subtitle: string
) {
  const { width: w, height: h, mode } = spec;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  await document.fonts.ready;

  // Matte graphite base
  ctx.fillStyle = '#09090B';
  ctx.fillRect(0, 0, w, h);

  const monoMark = await loadImage('/assets/logos/rrg-mono-mark.svg');

  // Minimal avatars (Discord Icon, Telegram Avatar)
  if (mode === 'avatar' && spec.id !== 'vk-avatar-market') {
    drawRadialMatteGlow(ctx, w, h);
    drawMinimalGrid(ctx, w, h, Math.round(w / 8));

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = Math.max(2, Math.round(w * 0.006));
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w * 0.41, 0, Math.PI * 2);
    ctx.stroke();

    const size = Math.round(w * 0.5);
    ctx.drawImage(monoMark, (w - size) / 2, (h - size) / 2, size, size);
  }
  // VK Store / Product square card
  else if (spec.id === 'vk-avatar-market') {
    drawRadialMatteGlow(ctx, w, h);
    drawMinimalGrid(ctx, w, h, 80);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, w - 96, h - 96);

    ctx.drawImage(monoMark, 96, 96, 132, 132);

    ctx.fillStyle = '#71717A';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText('ROBRUN.GRAPHICS', 96, 286);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 72px "Unbounded", sans-serif';
    const lines = wrapLines(ctx, headline, w - 192);
    let y = h - 255 - (lines.length - 1) * 86;
    for (const ln of lines) {
      ctx.fillText(ln, 96, y);
      y += 86;
    }

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '500 32px "Inter", sans-serif';
    const subLines = wrapLines(ctx, subtitle, w - 192);
    let sy = h - 135;
    for (const sl of subLines) {
      ctx.fillText(sl, 96, sy);
      sy += 44;
    }
  }
  // VK Vertical Mobile Live Cover (9:16)
  else if (mode === 'vertical') {
    drawRadialMatteGlow(ctx, w, h);
    drawMinimalGrid(ctx, w, h, 90);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, w - 96, h - 96);

    const markSize = 180;
    ctx.drawImage(monoMark, (w - markSize) / 2, 420, markSize, markSize);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 66px "Unbounded", sans-serif';
    const lines = wrapLines(ctx, headline, w - 180);
    let y = 730;
    for (const ln of lines) {
      ctx.fillText(ln, w / 2, y);
      y += 84;
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.fillRect(w / 2 - 48, y + 10, 96, 2);

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '500 34px "Inter", sans-serif';
    const subLines = wrapLines(ctx, subtitle, w - 200);
    let sy = y + 72;
    for (const sl of subLines) {
      ctx.fillText(sl, w / 2, sy);
      sy += 48;
    }
    ctx.textAlign = 'left';
  }
  // Compact Discord channel strip (1200x320)
  else if (mode === 'strip') {
    drawMinimalGrid(ctx, w, h, 48);

    ctx.fillStyle = '#E4E4E7';
    ctx.fillRect(0, 0, 6, h);

    const markSize = 96;
    ctx.drawImage(monoMark, 68, (h - markSize) / 2, markSize, markSize);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 40px "Unbounded", sans-serif';
    ctx.fillText(headline, 200, h / 2 - 4);

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '500 22px "Inter", sans-serif';
    ctx.fillText(subtitle, 200, h / 2 + 40);
  }
  // YouTube Thumbnail (high contrast clean monochrome)
  else if (mode === 'thumbnail') {
    drawMinimalGrid(ctx, w, h, 64);

    ctx.fillStyle = '#121317';
    ctx.beginPath();
    ctx.moveTo(w * 0.62, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h);
    ctx.lineTo(w * 0.5, h);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.globalAlpha = 0.14;
    ctx.drawImage(monoMark, w * 0.63, h * 0.16, 440, 440);
    ctx.restore();

    ctx.drawImage(monoMark, 84, 84, 78, 78);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 68px "Unbounded", sans-serif';
    const lines = wrapLines(ctx, headline, w * 0.58);
    let y = 315;
    for (const ln of lines) {
      ctx.fillText(ln, 84, y);
      y += 84;
    }

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '500 30px "Inter", sans-serif';
    ctx.fillText(subtitle, 84, y + 26);
  }
  // YouTube Banner (2560x1440 centered strictly inside 1546x423 safe area),
  // VK Desktop Cover (1920x768 inside 1590x530), Discord Banner, TG Post, Web OG
  else {
    drawRadialMatteGlow(ctx, w, h);
    drawMinimalGrid(ctx, w, h, Math.max(48, Math.round(w / 24)));

    const margin = Math.round(Math.min(w, h) * 0.045);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.lineWidth = Math.max(1, Math.round(w / 960));
    ctx.strokeRect(margin, margin, w - margin * 2, h - margin * 2);

    const isCenteredBanner = spec.id === 'yt-banner' || spec.id === 'vk-desktop-cover';

    if (isCenteredBanner) {
      const markSize = Math.round(h * 0.155);
      const titleFontSize = spec.id === 'yt-banner' ? Math.round(h * 0.062) : Math.round(h * 0.082);
      const subFontSize = spec.id === 'yt-banner' ? Math.round(h * 0.025) : Math.round(h * 0.036);

      ctx.textAlign = 'center';
      ctx.drawImage(monoMark, (w - markSize) / 2, h * 0.29, markSize, markSize);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 ${titleFontSize}px "Unbounded", sans-serif`;
      ctx.fillText(headline, w / 2, h * 0.56);

      ctx.fillStyle = '#A1A1AA';
      ctx.font = `500 ${subFontSize}px "Inter", sans-serif`;
      ctx.fillText(subtitle, w / 2, h * 0.64);
      ctx.textAlign = 'left';
    } else {
      const padX = Math.round(w * 0.09);
      const markSize = Math.round(h * 0.15);

      ctx.drawImage(monoMark, padX, Math.round(h * 0.2), markSize, markSize);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 ${Math.round(h * 0.088)}px "Unbounded", sans-serif`;
      const lines = wrapLines(ctx, headline, w - padX * 2);
      let y = Math.round(h * 0.53);
      for (const ln of lines) {
        ctx.fillText(ln, padX, y);
        y += Math.round(h * 0.11);
      }

      ctx.fillStyle = '#A1A1AA';
      ctx.font = `500 ${Math.round(h * 0.038)}px "Inter", sans-serif`;
      ctx.fillText(subtitle, padX, y + Math.round(h * 0.02));

      ctx.fillStyle = '#71717A';
      ctx.font = `600 ${Math.round(h * 0.026)}px "JetBrains Mono", monospace`;
      ctx.fillText('ROBRUN.GRAPHICS', padX, h - Math.round(h * 0.1));
    }
  }

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    triggerDownload(url, spec.exportFilename);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }, 'image/png');
}
