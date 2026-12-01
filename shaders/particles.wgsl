
struct Params {
  time: f32,
  globe: f32,
  aspect: f32,
  particleSize: f32,
  imageAspect: f32,
  grid: vec2f,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var imageTexture: texture_2d<f32>;
@group(0) @binding(2) var imageSampler: sampler;

struct VertexOut {
  @builtin(position) position: vec4f,
  @location(0) color: vec3f,
  @location(1) globeCoord: vec2f,
}

@vertex
fn vs_main(
  @builtin(vertex_index) vertexIndex: u32,
  @builtin(instance_index) instanceIndex: u32
) -> VertexOut {
  let id = f32(instanceIndex);

  let column = f32(instanceIndex % u32(params.grid.x));
  let row = floor(id / params.grid.x);
  let uv = (vec2f(column, row) + vec2f(0.5)) / params.grid;
  let imageColor = textureSampleLevel(imageTexture, imageSampler, uv, 0.0);

  let x = uv.x;
let y = uv.y;

  let particleCount = params.grid.x * params.grid.y;
  let sphereY = 1.0 - (id / max(particleCount - 1.0, 1.0)) * 2.0;
  let ringRadius = sqrt(max(0.0, 1.0 - sphereY * sphereY));
  let sphereAngle = id * 2.39996323;

  let sphereX = cos(sphereAngle) * ringRadius;
  let sphereZ = sin(sphereAngle) * ringRadius;

  let rotation = params.time * 0.4;

  let globePosition = vec3f(
    (sphereX * cos(rotation) + sphereZ * sin(rotation)) / params.aspect,
    sphereY,
    -sphereX * sin(rotation) + sphereZ * cos(rotation)
  );

  let imageHalfHeight = min(
  1.0,
  params.aspect / params.imageAspect
);

let imageHalfWidth =
  imageHalfHeight * params.imageAspect / params.aspect;

  let imagePosition = vec3f(
    (x - 0.5) * imageHalfWidth * 2.0,
    (0.5 - y) * imageHalfHeight * 2.0,
    0.0
  );

  let transition = 1.0 - params.globe;
  let progress = transition * transition * (3.0 - 2.0 * transition);

  let basePosition = mix(globePosition * 0.8, imagePosition, progress);

  let scatterEnvelope = sin(progress * 3.14159265359);

  let randomX = fract(sin(id * 127.1) * 43758.5453);
  let randomY = fract(sin(id * 269.5) * 43758.5453);
  let randomZ = fract(sin(id * 419.2) * 43758.5453);

  let scatterDirection = normalize(vec3f(
    randomX * 2.0 - 1.0,
    randomY * 2.0 - 1.0,
    randomZ * 2.0 - 1.0
  ));

  let swirlDirection = vec3f(
    -scatterDirection.y,
    scatterDirection.x,
    scatterDirection.z
  );

  let scatter = (
    scatterDirection * 0.32 +
    swirlDirection * 0.12
  ) * scatterEnvelope;

  let drift = vec3f(
    sin(params.time * 0.8 + id * 0.013),
    cos(params.time * 0.7 + id * 0.017),
    sin(params.time * 0.6 + id * 0.021)
  ) * 0.006;

 let position = basePosition + scatter + drift * (1.0 - progress);

  let corners = array<vec2f, 6>(
    vec2f(-1.0, -1.0),
    vec2f(1.0, -1.0),
    vec2f(-1.0, 1.0),
    vec2f(-1.0, 1.0),
    vec2f(1.0, -1.0),
    vec2f(1.0, 1.0)
  );

  let corner = corners[vertexIndex];

  let imageParticleSize = vec2f(
  imageHalfWidth / params.grid.x,
  imageHalfHeight / params.grid.y
) * 1.02;

    let globeParticleSize = vec2f(
    params.particleSize / params.aspect,
    params.particleSize
  );

  let darkParticleSize = globeParticleSize * 0.8;
  let lightParticleSize = globeParticleSize * 1.3;

  let selectedParticleSize = select(
    lightParticleSize,
    darkParticleSize,
    randomX > 0.94
  );

  let particleHalfSize = mix(
    selectedParticleSize,
    imageParticleSize,
    progress
  );

  var out: VertexOut;

  out.position = vec4f(
    position.x + corner.x * particleHalfSize.x,
    position.y + corner.y * particleHalfSize.y,
    position.z,
    1.0
  );

  out.globeCoord = vec2f(
    out.position.x * params.aspect,
    out.position.y
  );

  let upperColor = vec3f(0.55, 0.20, 0.11);
  let middleColor = vec3f(0.82, 0.62, 0.30);
  let lowerColor = vec3f(0.42, 0.23, 0.22);
  let darkColor = vec3f(0.008, 0.007, 0.006);

  let lowerToMiddle = smoothstep(-0.32, -0.28, sphereY);
let middleToUpper = smoothstep(0.28, 0.32, sphereY);

  var globeColor = mix(
    lowerColor,
    middleColor,
    lowerToMiddle
  );

  globeColor = mix(
    globeColor,
    upperColor,
    middleToUpper
  );

      let isDarkParticle = randomX > 0.94;

  globeColor = select(
    globeColor,
    darkColor,
    isDarkParticle
  );
  out.color = mix(
    globeColor,
    imageColor.rgb,
    1.0 - params.globe
  );

  return out;
}

@fragment
fn fs_main(
  @location(0) color: vec3f,
  @location(1) globeCoord: vec2f
) -> @location(0) vec4f {
  let clipRadius = mix(
    2.0,
    0.8,
    smoothstep(0.0, 1.0, params.globe)
  );

  if (length(globeCoord) > clipRadius) {
    discard;
  }

  return vec4f(color, 1.0);
}
