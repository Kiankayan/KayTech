
struct Params {
  time: f32,
  globe: f32,
  aspect: f32,
  particleSize: f32,
  imageAspect: f32,
  grid: vec2f,
}

@group(0) @binding(0) var scene: texture_2d<f32>;
@group(0) @binding(1) var sceneSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var photo: texture_2d<f32>;
@group(0) @binding(4) var photoSampler: sampler;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let imageHalfHeight = min(
    1.0,
    params.aspect / params.imageAspect
  );

  let imageHalfWidth =
    imageHalfHeight * params.imageAspect / params.aspect;

  let ndc = vec2f(
    uv.x * 2.0 - 1.0,
    1.0 - uv.y * 2.0
  );

  let imageUv = vec2f(
    ndc.x / (imageHalfWidth * 2.0) + 0.5,
    0.5 - ndc.y / (imageHalfHeight * 2.0)
  );

  let cornerRadius = 0.035;

  let roundedDistance = length(
    max(
      abs(imageUv - vec2f(0.5)) -
        vec2f(0.5 - cornerRadius),
      vec2f(0.0)
    )
  ) - cornerRadius;

  let edgeWidth = 0.003;
  let roundedAlpha = 1.0 - smoothstep(
    -edgeWidth,
    edgeWidth,
    roundedDistance
  );

  let inside =
    imageUv.x >= 0.0 && imageUv.x <= 1.0 &&
    imageUv.y >= 0.0 && imageUv.y <= 1.0;

  let sceneColour = textureSampleLevel(
    scene,
    sceneSampler,
    uv,
    0.0
  );

  let originalPhoto = textureSampleLevel(
    photo,
    photoSampler,
    clamp(imageUv, vec2f(0.0), vec2f(1.0)),
    0.0
  );

  let imageOpacity =
    1.0 - smoothstep(0.005, 0.035, params.globe);

    let photoAlpha = select(0.0, roundedAlpha, inside);

  let finalAlpha = mix(
    sceneColour.a,
    photoAlpha,
    imageOpacity
  );

  let scenePremultiplied = sceneColour.rgb * sceneColour.a;
  let photoPremultiplied = originalPhoto.rgb * photoAlpha;

  let finalPremultiplied = mix(
    scenePremultiplied,
    photoPremultiplied,
    imageOpacity
  );

  let finalStraight = select(
    vec3f(0.0),
    finalPremultiplied / max(finalAlpha, 0.00001),
    finalAlpha > 0.00001
  );

  let finalRgb =
    pow(finalStraight, vec3f(1.0 / 2.2)) * finalAlpha;

  return vec4f(finalRgb, finalAlpha);
}
