'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { land } from './land';

const labels = ['Ghana · GHS', 'Stellar', 'Nigeria · NGN', 'Base', 'USA · USD', 'Solana'];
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
  ctx.font = '600 20px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  labels.forEach((label, i) => {
    const phase = time * .000115 + i * Math.PI / 3 - .45;
    const x = 214 * Math.cos(phase), y = 208 * Math.sin(phase);
    const w = ctx.measureText(label).width + 32;
    ctx.fillStyle = i % 2 ? '#b8f398' : '#f3ede4';
    ctx.beginPath();
    ctx.roundRect(x-w/2,y-21,w,42,21);
    ctx.fill();
    ctx.fillStyle = '#122315';
    ctx.fillText(label,x,y+1);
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
      aria-label="Rotating Earth with Ghanaian cedis, Nigerian naira and US dollars, and the Stellar, Base and Solana networks." />
    <button type="button" aria-label={paused ? 'Play globe rotation' : 'Pause globe rotation'}
      onClick={() => setPaused(value => !value)}>
      {paused ? <Play size={17}/> : <Pause size={17}/>}
    </button>
  </div>;
}
