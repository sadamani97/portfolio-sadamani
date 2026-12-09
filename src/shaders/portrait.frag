uniform sampler2D uAtlas;
uniform float uCharCount;
uniform vec3 uColorHighlight;
uniform vec3 uColorMidtone;
uniform vec3 uColorBg;

varying float vBrightness;
varying float vCharIndex;
varying float vDepth;

void main() {
  // Sample character cell from horizontal symbol atlas
  float cellWidth = 1.0 / uCharCount;
  vec2 uv = vec2(
    (vCharIndex + gl_PointCoord.x) * cellWidth,
    1.0 - gl_PointCoord.y
  );

  vec4 texel = texture2D(uAtlas, uv);
  if (texel.a < 0.12) discard;

  // Tint highlights with #38BDF8 and midtones with #818CF8 fading into #090D16
  vec3 tint = mix(uColorMidtone, uColorHighlight, smoothstep(0.25, 0.85, vBrightness));
  vec3 glowColor = mix(uColorBg, tint, clamp(0.45 + vDepth * 0.65, 0.0, 1.0));

  float alpha = texel.a * smoothstep(0.05, 0.95, vBrightness * 0.95 + 0.15);
  gl_FragColor = vec4(glowColor * 1.15, alpha);
}
