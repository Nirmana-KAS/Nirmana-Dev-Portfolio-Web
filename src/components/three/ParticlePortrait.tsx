"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type Sample = { uv: Float32Array; color: Float32Array; start: Float32Array; rand: Float32Array; count: number; aspect: number };

/** Reads the image's pixels and keeps every visible one as a particle. */
async function sampleImage(url: string, step: number): Promise<Sample> {
  const img = new Image();
  img.src = url;
  await img.decode();
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, w, h).data;

  const uv: number[] = [];
  const color: number[] = [];
  let seed = 1337;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4;
      if (data[i + 3] < 140) continue;
      uv.push(x / w - 0.5, 0.5 - y / h);
      color.push(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
    }
  }
  const count = uv.length / 2;
  const start = new Float32Array(count * 2);
  const rand = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 0.55 + rnd() * 0.75;
    start[i * 2] = Math.cos(a) * r;
    start[i * 2 + 1] = Math.sin(a) * r;
    rand[i] = rnd();
  }
  return { uv: new Float32Array(uv), color: new Float32Array(color), start, rand, count, aspect: w / h };
}

const vertex = /* glsl */ `
uniform float uProgress; uniform float uTime; uniform float uScale; uniform float uPx;
uniform vec2 uMouse; uniform float uHover; uniform float uAspect;
attribute vec2 aUv; attribute vec2 aStart; attribute vec3 aColor; attribute float aRand;
varying vec3 vColor; varying float vAlpha;
float ease(float t){ return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.) / 2.; }
void main(){
  vec2 target = vec2(aUv.x * uAspect, aUv.y) * uScale;
  vec2 from = aStart * uScale * 1.4;
  float local = clamp((uProgress - aRand * 0.35) / 0.65, 0., 1.);
  float k = ease(local);
  vec2 p = mix(from, target, k);
  // swirl while travelling
  float sw = (1. - k) * 2.2 * (aRand - .5);
  p = mat2(cos(sw), -sin(sw), sin(sw), cos(sw)) * p;
  // idle shimmer
  p += vec2(sin(uTime * 1.3 + aRand * 40.), cos(uTime * 1.1 + aRand * 31.)) * 0.6;
  // cursor repulsion
  vec2 d = p - uMouse;
  float dist = length(d);
  float r = uScale * 0.16;
  float f = smoothstep(r, 0., dist) * uHover * k;
  p += normalize(d + 1e-4) * f * r * 0.55;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0., 1.);
  gl_PointSize = uPx * (0.85 + aRand * 0.4) * (1. + f * 0.8);
  vec3 tint = mix(vec3(.65,.55,.98), vec3(.13,.83,.93), aUv.y + .5);
  float l = dot(aColor, vec3(.299,.587,.114));
  vColor = mix(aColor * 1.18, tint * (0.35 + l), 0.28 + f * 0.6);
  vAlpha = mix(0.0, 1.0, smoothstep(0., .25, uProgress)) * (0.75 + 0.25 * k);
}`;

const fragment = /* glsl */ `
varying vec3 vColor; varying float vAlpha;
void main(){
  vec2 c = gl_PointCoord - .5;
  float d = length(c);
  if (d > .5) discard;
  gl_FragColor = vec4(vColor, vAlpha * smoothstep(.5, .2, d));
}`;

function Points({ sample, goal }: { sample: Sample; goal: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { size, gl } = useThree();
  const hover = useRef(0);
  const over = useRef(false);
  const mouse = useRef(new THREE.Vector2(9999, 9999));

  useEffect(() => {
    const el = gl.domElement;
    const enter = () => (over.current = true);
    const leave = () => (over.current = false);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [gl]);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uScale: { value: 1 },
      uPx: { value: 2 },
      uMouse: { value: new THREE.Vector2(9999, 9999) },
      uHover: { value: 0 },
      uAspect: { value: sample.aspect },
    }),
    [sample.aspect],
  );

  useFrame((state, delta) => {
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uTime.value += delta;
    u.uProgress.value += (goal - u.uProgress.value) * Math.min(1, delta * (goal > u.uProgress.value ? 1.1 : 2.4));
    // fit the portrait inside the canvas (orthographic: 1 unit = 1 CSS px)
    const scale = Math.min(size.height * 0.94, (size.width * 0.94) / sample.aspect);
    u.uScale.value = scale;
    u.uPx.value = Math.max(1.6, (scale / Math.sqrt(sample.count / sample.aspect)) * 1.25) * gl.getPixelRatio();
    hover.current += ((over.current ? 1 : 0) - hover.current) * 0.08;
    mouse.current.set((state.pointer.x * size.width) / 2, (state.pointer.y * size.height) / 2);
    u.uHover.value = hover.current;
    u.uMouse.value.lerp(mouse.current, 0.25);
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[new Float32Array(sample.count * 3), 3]} />
        <bufferAttribute attach="attributes-aUv" args={[sample.uv, 2]} />
        <bufferAttribute attach="attributes-aStart" args={[sample.start, 2]} />
        <bufferAttribute attach="attributes-aColor" args={[sample.color, 3]} />
        <bufferAttribute attach="attributes-aRand" args={[sample.rand, 1]} />
      </bufferGeometry>
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent depthWrite={false} />
    </points>
  );
}

export default function ParticlePortrait({ src, assembled, onReady }: { src: string; assembled: boolean; onReady?: (count: number) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [sample, setSample] = useState<Sample | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let alive = true;
    const step = window.innerWidth < 768 ? 2 : 1;
    sampleImage(src, step).then((s) => {
      if (!alive) return;
      setSample(s);
      onReady?.(s.count);
    });
    return () => {
      alive = false;
    };
  }, [src, onReady]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      {sample && (
        <Canvas orthographic camera={{ position: [0, 0, 10], zoom: 1 }} dpr={[1, 2]} gl={{ antialias: false, alpha: true }} frameloop={visible ? "always" : "never"}>
          <Points sample={sample} goal={visible && assembled ? 1 : 0} />
        </Canvas>
      )}
    </div>
  );
}
