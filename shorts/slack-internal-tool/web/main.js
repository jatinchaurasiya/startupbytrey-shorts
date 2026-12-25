import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { SHOTS, TOTAL, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt } from './story.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.08, 1500);
const rx = (a) => a * Math.PI / 180;

// ---------- materials ----------
const grad = (() => {
  const d = new Uint8Array([95, 95, 95, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
})();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const texM = (c, rx_ = 1, ry_ = 1, clamp = false, color = '#ffffff') => toon({ map: P.tex(c, rx_, ry_, clamp), color });

const M = {
  woodFloor: texM(P.woodFloor(1, 28, 36, 48), 4, 4),
  darkFloor: texM(P.woodFloor(2, 24, 28, 28), 4, 4),
  officeFloor: texM(P.officeTile(4), 6, 6),
  wallWarm: texM(P.plaster(2, 36, 26, 86), 2, 1),
  wallNight: texM(P.plaster(3, 224, 30, 34), 2, 1),
  wallVC: texM(P.plaster(4, 206, 22, 82), 2, 1),
  brick: texM(P.brickWall(5), 2, 1),
  winNight: new THREE.MeshBasicMaterial({ map: P.tex(P.cityWindow(6, true), 1, 1, true) }),
  winDay: new THREE.MeshBasicMaterial({ map: P.tex(P.cityWindow(7, false), 1, 1, true) }),
  gameScreen: new THREE.MeshBasicMaterial({ map: P.tex(P.screenGameDown(), 1, 1, true) }),
  slackScreen: new THREE.MeshBasicMaterial({ map: P.tex(P.screenSlackChat(), 1, 1, true) }),
  bankScreen: new THREE.MeshBasicMaterial({ map: P.tex(P.screenBank5M(), 1, 1, true) }),
  shutdownBoard: new THREE.MeshBasicMaterial({ map: P.tex(P.boardShutdown(), 1, 1, true) }),
  cityMap: new THREE.MeshBasicMaterial({ map: P.tex(P.cityMap(), 1, 1, true) }),
  slackWord: new THREE.MeshBasicMaterial({ map: P.tex(P.signSlackWord(), 1, 1, true) }),
  millionSign: new THREE.MeshBasicMaterial({ map: P.tex(P.millionSign(), 1, 1, true) }),
  desk: toon({ color: '#6b472d' }),
  table: toon({ color: '#b88450' }),
  confTable: toon({ color: '#425268' }),
  metal: toon({ color: '#8c96a4' }),
  darkMetal: toon({ color: '#2b303c' }),
  lampShade: toon({ color: '#f2b84b' }),
  lampGlow: new THREE.MeshBasicMaterial({ color: '#ffe59c' }),
  barGreen: toon({ color: '#39b56a' }),
  barGold: toon({ color: '#f2b838' }),
  concrete: toon({ color: '#9ea5ae' }),
  city1: toon({ color: '#6e7f98' }),
  city2: toon({ color: '#586982' }),
  city3: toon({ color: '#8998ae' }),
  parapet: toon({ color: '#d0c7bc' }),
  redCup: toon({ color: '#d64545' }),
  paper: toon({ color: '#f7f4ec' }),
};

// ---------- ink / normal-depth contract ----------
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const tbox = (w, h, d, t = 2) => {
  const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};
const makeDevice = (parent, x, y, z, rotY = 0, faceMat = null, s = 1) => {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY; g.scale.setScalar(s); parent.add(g);
  add(box(0.62, 0.05, 0.34), M.darkMetal, 0, 0.025, 0, g);
  add(box(0.10, 0.30, 0.08), M.darkMetal, 0, 0.18, -0.05, g);
  add(box(0.98, 0.64, 0.06), M.darkMetal, 0, 0.56, 0, g);
  add(new THREE.PlaneGeometry(0.88, 0.54), faceMat || M.slackScreen, 0, 0.56, 0.035, g, { cast: false });
  return g;
};

// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .55)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s) + .35*pow(max(s,0.), 24.)*step(.001,sunSize));
      gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.sky = true; scene.add(sky);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2;
scene.add(sun); scene.add(sun.target);
const deskLight = new THREE.PointLight('#ffbd5c', 8, 8); deskLight.position.set(0.85, 1.85, -0.3); scene.add(deskLight);
scene.fog = new THREE.Fog('#ffffff', 40, 600);

// ---------- world ----------
// Four startup sets spaced along X so cuts are instant and clean:
// Set A (x=0):   Late-night broke founder apartment
// Set B (x=40):  Bright morning loft with cereal box stacks + macro box
// Set C (x=80):  Sterile cool VC boardroom
// Set D (x=120): Golden-hour rooftop skyline with rising $30K bar chart
const world = new THREE.Group(); scene.add(world);

// --- Set A: Late-night apartment (x=0) ---
const setA = new THREE.Group(); world.add(setA);
const floorA = add(new THREE.PlaneGeometry(14, 14), M.darkFloor, 0, 0, 0, setA, { cast: false }); floorA.rotation.x = -Math.PI / 2;
add(tbox(12, 6, 0.3, 3), M.wallNight, 0, 3, -3.2, setA, { cast: false });
add(tbox(0.3, 6, 12, 3), M.wallNight, -5.8, 3, 0, setA, { cast: false });
add(new THREE.PlaneGeometry(3.4, 2.7), M.winNight, 0, 2.95, -3.02, setA, { cast: false });
// Desk & legs
add(tbox(2.8, 0.14, 1.25, 2), M.desk, 0, 0.92, -0.8, setA);
for (const dx of [-1.2, 1.2]) for (const dz of [-0.45, 0.45]) add(box(0.12, 0.9, 0.12), M.darkMetal, dx, 0.45, -0.8 + dz, setA);
// Glowing laptop showing -$40,000 offset to the right so founder's face is unobstructed
const lapG = new THREE.Group(); lapG.position.set(0.56, 0.99, -0.58); lapG.rotation.y = -0.32; lapG.scale.setScalar(0.86); setA.add(lapG);
add(box(1.1, 0.05, 0.72), M.darkMetal, 0, 0.025, 0, lapG);
const scr = add(box(1.1, 0.72, 0.05), M.darkMetal, 0, 0.38, -0.34, lapG); scr.rotation.x = -0.1;
add(new THREE.PlaneGeometry(0.98, 0.62), M.gameScreen, 0, 0.38, -0.31, lapG, { cast: false }).rotation.x = -0.1;
// Slack screen layered in front of the game screen, toggled on for the "lived" shot
const lapSlack = add(new THREE.PlaneGeometry(0.98, 0.62), M.slackScreen, 0, 0.38, -0.302, lapG, { cast: false });
lapSlack.rotation.x = -0.1; lapSlack.visible = false;
// Warm desk lamp (pushed to the desk edge so it never covers the laptop screen)
add(new THREE.CylinderGeometry(0.16, 0.2, 0.06, 12), M.darkMetal, 1.25, 1.02, -0.95, setA);
add(new THREE.CylinderGeometry(0.03, 0.03, 0.65, 8), M.darkMetal, 1.25, 1.35, -0.95, setA);
add(new THREE.ConeGeometry(0.24, 0.28, 14), M.lampShade, 1.18, 1.66, -0.80, setA).rotation.z = 0.35;
add(new THREE.SphereGeometry(0.09, 10, 8), M.lampGlow, 1.14, 1.56, -0.80, setA, { cast: false });
// Stack of unpaid red coffee cups / bills
for (let i = 0; i < 3; i++) add(new THREE.CylinderGeometry(0.065, 0.05, 0.14, 10), M.redCup, -0.9 + i * 0.16, 1.06, -0.7, setA);
add(box(0.45, 0.08, 0.35), M.paper, -0.75, 1.03, -0.45, setA);

// --- Set B: Bright morning loft & cereal boxes (x=40) ---
const setB = new THREE.Group(); setB.position.set(40, 0, 0); world.add(setB);
const floorB = add(new THREE.PlaneGeometry(18, 18), M.woodFloor, 0, 0, 0, setB, { cast: false }); floorB.rotation.x = -Math.PI / 2;
add(tbox(16, 6.5, 0.3, 3), M.brick, 0, 3.25, -4.0, setB, { cast: false });
add(new THREE.PlaneGeometry(4.2, 3.0), M.winDay, -4.0, 3.1, -3.82, setB, { cast: false });
add(new THREE.PlaneGeometry(4.2, 3.0), M.winDay, 4.0, 3.1, -3.82, setB, { cast: false });
// City map board between the windows (Vancouver / SF / New York)
const cityMapMesh = add(new THREE.PlaneGeometry(3.6, 1.9), M.cityMap, 0, 2.55, -3.83, setB, { cast: false });
cityMapMesh.visible = false;
// Work table slightly lower so all 3 founders' faces are clear above the monitors
add(tbox(3.8, 0.14, 1.4, 2), M.table, 0, 0.80, 0.0, setB);
for (const dx of [-1.65, 1.65]) for (const dz of [-0.52, 0.52]) add(box(0.14, 0.76, 0.14), M.darkMetal, dx, 0.38, dz, setB);
// Corner monitors: game screens on the left, chat screens on the right
const stackPos = [[-1.38, 0.87, -0.15, 0.35, M.gameScreen], [-1.02, 0.87, -0.28, 0.12, M.slackScreen],
  [1.04, 0.87, -0.28, -0.12, M.gameScreen], [1.38, 0.87, -0.15, -0.35, M.slackScreen]];
stackPos.forEach(([x, y, z, r, mat]) => makeDevice(setB, x, y, z, r, mat, 0.62));
// Hero monitor in center of table; shown screen swaps game -> Slack by shot
const heroG = new THREE.Group(); heroG.position.set(0, 0.87, 0.18); setB.add(heroG);
const heroGame = makeDevice(heroG, 0, 0, 0, 0, M.gameScreen, 0.85);
const heroSlack = makeDevice(heroG, 0, 0, 0, 0, M.slackScreen, 0.85);
heroSlack.visible = false;

// --- Set C: Sterile VC Boardroom (x=80) ---
const setC = new THREE.Group(); setC.position.set(80, 0, 0); world.add(setC);
const floorC = add(new THREE.PlaneGeometry(18, 18), M.officeFloor, 0, 0, 0, setC, { cast: false }); floorC.rotation.x = -Math.PI / 2;
add(tbox(16, 6.5, 0.3, 3), M.wallVC, 0, 3.25, -4.0, setC, { cast: false });
add(new THREE.PlaneGeometry(6.0, 3.1), M.winDay, 0, 3.1, -3.82, setC, { cast: false });
// Whiteboard showing the Glitch shutdown
add(tbox(2.7, 1.7, 0.08, 2), M.darkMetal, 0, 2.5, -3.72, setC);
add(new THREE.PlaneGeometry(2.5, 1.52), M.shutdownBoard, 0, 2.5, -3.66, setC, { cast: false });
// Bank board on the left wall ($5M left / no product) for the money close-up
add(tbox(3.0, 1.9, 0.08, 2), M.darkMetal, -3.6, 2.45, -3.78, setC);
add(new THREE.PlaneGeometry(2.8, 1.72), M.bankScreen, -3.6, 2.45, -3.72, setC, { cast: false });
// Conference table
add(tbox(4.6, 0.14, 1.5, 2), M.confTable, 0, 0.78, 0.25, setC);
for (const dx of [-1.8, 1.8]) add(box(0.24, 0.74, 0.9), M.darkMetal, dx, 0.37, 0.25, setC);
makeDevice(setC, -0.55, 0.85, 0.25, 0.25, M.gameScreen, 0.6);
makeDevice(setC, 0.45, 0.85, 0.20, -0.2, M.slackScreen, 0.6);

// --- Set D: Golden-hour rooftop skyline & rising $30K bar chart (x=120) ---
const setD = new THREE.Group(); setD.position.set(120, 0, 0); world.add(setD);
const roofFloor = add(new THREE.PlaneGeometry(20, 20), M.concrete, 0, 0, 0, setD, { cast: false }); roofFloor.rotation.x = -Math.PI / 2;
add(tbox(20, 0.9, 0.6, 2), M.parapet, 0, 0.45, -4.5, setD);
// Distant city skyline
const cityMats = [M.city1, M.city2, M.city3];
for (let i = 0; i < 16; i++) {
  const bx = -28 + i * 3.8 + (i % 2) * 0.6, bh = 8 + ((i * 7) % 14), bz = -18 - (i % 3) * 5;
  add(box(3.1, bh, 3.1), cityMats[i % 3], bx, bh / 2 - 4, bz, setD, { cast: false });
}
// Giant 3D rising revenue bars behind the founders
const bars = [];
const barSpecs = [[-1.6, 1.2, M.barGreen], [-0.4, 2.3, M.barGreen], [0.8, 3.6, M.barGold]];
barSpecs.forEach(([bx, maxH, mat], i) => {
  const g = new THREE.Group(); g.position.set(bx, 0, -2.5); setD.add(g);
  const mesh = add(box(0.95, 1, 0.95), mat, 0, 0.5, 0, g);
  bars.push({ g, mesh, maxH, delay: i * 0.14 });
});
// SLACK word sign above the bars (release), $1M sign above it (signup payoff)
const slackSignG = new THREE.Group(); slackSignG.position.set(0.0, 4.05, -2.35); setD.add(slackSignG);
add(tbox(3.1, 0.98, 0.14, 2), M.darkMetal, 0, 0, -0.07, slackSignG);
add(new THREE.PlaneGeometry(2.94, 0.86), M.slackWord, 0, 0, 0.02, slackSignG, { cast: false });
const revSignG = new THREE.Group(); revSignG.position.set(0.0, 5.30, -2.35); setD.add(revSignG);
add(tbox(3.1, 1.08, 0.14, 2), M.darkMetal, 0, 0, -0.07, revSignG);
add(new THREE.PlaneGeometry(2.94, 0.98), M.millionSign, 0, 0, 0.02, revSignG, { cast: false });

// --- clouds ---
const clouds = [];
{
  const r = P.rng(90);
  for (let i = 0; i < 8; i++) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
    pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, i + 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
    m.position.set(120 + (r() - 0.5) * 140, 28 + r() * 24, -65 - r() * 45);
    m.scale.setScalar(26 + r() * 18); m.userData.ndSkip = true; m.renderOrder = -1; scene.add(m); clouds.push(m);
  }
}

// ---------- cards ----------
const CW = 1200, CH = 2000, CM = 2.25;
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('20,14,30', 0.55));
class Card {
  constructor() {
    this.c = document.createElement('canvas'); this.c.width = CW; this.c.height = CH; this.g = this.c.getContext('2d');
    this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = cardNd(this.t); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.key = ''; this.mesh.visible = this.blob.visible = false;
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH); g.setTransform(CW / 600, 0, 0, CH / 1000, 0, 0);
    const p = new T.Pen(g); fn(p); this.t.needsUpdate = true;
  }
}
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 2.3 }, fogCol: { value: new THREE.Color() },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.2 }, flash: { value: 0 } };
const inkScene = fs(new THREE.ShaderMaterial({
  uniforms: inkU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash; uniform vec3 fogCol, lift, gain; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;
      if (card) ds = 1e4;
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9);
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    float e = edgeAt(vUv, px);
    c = mix(c, vec3(.012,.01,.014), e);
    if (flash < -0.5) c = vec3(e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash);
    gl_FragColor = vec4(c,1.); }`,
}));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 } };
const dofScene = fs(new THREE.ShaderMaterial({
  uniforms: dofU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd; uniform vec2 res; uniform float focus, cinf, near; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(texture2D(src, vUv).rgb, 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(acc/max(wsum,1e-3), 1.)); }`,
}));
dofScene.children[0].material.toneMapped = false;

// ---------- per-frame state ----------
const tmpV = new THREE.Vector3();
function applyLight(L) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  deskLight.intensity = L.deskI || 0;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor); skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000');
}
function placeSun(L, focus) {
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  sun.position.copy(focus).addScaledVector(tmpV, 40); sun.target.position.copy(focus);
  const ext = L.shadowExt || 12, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 120; sc.updateProjectionMatrix();
}

function worldState(W_) {
  heroG.rotation.y = W_.heroRot || 0;
  heroG.position.y = 0.87 + (W_.heroBounce || 0);
  heroG.scale.setScalar(W_.heroScale || 0.85);
  heroGame.visible = !W_.heroSlack;
  heroSlack.visible = !!W_.heroSlack;
  cityMapMesh.visible = !!W_.showMap;
  lapSlack.visible = !!W_.laptopSlack;
  bars.forEach((b) => {
    const t = Math.max(0, Math.min(1, (W_.barProg - b.delay) / 0.55));
    const e = 1 - Math.pow(1 - t, 3);
    const h = Math.max(0.08, b.maxH * e);
    b.mesh.scale.y = h; b.mesh.position.y = h / 2;
  });
  revSignG.scale.setScalar(Math.max(0.001, W_.millionScale || 0));
  slackSignG.scale.setScalar(Math.max(0.001, W_.slackSignScale || 0));
}

function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.draw(a.key, a.draw);
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1), s, s);
    c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); c.mat.opacity = a.alpha ?? 1;
    c.mesh.castShadow = a.shadow !== false;
    c.mesh.renderOrder = a.order || 2;
    if (a.blob !== false && a.y < 0.5) {
      c.blob.visible = true; c.blob.position.set(a.x, 0.02, a.z); c.blob.scale.set(0.95 * s, 0.6 * s, 1);
    }
  });
}

const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip || o === sky || o.userData.sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};

window.renderFrame = (f) => {
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f);
  applyLight(L);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f); worldState(W_);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors([...actorsAt(f, T), ...fxAt(f, T)], camera);
  sky.position.copy(camera.position);
  for (const c of clouds) c.quaternion.copy(camera.quaternion);
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  if (window.DEBUG_ND) { const dm = new THREE.MeshBasicMaterial({ map: rtNd.texture }); renderer.setRenderTarget(null); renderer.render(fs(dm), fsCam); return true; }
  const D = dofAt(f);
  inkU.px.value = 2.4; inkU.flash.value = window.DEBUG_E ? -1 : (C.flash || 0); inkU.vig.value = L.vig ?? 0.2;
  renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam);
  dofU.focus.value = D.focus; dofU.cinf.value = D.cinf; dofU.near.value = D.near ?? 1;
  renderer.setRenderTarget(null); renderer.render(dofScene, fsCam);
  return true;
};
window.TOTAL = TOTAL;
window.ready = true;
