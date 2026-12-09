uniform float uTime;
uniform float uMode;

varying float vHeight;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 pos = position;

  float t = uTime;
  float h = 0.0;

  if (uMode < 0.5) {
    // Currency Wave / Financial terrain
    h = sin(pos.x * 1.6 + t * 1.4) * 0.38
      + cos(pos.y * 1.9 - t * 1.1) * 0.25
      + sin((pos.x * 2.4 - pos.y * 1.5) + t * 2.0) * 0.14;
  } else {
    // Stock pulse wave
    float pulse = exp(-pow(fract(pos.x * 0.25 - t * 0.25) - 0.5, 2.0) * 24.0);
    h = sin(pos.x * 1.2 + t) * 0.18 + pulse * 0.55;
  }

  pos.z += h;
  vHeight = h;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
