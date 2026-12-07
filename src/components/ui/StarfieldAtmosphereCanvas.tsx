"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface StarfieldAtmosphereCanvasProps {
  className?: string;
  /** Show the upper atmospheric light bloom (Homepage only). Other pages show normal starfield. */
  showLight?: boolean;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_showLight;

  // Deterministic 2D hash for crisp procedural starfield
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  vec2 hash22(vec2 p) {
    float n = sin(dot(p, vec2(41.0, 289.0)));
    return fract(vec2(262144.0, 32768.0) * n);
  }

  // Smooth organic atmospheric wave for the Xweather-style light bloom
  float atmWave(vec2 p, float t) {
    float v = 0.0;
    v += sin(p.x * 1.9 + t * 0.35 + sin(p.y * 1.5 - t * 0.25));
    v += sin(p.y * 1.7 - t * 0.28 + cos(p.x * 1.4 + t * 0.22));
    v += sin((p.x - p.y) * 1.2 + t * 0.2);
    return v / 3.0;
  }

  // Single parallax star layer
  float starLayer(vec2 pixelPos, float cellSize, vec2 drift, float t, float density, float maxRadius) {
    vec2 pos = pixelPos + drift * t;
    vec2 cell = floor(pos / cellSize);
    vec2 local = fract(pos / cellSize) - 0.5;

    float rnd = hash21(cell);
    if (rnd < density) return 0.0;

    vec2 jitter = (hash22(cell + 17.3) - 0.5) * 0.72;
    vec2 delta = (local - jitter) * cellSize;
    float d = length(delta);

    float starSize = mix(0.55, maxRadius, hash21(cell + 53.1));
    float core = smoothstep(starSize, 0.0, d);
    float halo = exp(-d * d / max(starSize * starSize * 1.8, 0.25)) * 0.35;

    // Gentle twinkle
    float phase = hash21(cell + 91.7) * 6.2831;
    float speed = 0.6 + hash21(cell + 12.4) * 1.1;
    float twinkle = 0.58 + 0.42 * sin(t * speed + phase);

    float brightness = mix(0.35, 1.0, hash21(cell + 31.9));
    return (core + halo) * twinkle * brightness;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 px = gl_FragCoord.xy;
    float t = u_time;

    // Base Fiture Health brand deep teal sky (#053A42 -> #074852)
    vec3 tealDeep = vec3(0.0196, 0.2275, 0.2588);  // #053A42 (teal-950)
    vec3 tealBase = vec3(0.0275, 0.2824, 0.3216);  // #074852 (teal-900)
    vec3 deepTeal = vec3(0.0392, 0.4824, 0.5333);  // #0A7B88 (teal-700)
    vec3 mintCta  = vec3(0.6078, 0.8745, 0.8745);  // #9BDFDF (mint-cta)
    vec3 iceGlow  = vec3(0.8980, 1.0000, 1.0000);  // #E5FFFF (ice)

    vec3 color = mix(tealDeep, tealBase, smoothstep(0.0, 1.0, uv.y));

    // Homepage-only atmospheric light bloom (Xweather geometry, Fiture Health palette)
    if (u_showLight > 0.5) {
      vec2 aspectUv = uv;
      aspectUv.x *= u_resolution.x / max(u_resolution.y, 1.0);

      // Slow organic drift matching Xweather's calm atmospheric pace
      float driftX = sin(t * 0.18) * 0.075;
      float driftY = cos(t * 0.14) * 0.025;

      // Primary upper atmospheric light dome (upper-left to center, fading smoothly downward)
      vec2 lightCenterA = vec2(0.38 + driftX, 0.88 + driftY);
      vec2 diffA = (uv - lightCenterA) * vec2(0.85, 1.45);
      float domeA = exp(-dot(diffA, diffA) * 3.1);

      // Secondary counter-drifting teal luminescence
      vec2 lightCenterB = vec2(0.66 - driftX * 0.8, 0.82 - driftY);
      vec2 diffB = (uv - lightCenterB) * vec2(0.95, 1.55);
      float domeB = exp(-dot(diffB, diffB) * 3.6);

      // Soft atmospheric cloud texture modulation
      float cloud = 0.78 + 0.22 * atmWave(aspectUv * 1.6, t * 0.45);

      // Seamless vertical falloff so bottom of footer settles smoothly into deep teal
      float verticalFade = smoothstep(0.08, 0.92, uv.y);

      float glowTeal = clamp((domeA * 0.72 + domeB * 0.55) * cloud * verticalFade, 0.0, 1.0);
      float glowMint = clamp(pow(domeA, 1.6) * 0.58 * cloud * verticalFade, 0.0, 1.0);
      float glowIce = clamp(pow(domeA, 2.8) * 0.34 * cloud * verticalFade, 0.0, 1.0);

      color = mix(color, deepTeal, glowTeal * 0.68);
      color = mix(color, mintCta, glowMint * 0.48);
      color = mix(color, iceGlow, glowIce * 0.36);
    }

    // 3-layer moving mint/ice starfield across the ENTIRE canvas
    // Calm diagonal drift speed matching Xweather
    float s1 = starLayer(px, 42.0, vec2(5.5, -2.8), t, 0.78, 1.15);
    float s2 = starLayer(px + 137.0, 68.0, vec2(9.5, -4.5), t, 0.82, 1.55);
    float s3 = starLayer(px + 311.0, 118.0, vec2(14.0, -6.5), t, 0.88, 2.05);

    float stars = s1 * 0.45 + s2 * 0.65 + s3 * 0.95;

    // Slight legibility softening near very bottom while keeping stars clearly visible everywhere
    float starVisibility = mix(0.62, 1.0, smoothstep(0.0, 0.55, uv.y));
    vec3 starColor = mix(mintCta, iceGlow, 0.65);
    color += starColor * stars * starVisibility * 0.85;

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

export function StarfieldAtmosphereCanvas({
  className,
  showLight = false,
}: StarfieldAtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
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
    const showLightLoc = gl.getUniformLocation(program, "u_showLight");

    const startTime = performance.now();

    const drawNow = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform1f(showLightLoc, showLight ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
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
      { rootMargin: "150px" }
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
  }, [showLight]);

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
}
