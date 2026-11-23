import React, { useEffect, useRef } from 'react';

export interface LiquidGradientBackgroundProps {
  readonly color1?: string;
  readonly color2?: string;
  readonly color3?: string;
  readonly speed?: number;
  readonly distortion?: number;
  readonly swirl?: number;
  readonly swirlIterations?: number;
  readonly softness?: number;
  readonly proportion?: number;
  readonly scale?: number;
  readonly rotation?: number;
  readonly noiseOpacity?: number;
  readonly className?: string;
}

const VERTEX_SHADER = `#version 300 es
layout(location = 0) in vec4 a_position;
void main() {
  gl_Position = a_position;
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform float u_time;
uniform float u_pixelRatio;
uniform vec2 u_resolution;

uniform float u_scale;
uniform float u_rotation;
uniform vec4 u_color1;
uniform vec4 u_color2;
uniform vec4 u_color3;
uniform float u_proportion;
uniform float u_softness;
uniform float u_shape;
uniform float u_shapeScale;
uniform float u_distortion;
uniform float u_swirl;
uniform float u_swirlIterations;

out vec4 fragColor;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));

  vec2 u = f * f * (3.0 - 2.0 * f);

  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

vec4 blend_colors(vec4 c1, vec4 c2, vec4 c3, float mixer, float edgesWidth, float edge_blur) {
  vec3 color1 = c1.rgb * c1.a;
  vec3 color2 = c2.rgb * c2.a;
  vec3 color3 = c3.rgb * c3.a;

  float r1 = smoothstep(0.0 + 0.35 * edgesWidth, 0.7 - 0.35 * edgesWidth + 0.5 * edge_blur, mixer);
  float r2 = smoothstep(0.3 + 0.35 * edgesWidth, 1.0 - 0.35 * edgesWidth + edge_blur, mixer);

  vec3 blended_color_2 = mix(color1, color2, r1);
  float blended_opacity_2 = mix(c1.a, c2.a, r1);

  vec3 c = mix(blended_color_2, color3, r2);
  float o = mix(blended_opacity_2, c3.a, r2);
  return vec4(c, o);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;

  float t = 0.5 * u_time;
  float noise_scale = 0.0005 + 0.006 * u_scale;

  uv -= 0.5;
  uv *= (noise_scale * u_resolution);
  uv = rotate(uv, u_rotation * 0.5 * PI);
  uv /= u_pixelRatio;
  uv += 0.5;

  float n1 = noise(uv * 1.0 + t);
  float n2 = noise(uv * 2.0 - t);
  float angle = n1 * TWO_PI;
  uv.x += 4.0 * u_distortion * n2 * cos(angle);
  uv.y += 4.0 * u_distortion * n2 * sin(angle);

  float iterations_number = ceil(clamp(u_swirlIterations, 1.0, 30.0));
  for (float i = 1.0; i <= iterations_number; i++) {
    uv.x += clamp(u_swirl, 0.0, 2.0) / i * cos(t + i * 1.5 * uv.y);
    uv.y += clamp(u_swirl, 0.0, 2.0) / i * cos(t + i * 1.0 * uv.x);
  }

  float proportion = clamp(u_proportion, 0.0, 1.0);

  float shape = 0.0;
  float mixer = 0.0;
  if (u_shape < 0.5) {
    vec2 checks_shape_uv = uv * (0.5 + 3.5 * u_shapeScale);
    shape = 0.5 + 0.5 * sin(checks_shape_uv.x) * cos(checks_shape_uv.y);
    mixer = shape + 0.48 * sign(proportion - 0.5) * pow(abs(proportion - 0.5), 0.5);
  } else if (u_shape < 1.5) {
    vec2 stripes_shape_uv = uv * (0.25 + 3.0 * u_shapeScale);
    float f = fract(stripes_shape_uv.y);
    shape = smoothstep(0.0, 0.55, f) * smoothstep(1.0, 0.45, f);
    mixer = shape + 0.48 * sign(proportion - 0.5) * pow(abs(proportion - 0.5), 0.5);
  } else {
    float sh = 1.0 - uv.y;
    sh -= 0.5;
    sh /= (noise_scale * u_resolution.y);
    sh += 0.5;
    float shape_scaling = 0.2 * (1.0 - u_shapeScale);
    shape = smoothstep(0.45 - shape_scaling, 0.55 + shape_scaling, sh + 0.3 * (proportion - 0.5));
    mixer = shape;
  }

  vec4 color_mix = blend_colors(u_color1, u_color2, u_color3, mixer, 1.0 - clamp(u_softness, 0.0, 1.0), 0.01 + 0.01 * u_scale);

  fragColor = vec4(color_mix.rgb, color_mix.a);
}
`;

function parseColorToVec4(
  color: string,
  fallback: [number, number, number, number] = [0, 0, 0, 1]
): [number, number, number, number] {
  if (!color) return fallback;
  const trimmed = color.trim().toLowerCase();

  if (trimmed.startsWith('#')) {
    let hex = trimmed.slice(1);
    if (hex.length === 3) {
      hex = hex.split('').map((c) => c + c).join('');
    }
    if (hex.length === 6) {
      hex += 'ff';
    }
    if (hex.length === 8) {
      const r = parseInt(hex.slice(0, 2), 16) / 255;
      const g = parseInt(hex.slice(2, 4), 16) / 255;
      const b = parseInt(hex.slice(4, 6), 16) / 255;
      const a = parseInt(hex.slice(6, 8), 16) / 255;
      return [r, g, b, a];
    }
  }

  const rgbMatch = trimmed.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/);
  if (rgbMatch) {
    const r = parseInt(rgbMatch[1], 10) / 255;
    const g = parseInt(rgbMatch[2], 10) / 255;
    const b = parseInt(rgbMatch[3], 10) / 255;
    const a = rgbMatch[4] !== undefined ? parseFloat(rgbMatch[4]) : 1;
    return [r, g, b, a];
  }

  return fallback;
}

export const LiquidGradientBackground: React.FC<LiquidGradientBackgroundProps> = ({
  color1 = '#000000',
  color2 = '#7c3aed', // Studio signature accent purple wave
  color3 = '#000000',
  speed = 0.35,
  distortion = 0.5,
  swirl = 0.8,
  swirlIterations = 10,
  softness = 0.6,
  proportion = 0.6,
  scale = 0.1,
  rotation = 140,
  noiseOpacity = 0.14,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const effectiveSpeed = prefersReducedMotion ? 0.05 : speed;

    let gl: WebGL2RenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      return;
    }

    const createShader = (type: number, source: string) => {
      if (!gl) return null;
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertShader = createShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragShader = createShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertShader || !fragShader) return;

    const program = gl.createProgram();
    if (!program) return;

    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uPixelRatio = gl.getUniformLocation(program, 'u_pixelRatio');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uScale = gl.getUniformLocation(program, 'u_scale');
    const uRotation = gl.getUniformLocation(program, 'u_rotation');
    const uColor1 = gl.getUniformLocation(program, 'u_color1');
    const uColor2 = gl.getUniformLocation(program, 'u_color2');
    const uColor3 = gl.getUniformLocation(program, 'u_color3');
    const uProportion = gl.getUniformLocation(program, 'u_proportion');
    const uSoftness = gl.getUniformLocation(program, 'u_softness');
    const uShape = gl.getUniformLocation(program, 'u_shape');
    const uShapeScale = gl.getUniformLocation(program, 'u_shapeScale');
    const uDistortion = gl.getUniformLocation(program, 'u_distortion');
    const uSwirl = gl.getUniformLocation(program, 'u_swirl');
    const uSwirlIterations = gl.getUniformLocation(program, 'u_swirlIterations');

    gl.useProgram(program);

    const vec1 = parseColorToVec4(color1, [0, 0, 0, 1]);
    const vec2 = parseColorToVec4(color2, [0.486, 0.227, 0.929, 1]); // #7c3aed
    const vec3 = parseColorToVec4(color3, [0, 0, 0, 1]);

    gl.uniform4fv(uColor1, vec1);
    gl.uniform4fv(uColor2, vec2);
    gl.uniform4fv(uColor3, vec3);
    gl.uniform1f(uScale, scale);
    gl.uniform1f(uRotation, (rotation * Math.PI) / 180);
    gl.uniform1f(uProportion, proportion);
    gl.uniform1f(uSoftness, softness);
    gl.uniform1f(uShape, 2.0); // Edge shape mode
    gl.uniform1f(uShapeScale, 0.8);
    gl.uniform1f(uDistortion, distortion);
    gl.uniform1f(uSwirl, swirl);
    gl.uniform1f(uSwirlIterations, swirlIterations);

    let animationFrameId: number;
    let totalTime = 0;
    let lastTime = performance.now();

    const handleResize = () => {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(canvas);
    handleResize();

    const render = (now: number) => {
      if (!gl || !program) return;
      const delta = (now - lastTime) * 0.001;
      lastTime = now;
      totalTime += delta * effectiveSpeed;

      gl.useProgram(program);
      gl.uniform1f(uTime, totalTime);
      gl.uniform1f(uPixelRatio, Math.min(window.devicePixelRatio || 1, 2));
      gl.uniform2f(uResolution, canvas.width, canvas.height);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (gl && program) {
        gl.deleteProgram(program);
        gl.deleteShader(vertShader);
        gl.deleteShader(fragShader);
        gl.deleteBuffer(posBuffer);
      }
    };
  }, [
    color1,
    color2,
    color3,
    speed,
    distortion,
    swirl,
    swirlIterations,
    softness,
    proportion,
    scale,
    rotation,
  ]);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none bg-black ${className}`}
    >
      {/* 1. Underlying moving liquid organic gradient orbs matching studio accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main luminous purple accent wave orb */}
        <div
          className="absolute -top-[15%] right-[5%] w-[680px] h-[520px] rounded-full bg-[#7c3aed]/40 blur-[120px] md:blur-[150px] animate-liquid-1 transform-gpu mix-blend-screen"
        />
        {/* Secondary supportive glowing violet wave orb */}
        <div
          className="absolute top-[20%] left-[8%] w-[540px] h-[420px] rounded-full bg-[#9333ea]/30 blur-[110px] md:blur-[140px] animate-liquid-2 transform-gpu mix-blend-screen"
        />
        {/* Subtle lavender-tinted atmospheric depth orb */}
        <div
          className="absolute -top-[5%] left-[30%] w-[500px] h-[360px] rounded-full bg-[#a855f7]/20 blur-[130px] animate-liquid-3 transform-gpu mix-blend-screen"
        />
      </div>

      {/* 2. WebGL2 dynamic liquid mesh shader canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block object-cover transform-gpu opacity-90 mix-blend-screen"
        style={{ width: '100%', height: '100%' }}
      />

      {/* 3. High-definition film grain noise overlay */}
      {noiseOpacity > 0 && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none mix-blend-overlay"
          style={{ opacity: noiseOpacity }}
          aria-hidden="true"
        >
          <filter id="liquid-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#liquid-noise)" />
        </svg>
      )}

      {/* 4. Smooth gradient fade to obsidian black at the bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </div>
  );
};
