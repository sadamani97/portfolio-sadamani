uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform vec3 uColorBg;
uniform float uTime;

varying float vElevation;
varying vec2 vUv;

void main() {
  // Topographic contour lines
  float contour = abs(fract(vElevation * 3.5) - 0.5);
  float line = smoothstep(0.06, 0.0, contour);

  // Subtle grid lines
  vec2 grid = abs(fract(vUv * 28.0 - 0.5) - 0.5) / fwidth(vUv * 28.0);
  float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);

  float mixFactor = clamp(vElevation * 0.5 + 0.5, 0.0, 1.0);
  vec3 waveColor = mix(uColorSecondary, uColorPrimary, mixFactor);

  float edgeFade = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x) *
                   smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);

  float alpha = (line * 0.24 + gridLine * 0.05) * edgeFade;
  vec3 finalColor = mix(uColorBg, waveColor, clamp(alpha * 2.2, 0.0, 1.0));

  gl_FragColor = vec4(finalColor, alpha);
}
