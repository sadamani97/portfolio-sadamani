export const waterVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const waterSimFragmentShader = /* glsl */ `
  uniform sampler2D uWaterTex;
  uniform vec2 uResolution;
  uniform vec2 uMouseUv;
  uniform float uDropStrength;
  uniform float uDropRadius;
  uniform float uDamping;

  varying vec2 vUv;

  void main() {
    vec2 texel = 1.0 / uResolution;

    vec4 center = texture2D(uWaterTex, vUv);
    float left = texture2D(uWaterTex, clamp(vUv - vec2(texel.x, 0.0), 0.0, 1.0)).r;
    float right = texture2D(uWaterTex, clamp(vUv + vec2(texel.x, 0.0), 0.0, 1.0)).r;
    float down = texture2D(uWaterTex, clamp(vUv - vec2(0.0, texel.y), 0.0, 1.0)).r;
    float up = texture2D(uWaterTex, clamp(vUv + vec2(0.0, texel.y), 0.0, 1.0)).r;

    float height = center.r;
    float prevHeight = center.g;

    float nextHeight = ((left + right + down + up) * 0.5 - prevHeight) * uDamping;

    // Inject smooth water droplet disturbance at cursor position
    vec2 aspect = vec2(0.82, 1.0);
    float dist = length((vUv - uMouseUv) * aspect);
    float drop = exp(-(dist * dist) / (uDropRadius * uDropRadius)) * uDropStrength;
    nextHeight += drop;

    nextHeight = clamp(nextHeight, -1.5, 1.5);

    gl_FragColor = vec4(nextHeight, height, 0.0, 1.0);
  }
`;

export const waterDisplayFragmentShader = /* glsl */ `
  uniform sampler2D uAvatarTex;
  uniform sampler2D uPhotoTex;
  uniform sampler2D uWaterTex;
  uniform vec2 uResolution;
  uniform float uModeMix;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorBg;

  varying vec2 vUv;

  vec3 sampleSubject(vec2 uv) {
    vec2 clampedUv = clamp(uv, 0.002, 0.998);
    vec4 avatarCol = texture2D(uAvatarTex, clampedUv);
    vec4 photoCol = texture2D(uPhotoTex, clampedUv);
    return mix(avatarCol.rgb, photoCol.rgb, uModeMix);
  }

  void main() {
    vec2 texel = 1.0 / uResolution;

    float hL = texture2D(uWaterTex, clamp(vUv - vec2(texel.x, 0.0), 0.0, 1.0)).r;
    float hR = texture2D(uWaterTex, clamp(vUv + vec2(texel.x, 0.0), 0.0, 1.0)).r;
    float hD = texture2D(uWaterTex, clamp(vUv - vec2(0.0, texel.y), 0.0, 1.0)).r;
    float hU = texture2D(uWaterTex, clamp(vUv + vec2(0.0, texel.y), 0.0, 1.0)).r;

    vec2 grad = vec2(hL - hR, hD - hU);

    // Water refraction + subtle RGB dispersion along wave crests
    vec2 refractedUv = vUv + grad * 0.14;
    vec2 disp = grad * 0.018;

    float r = sampleSubject(refractedUv + disp).r;
    float g = sampleSubject(refractedUv).g;
    float b = sampleSubject(refractedUv - disp).b;
    vec3 color = vec3(r, g, b);

    // Specular water highlight on wave slopes
    vec3 normal = normalize(vec3(grad.x * 2.2, grad.y * 2.2, 1.0));
    vec3 lightDir = normalize(vec3(-0.35, 0.55, 0.75));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(0.0, dot(normal, halfVec)), 36.0);
    float waveEnergy = clamp(length(grad) * 2.4, 0.0, 1.0);

    color += mix(vec3(1.0), uColorSecondary, 0.35) * spec * 0.85 * waveEnergy;

    // Soft dark vignette at the oval frame edges
    float edgeVignette = smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x) *
                         smoothstep(0.0, 0.07, vUv.y) * smoothstep(1.0, 0.93, vUv.y);
    color = mix(uColorBg, color, edgeVignette);

    gl_FragColor = vec4(color, 1.0);
  }
`;
