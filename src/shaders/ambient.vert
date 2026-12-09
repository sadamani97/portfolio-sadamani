uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;

varying float vElevation;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 pos = position;

  float scrollOffset = uScroll * 0.0015;
  float wave1 = sin(pos.x * 0.45 + uTime * 0.55 + scrollOffset) * 0.42;
  float wave2 = cos(pos.y * 0.52 + uTime * 0.42 - scrollOffset) * 0.35;
  float wave3 = sin((pos.x + pos.y) * 0.28 - uTime * 0.35) * 0.25;

  float dist = distance(pos.xy, uMouse * 4.5);
  float mouseRipple = exp(-dist * 0.35) * sin(dist * 2.4 - uTime * 2.5) * 0.45;

  float elevation = wave1 + wave2 + wave3 + mouseRipple;
  pos.z += elevation;
  vElevation = elevation;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
