uniform float uTime;
uniform vec2 uMouse;
uniform float uPixelRatio;

attribute float aBrightness;
attribute float aCharIndex;
attribute float aSeed;

varying float vBrightness;
varying float vCharIndex;
varying float vDepth;

void main() {
  vBrightness = aBrightness;
  vCharIndex = aCharIndex;

  vec3 pos = position;

  // True 3D sculptural face relief along Z-axis based on brightness
  float relief = aBrightness * 0.95;

  // Subtle organic wave distortion
  float wave = sin(pos.x * 2.2 + uTime * 1.4 + aSeed * 6.2831) * 0.035;
  float ripple = cos(pos.y * 2.5 - uTime * 1.1) * 0.025;

  // Mouse-tracking 3D tilt
  float tiltX = uMouse.y * 0.22;
  float tiltY = uMouse.x * 0.28;

  pos.z += relief + wave + ripple;

  // Rotate around Y and X for smooth 3D tilt
  float cy = cos(tiltY);
  float sy = sin(tiltY);
  float cx = cos(tiltX);
  float sx = sin(tiltX);

  vec3 rotated;
  rotated.x = pos.x * cy + pos.z * sy;
  rotated.z = -pos.x * sy + pos.z * cy;
  rotated.y = pos.y * cx - rotated.z * sx;
  rotated.z = pos.y * sx + rotated.z * cx;

  vDepth = clamp((rotated.z + 0.4) / 1.4, 0.0, 1.0);

  vec4 mvPosition = modelViewMatrix * vec4(rotated, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  float baseSize = mix(11.0, 21.0, aBrightness);
  gl_PointSize = baseSize * uPixelRatio * (3.6 / max(-mvPosition.z, 1.0));
}
