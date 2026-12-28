'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { land } from './land';

const labels = [
  { code: 'GHS', name: 'Ghana', mark: 'ghana' },
  { code: 'Stellar', mark: 'stellar' },
  { code: 'NGN', name: 'Nigeria', mark: 'nigeria' },
  { code: 'Base', mark: 'base' },
  { code: 'USD', name: 'USA', mark: 'usa' },
  { code: 'Solana', mark: 'solana' },
] as const;

function star(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5 - Math.PI / 2;
    const r = i % 2 ? radius * .382 : radius;
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
}

// Vector marks rendered directly on the canvas, independent of emoji font support.
function drawMark(ctx: CanvasRenderingContext2D, mark: string, x: number, y: number) {
  ctx.save();
  ctx.translate(x, y);
  if (mark === 'ghana' || mark === 'nigeria' || mark === 'usa') {
    ctx.beginPath();
    ctx.roundRect(-16, -11, 32, 22, 3);
    ctx.clip();
    ctx.fillStyle = '#fff';
    ctx.fillRect(-16, -11, 32, 22);
    if (mark === 'ghana') {
      ctx.fillStyle = '#ce1126'; ctx.fillRect(-16, -11, 32, 22 / 3);
      ctx.fillStyle = '#fcd116'; ctx.fillRect(-16, -11 + 22 / 3, 32, 22 / 3);
      ctx.fillStyle = '#006b3f'; ctx.fillRect(-16, 11 - 22 / 3, 32, 22 / 3);
      ctx.fillStyle = '#111'; star(ctx, 0, 0, 4.4);
    } else if (mark === 'nigeria') {
      ctx.fillStyle = '#008753';
      ctx.fillRect(-16, -11, 32 / 3, 22);
      ctx.fillRect(16 - 32 / 3, -11, 32 / 3, 22);
    } else {
      ctx.fillStyle = '#b31942';
      for (let i = 0; i < 13; i += 2) ctx.fillRect(-16, -11 + i * 22 / 13, 32, 22 / 13);
      ctx.fillStyle = '#0a3161'; ctx.fillRect(-16, -11, 14, 22 * 7 / 13);
      ctx.fillStyle = '#fff';
      for (let row = 0; row < 9; row++) {
        for (let col = 0; col < (row % 2 ? 5 : 6); col++) {
          star(ctx, -14.9 + col * 2.3 + (row % 2 ? 1.15 : 0), -10.2 + row * 1.26, .48);
        }
      }
    }
  } else if (mark === 'base') {
    ctx.fillStyle = '#0000ff';
    ctx.beginPath(); ctx.roundRect(-13, -13, 26, 26, 4); ctx.fill();
  } else if (mark === 'solana') {
    ctx.fillStyle = '#141414'; ctx.beginPath(); ctx.roundRect(-15, -15, 30, 30, 7); ctx.fill();
    const colors = ['#21f3ae', '#5b9df5', '#9945ff'];
    for (let i = 0; i < 3; i++) {
      const yy = -10 + i * 8;
      ctx.fillStyle = colors[i]; ctx.beginPath();
      const slant = i === 1 ? -4 : 4;
      ctx.moveTo(-9 + slant, yy); ctx.lineTo(9 + slant, yy);
      ctx.lineTo(9, yy + 5); ctx.lineTo(-9, yy + 5); ctx.closePath(); ctx.fill();
    }
  } else {
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 15, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = '#141414'; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.arc(0, 0, 9.3, -.3, 2.70); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 9.3, 2.97, 5.85); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-12, -1); ctx.lineTo(12, -12); ctx.moveTo(-12, 10); ctx.lineTo(12, -1); ctx.stroke();
  }
  ctx.restore();
}
const rad = Math.PI / 180;

// Precompute coordinates on a unit sphere. Thin the samples near the poles.
const points = land.flatMap((row, j) => {
  const lat = (89.25 - j * 1.5) * rad;
  const radius = Math.cos(lat);
  const samples = [];
  for (let i = 0; i < row.length; i += 2) {
    for (let x = row[i] + .5; x < row[i+1]; x += 1 / radius) {
      const lon = (x * 1.5 - 180) * rad;
      samples.push([radius * Math.sin(lon), Math.sin(lat), radius * Math.cos(lon)]);
    }
  }
  return samples;
});

function draw(ctx: CanvasRenderingContext2D, time: number) {
  const angle = time * .00016 - .15;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  ctx.clearRect(0, 0, 600, 490);
  ctx.save();
  ctx.translate(300, 245);
  ctx.rotate(-.18);
  const sea = ctx.createRadialGradient(-60, -80, 10, 0, 0, 164);
  sea.addColorStop(0, '#396953');
  sea.addColorStop(1, '#0c261d');
  ctx.fillStyle = sea;
  ctx.beginPath();
  ctx.arc(0, 0, 164, 0, 2 * Math.PI);
  ctx.fill();
  ctx.strokeStyle = '#81bd88';
  ctx.stroke();
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = '#a4e9b333';
  ctx.beginPath();
  for (let a = -75; a <= 75; a += 15) {
    const y = Math.sin(a * rad) * 164;
    ctx.moveTo(-164,y);
    ctx.lineTo(164,y);
  }
  for (let i = 0; i < 12; i++) {
    const x = Math.sin(angle + i * Math.PI / 12) * 164;
    ctx.moveTo(0,-164);
    ctx.ellipse(0,0,Math.abs(x),164,0,-Math.PI/2,Math.PI/2,x < 0);
  }
  ctx.stroke();
  ctx.fillStyle = '#adf58d';
  ctx.beginPath();
  for (const [x,y,z] of points) {
    const depth = z * cos - x * sin;
    if (depth <= 0) continue;
    const pos = (x * cos + z * sin) * 164;
    const size = .65 + depth * 1.1;
    ctx.fillRect(pos-size,-y*164-size,2*size,2*size);
  }
  ctx.restore();
  ctx.restore();
  ctx.save();
  ctx.translate(300,245);
  ctx.strokeStyle = '#9ee89988';
  ctx.beginPath();
  ctx.ellipse(0,0,214,208,0,0,Math.PI*2);
  ctx.stroke();
  labels.forEach((label, i) => {
    const phase = time * .000115 + i * Math.PI / 3 - .45;
    const x = 214 * Math.cos(phase), y = 208 * Math.sin(phase);
    const country = 'name' in label;
    ctx.font = '700 22px Arial, sans-serif';
    const w = Math.max(country ? 114 : 126, ctx.measureText(label.code).width + 61);
    ctx.fillStyle = country ? '#f3ede4' : '#d4f6c3';
    ctx.beginPath();
    ctx.roundRect(x-w/2,y-26,w,52,26);
    ctx.fill();
    drawMark(ctx,label.mark,x-w/2+24,y);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#122315';
    const tx = x-w/2+47;
    ctx.fillText(label.code,tx,y+(country ? -7 : 1));
    if (country) {
      ctx.font = '500 14px Arial, sans-serif';
      ctx.fillStyle = '#48634c';
      ctx.fillText(label.name,tx,y+13);
    }
  });
  ctx.restore();
}

export function SettlementMap() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const [paused,setPaused] = useState(true);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPaused(media.matches);
    sync();
    media.addEventListener('change',sync);
    return () => media.removeEventListener('change',sync);
  }, []);
  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.setTransform(2,0,0,2,0,0);
    draw(ctx,elapsed.current);
    if (paused) return;
    let frame = 0, last = 0;
    function tick(now: number) {
      if (!last) last = now;
      if (now - last >= 32) {
        elapsed.current += Math.min(now - last, 100);
        last = now;
        draw(ctx!,elapsed.current);
      }
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [paused]);
  return <div className="globe-stage">
    <canvas ref={canvas} width={1200} height={980} role="img"
      aria-label="Rotating Earth with flags of Ghana, Nigeria and the United States, currency codes GHS, NGN and USD, and Stellar, Base and Solana network marks." />
    <button type="button" aria-label={paused ? 'Play globe rotation' : 'Pause globe rotation'}
      onClick={() => setPaused(value => !value)}>
      {paused ? <Play size={17}/> : <Pause size={17}/>}
    </button>
  </div>;
}
