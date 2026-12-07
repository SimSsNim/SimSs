// 레벨업 데이즈 — 3D 캐릭터(일본 만화풍 SD 캐릭터).
// three.js 로 몸·머리카락·옷·장식을 만들고, 셀 셰이딩(만화 명암)과 외곽선으로 그린다.
// 외곽선은 three.js OutlineEffect(검은색, 두께 0.004)로 그린다.
// - mountViewer: 손가락(마우스)으로 돌려 보는 큰 캐릭터
// - avatarImg / hydrateAvatars: 작은 그림은 같은 모델을 한 번 찍어 둔 이미지로 보여 준다
import * as THREE from './vendor/three.module.min.js';
import { OutlineEffect } from './vendor/OutlineEffect.js';
import { itemOf, normalizeLook } from './avatar.js';

const D2R = Math.PI / 180;
const HEAD_Y = 1.92;
const HEAD_R = 0.5;
const HS = { x: 1.04, y: 0.94, z: 0.96 }; // 머리 비율(옆으로 살짝 넓게)
const RAINBOW = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'];
const RIBBON = '#e64980';
const GOLD = '#f2c14e';
const SILVER = '#dfe4ec';
const ROYAL = '#2448a8';
const ITEM_BEND = -0.5; // 손에 무언가 들었을 때 팔꿈치 굽힘

// ---------- 색 ----------
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// ---------- 재질 ----------
let gradientMap = null;
function toonGradient() {
  if (!gradientMap) {
    // 명암 두 단계(그림자 / 밝은 면)를 딱 끊어서 — 셀 애니메이션처럼
    const d = new Uint8Array([120, 120, 120, 255, 255, 255, 255, 255]);
    gradientMap = new THREE.DataTexture(d, 2, 1, THREE.RGBAFormat);
    gradientMap.minFilter = THREE.NearestFilter;
    gradientMap.magFilter = THREE.NearestFilter;
    gradientMap.needsUpdate = true;
  }
  return gradientMap;
}
const matCache = new Map();
function toon(hex, extra = {}) {
  const key = `t${hex}${JSON.stringify(extra)}`;
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshToonMaterial({ color: new THREE.Color(hex), gradientMap: toonGradient(), ...extra }));
  return matCache.get(key);
}
function glow(hex, opacity = 1) {
  const key = `g${hex}${opacity}`;
  if (!matCache.has(key))
    matCache.set(key, noOutline(new THREE.MeshBasicMaterial({ color: new THREE.Color(hex), transparent: opacity < 1, opacity, depthWrite: opacity >= 1, side: THREE.DoubleSide })));
  return matCache.get(key);
}
// ---------- 외곽선(OutlineEffect) ----------
const OUTLINE = { defaultThickness: 0.004, defaultColor: [0, 0, 0], defaultAlpha: 1, defaultKeepAlive: true };
function noOutline(mat) {
  mat.userData.outlineParameters = { visible: false };
  return mat;
}
/** 작은 장식은 테두리 없이: 같은 색의 '테두리 없는' 재질 */
const plainCache = new Map();
function plain(mat) {
  if (!plainCache.has(mat.uuid)) plainCache.set(mat.uuid, noOutline(mat.clone()));
  return plainCache.get(mat.uuid);
}

// ---------- 모양 ----------
const ell = (rx, ry, rz, w = 28, h = 18) => new THREE.SphereGeometry(1, w, h).scale(rx, ry, rz);
const capsule = (r, len, sx = 1, sz = 1) => new THREE.CapsuleGeometry(r, len, 8, 18).scale(sx, 1, sz);
const cyl = (rt, rb, h, seg = 24, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);

function M(geo, mat, x = 0, y = 0, z = 0, line = true) {
  const m = new THREE.Mesh(geo, line ? mat : plain(mat));
  m.position.set(x, y, z);
  return m;
}

/** 머리 둘레의 한 점(polar: 정수리에서 내려온 각, az: 정면 0 · 오른쪽(+x) 양수) */
function headPoint(polar, az, r = HEAD_R) {
  const p = polar * D2R;
  const a = az * D2R;
  return new THREE.Vector3(Math.sin(p) * Math.sin(a) * r * HS.x, HEAD_Y + Math.cos(p) * r * HS.y, Math.sin(p) * Math.cos(a) * r * HS.z);
}
function headNormal(polar, az) {
  const p = polar * D2R;
  const a = az * D2R;
  return new THREE.Vector3(Math.sin(p) * Math.sin(a), Math.cos(p), Math.sin(p) * Math.cos(a));
}

/** 방향 d 를 따라 뻗고, 넓은 면이 n 을 향하는 회전 */
function orient(obj, d, n) {
  const Y = d.clone().normalize();
  const Z = n.clone().addScaledVector(Y, -n.dot(Y));
  if (Z.lengthSq() < 1e-6) Z.set(0, 0, 1);
  Z.normalize();
  const X = new THREE.Vector3().crossVectors(Y, Z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
}

/**
 * 머리카락 한 가닥(뾰족한 잎 모양).
 * droop: 아래로 처지는 정도, flare: 머리에서 떨어지는 정도, side: 옆으로 쓸리는 정도, up: 위로 솟는 정도
 */
function lock(g, mat, { polar, az, len, w = 0.11, droop = 0.6, flare = 0.12, side = 0, up = 0, thick = 0.5, root = 0.51, rev = false, bend = null }) {
  const p = polar * D2R;
  const a = az * D2R;
  const n = headNormal(polar, az);
  const tDown = new THREE.Vector3(Math.cos(p) * Math.sin(a), -Math.sin(p), Math.cos(p) * Math.cos(a));
  if (rev) tDown.negate();
  const tSide = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a));
  const d = tDown
    .multiplyScalar(1 - droop)
    .add(new THREE.Vector3(0, -droop, 0))
    .addScaledVector(n, flare + up)
    .addScaledVector(tSide, side);
  if (d.lengthSq() < 1e-6) d.copy(n);
  d.normalize();
  const geo = new THREE.ConeGeometry(w, len, 12, 6);
  geo.translate(0, len / 2, 0);
  geo.scale(1, 1, thick);
  // 머리 곡면을 따라 휘게(아래로 늘어질수록 덜 휜다)
  const k = bend ?? Math.max(0, 1 - droop * 1.1);
  if (k) {
    const ps = geo.attributes.position;
    for (let i = 0; i < ps.count; i++) {
      const y = ps.getY(i);
      ps.setZ(i, ps.getZ(i) - (k * y * y) / (2 * 0.56));
    }
    geo.computeVertexNormals();
  }
  const m = M(geo, mat);
  orient(m, d, n);
  m.position.copy(headPoint(polar, az, root));
  m.userData.tipY = m.position.y + d.y * len;
  g.add(m);
  return m;
}

/** 여러 가닥을 부채꼴로 */
function fan(g, matAt, { n, from, to, jag = 0, ...rest }) {
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const az = from + (to - from) * t;
    const len = rest.len * (jag && i % 2 ? 1 - jag : 1);
    lock(g, matAt(i), { ...rest, az, len });
  }
}

/**
 * 머리 위를 덮는 머리카락 껍질 하나(이음매 없이).
 * top: 옆(귀 쪽)까지 덮는 각, back: 뒤통수까지 덮는 각, front: 이마까지 덮는 각(앞머리 끝선)
 */
// 방위각(0 정면 ~ 180 뒤)별 머리카락이 내려오는 최소 극각(도). piecewise 는 내림차순이라 -az 로 쓴다
const HAIRLINE = [[-30, 0], [-48, 86], [-66, 100], [-84, 98], [-100, 102], [-122, 124], [-150, 142], [-180, 146]];
function hairCap(g, mat, top, back = top, r = 0.53, front = Math.min(top, 82), natural = top >= 60) {
  const maxT = Math.max(top, back, front, natural ? 146 : 0) * D2R;
  const geo = new THREE.SphereGeometry(r, 56, 30, 0, Math.PI * 2, 0, maxT);
  const pos = geo.attributes.position;
  const sm = (e0, e1, x) => {
    const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const theta = Math.acos(Math.max(-1, Math.min(1, y / r)));
    const az = Math.abs(Math.atan2(x, z)) / D2R; // 0 = 정면, 180 = 뒤
    let deg = az < 100 ? front + (top - front) * sm(40, 100, az) : top + (back - top) * sm(100, 170, az);
    // 사람 머리선: 관자놀이·구레나룻은 귀 높이까지, 귀 뒤와 뒤통수는 목덜미까지 덮는다(옆·뒤가 맨살로 비지 않게)
    if (natural) deg = Math.max(deg, piecewise(HAIRLINE, -az));
    const allowed = deg * D2R;
    if (theta > allowed) {
      const k = Math.sin(allowed) / Math.max(1e-6, Math.sin(theta));
      pos.setXYZ(i, x * k, r * Math.cos(allowed), z * k);
    }
  }
  geo.scale(HS.x, HS.y, HS.z);
  geo.computeVertexNormals();
  g.add(M(geo, mat, 0, HEAD_Y + 0.01, 0));
}

function bumps(g, matAt, list, r) {
  list.forEach(([polar, az, rr], i) => g.add(M(ell(r * (rr || 1), r * (rr || 1), r * (rr || 1), 14, 10), matAt(i), ...headPoint(polar, az, 0.53).toArray())));
}
function bumpGrid(polars, step, from = 0, to = 360, offset = 0) {
  const out = [];
  polars.forEach((pp, k) => {
    for (let az = from + (k % 2 ? step / 2 : 0) + offset; az < to; az += step) out.push([pp, az]);
  });
  return out;
}

/** 곡선을 따라 굵기가 변하는 다발(포니테일 등). 옆으로 조금 넓고 앞뒤로 조금 얇게 */
function taperTail(points, radiusAt, seg = 48, radial = 14) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, seg, 1, radial, false);
  const pos = geo.attributes.position;
  const c = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    curve.getPointAt(t, c);
    const r = radiusAt(t);
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j;
      v.fromBufferAttribute(pos, k).sub(c);
      v.x *= 1.3;
      v.multiplyScalar(r);
      pos.setXYZ(k, c.x + v.x, c.y + v.y * 0.85, c.z + v.z * 0.85);
    }
  }
  // 양 끝 막기
  geo.computeVertexNormals();
  const out = [geo];
  for (const t of [0, 1]) {
    curve.getPointAt(t, c);
    out.push(new THREE.SphereGeometry(Math.max(0.02, radiusAt(t)), 12, 8).translate(c.x, c.y, c.z));
  }
  return mergeGeos(out);
}
function mergeGeos(list) {
  // 위치·법선만 합친다(같은 재질)
  const geos = list.map((g) => (g.index ? g.toNonIndexed() : g));
  let n = 0;
  for (const g of geos) n += g.attributes.position.count;
  const P = new Float32Array(n * 3);
  const N = new Float32Array(n * 3);
  let o = 0;
  for (const g of geos) {
    P.set(g.attributes.position.array, o * 3);
    N.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(P, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  return out;
}

// ---------- 머리 모양 15가지 ----------
// 굵고 덩어리진 가닥을 겹쳐서 만화풍 볼륨을 만든다
const BANG = { polar: 46, droop: 0.18, flare: 0.04, thick: 0.62, jag: 0.2 };
const bangs = (g, m, o) => fan(g, m, { ...BANG, ...o });
const sideLocks = (g, m, o) => {
  for (const s of [-1, 1]) fan(g, m, { thick: 0.6, droop: 0.9, flare: 0.1, ...o, from: s * o.from, to: s * o.to });
};
const backLocks = (g, m, o) => fan(g, m, { polar: 74, from: 118, to: 242, thick: 0.6, droop: 0.88, flare: 0.1, ...o });

const HAIRS = {
  short(g, m) {
    hairCap(g, m(0), 76, 102, 0.535, 72);
    bangs(g, m, { n: 7, from: -60, to: 60, len: 0.36, w: 0.19, side: 0.12 });
    sideLocks(g, m, { n: 2, from: 74, to: 96, polar: 60, len: 0.3, w: 0.16 });
    backLocks(g, m, { n: 7, len: 0.28, w: 0.18, jag: 0.2 });
  },
  twoblock(g, m, c) {
    hairCap(g, toon(shade(c.base, -0.3)), 104, 108, 0.507, 84); // 짧게 민 옆·뒤
    hairCap(g, m(0), 56, 72, 0.555, 50);
    bangs(g, m, { n: 5, from: -42, to: 42, polar: 34, len: 0.4, w: 0.2, side: -0.25, flare: 0.16, droop: 0.28 });
    fan(g, m, { n: 6, from: 0, to: 300, polar: 18, len: 0.24, w: 0.16, droop: 0, up: 0.45, flare: 0, thick: 0.6 });
  },
  bald() {},
  bob(g, m) {
    hairCap(g, m(0), 82, 106, 0.535, 74);
    bangs(g, m, { n: 8, from: -64, to: 64, len: 0.36, w: 0.17, jag: 0.1 });
    sideLocks(g, m, { n: 3, from: 70, to: 112, polar: 58, len: 0.52, w: 0.18, droop: 0.95, flare: 0.06 });
    backLocks(g, m, { n: 8, polar: 72, len: 0.48, w: 0.19, droop: 0.95, flare: 0.05 });
  },
  long(g, m) {
    HAIRS.bob(g, m);
    fan(g, m, { n: 8, from: 128, to: 232, polar: 76, len: 1.1, w: 0.2, droop: 1, flare: 0.05, thick: 0.6, jag: 0.12, side: 0 });
    sideLocks(g, m, { n: 2, from: 62, to: 80, polar: 68, len: 0.95, w: 0.16, droop: 1, flare: 0.16 });
  },
  buzz(g, m, c) {
    hairCap(g, toon(shade(c.base, -0.12)), 92, 108, 0.509, 80);
  },
  dandy(g, m) {
    hairCap(g, m(0), 74, 102, 0.535, 70);
    bangs(g, m, { n: 6, from: -54, to: 46, polar: 40, len: 0.44, w: 0.2, side: -0.5, droop: 0.22, jag: 0.15 });
    sideLocks(g, m, { n: 2, from: 74, to: 96, polar: 60, len: 0.28, w: 0.16 });
    backLocks(g, m, { n: 7, len: 0.28, w: 0.18 });
  },
  spiky(g, m) {
    hairCap(g, m(0), 72, 98, 0.535, 70);
    fan(g, m, { n: 7, from: 0, to: 308, polar: 24, len: 0.36, w: 0.16, droop: 0, up: 0.9, flare: 0, thick: 0.7, bend: 0 });
    fan(g, m, { n: 9, from: 20, to: 340, polar: 54, len: 0.34, w: 0.16, droop: 0.1, up: 0.55, flare: 0.1, thick: 0.7, bend: 0.2 });
    bangs(g, m, { n: 6, from: -48, to: 48, polar: 42, len: 0.36, w: 0.17, flare: 0.25, droop: 0.25, jag: 0.25 });
    backLocks(g, m, { n: 7, polar: 80, len: 0.3, w: 0.17, droop: 0.4, flare: 0.5, bend: 0 });
  },
  bun(g, m) {
    HAIRS.short(g, m);
    const b = M(ell(0.2, 0.18, 0.2), m(1), ...headPoint(26, 180, 0.6).toArray());
    b.userData.tipY = b.position.y + 0.18;
    g.add(b);
  },
  // 참고 그림: 뒤통수 높이 묶은 풍성한 포니테일(짙은 머리끈) + 얼굴 옆 잔머리 + 귀가 보임
  ponytail(g, m, c) {
    hairCap(g, m(0), 84, 106, 0.535, 70);
    // 가르마로 갈라지는 굵은 앞머리
    [[-58, 0.36, 0.3], [-38, 0.44, 0.4], [-16, 0.46, -0.35], [6, 0.42, 0.35], [26, 0.46, 0.45], [46, 0.4, 0.3], [62, 0.34, 0.2]].forEach(([az, len, side], i) =>
      lock(g, m(i + 1), { ...BANG, polar: 44, az, len, w: 0.2, side, droop: 0.25, flare: 0.06 }),
    );
    // 귀 앞으로 내려오는 잔머리(끝이 바깥으로)
    for (const s of [-1, 1]) {
      lock(g, m(3), { polar: 64, az: s * 70, len: 0.62, w: 0.13, droop: 0.92, flare: 0.16, thick: 0.6, bend: 0.25, side: s * 0.15 });
      lock(g, m(4), { polar: 58, az: s * 84, len: 0.3, w: 0.12, droop: 0.9, flare: 0.1, thick: 0.6 });
    }
    // 머리끈
    const tie = headPoint(40, 180, 0.57);
    const band = M(new THREE.TorusGeometry(0.085, 0.045, 10, 22), toon('#2b2230'), tie.x, tie.y, tie.z);
    band.rotation.x = -0.9;
    g.add(band);
    // 포니테일: 끈에서 위·뒤로 부풀었다가 엉덩이까지 흘러내리는 굵은 다발
    const tail = taperTail(
      [tie, new THREE.Vector3(0, HEAD_Y + 0.56, -0.5), new THREE.Vector3(0.03, HEAD_Y + 0.3, -0.72), new THREE.Vector3(-0.03, HEAD_Y - 0.3, -0.66), new THREE.Vector3(0.04, 1.22, -0.5), new THREE.Vector3(-0.02, 0.92, -0.42), new THREE.Vector3(0.02, 0.68, -0.38)],
      (t) => (t < 0.15 ? 0.1 + (t / 0.15) * 0.26 : 0.36 * Math.pow(Math.max(0, 1 - (t - 0.15) / 0.85), 0.7) + 0.03),
    );
    g.add(M(tail, m(0)));
    // 끝은 뾰족한 몇 가닥 + 겉면 굵은 가닥 결
    for (const [x, z, len, tilt] of [[-0.1, -0.4, 0.3, 0.3], [0.08, -0.38, 0.34, -0.25], [0, -0.44, 0.28, 0.05]]) {
      const tip = M(new THREE.ConeGeometry(0.08, len, 10).scale(1, 1, 0.6), m(1), x, 0.66 - len / 2 + 0.06, z);
      tip.rotation.set(Math.PI, 0, tilt);
      g.add(tip);
    }
    const crest = M(ell(0.24, 0.2, 0.22), m(2), 0, HEAD_Y + 0.46, -0.52);
    crest.userData.tipY = crest.position.y + 0.17;
    g.add(crest);
    g.userData.ears = true;
  },
  slick(g, m) {
    hairCap(g, m(0), 66, 104, 0.545, 52);
    fan(g, m, { n: 7, from: -48, to: 48, polar: 28, len: 0.5, w: 0.17, droop: 0, flare: -0.02, rev: true, root: 0.53, thick: 0.6, bend: 1 });
    backLocks(g, m, { n: 7, polar: 80, len: 0.26, w: 0.17 });
  },
  twin(g, m) {
    hairCap(g, m(0), 80, 106, 0.535, 74);
    bangs(g, m, { n: 8, from: -62, to: 62, len: 0.36, w: 0.17, jag: 0.12 });
    backLocks(g, m, { n: 7, polar: 72, len: 0.4, w: 0.18 });
    for (const s of [-1, 1]) {
      g.add(M(ell(0.075, 0.075, 0.075), toon(RIBBON), ...headPoint(50, s * 100, 0.57).toArray()));
      lock(g, m(s > 0 ? 3 : 4), { polar: 50, az: s * 100, len: 1.05, w: 0.19, droop: 0.85, flare: 0.55, root: 0.52, thick: 0.75, bend: 0.2 });
    }
  },
  perm(g, m) {
    hairCap(g, m(0), 78, 104, 0.535, 70);
    bumps(g, m, bumpGrid([16, 32, 48, 64, 80], 34, 90, 271), 0.11);
    bumps(g, m, bumpGrid([16, 32], 34, -90, 91), 0.1);
    for (let i = 0; i < 6; i++) lock(g, m(i), { ...BANG, polar: 44, az: -52 + i * 21, len: 0.36, w: 0.17, side: i % 2 ? 0.4 : -0.4 });
    sideLocks(g, m, { n: 2, from: 72, to: 96, polar: 60, len: 0.38, w: 0.17, side: 0.25 });
  },
  curly(g, m) {
    hairCap(g, m(0), 86, 108, 0.58, 72);
    bumps(g, m, bumpGrid([10, 28, 46, 64, 82, 98], 30), 0.14);
    bumps(g, m, bumpGrid([62], 24, -60, 61), 0.1);
  },
  mohawk(g, m, c) {
    hairCap(g, toon(shade(c.base, -0.25)), 94, 108, 0.508, 80);
    const ridge = [
      [44, 0, 0.28],
      [28, 0, 0.38],
      [12, 0, 0.44],
      [6, 180, 0.44],
      [24, 180, 0.4],
      [42, 180, 0.34],
      [60, 180, 0.28],
    ];
    ridge.forEach(([polar, az, len], i) => lock(g, m(i), { polar, az, len, w: 0.13, droop: 0, up: 1, flare: 0, thick: 0.4, root: 0.5, bend: 0 }));
  },
};

// ---------- 얼굴(그림을 머리 공에 입힌다) ----------
const FACE_W = 1024;
const FACE_H = 512;
const CX = FACE_W / 4; // 정면(+z)이 그림 가로 1/4 지점
const PX = FACE_W / (2 * Math.PI * HEAD_R); // 1 유닛 = 몇 px(적도 기준)
const EYE_Y = FACE_H / 2 + 0.1 * PX;
const EYE_DX = 0.17 * PX;

function irisColor(L) {
  const hc = itemOf('hairColor', L.hairColor).color;
  if (hc === 'rainbow') return '#9775fa';
  if (L.hairColor === 'black') return '#4c5a9a';
  if (L.hairColor === 'silver') return '#5c7cfa';
  if (L.hairColor === 'blonde') return '#2f9e8f';
  return shade(hc, -0.15);
}

function ellipsePath(g, x, y, rx, ry) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}
function heartPath(g, x, y, s) {
  g.beginPath();
  g.moveTo(x, y + s * 0.9);
  g.bezierCurveTo(x - s * 1.3, y, x - s * 0.8, y - s, x, y - s * 0.35);
  g.bezierCurveTo(x + s * 0.8, y - s, x + s * 1.3, y, x, y + s * 0.9);
}
function starPath(g, x, y, r, inner = 0.45, pts = 5) {
  g.beginPath();
  for (let i = 0; i < pts * 2; i++) {
    const rr = i % 2 ? r * inner : r;
    const a = -Math.PI / 2 + (i * Math.PI) / pts;
    g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  g.closePath();
}

/** 만화풍 큰 눈 하나(참고 그림: 흰자 + 큰 호박색 눈동자 + 굵은 윗눈꺼풀과 바깥쪽 뾰족한 속눈썹). side: -1 왼쪽, 1 오른쪽 */
function drawEye(g, x, y, side, style, iris, female) {
  const w = 0.185 * PX;
  const h = 0.145 * PX;
  const ink = '#14100f';
  g.lineCap = 'round';
  g.lineJoin = 'round';
  if (style === 'happy' || (style === 'wink' && side === 1)) {
    g.strokeStyle = ink;
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(x - w * 0.6, y + h * 0.12);
    g.quadraticCurveTo(x, y - h * 0.5, x + w * 0.6, y + h * 0.12);
    g.stroke();
    return;
  }
  // 아몬드형 눈: 안쪽 눈머리는 낮고, 바깥 눈꼬리는 살짝 올라간다
  const inX = x - side * w * 0.6;
  const inY = y + h * 0.12;
  const outX = x + side * w * 0.64;
  const outY = y - h * 0.08;
  const almond = () => {
    g.beginPath();
    g.moveTo(inX, inY);
    g.bezierCurveTo(x - side * w * 0.42, y - h * 0.5, x + side * w * 0.3, y - h * 0.62, outX, outY);
    g.bezierCurveTo(x + side * w * 0.42, y + h * 0.42, x - side * w * 0.3, y + h * 0.5, inX, inY);
    g.closePath();
  };
  g.fillStyle = '#fbf7f0';
  almond();
  g.fill();
  // 눈동자: 눈 모양 안쪽만 보이게 잘라서 그린다(위가 눈꺼풀에 살짝 가려진다)
  const ix = x - side * w * 0.02;
  const iy = y + h * 0.02;
  const rx = w * 0.34;
  const ry = h * 0.56;
  g.save();
  almond();
  g.clip();
  if (style === 'heart') {
    g.fillStyle = '#f06595';
    heartPath(g, ix, iy, w * 0.38);
    g.fill();
  } else {
    const gr = g.createLinearGradient(0, iy - ry, 0, iy + ry);
    gr.addColorStop(0, shade(iris, -0.55));
    gr.addColorStop(0.5, iris);
    gr.addColorStop(1, shade(iris, 0.4));
    g.fillStyle = gr;
    ellipsePath(g, ix, iy, rx, ry);
    g.fill();
    g.strokeStyle = shade(iris, -0.7);
    g.lineWidth = 3;
    ellipsePath(g, ix, iy, rx, ry);
    g.stroke();
    if (style === 'star') {
      g.fillStyle = '#ffd43b';
      starPath(g, ix, iy + 2, w * 0.22);
      g.fill();
    } else {
      g.fillStyle = shade(iris, -0.85); // 동공
      ellipsePath(g, ix, iy, rx * 0.36, ry * 0.36);
      g.fill();
    }
    // 위 눈꺼풀 그림자(눈동자 위쪽이 어둡게)
    g.fillStyle = 'rgba(40,20,20,0.28)';
    g.fillRect(x - w, y - h, w * 2, h * 0.62);
  }
  // 반짝이: 작고 또렷하게
  g.fillStyle = '#ffffff';
  ellipsePath(g, ix - side * rx * 0.3, iy - ry * 0.28, rx * 0.2, ry * 0.15);
  g.fill();
  if (style === 'sparkle') {
    starPath(g, ix + rx * 0.3, iy + ry * 0.1, w * 0.14, 0.3, 4);
    g.fill();
  }
  g.restore();
  if (style === 'sleepy') {
    g.fillStyle = g.__skin;
    g.fillRect(x - w * 0.75, y - h * 0.9, w * 1.5, h * 0.92);
    g.strokeStyle = ink;
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(inX, inY);
    g.quadraticCurveTo(x, y + h * 0.12, outX, outY + h * 0.06);
    g.stroke();
    return;
  }
  // 윗눈꺼풀: 굵은 선, 바깥 눈꼬리에서 살짝 길게 빠진다
  g.fillStyle = ink;
  g.beginPath();
  g.moveTo(inX, inY + 1);
  g.bezierCurveTo(x - side * w * 0.42, y - h * 0.5, x + side * w * 0.3, y - h * 0.62, outX, outY);
  g.lineTo(outX + side * w * (female ? 0.16 : 0.1), outY - h * (female ? 0.12 : 0.04));
  g.lineTo(outX - side * w * 0.04, outY - h * 0.22);
  g.bezierCurveTo(x + side * w * 0.3, y - h * 0.82, x - side * w * 0.42, y - h * 0.7, inX, inY - 2);
  g.closePath();
  g.fill();
  // 쌍꺼풀 선(가늘게)
  g.strokeStyle = shade(g.__skin, -0.4);
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(x - side * w * 0.3, y - h * 0.78);
  g.quadraticCurveTo(x + side * w * 0.2, y - h * 1.02, x + side * w * 0.62, y - h * 0.42);
  g.stroke();
  // 아래 눈꺼풀(바깥 절반만 가늘게)
  g.strokeStyle = shade(g.__skin, -0.5);
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(x - side * w * 0.05, y + h * 0.48);
  g.quadraticCurveTo(x + side * w * 0.42, y + h * 0.38, outX, outY + h * 0.04);
  g.stroke();
}

function faceTexture(L, P) {
  const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  if (!canvas) return null;
  canvas.width = FACE_W;
  canvas.height = FACE_H;
  const g = canvas.getContext('2d');
  if (!g) return null;
  g.__skin = P.skin;
  g.fillStyle = P.skin;
  g.fillRect(0, 0, FACE_W, FACE_H);
  // 아래쪽(턱 밑)을 살짝 어둡게
  const chin = g.createLinearGradient(0, FACE_H * 0.72, 0, FACE_H);
  chin.addColorStop(0, 'rgba(0,0,0,0)');
  chin.addColorStop(1, 'rgba(120,60,60,0.12)');
  g.fillStyle = chin;
  g.fillRect(0, FACE_H * 0.72, FACE_W, FACE_H * 0.28);

  const female = L.gender === 'female';
  const iris = irisColor(L);
  // 볼 터치(은은하게)
  for (const s of [-1, 1]) {
    const bx = CX + s * 0.27 * PX;
    const by = EYE_Y + 0.15 * PX;
    const bg = g.createRadialGradient(bx, by, 2, bx, by, 0.08 * PX);
    bg.addColorStop(0, 'rgba(255,130,140,0.18)');
    bg.addColorStop(1, 'rgba(255,130,140,0)');
    g.fillStyle = bg;
    ellipsePath(g, bx, by, 0.09 * PX, 0.05 * PX);
    g.fill();
  }
  // 눈썹: 곧고 또렷하게, 안쪽이 굵고 바깥으로 가늘어진다(살짝 올라간 각)
  const hc = P.hairBase;
  g.fillStyle = shade(hc === 'rainbow' ? '#7048e8' : hc, -0.35);
  for (const s of [-1, 1]) {
    const x0 = CX + s * 0.05 * PX;
    const x1 = CX + s * 0.28 * PX;
    const by = EYE_Y - 0.15 * PX;
    const t = female ? 5 : 7;
    g.beginPath();
    g.moveTo(x0, by + t);
    g.quadraticCurveTo(CX + s * 0.17 * PX, by - t * 1.4, x1, by - t * 0.2 + 4);
    g.quadraticCurveTo(CX + s * 0.17 * PX, by - t * 2.3, x0, by - t * 0.8);
    g.closePath();
    g.fill();
  }
  // 눈
  drawEye(g, CX - EYE_DX, EYE_Y, -1, L.eyes, iris, female);
  drawEye(g, CX + EYE_DX, EYE_Y, 1, L.eyes, iris, female);
  // 코: 콧대 옆 셀 그림자 + 코끝 아래 짧은 선
  const nose = shade(P.skin, -0.22);
  g.fillStyle = nose;
  g.beginPath();
  g.moveTo(CX + 0.035 * PX, EYE_Y + 0.02 * PX);
  g.quadraticCurveTo(CX + 0.05 * PX, EYE_Y + 0.12 * PX, CX + 0.035 * PX, EYE_Y + 0.185 * PX);
  g.lineTo(CX + 0.005 * PX, EYE_Y + 0.17 * PX);
  g.quadraticCurveTo(CX + 0.03 * PX, EYE_Y + 0.11 * PX, CX + 0.02 * PX, EYE_Y + 0.03 * PX);
  g.closePath();
  g.fill();
  g.strokeStyle = shade(P.skin, -0.38);
  g.lineWidth = 3;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(CX - 0.025 * PX, EYE_Y + 0.195 * PX);
  g.quadraticCurveTo(CX, EYE_Y + 0.21 * PX, CX + 0.03 * PX, EYE_Y + 0.19 * PX);
  g.stroke();
  // 입: 짧은 입선 + 아랫입술 그림자
  const my = EYE_Y + 0.28 * PX;
  if (L.face === 'mustache') {
    g.fillStyle = '#4a3226';
    for (const s of [-1, 1]) {
      g.beginPath();
      g.ellipse(CX + s * 15, my - 9, 17, 7, s * 0.25, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.strokeStyle = '#7a3e30';
  g.lineWidth = 3.5;
  g.beginPath();
  g.moveTo(CX - 0.055 * PX, my);
  g.quadraticCurveTo(CX, my + 3, CX + 0.055 * PX, my - 1);
  g.stroke();
  g.strokeStyle = shade(P.skin, -0.18);
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(CX - 0.025 * PX, my + 0.035 * PX);
  g.lineTo(CX + 0.025 * PX, my + 0.035 * PX);
  g.stroke();
  // 얼굴 스티커
  const cheekY = EYE_Y + 0.12 * PX;
  if (L.face === 'bandaid') {
    g.save();
    g.translate(CX + 0.25 * PX, cheekY);
    g.rotate(-0.5);
    g.fillStyle = '#f6c99b';
    g.beginPath();
    g.roundRect(-26, -9, 52, 18, 9);
    g.fill();
    g.fillStyle = '#e8a87c';
    g.fillRect(-8, -9, 16, 18);
    g.restore();
  }
  if (L.face === 'starsticker') {
    g.fillStyle = '#fcc419';
    starPath(g, CX + 0.26 * PX, cheekY, 15);
    g.fill();
  }
  if (L.face === 'heartsticker') {
    g.fillStyle = '#f03e7f';
    heartPath(g, CX - 0.26 * PX, cheekY, 13);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// ---------- 옷 ----------
const OUTFITS = {
  tee: { c: '#74c0fc', p: '#495057', f: '#343a40', sleeve: 'short', deco(o) {
    o.chest(heartShape(0.07), '#ff8fb9');
  } },
  hoodie: { c: '#ff922b', p: '#495057', f: '#343a40', sleeve: 'long', deco(o) {
    o.add(M(ell(0.22, 0.12, 0.13), toon(shade('#ff922b', -0.18)), 0, 1.4, -0.16)); // 모자(뒤)
    for (const s of [-1, 1]) o.add(M(cyl(0.012, 0.012, 0.16, 8), toon('#ffffff'), s * 0.06, 1.3, 0.16, false));
    o.add(M(box(0.26, 0.08, 0.02), toon(shade('#ff922b', -0.18)), 0, 0.92, 0.155));
  } },
  training: { c: '#4263eb', p: '#364fc7', f: '#f8f9fa', sleeve: 'long', deco(o) {
    o.add(M(box(0.02, 0.6, 0.01), toon('#dee2e6'), 0, 1.08, 0.163, false)); // 지퍼
    o.stripes('#ffffff');
  } },
  school: { c: '#364fc7', p: '#343a40', f: '#212529', sleeve: 'long', skirt: '#3b3f6b', deco(o) {
    for (const s of [-1, 1]) {
      const col = M(box(0.14, 0.08, 0.02), toon('#ffffff'), s * 0.07, 1.36, 0.14);
      col.rotation.z = s * -0.5;
      o.add(col);
    }
    o.add(M(box(0.06, 0.24, 0.02), toon('#e03131'), 0, 1.22, 0.165));
  } },
  pajama: { c: '#ffc9de', p: '#ffc9de', f: '#f783ac', sleeve: 'long', dots: '#ffffff', deco(o) {
    for (let i = 0; i < 3; i++) o.add(M(ell(0.018, 0.018, 0.01), toon('#f783ac'), 0, 1.3 - i * 0.12, 0.163, false));
  } },
  wizard: { c: '#5f3dc4', p: '#5f3dc4', f: '#343a40', sleeve: 'long', robe: '#5f3dc4', deco(o) {
    o.add(M(cyl(0.245, 0.25, 0.05), toon('#fcc419'), 0, 0.82, 0));
    o.chest(starShape(0.07), '#fcc419');
  } },
  knight: { c: '#ced4da', p: '#868e96', f: '#495057', sleeve: 'long', deco(o) {
    for (const s of [-1, 1]) o.add(M(ell(0.13, 0.09, 0.12), toon('#adb5bd'), s * 0.3, 1.36, 0));
    o.add(M(cyl(0.25, 0.25, 0.05), toon('#868e96'), 0, 0.8, 0));
    o.chest(shieldShape(0.08), '#fcc419');
  } },
  suit: { c: '#2b2d42', p: '#2b2d42', f: '#111111', sleeve: 'long', deco(o) {
    o.add(M(box(0.12, 0.2, 0.02), toon('#ffffff'), 0, 1.3, 0.15, false));
    o.add(M(box(0.045, 0.22, 0.02), toon('#e03131'), 0, 1.24, 0.168));
  } },
  hero: { c: '#1c7ed6', p: '#1c7ed6', f: '#e03131', sleeve: 'long', cape: '#e03131', deco(o) {
    o.chest(diamondShape(0.08), '#fcc419');
    o.add(M(cyl(0.245, 0.25, 0.05), toon('#fcc419'), 0, 0.8, 0));
  } },
  idol: { c: '#f783ac', p: '#f783ac', f: '#ffffff', sleeve: 'short', skirt: '#f783ac', frill: '#ffffff', deco(o) {
    o.chest(heartShape(0.07), '#ffffff');
    o.add(M(ell(0.07, 0.04, 0.03), toon('#ffffff'), 0, 1.38, 0.15));
  } },
  // 모험가: 크림색 셔츠 + 금테 두른 청록 조끼 + 가죽 벨트·반바지 + 검은 레깅스 + 부츠·손등 장갑
  adventurer: { c: '#f4ead4', p: '#8e5a33', f: '#7d4f2c', sleeve: 'long', puff: true, legs: '#24222b', knickers: '#8e5a33', boots: '#7a4a2a', bootStrap: '#d9a441', gloves: '#5e3a22', cuff: '#3b2416', deco(o) {
    const sw = o.sw;
    // 셔츠 자락(벨트 아래로 나온 크림색 튜닉)
    o.add(M(cyl(0.235, 0.29, 0.2, 32, true).scale(sw / 1.15, 1, 0.82), toon('#f4ead4', { side: THREE.DoubleSide }), 0, 0.74, 0, false));
    // 끈으로 여민 V 넥(살짝 보이는 목 + 엇갈린 끈)
    const v = new THREE.Shape();
    v.moveTo(-0.05, 0);
    v.lineTo(0.05, 0);
    v.lineTo(0, -0.11);
    o.add(M(shapeGeo(v, 0.004), toon(o.skin), 0, 1.36, 0.158, false));
    for (let i = 0; i < 3; i++) {
      const x = M(box(0.075, 0.011, 0.008), toon('#3b2416'), 0, 1.33 - i * 0.045, 0.166, false);
      x.rotation.z = i % 2 ? 0.55 : -0.55;
      o.add(x);
    }
    // 청록 조끼: 앞이 트이고 엉덩이까지 내려오며 금테
    const open = 0.46;
    const vest = toon('#1f6b78', { side: THREE.DoubleSide });
    const vg = new THREE.CylinderGeometry(0.215, 0.255, 0.58, 36, 1, true, open, Math.PI * 2 - open * 2).scale(sw, 1, 0.82);
    o.add(M(vg, vest, 0, 1.03, 0));
    for (const k of [-1, 1]) {
      const tr = M(box(0.028, 0.58, 0.026), toon(GOLD), k * Math.sin(open) * 0.236 * sw, 1.03, Math.cos(open) * 0.236 * 0.82 + 0.004, false);
      tr.rotation.z = k * -0.04;
      o.add(tr);
      // 진동 둘레 금테
      const arm = M(new THREE.TorusGeometry(0.085, 0.014, 6, 20).rotateY(Math.PI / 2), toon(GOLD), k * 0.215 * sw * 0.98, 1.27, 0, false);
      o.add(arm);
    }
    const hem = [];
    for (let i = 0; i <= 30; i++) {
      const th = open + ((Math.PI * 2 - open * 2) * i) / 30;
      hem.push(new THREE.Vector3(Math.sin(th) * 0.255 * sw, 0, Math.cos(th) * 0.255 * 0.82));
    }
    o.add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hem), 40, 0.015, 6), toon(GOLD), 0, 0.745, 0, false));
    // 가죽 벨트 + 금 버클
    o.add(M(cyl(0.255, 0.26, 0.07, 32).scale(sw, 1, 0.84), toon('#5e3a22'), 0, 0.88, 0));
    const buckle = M(box(0.085, 0.075, 0.02), toon(GOLD), 0.07, 0.88, 0.22);
    o.add(buckle);
    o.add(M(box(0.045, 0.035, 0.022), toon('#5e3a22'), 0.07, 0.88, 0.224, false));
  } },
  // 성기사 갑옷: 은빛 판금 + 남색 + 금테 + 백합 문장
  paladin: { c: SILVER, p: ROYAL, f: SILVER, sleeve: 'long', legs: ROYAL, boots: '#c8ced8', bootStrap: GOLD, gloves: '#c8ced8', cuff: GOLD, deco(o) {
    const plate = toon(SILVER);
    o.add(M(ell(0.25, 0.27, 0.19).scale(o.sw / 1.2, 1, 1), plate, 0, 1.13, 0.012));
    o.add(M(new THREE.TorusGeometry(0.2, 0.022, 8, 36).rotateX(Math.PI / 2).scale(o.sw, 1, 0.85), toon(GOLD), 0, 0.93, 0.01, false));
    // 높은 깃: 안쪽 남색 + 금테
    o.add(M(cyl(0.14, 0.13, 0.12, 24, true), toon(ROYAL, { side: THREE.DoubleSide }), 0, 1.4, 0, false));
    o.add(M(new THREE.TorusGeometry(0.14, 0.025, 8, 28).rotateX(Math.PI / 2), toon(GOLD), 0, 1.46, 0, false));
    // 어깨 보호대
    for (const k of [-1, 1]) {
      o.add(M(ell(0.16, 0.12, 0.16), plate, k * 0.3 * (o.sw / 1.2), 1.37, 0));
      const rim = M(new THREE.TorusGeometry(0.15, 0.018, 6, 24).rotateX(Math.PI / 2), toon(GOLD), k * 0.3 * (o.sw / 1.2), 1.31, 0, false);
      rim.rotation.z = k * 0.25;
      o.add(rim);
    }
    // 허리 아래 갑옷 치마(은빛) + 앞쪽 남색 판 + 금테 끝단
    o.add(M(cyl(0.25, 0.31, 0.24, 32, true).scale(o.sw / 1.15, 1, 0.85), toon(SILVER, { side: THREE.DoubleSide }), 0, 0.76, 0, false));
    o.add(M(new THREE.TorusGeometry(0.31, 0.016, 6, 40).rotateX(Math.PI / 2).scale(o.sw / 1.15, 1, 0.85), toon(GOLD), 0, 0.64, 0, false));
    for (const k of [-1, 1]) {
      const t = M(box(0.11, 0.2, 0.02), toon(ROYAL), k * 0.14, 0.74, 0.255, false);
      t.rotation.x = -0.2;
      t.rotation.y = k * 0.35;
      o.add(t);
    }
    emblem({ add: o.add }, 0.075, ROYAL, 0, 1.17, 0.198);
  } },
  king: { c: '#c92a2a', p: '#c92a2a', f: '#fcc419', sleeve: 'long', cape: '#7048e8', deco(o) {
    o.add(M(new THREE.TorusGeometry(0.2, 0.06, 10, 28).rotateX(Math.PI / 2), toon('#ffffff'), 0, 1.38, 0));
    for (let i = 0; i < 3; i++) o.add(M(ell(0.022, 0.022, 0.012), toon('#fcc419'), 0, 1.24 - i * 0.12, 0.165, false));
  } },
};

function shapeGeo(shape, depth = 0.02) {
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 });
}
function heartShape(s) {
  const sh = new THREE.Shape();
  sh.moveTo(0, -s);
  sh.bezierCurveTo(-s * 1.4, -s * 0.1, -s * 0.8, s, 0, s * 0.45);
  sh.bezierCurveTo(s * 0.8, s, s * 1.4, -s * 0.1, 0, -s);
  return sh;
}
function starShape(r, pts = 5, inner = 0.45) {
  const sh = new THREE.Shape();
  for (let i = 0; i < pts * 2; i++) {
    const rr = i % 2 ? r * inner : r;
    const a = Math.PI / 2 + (i * Math.PI) / pts;
    sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr);
  }
  return sh;
}
function diamondShape(s) {
  const sh = new THREE.Shape();
  sh.moveTo(0, s);
  sh.lineTo(s * 0.9, 0);
  sh.lineTo(0, -s);
  sh.lineTo(-s * 0.9, 0);
  return sh;
}
function shieldShape(s) {
  const sh = new THREE.Shape();
  sh.moveTo(-s, s);
  sh.lineTo(s, s);
  sh.lineTo(s * 0.9, -s * 0.2);
  sh.quadraticCurveTo(0, -s * 1.2, -s * 0.9, -s * 0.2);
  return sh;
}

/** 방패 모양(위는 살짝 오목, 아래는 뾰족) */
function heaterShape(w, h) {
  const sh = new THREE.Shape();
  sh.moveTo(-w, h);
  sh.quadraticCurveTo(0, h * 0.86, w, h);
  sh.lineTo(w, h * 0.05);
  sh.quadraticCurveTo(w * 0.92, -h * 0.62, 0, -h);
  sh.quadraticCurveTo(-w * 0.92, -h * 0.62, -w, h * 0.05);
  sh.closePath();
  return sh;
}
/** 백합 문장(플뢰르 드 리스) — 여러 조각 모양 */
function fleurShapes(s) {
  const c = new THREE.Shape(); // 가운데 꽃잎
  c.moveTo(0, s);
  c.bezierCurveTo(s * 0.3, s * 0.62, s * 0.26, s * 0.16, s * 0.1, -s * 0.12);
  c.lineTo(-s * 0.1, -s * 0.12);
  c.bezierCurveTo(-s * 0.26, s * 0.16, -s * 0.3, s * 0.62, 0, s);
  const out = [c];
  for (const k of [-1, 1]) {
    const p = new THREE.Shape(); // 옆 꽃잎(바깥으로 말림)
    const X = (x) => x * k;
    p.moveTo(X(s * 0.08), -s * 0.08);
    p.bezierCurveTo(X(s * 0.1), s * 0.5, X(s * 0.72), s * 0.56, X(s * 0.66), s * 0.12);
    p.bezierCurveTo(X(s * 0.62), -s * 0.06, X(s * 0.44), -s * 0.04, X(s * 0.44), s * 0.1);
    p.bezierCurveTo(X(s * 0.34), s * 0.02, X(s * 0.22), -s * 0.06, X(s * 0.08), -s * 0.2);
    out.push(p);
    const d = new THREE.Shape(); // 아래 꼬리
    d.moveTo(X(s * 0.04), -s * 0.3);
    d.quadraticCurveTo(X(s * 0.36), -s * 0.36, X(s * 0.3), -s * 0.62);
    d.quadraticCurveTo(X(s * 0.18), -s * 0.44, X(s * 0.02), -s * 0.46);
    out.push(d);
  }
  const band = new THREE.Shape();
  band.moveTo(-s * 0.34, -s * 0.14);
  band.lineTo(s * 0.34, -s * 0.14);
  band.lineTo(s * 0.34, -s * 0.3);
  band.lineTo(-s * 0.34, -s * 0.3);
  out.push(band);
  const stem = new THREE.Shape();
  stem.moveTo(-s * 0.08, -s * 0.3);
  stem.lineTo(s * 0.08, -s * 0.3);
  stem.lineTo(0, -s * 0.66);
  out.push(stem);
  return out;
}
/** 문장 하나를 붙인다(앞면이 +z) */
function emblem(parent, s, color, x, y, z, depth = 0.014) {
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(fleurShapes(s), { depth, bevelEnabled: false, curveSegments: 8 }), toon(color));
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

function dotsTexture(base, dot) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  if (!g) return null;
  g.fillStyle = base;
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = dot;
  for (const [x, y] of [
    [16, 16],
    [48, 48],
  ]) {
    g.beginPath();
    g.arc(x, y, 6, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 3);
  return t;
}

/** 부드러운 곡선 보간(Catmull-Rom): pts = [[y, v], ...] (y 내림차순). 꺾인 각이 생기지 않는다 */
function piecewise(pts, y) {
  if (y >= pts[0][0]) return pts[0][1];
  for (let k = 1; k < pts.length; k++) {
    const [y1, v1] = pts[k];
    const [y0, v0] = pts[k - 1];
    if (y >= y1) {
      const t = (y0 - y) / (y0 - y1);
      const vm = k >= 2 ? pts[k - 2][1] : v0;
      const vp = k + 1 < pts.length ? pts[k + 1][1] : v1;
      const t2 = t * t;
      const t3 = t2 * t;
      return 0.5 * (2 * v0 + (-vm + v1) * t + (2 * vm - 5 * v0 + 4 * v1 - vp) * t2 + (-vm + 3 * v0 - 3 * v1 + vp) * t3);
    }
  }
  return pts[pts.length - 1][1];
}

/**
 * 사람 얼굴형: 위는 둥근 머리, 아래는 광대 → 턱선(각) → 갸름한 턱 끝.
 * 꺾은선으로 폭·깊이를 정해서 앞·옆에서 볼 때 턱의 각이 보이게 한다.
 * 얼굴 그림(uv)은 그대로라 눈·입이 따라 움직인다.
 */
function animeHead(female) {
  const geo = new THREE.SphereGeometry(HEAD_R, 72, 56);
  const pos = geo.attributes.position;
  // 아래 얼굴의 폭(옆 실루엣): 0 = 눈높이, -1 = 턱 끝
  const W = female
    ? [[0, 1], [-0.3, 0.97], [-0.55, 0.85], [-0.75, 0.64], [-0.9, 0.42], [-0.97, 0.26], [-1, 0]]
    : [[0, 1], [-0.3, 0.98], [-0.55, 0.88], [-0.75, 0.7], [-0.9, 0.48], [-0.97, 0.3], [-1, 0]];
  // 앞으로 나온 정도(얼굴 앞면): 턱 끝이 살짝 앞으로
  const D = [[0, 0.9], [-0.3, 0.88], [-0.6, 0.78], [-0.85, 0.6], [-0.95, 0.4], [-1, 0]];
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const yn = y / HEAD_R;
    const ring = Math.hypot(x, z) / HEAD_R; // 이 높이의 원 반지름(0~1)
    const a = Math.atan2(x, z); // 0 = 정면
    const back = Math.abs(a) / Math.PI; // 0 정면 ~ 1 뒤
    if (yn < 0 && ring > 1e-6) {
      // 앞~옆은 얼굴형, 뒤통수 쪽은 둥글게(목으로 이어짐)
      const f = 1 - Math.min(1, Math.max(0, (back - 0.55) / 0.35));
      const w = ring * (1 - f) + piecewise(W, yn) * f;
      const d = ring * (1 - f) + piecewise(D, yn) * f;
      x = Math.sin(a) * w * HEAD_R;
      z = Math.cos(a) * (Math.cos(a) > 0 ? d : w) * HEAD_R;
      y *= 1 + 0.07 * f; // 아래 얼굴을 살짝 길게
    } else if (z > 0) z *= 0.9; // 이마·얼굴 위쪽은 살짝 납작하게
    pos.setXYZ(i, x * HS.x, y * HS.y, z * HS.z);
  }
  geo.computeVertexNormals();
  return geo;
}

// ---------- 몸 ----------
function buildBody(root, L, P, anim) {
  const outfit = OUTFITS[L.outfit] || OUTFITS.tee;
  const female = L.gender === 'female';
  const skin = toon(P.skin);
  let topMat = toon(outfit.c);
  if (outfit.dots) {
    const t = dotsTexture(outfit.c, outfit.dots);
    if (t) topMat = new THREE.MeshToonMaterial({ map: t, gradientMap: toonGradient() });
  }
  const pantsMat = outfit.dots ? topMat : toon(outfit.p);
  const shoeMat = toon(outfit.f);
  const skirtColor = female && outfit.skirt;

  // 머리
  const headGeo = animeHead(female);
  const face = faceTexture(L, P);
  const headMat = face ? new THREE.MeshToonMaterial({ map: face, gradientMap: toonGradient() }) : skin;
  const head = M(headGeo, headMat, 0, HEAD_Y, 0);
  head.rotation.y = 0; // 얼굴 그림의 정면이 +z
  root.add(head);
  // 귀
  if (['bald', 'buzz', 'twoblock', 'mohawk', 'slick', 'ponytail'].includes(L.hair))
    for (const s of [-1, 1]) {
      const ear = M(ell(0.055, 0.09, 0.04), skin, s * 0.505, HEAD_Y - 0.02, -0.02);
      ear.rotation.y = s * 0.5;
      root.add(ear);
    }
  // 목·몸통
  root.add(M(cyl(0.07, 0.08, 0.2), skin, 0, 1.42, 0));
  const sw = female ? 1.06 : 1.2;
  root.add(M(capsule(0.2, 0.3, sw, 0.8), topMat, 0, 1.08, 0));
  // 골반(엉덩이): 몸통과 다리를 이어 준다
  if (!outfit.robe) root.add(M(ell(0.225 * (sw / 1.2) + 0.01, 0.15, 0.165), outfit.knickers ? toon(outfit.knickers) : skirtColor ? toon(skirtColor) : pantsMat, 0, 0.74, 0));
  // 팔: 어깨 → 위팔 → 팔꿈치 → 아래팔·손. 손에 드는 아이템은 anchor(예전 곧은 팔 좌표: 손 = y −0.47)에 붙는다
  const arms = {};
  const joints = {};
  const handMat = outfit.gloves ? toon(outfit.gloves) : skin;
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * (female ? 0.25 : 0.28), 1.33, 0);
    if (outfit.sleeve === 'long') {
      pivot.add(M(capsule(0.078, 0.12, 1, 1), topMat, 0, -0.1, 0));
      if (outfit.puff) pivot.add(M(ell(0.088, 0.09, 0.088), topMat, 0, -0.07, 0));
    } else {
      pivot.add(M(capsule(0.066, 0.14), skin, 0, -0.12, 0));
      pivot.add(M(capsule(0.088, 0.06), topMat, 0, -0.05, 0));
    }
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.22, 0);
    pivot.add(elbow);
    elbow.add(M(capsule(outfit.sleeve === 'long' ? 0.074 : 0.064, 0.12), outfit.sleeve === 'long' ? topMat : skin, 0, -0.1, 0));
    elbow.add(M(ell(0.08, 0.084, 0.08), handMat, 0, -0.25, 0.01)); // 주먹
    if (outfit.gloves) elbow.add(M(cyl(0.083, 0.078, 0.07, 16), toon(shade(outfit.gloves, outfit.cuff ? 0 : -0.15)), 0, -0.18, 0.005));
    if (outfit.cuff) elbow.add(M(new THREE.TorusGeometry(0.081, 0.016, 6, 20).rotateX(Math.PI / 2), toon(outfit.cuff), 0, -0.15, 0.005, false));
    if (outfit.frill) pivot.add(M(new THREE.TorusGeometry(0.085, 0.02, 8, 20).rotateX(Math.PI / 2), toon(outfit.frill), 0, -0.1, 0, false));
    const anchor = new THREE.Group();
    anchor.position.set(0, 0.22, 0);
    elbow.add(anchor);
    root.add(pivot);
    arms[s] = anchor;
    joints[s] = { pivot, elbow };
  }
  // 다리·신발
  const legMat = outfit.legs ? toon(outfit.legs) : skirtColor ? skin : pantsMat;
  for (const s of [-1, 1]) {
    root.add(M(capsule(0.095, 0.48), legMat, s * 0.115, 0.44, 0));
    if (skirtColor && !outfit.legs) root.add(M(capsule(0.1, 0.12), toon('#ffffff'), s * 0.115, 0.24, 0)); // 양말
    if (outfit.shorts) root.add(M(cyl(0.118, 0.13, 0.2, 18), toon(outfit.shorts), s * 0.118, 0.64, 0)); // 반바지 통
    if (outfit.knickers) {
      // 무릎까지 오는 부푼 반바지 + 접어 올린 밑단
      root.add(M(ell(0.135, 0.17, 0.13), toon(outfit.knickers), s * 0.12, 0.6, 0));
      root.add(M(new THREE.TorusGeometry(0.105, 0.035, 8, 24).rotateX(Math.PI / 2), toon(shade(outfit.knickers, 0.15)), s * 0.12, 0.47, 0));
    }
    if (outfit.boots) {
      // 굵은 부츠: 목 + 접힌 입구 + 둥근 앞코
      const bc = outfit.boots;
      root.add(M(cyl(0.118, 0.112, 0.26, 18), toon(bc), s * 0.115, 0.2, 0));
      root.add(M(cyl(0.138, 0.13, 0.08, 18), toon(shade(bc, 0.18)), s * 0.115, 0.33, 0));
      if (outfit.bootStrap) root.add(M(cyl(0.121, 0.121, 0.035, 18), toon(outfit.bootStrap), s * 0.115, 0.17, 0, false));
      root.add(M(ell(0.128, 0.085, 0.19), toon(bc), s * 0.115, 0.075, 0.045));
    } else root.add(M(ell(0.112, 0.078, 0.17), shoeMat, s * 0.115, 0.075, 0.035));
  }
  // 치마·로브·망토
  if (skirtColor) {
    const sk = M(cyl(0.21, 0.36, 0.3, 32, true), toon(skirtColor, { side: THREE.DoubleSide }), 0, 0.72, 0, false);
    root.add(sk);
    if (outfit.frill) root.add(M(new THREE.TorusGeometry(0.36, 0.025, 8, 40).rotateX(Math.PI / 2), toon(outfit.frill), 0, 0.57, 0, false));
  }
  if (outfit.robe) root.add(M(cyl(0.24, 0.42, 0.7, 32, true), toon(outfit.robe, { side: THREE.DoubleSide }), 0, 0.48, 0, false));
  if (outfit.cape) {
    const capeGeo = new THREE.CylinderGeometry(0.26, 0.5, 1.15, 28, 6, true, Math.PI * 0.62, Math.PI * 0.76);
    const cape = M(capeGeo, toon(outfit.cape, { side: THREE.DoubleSide }), 0, 0.83, -0.02, false);
    cape.userData.keepShape = true; // 펄럭이는 움직임이 있어 모양을 굽지 않는다
    root.add(cape);
    anim.push((t) => {
      cape.rotation.x = -0.05 - Math.sin(t * 2.2) * 0.03;
    });
  }
  // 옷 장식
  const o = {
    sw,
    skin: P.skin,
    add: (m) => root.add(m),
    chest: (shape, color) => {
      const m = M(shapeGeo(shape), toon(color), 0, 1.2, 0.15, false);
      root.add(m);
    },
    stripes: (color) => {
      for (const s of [-1, 1]) {
        joints[s].pivot.add(M(box(0.02, 0.2, 0.02), toon(color), 0, -0.1, 0.074, false));
        joints[s].elbow.add(M(box(0.02, 0.16, 0.02), toon(color), 0, -0.09, 0.07, false));
        root.add(M(box(0.02, 0.5, 0.02), toon(color), s * 0.2, 0.42, 0.02, false));
      }
    },
  };
  outfit.deco(o);
  return { arms, joints, head };
}

// ---------- 머리 장식 ----------
function hatCovers(id) {
  return ['cap', 'wizard', 'crown', 'helmet'].includes(id);
}
const HATS = {
  // 기사 투구: 은빛 투구 + 금테 + 이마의 백합 문장 + 남색 깃털 장식
  helmet(g, c, anim) {
    const silver = toon(SILVER, { side: THREE.DoubleSide });
    const R = 0.6;
    g.add(M(new THREE.SphereGeometry(R, 48, 20, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(HS.x, HS.y, HS.z), silver, 0, HEAD_Y, 0));
    // 옆·뒤 보호대(얼굴 쪽은 열림) + 아래 금테
    const open = 0.72;
    const gR = R * HS.x + 0.004;
    g.add(M(new THREE.CylinderGeometry(gR, gR - 0.05, 0.3, 40, 1, true, open, Math.PI * 2 - open * 2).scale(1, 1, HS.z / HS.x), silver, 0, HEAD_Y - 0.15, 0));
    const rimPts = [];
    for (let k = 0; k <= 40; k++) {
      const th = open + ((Math.PI * 2 - open * 2) * k) / 40; // 0 = 정면(+z)
      rimPts.push(new THREE.Vector3(Math.sin(th) * (gR - 0.05), 0, Math.cos(th) * (gR - 0.05) * (HS.z / HS.x)));
    }
    g.add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPts), 60, 0.024, 8), toon(GOLD), 0, HEAD_Y - 0.3, 0, false));
    // 이마 둘레 금테
    g.add(M(new THREE.TorusGeometry(R, 0.028, 8, 56).rotateX(Math.PI / 2).scale(HS.x, 1, HS.z), toon(GOLD), 0, HEAD_Y, 0, false));
    const ridge = M(new THREE.TorusGeometry(R + 0.005, 0.03, 8, 30, Math.PI).rotateY(Math.PI / 2).scale(1, HS.y, HS.z), toon(SILVER), 0, HEAD_Y, 0);
    g.add(ridge);
    // 이마 판(금) + 문장
    const plate = M(shapeGeo(diamondShape(0.13), 0.025), toon(GOLD), 0, HEAD_Y + 0.06, R * HS.z - 0.01, false);
    plate.scale.set(1.25, 0.95, 1);
    g.add(plate);
    emblem(g, 0.065, ROYAL, 0, HEAD_Y + 0.07, R * HS.z + 0.017, 0.01);
    // 깃털 장식
    const top = HEAD_Y + R * HS.y;
    g.add(M(cyl(0.05, 0.065, 0.1, 14), toon(GOLD), 0, top + 0.03, 0));
    const plume = new THREE.Group();
    plume.position.set(0, top + 0.08, 0);
    const feather = toon('#2f6fe0');
    [[0, 0.17, 0.02, 0.12], [-0.08, 0.13, -0.04, 0.1], [0.08, 0.13, -0.04, 0.1], [0, 0.12, -0.12, 0.1], [-0.05, 0.2, -0.1, 0.09], [0.05, 0.2, -0.08, 0.09]].forEach(([x, y, z, r]) =>
      plume.add(M(ell(r, r * 1.25, r * 0.9, 14, 10), feather, x, y, z)),
    );
    g.add(plume);
    plume.userData.tipY = top;
    anim.push((t) => {
      plume.rotation.x = Math.sin(t * 2.2) * 0.04;
    });
  },
  headband(g) {
    const band = M(new THREE.TorusGeometry(0.56, 0.035, 10, 48, Math.PI), toon('#e03131'), 0, HEAD_Y, 0);
    band.rotation.x = -0.42;
    g.add(band);
    for (const s of [-1, 1]) {
      const b = M(ell(0.07, 0.045, 0.03), toon('#e03131'), 0.36 + s * 0.06, HEAD_Y + 0.38, 0.12);
      b.rotation.z = s * 0.5;
      g.add(b);
    }
  },
  ribbon(g) {
    const p = headPoint(30, 42, 0.6);
    for (const s of [-1, 1]) {
      const w = M(ell(0.12, 0.08, 0.05), toon('#ff8fb9'), p.x + s * 0.1, p.y, p.z);
      w.rotation.z = s * 0.45;
      g.add(w);
    }
    g.add(M(ell(0.05, 0.05, 0.05), toon('#e64980'), p.x, p.y, p.z + 0.01));
  },
  cap(g) {
    g.add(M(new THREE.SphereGeometry(0.565, 44, 20, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(HS.x, HS.y, HS.z), toon('#339af0', { side: THREE.DoubleSide }), 0, HEAD_Y + 0.06, 0));
    const brim = M(ell(0.3, 0.025, 0.24), toon('#1864ab'), 0, HEAD_Y + 0.08, 0.42);
    brim.rotation.x = 0.12;
    g.add(brim);
    g.add(M(ell(0.04, 0.025, 0.04), toon('#1864ab'), 0, HEAD_Y + 0.6, 0));
    g.add(M(shapeGeo(starShape(0.07)), toon('#ffffff'), 0, HEAD_Y + 0.33, 0.47, false));
  },
  flower(g) {
    const p = headPoint(38, -52, 0.6);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      g.add(M(ell(0.045, 0.045, 0.03), toon('#ff8fb9'), p.x + Math.cos(a) * 0.06, p.y + Math.sin(a) * 0.06, p.z));
    }
    g.add(M(ell(0.035, 0.035, 0.03), toon('#fcc419'), p.x, p.y, p.z + 0.02));
  },
  cat(g, c) {
    for (const s of [-1, 1]) {
      const e = lock(g, toon(c.base === 'rainbow' ? '#9775fa' : c.base), { polar: 26, az: s * 48, len: 0.3, w: 0.14, droop: 0, up: 1, flare: 0, thick: 0.45, root: 0.5 });
      e.userData.keep = true;
      const inner = lock(g, toon('#ff8fb9'), { polar: 28, az: s * 48, len: 0.22, w: 0.08, droop: 0, up: 1, flare: 0, thick: 0.45, root: 0.53 });
      inner.userData.keep = true;
    }
  },
  bunny(g) {
    for (const s of [-1, 1]) {
      const ear = new THREE.Group();
      ear.add(M(capsule(0.075, 0.42, 1, 0.5), toon('#ffffff'), 0, 0.28, 0));
      ear.add(M(capsule(0.04, 0.32, 1, 0.3), toon('#ffc9de'), 0, 0.28, 0.03, false));
      ear.position.copy(headPoint(18, s * 30, 0.5));
      ear.rotation.z = -s * 0.22;
      ear.rotation.x = -0.15;
      g.add(ear);
    }
  },
  wizard(g) {
    g.add(M(ell(0.78, 0.035, 0.78, 40, 8), toon('#4c2a9e'), 0, HEAD_Y + 0.36, 0));
    const cone = M(new THREE.ConeGeometry(0.48, 0.95, 40), toon('#5f3dc4'), 0, HEAD_Y + 0.82, -0.05);
    cone.rotation.x = -0.22;
    g.add(cone);
    g.add(M(cyl(0.47, 0.48, 0.07, 40), toon('#fcc419'), 0, HEAD_Y + 0.42, 0));
    g.add(M(shapeGeo(starShape(0.08)), toon('#fcc419'), 0.05, HEAD_Y + 0.72, 0.28, false));
  },
  halo(g, c, anim) {
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.035, 10, 40).rotateX(Math.PI / 2), glow('#ffe066'));
    h.position.set(0, HEAD_Y + 0.72, -0.05);
    g.add(h);
    anim.push((t) => {
      h.position.y = HEAD_Y + 0.72 + Math.sin(t * 2) * 0.02;
    });
  },
  horns(g) {
    for (const s of [-1, 1]) {
      const h = lock(g, toon('#c92a2a'), { polar: 26, az: s * 42, len: 0.24, w: 0.07, droop: 0, up: 1, flare: 0, side: s * 0.6, thick: 1, root: 0.52 });
      h.userData.keep = true;
    }
  },
  crown(g) {
    const y = HEAD_Y + 0.5;
    g.add(M(cyl(0.25, 0.22, 0.13, 32, true), toon('#fcc419', { side: THREE.DoubleSide }), 0, y, 0, false));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      g.add(M(new THREE.ConeGeometry(0.05, 0.13, 8), toon('#fcc419'), Math.sin(a) * 0.24, y + 0.12, Math.cos(a) * 0.24));
      g.add(M(ell(0.025, 0.025, 0.025), toon('#ffe066'), Math.sin(a) * 0.24, y + 0.19, Math.cos(a) * 0.24, false));
    }
    g.add(M(ell(0.04, 0.04, 0.025), toon('#e03131'), 0, y, 0.25));
  },
};

// ---------- 얼굴 장식(입체) ----------
const FACE_ITEMS = {
  glasses(g) {
    const ring = new THREE.TorusGeometry(0.075, 0.011, 8, 28);
    for (const s of [-1, 1]) {
      const p = headPoint(96, s * 19, 0.535);
      const r = M(ring, toon('#343a40'), p.x, p.y, p.z, false);
      r.lookAt(p.x * 3, p.y, p.z * 3);
      g.add(r);
      const temple = M(box(0.012, 0.012, 0.36), toon('#343a40'), s * 0.47, p.y + 0.02, 0.17, false);
      g.add(temple);
    }
    g.add(M(box(0.07, 0.012, 0.012), toon('#343a40'), 0, HEAD_Y - 0.02, 0.5, false));
  },
  sunglasses(g) {
    for (const s of [-1, 1]) {
      const p = headPoint(96, s * 19, 0.53);
      const lens = M(ell(0.1, 0.07, 0.02), toon('#212529'), p.x, p.y, p.z, false);
      lens.lookAt(p.x * 3, p.y, p.z * 3);
      g.add(lens);
      g.add(M(ell(0.025, 0.015, 0.01), glow('#ffffff', 0.8), p.x - 0.03, p.y + 0.03, p.z + 0.02, false));
      g.add(M(box(0.012, 0.012, 0.36), toon('#212529'), s * 0.47, p.y + 0.02, 0.17, false));
    }
    g.add(M(box(0.08, 0.015, 0.015), toon('#212529'), 0, HEAD_Y - 0.01, 0.5, false));
  },
};

// ---------- 무기(참고: 금빛 손잡이 + 남색 그립의 검, 백합 문장 방패) ----------
function heroSword() {
  const g = new THREE.Group();
  const bl = new THREE.Shape();
  const w = 0.048;
  bl.moveTo(-w, 0);
  bl.lineTo(w, 0);
  bl.lineTo(w * 0.92, 0.6);
  bl.lineTo(0, 0.72);
  bl.lineTo(-w * 0.92, 0.6);
  bl.closePath();
  const blade = M(new THREE.ExtrudeGeometry(bl, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 1 }), toon('#e9edf2'), 0, -0.36, -0.006);
  g.add(blade);
  g.add(M(box(0.012, 0.6, 0.032), toon('#b7c0cc'), 0, -0.04, 0, false)); // 가운데 홈
  // 금빛 가드(양끝이 둥글게) + 가운데 남색 보석
  g.add(M(box(0.22, 0.045, 0.055), toon(GOLD), 0, -0.375, 0));
  for (const k of [-1, 1]) g.add(M(ell(0.035, 0.04, 0.035), toon(GOLD), k * 0.12, -0.36, 0));
  const gem = M(shapeGeo(diamondShape(0.035), 0.02), toon(ROYAL), 0, -0.375, 0.026, false);
  g.add(gem);
  g.add(M(cyl(0.024, 0.024, 0.15, 12), toon(ROYAL), 0, -0.47, 0)); // 그립
  g.add(M(ell(0.034, 0.034, 0.034), toon(GOLD), 0, -0.56, 0)); // 끝 장식
  // 손잡이를 중심으로 돌린다
  g.position.set(0, 0.47, 0);
  const hold = new THREE.Group();
  hold.add(g);
  hold.scale.setScalar(1.3);
  hold.position.set(0.01, -0.47, 0.1);
  hold.rotation.set(0.25 - ITEM_BEND, 0, -0.42); // 칼끝이 앞·바깥쪽으로(팔꿈치 굽힘만큼 되돌림)
  return hold;
}
function heroShield() {
  const g = new THREE.Group();
  const rim = M(new THREE.ExtrudeGeometry(heaterShape(0.2, 0.24), { depth: 0.04, bevelEnabled: false, curveSegments: 14 }), toon(SILVER), 0, 0, 0);
  g.add(rim);
  const face = new THREE.Mesh(new THREE.ExtrudeGeometry(heaterShape(0.155, 0.19), { depth: 0.02, bevelEnabled: false, curveSegments: 14 }), toon(ROYAL));
  face.position.set(0, 0.005, 0.03);
  g.add(face);
  // 금빛 모서리 장식
  for (const [x, y] of [[-0.18, 0.22], [0.18, 0.22], [0, -0.215]]) {
    g.add(M(box(0.07, 0.07, 0.03), toon(GOLD), x, y, 0.035, false));
    g.add(M(ell(0.014, 0.014, 0.01), toon('#c9971f'), x, y, 0.052, false));
  }
  emblem(g, 0.13, GOLD, 0, 0.02, 0.048, 0.012);
  g.position.set(0.02, -0.44, 0.13);
  g.rotation.set(-ITEM_BEND, -0.35, 0); // 팔꿈치 굽힘만큼 되돌려 앞을 보게
  return g;
}

// ---------- 손 아이템(오른손 = 화면 오른쪽) ----------
const HELD = {
  bottle(h) {
    h.add(M(cyl(0.05, 0.05, 0.24), toon('#a5d8ff'), 0, -0.44, 0.08));
    h.add(M(cyl(0.035, 0.035, 0.05), toon('#1c7ed6'), 0, -0.3, 0.08));
  },
  book(h) {
    h.add(M(box(0.05, 0.26, 0.2), toon('#e03131'), 0.03, -0.47, 0.08));
    h.add(M(box(0.052, 0.24, 0.17), toon('#ffffff'), 0.03, -0.47, 0.09, false));
  },
  dumbbell(h) {
    const g = new THREE.Group();
    g.add(M(cyl(0.018, 0.018, 0.34, 10), toon('#adb5bd'), 0, 0, 0));
    for (const s of [-1, 1]) g.add(M(cyl(0.075, 0.075, 0.06, 18), toon('#343a40'), 0, s * 0.15, 0));
    g.rotation.x = Math.PI / 2;
    g.position.set(0, -0.48, 0.02);
    h.add(g);
  },
  coffee(h) {
    h.add(M(cyl(0.065, 0.05, 0.15), toon('#ffffff'), 0, -0.43, 0.09));
    h.add(M(cyl(0.067, 0.06, 0.06), toon('#8d6e63'), 0, -0.44, 0.09, false));
    h.add(M(cyl(0.06, 0.06, 0.01), toon('#5c3d2e'), 0, -0.355, 0.09, false));
  },
  sword(h) {
    h.add(heroSword());
  },
  shield(h, anim, arms) {
    arms[-1].add(heroShield());
  },
  swordshield(h, anim, arms) {
    h.add(heroSword());
    arms[-1].add(heroShield());
  },
  wand(h, anim) {
    h.add(M(cyl(0.014, 0.014, 0.4, 8), toon('#ffffff'), 0, -0.3, 0.06));
    const st = M(shapeGeo(starShape(0.08), 0.03), toon('#fcc419'), 0, -0.07, 0.045);
    h.add(st);
    anim.push((t) => {
      st.rotation.y = t * 2;
    });
  },
  trophy(h) {
    h.add(M(cyl(0.09, 0.05, 0.13, 20), toon('#fcc419'), 0, -0.37, 0.1));
    for (const s of [-1, 1]) h.add(M(new THREE.TorusGeometry(0.035, 0.012, 6, 12), toon('#fcc419'), s * 0.1, -0.36, 0.1, false));
    h.add(M(box(0.12, 0.04, 0.1), toon('#e8a400'), 0, -0.47, 0.1));
  },
};

// ---------- 후광 ----------
function floorRing(g, color, r0 = 0.55, r1 = 0.63, opacity = 0.85) {
  const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 56), glow(color, opacity));
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.012;
  g.add(m);
  return m;
}
function floorGlow(g, color, r = 0.7, opacity = 0.22) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), glow(color, opacity));
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.008;
  g.add(m);
}
function particles(g, anim, color, n, { r = 0.8, y0 = 0.3, y1 = 2.4, size = 0.045, rise = 0, shape = 'oct' } = {}) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + i * 0.7;
    const geo = shape === 'heart' ? shapeGeo(heartShape(0.07), 0.025) : new THREE.OctahedronGeometry(size);
    const m = new THREE.Mesh(geo, shape === 'heart' ? toon(color) : glow(color));
    const baseY = y0 + ((i * 0.37) % 1) * (y1 - y0);
    m.position.set(Math.sin(a) * r, baseY, Math.cos(a) * r * 0.8);
    g.add(m);
    anim.push((t) => {
      if (rise) m.position.y = y0 + ((baseY - y0 + t * rise) % (y1 - y0));
      else m.position.y = baseY + Math.sin(t * 1.6 + i) * 0.06;
      m.rotation.y = t * 1.5 + i;
    });
  }
}
function boltShape() {
  const sh = new THREE.Shape();
  [
    [0.05, 0.3],
    [-0.08, 0.02],
    [0.0, 0.02],
    [-0.06, -0.3],
    [0.09, -0.02],
    [0.01, -0.02],
  ].forEach(([x, y], i) => sh[i ? 'lineTo' : 'moveTo'](x, y));
  return sh;
}
function wingShape() {
  const sh = new THREE.Shape();
  sh.moveTo(0, 0);
  sh.bezierCurveTo(0.25, 0.25, 0.6, 0.45, 0.75, 0.35);
  sh.bezierCurveTo(0.7, 0.2, 0.62, 0.1, 0.55, 0.05);
  sh.bezierCurveTo(0.6, -0.05, 0.55, -0.15, 0.45, -0.2);
  sh.bezierCurveTo(0.45, -0.3, 0.35, -0.38, 0.25, -0.38);
  sh.bezierCurveTo(0.15, -0.3, 0.05, -0.15, 0, 0);
  return sh;
}
const AURAS = {
  sparkle(g, anim) {
    particles(g, anim, '#ffe066', 7, { size: 0.05 });
    particles(g, anim, '#ffffff', 5, { size: 0.03, r: 0.65 });
  },
  soft(g) {
    floorGlow(g, '#fff3bf', 0.75, 0.35);
    floorRing(g, '#ffe8a3', 0.62, 0.68, 0.7);
  },
  hearts(g, anim) {
    floorGlow(g, '#ffdeeb', 0.7, 0.35);
    particles(g, anim, '#f06595', 5, { shape: 'heart', r: 0.75, y0: 0.6, y1: 2.3 });
  },
  blue(g, anim) {
    floorGlow(g, '#a5d8ff', 0.75, 0.3);
    floorRing(g, '#4dabf7');
    particles(g, anim, '#74c0fc', 10, { size: 0.03, rise: 0.35, r: 0.6, y0: 0.1, y1: 2.2 });
  },
  rank(g, anim, rankColor) {
    floorRing(g, rankColor, 0.55, 0.63);
    floorRing(g, rankColor, 0.7, 0.73, 0.6);
    particles(g, anim, rankColor, 6, { size: 0.035, rise: 0.25, r: 0.62, y0: 0.1, y1: 1.8 });
  },
  flame(g, anim) {
    floorRing(g, '#ff6b6b');
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 10), glow(i % 2 ? '#ffa94d' : '#ff6b6b', 0.9));
      f.position.set(Math.sin(a) * 0.6, 0.15, Math.cos(a) * 0.6);
      g.add(f);
      anim.push((t) => {
        const k = 0.8 + Math.abs(Math.sin(t * 6 + i * 1.7)) * 0.5;
        f.scale.set(1, k, 1);
        f.position.y = 0.15 * k;
      });
    }
  },
  lightning(g, anim) {
    floorGlow(g, '#a5d8ff', 0.7, 0.25);
    for (const s of [-1, 1]) {
      const b = new THREE.Mesh(shapeGeo(boltShape(), 0.03), glow('#ffd43b'));
      b.position.set(s * 0.8, 1.6, 0);
      b.scale.setScalar(1.3);
      g.add(b);
      anim.push((t) => {
        b.visible = Math.sin(t * 9 + s) > -0.6;
      });
    }
  },
  rainbow(g) {
    RAINBOW.forEach((c, i) => {
      const arc = new THREE.Mesh(new THREE.TorusGeometry(1.25 - i * 0.07, 0.035, 8, 48, Math.PI), glow(c, 0.9));
      arc.position.set(0, 1.0, -0.5);
      g.add(arc);
    });
  },
  wings(g, anim) {
    for (const s of [-1, 1]) {
      const geo = shapeGeo(wingShape(), 0.03);
      const w = M(geo, toon('#ffffff'), 0, 0, 0);
      const pivot = new THREE.Group();
      pivot.position.set(s * 0.08, 1.2, -0.18);
      w.scale.set(s * 1.25, 1.25, 1);
      pivot.add(w);
      g.add(pivot);
      anim.push((t) => {
        pivot.rotation.y = s * (0.5 + Math.sin(t * 3) * 0.18);
      });
    }
  },
  golden(g, anim) {
    floorGlow(g, '#ffe066', 0.8, 0.35);
    floorRing(g, '#fcc419', 0.58, 0.66);
    floorRing(g, '#ffd43b', 0.74, 0.77, 0.7);
    particles(g, anim, '#ffd43b', 10, { size: 0.045, rise: 0.3, r: 0.7, y0: 0.1, y1: 2.6 });
  },
};

// ---------- 배경 ----------
export const BG = {
  none: null,
  sky: ['#74c0fc', '#a5d8ff', '#d0ebff', '#e7f5ff'],
  sunset: ['#ff922b', '#ffa94d', '#faa2c1', '#f783ac'],
  forest: ['#d3f9d8', '#b2f2bb', '#69db7c', '#2f9e44'],
  sakura: ['#fff0f6', '#ffdeeb', '#fcc2d7', '#faa2c1'],
  night: ['#1b1f4b', '#232a5c', '#2c2f6b', '#3b2f7a'],
  flame: ['#ffd43b', '#ffa94d', '#ff6b6b', '#fa5252'],
  galaxy: ['#0b0f1e', '#2b1d5c', '#4c2a9e', '#2b1d5c'],
  gold: ['#fff3bf', '#ffe066', '#fcc419', '#f59f00'],
};
export function bgCss(id) {
  const c = BG[id];
  return c ? `linear-gradient(180deg, ${c.join(', ')})` : '';
}
function bgTexture(id) {
  const c = BG[id];
  if (!c || typeof document === 'undefined') return null;
  const cv = document.createElement('canvas');
  cv.width = 4;
  cv.height = 256;
  const g = cv.getContext('2d');
  if (!g) return null;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  c.forEach((col, i) => gr.addColorStop(i / (c.length - 1), col));
  g.fillStyle = gr;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- 캐릭터 조립 ----------
/**
 * 꾸미기 값으로 3D 캐릭터를 만든다.
 * @returns {{ group: THREE.Group, update: (t:number) => void }}
 */
// ---------- 사람 비율(약 5등신) ----------
// 몸은 원래 2등신 좌표로 만든 뒤, 다리·몸통을 늘리고 머리는 작게 줄여 얹는다.
const PROP = {
  head: 0.56, // 머리(머리카락·모자 포함) 크기
  pivot: 1.44, // 원래 좌표에서 턱 밑(목) 높이
  ys: [[0, 0], [0.14, 0.14], [0.74, 1.28], [1.44, 2.19]], // 원래 높이 → 새 높이(꺾은선)
  top: 1.3, // 1.44 위쪽 기울기
};
function propY(y) {
  const k = PROP.ys;
  if (y <= 0) return y;
  for (let i = 1; i < k.length; i++) if (y <= k[i][0]) return k[i - 1][1] + ((y - k[i - 1][0]) * (k[i][1] - k[i - 1][1])) / (k[i][0] - k[i - 1][0]);
  return k[k.length - 1][1] + (y - k[k.length - 1][0]) * PROP.top;
}
// 폭: 다리는 조금, 몸통(어깨)은 더 넓게
function propW(y) {
  const t = Math.min(1, Math.max(0, (y - 0.62) / 0.24));
  return { x: 1.1 + t * 0.12, z: 1.06 + t * 0.08 };
}
function bakeProp(mesh, m) {
  const geo = mesh.geometry.clone();
  geo.applyMatrix4(m);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const w = propW(y);
    pos.setXYZ(i, pos.getX(i) * w.x, propY(y), pos.getZ(i) * w.z);
  }
  geo.computeVertexNormals();
  mesh.geometry = geo;
  mesh.position.set(0, 0, 0);
  mesh.rotation.set(0, 0, 0);
  mesh.scale.set(1, 1, 1);
}
function reproportion(body, headParts, joints, keep) {
  body.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(body.matrixWorld).invert();
  const pivots = new Set([joints[-1].pivot, joints[1].pivot]);
  // 머리 묶음: 목 위치를 기준으로 줄인다
  const head = new THREE.Group();
  head.position.y = propY(PROP.pivot);
  head.scale.setScalar(PROP.head);
  for (const o of headParts) {
    body.remove(o);
    o.position.y -= PROP.pivot;
    head.add(o);
  }
  for (const o of [...body.children]) {
    if (pivots.has(o)) {
      const w = propW(o.position.y);
      o.position.set(o.position.x * w.x, propY(o.position.y), o.position.z * w.z);
      o.scale.set(1.1, 1.42, 1.1); // 팔 길이(손이 허벅지 중간까지)
    } else if (keep.has(o)) {
      const w = propW(o.position.y);
      const k = (propY(o.position.y + 0.05) - propY(o.position.y - 0.05)) / 0.1;
      o.position.set(o.position.x * w.x, propY(o.position.y), o.position.z * w.z);
      o.scale.set(w.x, k, w.z);
    } else {
      const meshes = [];
      o.traverse((c) => c.isMesh && meshes.push(c));
      for (const c of meshes) {
        const m = new THREE.Matrix4().multiplyMatrices(inv, c.matrixWorld);
        bakeProp(c, m);
        if (c !== o) body.add(c);
      }
      if (!o.isMesh) body.remove(o);
    }
  }
  body.add(head);
}

export function buildCharacter(look, { rankColor = '#adb5bd' } = {}) {
  const L = normalizeLook(look);
  const skin = itemOf('skin', L.skin).color;
  const hc = itemOf('hairColor', L.hairColor).color;
  const rainbow = hc === 'rainbow';
  const base = rainbow ? '#9775fa' : hc;
  const hairMat = (i) => toon(rainbow ? RAINBOW[i % RAINBOW.length] : hc);
  const P = { skin, hairBase: hc };
  const anim = [];

  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const { arms, joints } = buildBody(body, L, P, anim);
  const holding = !!HELD[L.item];

  const hair = new THREE.Group();
  (HAIRS[L.hair] || HAIRS.short)(hair, hairMat, { base });
  // 모자를 쓰면 모자 위로 삐져나오는 머리카락은 숨긴다
  if (L.hat === 'helmet') {
    // 투구: 투구 아래로 길게 늘어진 머리만 남긴다
    for (const ch of [...hair.children]) if (!(ch.userData.tipY < HEAD_Y - 0.3)) hair.remove(ch);
  } else if (hatCovers(L.hat)) for (const ch of [...hair.children]) if ((ch.userData.tipY ?? 0) > HEAD_Y + 0.38) hair.remove(ch);
  body.add(hair);

  const deco = new THREE.Group();
  if (HATS[L.hat]) HATS[L.hat](deco, { base: rainbow ? 'rainbow' : hc }, anim);
  if (FACE_ITEMS[L.face]) FACE_ITEMS[L.face](deco);
  if (HELD[L.item]) HELD[L.item](arms[1], anim, arms);
  body.add(deco);
  // 사람 비율로: 머리(얼굴·귀·머리카락·모자)는 작게, 다리·몸통은 길게
  const headParts = [hair, deco, ...body.children.filter((o) => o.isMesh && o.position.y > 1.55)];
  const keep = new Set(body.children.filter((o) => o.userData.keepShape));
  reproportion(body, headParts, joints, keep);

  const aura = new THREE.Group();
  if (AURAS[L.aura]) AURAS[L.aura](aura, anim, rankColor);
  group.add(aura);

  // 그림자
  const sh = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), noOutline(new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18, depthWrite: false })));
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.004;
  group.add(sh);

  const update = (t) => {
    body.position.y = Math.sin(t * 2.2) * 0.012; // 숨쉬기
    const br = Math.sin(t * 2.2);
    for (const s of [-1, 1]) {
      const { pivot, elbow } = joints[s];
      if (holding) {
        // 아이템을 든 자세: 팔을 내리고 아래팔만 살짝 앞으로
        pivot.rotation.set(0, 0, s * (0.17 + br * 0.02));
        elbow.rotation.set(ITEM_BEND, 0, 0);
      } else {
        // 편하게 선 자세: 팔은 옆으로 내리고 팔꿈치만 살짝 굽힌다
        pivot.rotation.set(0.04 + br * 0.02, 0, s * (0.13 + br * 0.015));
        elbow.rotation.set(-0.28 - br * 0.03, 0, 0);
      }
    }
    for (const f of anim) f(t);
  };
  update(0);
  return { group, update };
}

function disposeGroup(g) {
  g.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const m = o.material;
    // 캐시한 재질은 다시 쓰므로, 그림(얼굴·무늬)을 가진 재질만 정리
    if (m && m.map) {
      m.map.dispose();
      m.dispose();
    }
  });
}

// ---------- 렌더러 공통 ----------
const FRAME = { target: new THREE.Vector3(0, 1.42, 0), height: 3.15, fov: 26 };
function makeCamera(aspect) {
  const cam = new THREE.PerspectiveCamera(FRAME.fov, aspect, 0.1, 50);
  const halfH = FRAME.height / 2;
  let dist = halfH / Math.tan((FRAME.fov / 2) * D2R);
  if (aspect < 0.82) dist *= 0.82 / aspect; // 좁은 화면이면 뒤로 물러나 날개 등이 잘리지 않게
  cam.position.set(0, FRAME.target.y + 0.35, dist);
  cam.lookAt(FRAME.target);
  return cam;
}
function makeScene() {
  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xffffff, 1.35));
  const key = new THREE.DirectionalLight(0xffffff, 1.9);
  key.position.set(-2.2, 3.5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xbac8ff, 0.6);
  rim.position.set(3, 2, -3);
  scene.add(rim);
  return scene;
}
function makeRenderer(canvas, opts = {}) {
  try {
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, ...opts });
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.setClearColor(0x000000, 0);
    return r;
  } catch {
    return null;
  }
}
export function lookKey(look, rankColor = '') {
  const L = normalizeLook(look);
  return [L.gender, L.skin, L.hair, L.hairColor, L.eyes, L.outfit, L.hat, L.face, L.item, L.aura, L.bg, L.aura === 'rank' ? rankColor : ''].join('.');
}
function keyToLook(key) {
  const [gender, skin, hair, hairColor, eyes, outfit, hat, face, item, aura, bg, rankColor] = key.split('.');
  return { look: { gender, skin, hair, hairColor, eyes, outfit, hat, face, item, aura, bg }, rankColor: rankColor || '#adb5bd' };
}

// ---------- 작은 그림(스냅샷) ----------
const SNAP = 320;
const snapCache = new Map();
let snap = null; // { renderer, scene, camera }
const PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="13" r="8" fill="#2a3360"/><rect x="13" y="22" width="14" height="14" rx="6" fill="#2a3360"/></svg>',
  );

function snapRenderer() {
  if (snap !== null) return snap;
  if (typeof document === 'undefined') return (snap = false);
  const canvas = document.createElement('canvas');
  const renderer = makeRenderer(canvas, { preserveDrawingBuffer: true });
  if (!renderer) return (snap = false);
  renderer.setPixelRatio(1);
  renderer.setSize(SNAP, SNAP, false);
  snap = { renderer, effect: new OutlineEffect(renderer, OUTLINE), canvas, scene: makeScene(), camera: makeCamera(1) };
  return snap;
}

/** 꾸미기 값 하나를 그림(data URL)으로. 같은 모습은 한 번만 그린다 */
export function snapshot(look, rankColor) {
  const key = lookKey(look, rankColor);
  if (snapCache.has(key)) return snapCache.get(key);
  const s = snapRenderer();
  if (!s) return null;
  const { group } = buildCharacter(look, { rankColor });
  group.rotation.y = -0.38; // 살짝 비스듬히(입체감)
  s.scene.add(group);
  const bg = bgTexture(normalizeLook(look).bg);
  s.scene.background = bg;
  s.effect.render(s.scene, s.camera);
  const url = s.canvas.toDataURL('image/png');
  s.scene.remove(group);
  s.scene.background = null;
  if (bg) bg.dispose();
  disposeGroup(group);
  snapCache.set(key, url);
  return url;
}

/** 작은 캐릭터 그림(img). 처음엔 자리 표시 그림 → hydrateAvatars 가 채운다 */
export function avatarImg(look, { size = 96, rankColor = '#adb5bd', label = '캐릭터' } = {}) {
  const key = lookKey(look, rankColor);
  const src = snapCache.get(key) || PLACEHOLDER;
  return `<img class="avatar chara" width="${size}" height="${size}" src="${src}" data-ava="${key}" alt="${label}" draggable="false"/>`;
}

let hydrating = false;
/** 아직 안 그린 작은 그림을 한 장씩 그려 넣는다(화면이 멈추지 않게 프레임마다 하나) */
export function hydrateAvatars(root = document) {
  if (hydrating) return;
  const next = () => {
    const img = [...root.querySelectorAll('img[data-ava]')].find((i) => !snapCache.has(i.dataset.ava));
    if (!img) {
      hydrating = false;
      return;
    }
    const key = img.dataset.ava;
    const { look, rankColor } = keyToLook(key);
    const url = snapshot(look, rankColor);
    if (!url) {
      hydrating = false;
      return;
    }
    document.querySelectorAll(`img[data-ava="${CSS.escape(key)}"]`).forEach((i) => (i.src = url));
    requestAnimationFrame(next);
  };
  // 이미 그려 둔 그림은 바로 바꿔 끼운다
  root.querySelectorAll('img[data-ava]').forEach((i) => {
    const u = snapCache.get(i.dataset.ava);
    if (u && i.src !== u) i.src = u;
  });
  hydrating = true;
  requestAnimationFrame(next);
}

// ---------- 돌려 보는 큰 캐릭터 ----------
let view = null;
let yaw = -0.35; // 페이지를 옮겨도 각도를 기억
const YAW_SPEED = 0.011;

function ensureView() {
  if (view !== null) return view;
  const canvas = document.createElement('canvas');
  canvas.className = 'chara-canvas';
  canvas.setAttribute('aria-label', '캐릭터. 좌우로 끌어서 돌려 볼 수 있어요');
  canvas.setAttribute('role', 'img');
  const renderer = makeRenderer(canvas);
  if (!renderer) return (view = false);
  view = { canvas, renderer, effect: new OutlineEffect(renderer, OUTLINE), scene: makeScene(), camera: makeCamera(1), char: null, key: '', vel: 0, drag: null, raf: 0, t0: performance.now(), w: 0, h: 0 };
  const v = view;
  canvas.addEventListener('pointerdown', (e) => {
    v.drag = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false, lastT: performance.now() };
    v.vel = 0;
    canvas.setPointerCapture?.(e.pointerId);
    hideHint();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!v.drag || v.drag.id !== e.pointerId) return;
    const dx = e.clientX - v.drag.x;
    v.drag.x = e.clientX;
    yaw += dx * YAW_SPEED;
    const now = performance.now();
    const dt = Math.max(8, now - v.drag.lastT);
    v.drag.lastT = now;
    v.vel = ((dx * YAW_SPEED) / dt) * 16; // 한 프레임(16ms) 기준 속도
    if (Math.abs(dx) > 2) v.drag.moved = true;
  });
  const end = (e) => {
    if (!v.drag || v.drag.id !== e.pointerId) return;
    if (performance.now() - v.drag.lastT > 80) v.vel = 0; // 멈췄다 떼면 관성 없음
    v.drag = null;
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && startLoop());
  return view;
}

function hideHint() {
  document.querySelectorAll('.chara-hint').forEach((h) => h.classList.add('gone'));
  try {
    localStorage.setItem('levelup-days-rotated', '1');
  } catch {
    /* 저장 못 해도 괜찮다 */
  }
}

function startLoop() {
  const v = view;
  if (!v || v.raf) return;
  const tick = (now) => {
    if (!v.canvas.isConnected || document.visibilityState !== 'visible') {
      v.raf = 0;
      return;
    }
    const host = v.canvas.parentElement;
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (w && h && (w !== v.w || h !== v.h)) {
      v.w = w;
      v.h = h;
      v.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      v.renderer.setSize(w, h, false);
      v.camera = makeCamera(w / h);
    }
    if (!v.drag && Math.abs(v.vel) > 0.0004) {
      yaw += v.vel;
      v.vel *= 0.94;
    }
    if (v.char) {
      v.char.group.rotation.y = yaw;
      v.char.update((now - v.t0) / 1000);
    }
    v.effect.render(v.scene, v.camera);
    v.raf = requestAnimationFrame(tick);
  };
  v.raf = requestAnimationFrame(tick);
}

/**
 * root 안의 .chara-stage 에 돌려 보는 캐릭터를 넣는다(화면마다 하나).
 * WebGL 을 못 쓰면 작은 그림 대신 자리 표시만 보인다.
 */
export function mountViewer(root, look, { rankColor = '#adb5bd' } = {}) {
  const host = root.querySelector('.chara-stage');
  if (!host) return;
  host.style.background = bgCss(normalizeLook(look).bg);
  const v = ensureView();
  if (!v) {
    host.insertAdjacentHTML('afterbegin', avatarImg(look, { size: 160, rankColor }));
    return;
  }
  host.prepend(v.canvas);
  const key = lookKey(look, rankColor);
  if (key !== v.key) {
    if (v.char) {
      v.scene.remove(v.char.group);
      disposeGroup(v.char.group);
    }
    v.char = buildCharacter(look, { rankColor });
    v.scene.add(v.char.group);
    v.key = key;
  }
  let rotated = false;
  try {
    rotated = localStorage.getItem('levelup-days-rotated') === '1';
  } catch {
    /* 무시 */
  }
  if (rotated) host.querySelector('.chara-hint')?.classList.add('gone');
  startLoop();
}

/** 버튼으로 돌리기(앞·옆·뒤 보기) */
export function spinTo(target) {
  if (!view) return;
  // 가장 가까운 방향으로 돌도록 차이를 -π~π 로
  let d = (target - yaw) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  view.vel = d * 0.06;
  hideHint();
}
