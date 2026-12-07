"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface LiveGradientCanvasProps {
  className?: string;
  /** Overall glow intensity (0.15 - 0.6). Keep subtle for editorial clarity. */
  intensity?: number;
  /** Animation speed multiplier (0.15 - 0.5). */
  speed?: number;
  /** Seed offset so multiple sections don't look identical. */
  seed?: number;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_intensity;
  uniform float u_seed;

  // Smooth organic domain-warped gradient in Fiture Health palette
  float wave(vec2 p, float t) {
    float v = 0.0;
    v += sin(p.x * 2.1 + t * 0.7 + sin(p.y * 1.7 - t * 0.4));
    v += sin(p.y * 1.9 - t * 0.55 + cos(p.x * 1.5 + t * 0.35));
    v += sin((p.x + p.y) * 1.3 + t * 0.45);
    return v / 3.0;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    // Aspect-corrected coordinates
    vec2 p = uv - 0.5;
    p.x *= u_resolution.x / max(u_resolution.y, 1.0);

    float t = u_time + u_seed * 11.3;

    // Gentle two-layer domain warp for fluid, non-repetitive silk motion
    vec2 warp = vec2(
      wave(p * 1.15 + vec2(0.4, -0.2), t * 0.65),
      wave(p * 1.15 + vec2(-0.3, 0.5), t * 0.55 + 2.1)
    );

    float flowA = wave(p * 1.05 + warp * 0.45, t * 0.5);
    float flowB = wave(p * 1.35 - warp * 0.35 + vec2(1.2, -0.8), t * 0.4);

    // Normalize to 0..1 with soft easing
    float mA = smoothstep(-0.65, 0.85, flowA);
    float mB = smoothstep(-0.55, 0.9, flowB);

    // Subtle radial vignette so edges settle naturally into brand deep teal (#053A42 -> #074852)
    float dist = length(uv - vec2(0.5, 0.42));
    float vignette = 1.0 - smoothstep(0.2, 0.95, dist);

    // Fiture Health brand teal palette
    vec3 tealDeep = vec3(0.0196, 0.2275, 0.2588); // #053A42 (teal-950)
    vec3 tealBase = vec3(0.0275, 0.2824, 0.3216); // #074852 (teal-900)
    vec3 deepTeal = vec3(0.0392, 0.4824, 0.5333); // #0A7B88 (teal-700)
    vec3 softMint = vec3(0.6078, 0.8745, 0.8745); // #9BDFDF (mint-cta)

    vec3 color = mix(tealDeep, tealBase, 0.5 + 0.5 * vignette);
    color = mix(color, deepTeal, mA * u_intensity * (0.45 + 0.55 * vignette));
    color = mix(color, softMint, mB * mA * u_intensity * 0.38 * (0.35 + 0.65 * vignette));

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const LiveGradientCanvas = React.memo(function LiveGradientCanvas({
  className,
  intensity = 0.32,
  speed = 0.28,
  seed = 1.0,
}: LiveGradientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const intensityLoc = gl.getUniformLocation(program, "u_intensity");
    const seedLoc = gl.getUniformLocation(program, "u_seed");

    const startTime = performance.now();

    const drawNow = (now: number) => {
      const elapsed = ((now - startTime) / 1000) * speed;
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform1f(intensityLoc, intensity);
      gl.uniform1f(seedLoc, seed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      // Render at half DPR (capped) — soft gradient needs zero sharp edges and runs effortlessly at 60fps
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.5;
      const w = Math.max(1, Math.floor(rect.width * scale));
      const h = Math.max(1, Math.floor(rect.height * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        // Immediately redraw on resize so the cleared WebGL buffer never flashes empty
        drawNow(performance.now());
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" }
    );
    io.observe(canvas);

    let rafId = 0;

    const renderFrame = (now: number) => {
      if (isVisible) {
        drawNow(now);
      }
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [intensity, speed, seed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className
      )}
    />
  );
});
