uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform float uTime;

varying float vHeight;
varying vec2 vUv;

void main() {
  float mixVal = clamp(vHeight * 1.1 + 0.5, 0.0, 1.0);
  vec3 col = mix(uColorSecondary, uColorPrimary, mixVal);

  float scanline = smoothstep(0.08, 0.0, abs(fract(vUv.y * 18.0 - uTime * 0.2) - 0.5));
  float alpha = 0.35 + scanline * 0.35 + mixVal * 0.25;

  float edge = smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x) *
               smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);

  gl_FragColor = vec4(col, alpha * edge);
}
