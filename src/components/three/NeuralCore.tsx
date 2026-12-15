"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

/** Deterministic PRNG so geometry is pure and stable between renders. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const vertex = /* glsl */ `
uniform float uTime; uniform vec2 uMouse; uniform float uScroll; uniform float uPixel;
attribute float aRand;
varying float vMix; varying float vAlpha;
${NOISE}
void main(){
  vec3 n = normalize(position);
  float t = uTime * 0.22;
  float d = snoise(n * 1.5 + vec3(t, t * 0.7, -t));
  float d2 = snoise(n * 4.2 - t * 1.4) * 0.28;
  vec3 m = normalize(vec3(uMouse * 1.3, 0.95));
  float md = pow(max(dot(n, m), 0.0), 7.0);
  float disp = (d + d2) * 0.26 + md * 0.38;
  vec3 p = position + n * disp;
  p += n * uScroll * (1.2 + aRand * 3.4);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uPixel * (1.2 + aRand * 2.4) / -mv.z;
  vMix = clamp(d * 0.5 + 0.5 + md * 0.6, 0.0, 1.0);
  vAlpha = (0.28 + 0.72 * smoothstep(-0.5, 0.7, d + md)) * (1.0 - clamp(uScroll * 0.9, 0.0, 0.95));
}`;

const fragment = /* glsl */ `
uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3;
varying float vMix; varying float vAlpha;
void main(){
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.05, r);
  vec3 col = vMix < 0.5 ? mix(uC1, uC2, vMix * 2.0) : mix(uC2, uC3, (vMix - 0.5) * 2.0);
  gl_FragColor = vec4(col, a * vAlpha);
}`;

function Core({ count }: { count: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const { gl } = useThree();

  const { positions, rand } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const rand = new Float32Array(count);
    const random = mulberry32(7);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const shell = i % 7 === 0;
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const R = shell ? 0.6 + random() * 0.9 : 1.55 + (random() - 0.5) * 0.04;
      positions.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
      rand[i] = random();
    }
    return { positions, rand };
  }, [count]);

  const ringGeo = useMemo(() => {
    const random = mulberry32(42);
    const make = (n: number, radius: number, spread: number) => {
      const arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const a = random() * Math.PI * 2;
        const rr = radius + (random() - 0.5) * spread;
        arr.set([Math.cos(a) * rr, (random() - 0.5) * spread * 0.25, Math.sin(a) * rr], i * 3);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
      return g;
    };
    return [make(1400, 2.35, 0.18), make(900, 2.85, 0.32)];
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uScroll: { value: 0 },
      uPixel: { value: 9 * Math.min(gl.getPixelRatio(), 2) },
      uC1: { value: new THREE.Color("#6d28d9") },
      uC2: { value: new THREE.Color("#a78bfa") },
      uC3: { value: new THREE.Color("#22d3ee") },
    }),
    [gl],
  );

  const target = useRef(new THREE.Vector2());
  useFrame((state, delta) => {
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uTime.value += delta;
    target.current.lerp(state.pointer, 0.06);
    u.uMouse.value.copy(target.current);
    const s = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.95)));
    u.uScroll.value += (s - u.uScroll.value) * 0.12;
    if (group.current) {
      group.current.rotation.y += delta * 0.07;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -target.current.y * 0.35, 0.05);
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, target.current.x * 0.15, 0.05);
    }
    if (rings.current) {
      rings.current.children[0].rotation.y -= delta * 0.12;
      rings.current.children[1].rotation.y += delta * 0.08;
      rings.current.scale.setScalar(1 + u.uScroll.value * 0.9);
    }
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aRand" args={[rand, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={mat}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <group ref={rings} rotation={[0.42, 0, -0.18]}>
        <points geometry={ringGeo[0]}>
          <pointsMaterial size={0.018} color="#22d3ee" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
        <points geometry={ringGeo[1]} rotation={[0.5, 0, 0.3]}>
          <pointsMaterial size={0.014} color="#a78bfa" transparent opacity={0.4} depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
      </group>
    </group>
  );
}

export default function NeuralCore() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // client-only component (loaded with ssr:false), so window is available here
  const [count] = useState(() => (window.innerWidth < 768 ? 7000 : 14000));

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible ? "always" : "never"}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
        fallback={<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(167,139,250,.22),rgba(34,211,238,.08)_35%,transparent_60%)]" />}
      >
        <Core count={count} />
      </Canvas>
    </div>
  );
}
