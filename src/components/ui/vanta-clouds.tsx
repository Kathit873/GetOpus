"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

const VERTEX_SHADER = `
void main() {
  gl_Position = vec4(position, 1.0);
}
`;

const FRAGMENT_SHADER = `
uniform vec2 iResolution;
uniform vec2 iMouse;
uniform float iTime;

uniform float speed;
uniform vec3 skyColor;
uniform vec3 cloudColor;
uniform vec3 cloudShadowColor;
uniform vec3 sunColor;
uniform vec3 sunlightColor;
uniform vec3 sunGlareColor;
uniform vec3 backgroundColor;

float hash(float p) {
  p = fract(p * 0.011);
  p *= (p + 7.5);
  p *= (p + p);
  return fract(p);
}

float noise(vec3 x) {
  vec3 p = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n = p.x + p.y * 57.0 + 113.0 * p.z;
  return mix(
    mix(
      mix(hash(n + 0.0), hash(n + 1.0), f.x),
      mix(hash(n + 57.0), hash(n + 58.0), f.x),
      f.y
    ),
    mix(
      mix(hash(n + 113.0), hash(n + 114.0), f.x),
      mix(hash(n + 170.0), hash(n + 171.0), f.x),
      f.y
    ),
    f.z
  );
}

const float constantTime = 1000.0;

float map5(in vec3 p) {
  vec3 speed1 = vec3(0.5, 0.01, 1.0) * 0.5 * speed;
  vec3 q = p - speed1 * (iTime + constantTime);
  float f;
  f  = 0.50000 * noise(q); q = q * 2.02;
  f += 0.25000 * noise(q); q = q * 2.03;
  f += 0.12500 * noise(q); q = q * 2.01;
  f += 0.06250 * noise(q); q = q * 2.02;
  f += 0.03125 * noise(q);
  return clamp(1.5 - p.y - 2.0 + 1.75 * f, 0.0, 1.0);
}

float map4(in vec3 p) {
  vec3 speed1 = vec3(0.5, 0.01, 1.0) * 0.5 * speed;
  vec3 q = p - speed1 * (iTime + constantTime);
  float f;
  f  = 0.50000 * noise(q); q = q * 2.02;
  f += 0.25000 * noise(q); q = q * 2.03;
  f += 0.12500 * noise(q); q = q * 2.01;
  f += 0.06250 * noise(q);
  return clamp(1.5 - p.y - 2.0 + 1.75 * f, 0.0, 1.0);
}

float map3(in vec3 p) {
  vec3 speed1 = vec3(0.5, 0.01, 1.0) * 0.5 * speed;
  vec3 q = p - speed1 * (iTime + constantTime);
  float f;
  f  = 0.50000 * noise(q); q = q * 2.02;
  f += 0.25000 * noise(q); q = q * 2.03;
  f += 0.12500 * noise(q);
  return clamp(1.5 - p.y - 2.0 + 1.75 * f, 0.0, 1.0);
}

float map2(in vec3 p) {
  vec3 speed1 = vec3(0.5, 0.01, 1.0) * 0.5 * speed;
  vec3 q = p - speed1 * (iTime + constantTime);
  float f;
  f  = 0.50000 * noise(q); q = q * 2.02;
  f += 0.25000 * noise(q);
  return clamp(1.5 - p.y - 2.0 + 1.75 * f, 0.0, 1.0);
}

vec3 sundir = normalize(vec3(-1.0, 0.0, -1.0));

vec4 integrate(in vec4 sum, in float dif, in float den, in vec3 bgcol, in float t) {
  vec3 lin = cloudColor * 1.4 + sunlightColor * dif;
  vec4 col = vec4(mix(vec3(1.0, 0.95, 0.8), cloudShadowColor, den), den);
  col.xyz *= lin;
  col.xyz = mix(col.xyz, bgcol, 1.0 - exp(-0.003 * t * t));
  col.a *= 0.4;
  col.rgb *= col.a;
  return sum + col * (1.0 - sum.a);
}

#define MARCH(STEPS, MAPLOD) for (int i = 0; i < STEPS; i++) { vec3 pos = ro + t * rd; if (pos.y < -3.0 || pos.y > 2.0 || sum.a > 0.99) break; float den = MAPLOD(pos); if (den > 0.01) { float dif = clamp((den - MAPLOD(pos + 0.3 * sundir)) / 0.6, 0.0, 1.0); sum = integrate(sum, dif, den, bgcol, t); } t += max(0.075, 0.02 * t); }

vec4 raymarch(in vec3 ro, in vec3 rd, in vec3 bgcol) {
  vec4 sum = vec4(0.0);
  float t = 0.0;

  MARCH(20, map5);
  MARCH(25, map4);
  MARCH(30, map3);
  MARCH(40, map2);

  return clamp(sum, 0.0, 1.0);
}

mat3 setCamera(in vec3 ro, in vec3 ta, float cr) {
  vec3 cw = normalize(ta - ro);
  vec3 cp = vec3(sin(cr), cos(cr), 0.0);
  vec3 cu = normalize(cross(cw, cp));
  vec3 cv = normalize(cross(cu, cw));
  return mat3(cu, cv, cw);
}

vec4 render(in vec3 ro, in vec3 rd) {
  float sun = clamp(dot(sundir, rd), 0.0, 1.0);
  vec3 col = skyColor - rd.y * 0.2 * vec3(1.0, 0.5, 1.0) + 0.15 * 0.5;
  col += 0.2 * sunColor * pow(sun, 8.0);

  vec4 res = raymarch(ro, rd, col);
  col = col * (1.0 - res.w) + res.xyz;

  col += 0.2 * sunGlareColor * pow(sun, 3.0);
  return vec4(mix(backgroundColor, col, 1.0), 1.0);
}

void main() {
  vec2 p = (-iResolution.xy + 2.0 * gl_FragCoord.xy) / iResolution.y;

  vec2 m = iMouse.xy / max(iResolution.xy, vec2(1.0));
  m.y = (1.0 - m.y) * 0.33 + 0.28;

  m.x *= 0.25;
  m.x += sin(iTime * 0.1 + 3.1415) * 0.25 + 0.25;

  vec3 ro = 4.0 * normalize(vec3(sin(3.0 * m.x), 0.4 * m.y, cos(3.0 * m.x)));
  vec3 ta = vec3(0.0, -1.0, 0.0);
  mat3 ca = setCamera(ro, ta, 0.0);
  vec3 rd = ca * normalize(vec3(p.xy, 1.5));

  gl_FragColor = render(ro, rd);
}
`;

function colorToVec3(hex: string): THREE.Vector3 {
  const c = new THREE.Color(hex);
  return new THREE.Vector3(c.r, c.g, c.b);
}

export interface VantaCloudsProps {
  children?: React.ReactNode;
  className?: string;
  backgroundColor?: string;
  skyColor?: string;
  cloudColor?: string;
  cloudShadowColor?: string;
  sunColor?: string;
  sunlightColor?: string;
  sunGlareColor?: string;
  speed?: number;
  scale?: number;
  scaleMobile?: number;
}

/**
 * Interactive volumetric clouds WebGL backdrop based on Vanta Clouds,
 * tuned by default to the GetOpus palette (#0F0A3A Indigo, #FF6240 Orange, #D8D2C7 Cream).
 */
export function VantaClouds({
  children,
  className,
  backgroundColor = "#0F0A3A",
  skyColor = "#0F0A3A",
  cloudColor = "#7B738F",
  cloudShadowColor = "#130D47",
  sunColor = "#FF6240",
  sunlightColor = "#FF6240",
  sunGlareColor = "#D8D2C7",
  speed = 0.85,
  scale = 3,
  scaleMobile = 10,
}: VantaCloudsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const canvas = renderer.domElement;
    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.zIndex = "0";
    canvas.style.pointerEvents = "none";
    canvas.setAttribute("aria-hidden", "true");
    el.prepend(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.Camera();
    camera.position.z = 1;

    const uniforms = {
      iTime: { value: 1 },
      iResolution: { value: new THREE.Vector2(1, 1) },
      iMouse: { value: new THREE.Vector2(0, 0) },
      speed: { value: speed },
      skyColor: { value: colorToVec3(skyColor) },
      cloudColor: { value: colorToVec3(cloudColor) },
      cloudShadowColor: { value: colorToVec3(cloudShadowColor) },
      sunColor: { value: colorToVec3(sunColor) },
      sunlightColor: { value: colorToVec3(sunlightColor) },
      sunGlareColor: { value: colorToVec3(sunGlareColor) },
      backgroundColor: { value: colorToVec3(backgroundColor) },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let width = Math.max(el.offsetWidth, 200);
    let height = Math.max(el.offsetHeight, 200);
    let activeScale = scale;
    let mouseX = width / 2;
    let mouseY = height / 2;
    let mouseEaseX = mouseX;
    let mouseEaseY = mouseY;

    const updateSize = () => {
      if (!renderer) return;
      width = Math.max(el.offsetWidth, 200);
      height = Math.max(el.offsetHeight, 200);
      const isMobile =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        ) || window.innerWidth < 600;
      activeScale = isMobile ? scaleMobile : scale;
      const dpr = (window.devicePixelRatio || 1) / activeScale;

      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      uniforms.iResolution.value.set(width / activeScale, height / activeScale);
      uniforms.iMouse.value.set(
        mouseEaseX / activeScale,
        mouseEaseY / activeScale
      );
    };

    updateSize();

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        mouseX = x;
        mouseY = y;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const rect = el.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const y = e.touches[0].clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        mouseX = x;
        mouseY = y;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    const ro = new ResizeObserver(updateSize);
    ro.observe(el);

    let inView = true;
    let rafId = 0;
    let t = 0;
    let prevNow = performance.now();

    const renderFrame = (now: number) => {
      if (!renderer) return;
      const dt = Math.max(0.2, Math.min((now - prevNow) / (1000 / 60), 5));
      prevNow = now;
      t += speed * dt;
      uniforms.iTime.value = 0.016667 * t;

      if (
        Math.abs(mouseEaseX - mouseX) + Math.abs(mouseEaseY - mouseY) >
        0.1
      ) {
        mouseEaseX += 0.05 * (mouseX - mouseEaseX);
        mouseEaseY += 0.05 * (mouseY - mouseEaseY);
        uniforms.iMouse.value.set(
          mouseEaseX / activeScale,
          mouseEaseY / activeScale
        );
      }

      if (inView) {
        renderer.render(scene, camera);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(el);

    // Paint initial frame immediately
    renderer.render(scene, camera);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      canvas.remove();
    };
  }, [
    backgroundColor,
    skyColor,
    cloudColor,
    cloudShadowColor,
    sunColor,
    sunlightColor,
    sunGlareColor,
    speed,
    scale,
    scaleMobile,
  ]);

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor }}
      className={cn("relative overflow-hidden", className)}
    >
      {children}
    </div>
  );
}

export default VantaClouds;
