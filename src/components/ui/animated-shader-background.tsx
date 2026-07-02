"use client";

import { useEffect, useRef } from "react";

const fragmentShader = `#version 300 es
precision highp float;

out vec4 fragColor;
uniform vec2 resolution;
uniform float time;
uniform vec2 pointer;
uniform float pointerActive;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotate = mat2(0.86, -0.5, 0.5, 0.86);
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = rotate * p * 2.02;
    amplitude *= 0.52;
  }
  return value;
}

float lineField(vec2 uv, float offset) {
  float wave = sin((uv.x * 1.45 + uv.y * 0.62 + offset) * 5.2);
  float beam = smoothstep(0.075, 0.0, abs(uv.y + wave * 0.045));
  return beam;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * resolution.xy) / min(resolution.x, resolution.y);
  vec2 mouse = (pointer - 0.5 * resolution.xy) / min(resolution.x, resolution.y);
  mouse.y *= -1.0;

  float t = time * 0.18;
  float drift = fbm(uv * 2.0 + vec2(t, -t * 0.65));
  float plasma = fbm(uv * 4.0 + drift + vec2(-t * 1.2, t));
  float pulse = 0.55 + 0.45 * sin(time * 0.9 + plasma * 4.0);

  float pointerGlow = pointerActive * smoothstep(0.78, 0.0, length(uv - mouse));
  float beamA = lineField(uv + vec2(0.15, -0.08), time * 0.22);
  float beamB = lineField(uv * mat2(0.95, -0.31, 0.31, 0.95) + vec2(-0.24, 0.16), -time * 0.18);

  vec3 black = vec3(0.015, 0.002, 0.035);
  vec3 deepPurple = vec3(0.13, 0.025, 0.28);
  vec3 violet = vec3(0.52, 0.18, 1.0);
  vec3 electric = vec3(0.77, 0.43, 1.0);
  vec3 whiteHot = vec3(0.94, 0.87, 1.0);

  vec3 color = mix(black, deepPurple, smoothstep(0.1, 1.0, plasma));
  color += violet * pow(max(plasma, 0.0), 2.35) * 0.62;
  color += electric * (beamA * 0.54 + beamB * 0.32) * pulse;
  color += whiteHot * pointerGlow * 0.22;

  float vignette = smoothstep(1.15, 0.18, length(uv));
  color *= vignette;
  color += vec3(0.34, 0.09, 0.75) * smoothstep(0.86, 0.0, length(uv - vec2(0.58, 0.35))) * 0.5;

  fragColor = vec4(color, 1.0);
}`;

const vertexShader = `#version 300 es
precision highp float;
in vec2 position;

void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
) {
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

export function AnimatedShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", { alpha: true });
    if (!gl) return;

    const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vertex || !fragment) return;

    const program = gl.createProgram();
    if (!program) return;

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolutionLocation = gl.getUniformLocation(program, "resolution");
    const timeLocation = gl.getUniformLocation(program, "time");
    const pointerLocation = gl.getUniformLocation(program, "pointer");
    const pointerActiveLocation = gl.getUniformLocation(program, "pointerActive");
    const pointer = { x: 0, y: 0, active: 0 };
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      pointer.x = canvas.width * 0.68;
      pointer.y = canvas.height * 0.42;
    };

    const updatePointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      pointer.x = (event.clientX - rect.left) * scaleX;
      pointer.y = (event.clientY - rect.top) * scaleY;
      pointer.active = 1;
    };

    const releasePointer = () => {
      pointer.active = 0;
    };

    const render = (now: number) => {
      gl.useProgram(program);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform1f(timeLocation, prefersReducedMotion ? 1.2 : now * 0.001);
      gl.uniform2f(pointerLocation, pointer.x, pointer.y);
      gl.uniform1f(pointerActiveLocation, pointer.active);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!prefersReducedMotion) {
        frame = requestAnimationFrame(render);
      }
    };

    resize();
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerleave", releasePointer);
    window.addEventListener("resize", resize);
    render(0);

    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", updatePointer);
      canvas.removeEventListener("pointerleave", releasePointer);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return <canvas ref={canvasRef} className="shader-canvas" aria-hidden="true" />;
}
