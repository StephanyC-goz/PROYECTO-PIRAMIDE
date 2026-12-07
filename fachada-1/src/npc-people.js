// NPC con el MISMO diseño que el avatar del jugador (multiplayer-valery.php · buildAvatar):
// torso/cabeza/miembros de malla elíptica suavizada, ojos con iris y brillo, cejas, cabello esculpido,
// cuello, manos con dedos, pantalón continuo y zapatos. Solo visual: sin colisiones ni red.
export const NPC_REVISION = 'NPC-AVATAR-R51-ACTIONS';
export const NPC_SCALE = .64; // misma proporción que el avatar en el campus (≈1.73 m)

const SKINS = ['#e9b28b', '#c98e69', '#b27a58', '#d9a27e', '#8f5d42', '#f0c7a4'];
const HAIRS = ['#2a2522', '#3a2a20', '#533424', '#1f1c1b', '#6b4630'];
const EYES = ['#5f4433', '#3b2c22', '#2f4a63'];
const SHIRTS = ['#3a8f87', '#b0605f', '#4d6aa8', '#8a7a4a', '#7a5ea8'];

const MALE = [[1.07,.001,.001],[1.08,.205,.132],[1.12,.225,.145],[1.22,.232,.148],[1.36,.232,.149],[1.50,.238,.154],[1.63,.252,.158],[1.73,.278,.162],[1.80,.286,.150],[1.85,.252,.136],[1.90,.175,.102],[1.94,.082,.078],[1.95,.001,.001]];
const FEMALE = [[1.07,.001,.001],[1.08,.235,.145],[1.12,.25,.155],[1.24,.239,.155],[1.36,.221,.151],[1.49,.229,.16],[1.62,.248,.176],[1.73,.273,.17],[1.80,.278,.156],[1.86,.237,.135],[1.91,.151,.109],[1.94,.078,.079],[1.95,.001,.001]];
const HEAD = [[-.34,.001,.001],[-.32,.088,.092],[-.29,.15,.155],[-.24,.205,.210],[-.17,.248,.255],[-.08,.279,.278],[.02,.287,.284],[.12,.281,.274],[.22,.252,.236],[.29,.182,.172],[.335,.092,.087],[.345,.001,.001]];

export const NPC_ROLES = {
  student:    {label:'Estudiante SENATI', top:'#0d56b6', long:true, pants:'#191b22', badge:true, collar:'#08477f'},
  student2:   {label:'Estudiante', top:null, long:false, pants:'#2d3a52', collar:'#d8e0e7'},
  teacher:    {label:'Profesor', top:'#26384f', long:true, pants:'#202b39', blazer:true, tie:'#9b4050', glasses:true, badge:true, shoe:'#16191e'},
  cleaner:    {label:'Personal de limpieza', top:'#1f8c7e', long:false, pants:'#2c3744', collar:'#e6eef0', cap:'#1f8c7e', gloves:'#f0c43a', prop:'mop', shoe:'#20262d', vest:'#e8d94a'},
  maintenance:{label:'Mantenimiento', top:'#e56d22', long:true, pants:'#26303c', helmet:'#f2f2ee', vest:'#e9d99a', shoe:'#3b2f26', gloves:'#c9b38a'},
  guard:      {label:'Seguridad', top:'#222c3a', long:false, pants:'#171d27', cap:'#171d27', collar:'#dfe5ea', badge:true, shoe:'#101318', radio:true},
  nurse:      {label:'Enfermería', top:'#eef3f6', long:false, pants:'#3f78a5', collar:'#ffffff', badge:true, shoe:'#f4f6f8', glasses:false},
  cashier:    {label:'Cafetería', top:'#1b5aa6', long:false, pants:'#26323d', collar:'#e8eef3', apron:'#c8423c', cap:'#c8423c', shoe:'#20262d'},
  gardener:   {label:'Jardinería', top:'#5d8a3c', long:true, pants:'#3a3a2e', cap:'#caa85a', gloves:'#c9b38a', shoe:'#4a3a2a', collar:'#4a7030'},
};

const npcActors = new WeakMap();

const rnd = (arr, seed) => arr[Math.abs(Math.floor(seed)) % arr.length];
function hashSeed(s) { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }

export function createNpc(THREE, opts = {}) {
  const role = NPC_ROLES[opts.role] || NPC_ROLES.student2;
  const seed = opts.seed ?? hashSeed(opts.name || opts.role || 'npc');
  const female = (opts.gender || (seed % 2 ? 'f' : 'm')) === 'f';
  const skin = opts.skin || rnd(SKINS, seed);
  const hair = opts.hair || rnd(HAIRS, seed >> 2);
  const eye = opts.eye || rnd(EYES, seed >> 3);
  const hs = opts.hairStyle || (female ? (role.cap || role.helmet ? 'ponytail' : (seed % 3 ? 'long' : 'ponytail')) : (seed % 3 === 0 ? 'crew' : seed % 3 === 1 ? 'short' : 'fade'));
  const top = role.top || opts.shirt || rnd(SHIRTS, seed >> 1);
  const pants = opts.pants || role.pants;
  const shoeColor = role.shoe || '#eef4ff';
  const long = !!role.long;

  const mat = (color, rough = .72) => new THREE.MeshStandardMaterial({color, roughness: rough, metalness: 0, side: THREE.DoubleSide});
  const sphere = (color, sx, sy, sz) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), mat(color)); m.scale.set(sx, sy, sz); m.castShadow = true; return m; };
  const box = (color, sx, sy, sz, r = .68) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat(color, r)); m.scale.set(sx, sy, sz); m.castShadow = true; return m; };
  const capsule = (color, radius = .16, len = .42) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(radius, len, 6, 12), mat(color)); m.castShadow = true; return m; };
  const interleaved = (v) => {
    const p = [], n = [], uv = [];
    for (let i = 0; i < v.length; i += 8) { p.push(v[i], v[i + 1], v[i + 2]); n.push(v[i + 3], v[i + 4], v[i + 5]); uv.push(v[i + 6], v[i + 7]); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
    g.computeBoundingSphere(); return g;
  };
  const tailored = (color, rings, segments = 28) => {
    const verts = [], tau = 2 * Math.PI;
    const vertex = (i, j) => {
      const [y, rx, rz] = rings[i], a = tau * j / segments, c = Math.cos(a), b = Math.sin(a);
      const lo = rings[Math.max(0, i - 1)], hi = rings[Math.min(rings.length - 1, i + 1)];
      const dy = hi[0] - lo[0], dx = (hi[1] - lo[1]) * c, dz = (hi[2] - lo[2]) * b;
      const nx = rz * c * dy, ny = -(rx * b * dz + rz * c * dx), nz = rx * b * dy, l = Math.hypot(nx, ny, nz) || 1;
      return [rx * c, y, rz * b, nx / l, ny / l, nz / l, j / segments, i / (rings.length - 1)];
    };
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < segments; j++) {
      const a = vertex(i, j), b = vertex(i + 1, j), c = vertex(i + 1, j + 1), d = vertex(i, j + 1);
      verts.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
    const m = new THREE.Mesh(interleaved(verts), mat(color)); m.castShadow = true; return m;
  };
  const shade = (hex, f) => '#' + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * f)).toString(16).padStart(2, '0')).join('');

  const holder = new THREE.Group(); holder.name = 'NPC · ' + (opts.name || role.label); holder.scale.setScalar(opts.scale ?? NPC_SCALE);
  const body = new THREE.Group(); holder.add(body);
  const root = new THREE.Group(); root.position.y = .15; body.add(root);
  const parts = {holder, body, root};

  // Torso y pelvis
  const profile = (female ? FEMALE : MALE).map(([y, x, z]) => [y, x * (long ? 1.08 : 1), z * (long ? 1.10 : 1)]);
  const topColor = role.blazer ? role.top : top;
  root.add(tailored(pants, [[.86,.001,.001],[.91,.18,.11],[.99,.235,.145],[1.08,.245,.15],[1.14,.24,.14],[1.15,.001,.001]], 32));
  const torso = tailored(topColor, profile, 32); torso.material.roughness = .82; root.add(torso);
  const contour = (x, y) => {
    let i = 0; while (i < profile.length - 2 && y > profile[i + 1][0]) i++;
    const a = profile[i], b = profile[i + 1], t = Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0])));
    const rx = a[1] + (b[1] - a[1]) * t, rz = a[2] + (b[2] - a[2]) * t;
    return rz * Math.sqrt(Math.max(0, 1 - (x / Math.max(rx, .001)) ** 2));
  };
  const patch = (points, color, offset = .008) => {
    const verts = [], n = 8;
    const point = (a, b, c, u, v) => { const x = a[0] + (b[0] - a[0]) * u + (c[0] - a[0]) * v, y = a[1] + (b[1] - a[1]) * u + (c[1] - a[1]) * v; return [x, y, contour(x, y) + offset, 0, 0, 1, 0, 0]; };
    for (let k = 1; k < points.length - 1; k++) {
      const a = points[0], b = points[k], c = points[k + 1], v = (i, j) => point(a, b, c, i / n, j / n);
      for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { verts.push(...v(i, j), ...v(i + 1, j), ...v(i, j + 1)); if (i + j < n - 1) verts.push(...v(i + 1, j), ...v(i + 1, j + 1), ...v(i, j + 1)); }
    }
    const m = new THREE.Mesh(interleaved(verts), mat(color)); root.add(m); return m;
  };
  const collarTone = role.blazer ? '#f8f9fc' : (role.collar || shade(topColor, 1.12));
  if (role.blazer) {
    const opening = [[1.92,.071],[1.80,.125],[1.62,.095],[1.40,.047],[1.10,.040]];
    for (let i = 0; i < opening.length - 1; i++) { const [y, a] = opening[i], [yy, b] = opening[i + 1]; patch([[-a, y], [a, y], [b, yy], [-b, yy]], '#f4f6fb', .014); }
    for (const side of [-1, 1]) {
      const mir = p => p.map(([x, y]) => [side * x, y]);
      patch(mir([[.060,1.925],[.150,1.872],[.180,1.79],[.115,1.755],[.159,1.705],[.041,1.435],[.066,1.657],[.116,1.79]]), shade(topColor, .82), .021);
    }
  }
  for (const side of [-1, 1]) patch([[side * .016, 1.918], [side * .067, 1.94], [side * .117, 1.862], [side * .064, 1.79]], collarTone, .028);
  if (!role.blazer) patch([[-.019,1.84],[.019,1.84],[.019,1.63],[-.019,1.63]], shade(topColor, .9), .012);
  for (let i = 0; i < 3; i++) { const y = 1.79 - i * .07, b = sphere(role.blazer ? '#18528a' : '#f0f3f6', .010, .010, .006); b.position.set(0, y, contour(0, y) + .024); root.add(b); }
  if (role.tie) {
    patch([[-.024,1.876],[.024,1.876],[.031,1.84],[0,1.801],[-.031,1.84]], role.tie, .040);
    patch([[-.015,1.81],[.015,1.81],[.047,1.49],[0,1.448],[-.047,1.49]], role.tie, .037);
  }
  if (role.vest) {
    for (const x of [-.115, .115]) patch([[x - .035,1.78],[x + .035,1.78],[x + .035,1.16],[x - .035,1.16]], role.vest, .034);
    patch([[-.215,1.30],[.215,1.30],[.215,1.24],[-.215,1.24]], role.vest, .034);
  }
  if (role.apron) patch([[-.17,1.62],[.17,1.62],[.20,1.12],[-.20,1.12]], role.apron, .036);
  if (role.badge) {
    const lan = box('#1c3f6e', .014, .20, .008); lan.position.set(.0, 1.74, contour(0, 1.74) + .03); root.add(lan);
    const card = box('#ffffff', .075, .105, .008); card.position.set(0, 1.56, contour(0, 1.56) + .045); root.add(card);
    const strip = box('#0d56b6', .075, .028, .009); strip.position.set(0, 1.595, contour(0, 1.595) + .048); root.add(strip);
  }
  if (role.top && opts.role === 'nurse') { const cross = box('#c8423c', .03, .07, .008); cross.position.set(.15, 1.62, contour(.15, 1.62) + .03); root.add(cross); const c2 = box('#c8423c', .07, .03, .008); c2.position.set(.15, 1.62, contour(.15, 1.62) + .031); root.add(c2); }
  if (opts.role === 'student') {
    const em = box('#ffffff', .075, .075, .008); em.position.set(.15, 1.65, contour(.15, 1.65) + .02); root.add(em);
    const em2 = box('#0d56b6', .045, .045, .009); em2.position.set(.15, 1.65, contour(.15, 1.65) + .022); root.add(em2);
  }

  // Cuello y cabeza
  const neck = capsule(skin, .08, .08); neck.position.y = 1.98; root.add(neck);
  const headPivot = new THREE.Group(); headPivot.position.y = 2.22; root.add(headPivot); parts.headPivot = headPivot;
  const head = tailored(skin, HEAD, 40); head.scale.x = female ? .95 : 1.03; head.scale.y = female ? 1.0 : .975;
  { const pos = head.geometry.attributes.position; for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); const side = Math.abs(x) / .287; pos.setXYZ(i, x * (1 + .075 * Math.exp(-Math.pow((y + .19) / .10, 2)) * side), y, z); } pos.needsUpdate = true; head.geometry.computeVertexNormals?.(); }
  headPivot.add(head);
  for (const s of [-1, 1]) { const ear = sphere(skin, female ? .057 : .052, female ? .085 : .080, female ? .047 : .045); ear.position.set(s * (female ? .268 : .286), -.072, 0); headPivot.add(ear); }
  const nose = sphere(skin, female ? .032 : .044, .052, .046); nose.position.set(0, -.005, .255); headPivot.add(nose);
  const mouth = sphere('#8e554f', female ? .036 : .032, female ? .022 : .015, .012); mouth.position.set(0, -.145, .256); headPivot.add(mouth);
  const ew = female ? .076 : .064, eh = female ? .084 : .070;
  for (const s of [-1, 1]) {
    const w = sphere('#fffaf0', ew, eh, .031); w.position.set(s * .112, .034, .257); headPivot.add(w);
    const iris = sphere(eye, female ? .034 : .030, female ? .045 : .038, .012); iris.position.set(s * .11, .024, .282); headPivot.add(iris);
    const pupil = sphere('#111820', .016, .024, .008); pupil.position.set(s * .11, .025, .294); headPivot.add(pupil);
    const glint = sphere('#fffdf5', .008, .010, .004); glint.position.set(s * .11 - .009, .037, .301); headPivot.add(glint);
    const brow = box(hair, female ? .10 : .11, female ? .012 : .028, .03); brow.position.set(s * .11, female ? .142 : .136, .25); brow.rotation.z = -s * (female ? .08 : .03); headPivot.add(brow);
    if (female) { const lash = sphere('#30201f', .076, .014, .025); lash.position.set(s * .112, .097, .276); lash.rotation.z = s * .09; headPivot.add(lash); const bl = sphere('#ef9fa0', .045, .026, .01); bl.material.transparent = true; bl.material.opacity = .5; bl.position.set(s * .19, -.06, .21); headPivot.add(bl); }
  }
  if (role.glasses) {
    const fm = '#25303e';
    for (const s of [-1, 1]) { for (const y of [-.04, .105]) { const b = box(fm, .168, .018, .022); b.position.set(s * .112, y, .314); headPivot.add(b); } for (const x of [-.08, .08]) { const b = box(fm, .018, .14, .022); b.position.set(s * .112 + x, .034, .314); headPivot.add(b); } }
    const br = box(fm, .055, .019, .022); br.position.set(0, .057, .314); headPivot.add(br);
  }

  // Cabello esculpido
  const hairSurface = (fn, nu, nv, color) => {
    const verts = [];
    const vertex = (u, v) => {
      const a = fn(u, v), d = .0005;
      const du = fn(Math.min(1, u + d), v).map((x, i) => x - fn(Math.max(0, u - d), v)[i]);
      const dv = fn(u, v + d).map((x, i) => x - fn(u, v - d)[i]);
      let n = [du[1] * dv[2] - du[2] * dv[1], du[2] * dv[0] - du[0] * dv[2], du[0] * dv[1] - du[1] * dv[0]]; const l = Math.hypot(...n) || 1; n = n.map(x => x / l);
      return [...a, ...n, u, v];
    };
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = vertex(i / nu, j / nv), b = vertex((i + 1) / nu, j / nv), c = vertex((i + 1) / nu, (j + 1) / nv), d = vertex(i / nu, (j + 1) / nv); verts.push(...a, ...b, ...c, ...a, ...c, ...d); }
    const m = new THREE.Mesh(interleaved(verts), mat(color, .85)); headPivot.add(m); return m;
  };
  if (female) {
    hairSurface((u, v) => {
      const a = 2 * Math.PI * v, front = Math.cos(a), side = Math.abs(Math.sin(a));
      let edge = front > 0 ? 1.10 + .77 * Math.pow(side, 2) : 1.87 + .56 * -front;
      const th = .001 + (edge - .001) * u, ridge = 1 + .018 * Math.cos(a * 15 + th * 3);
      return [.307 * Math.sin(th) * Math.sin(a) * ridge, .025 + .354 * Math.cos(th) + .012 * Math.sin(th) * Math.sin(a * 5), .306 * Math.sin(th) * Math.cos(a) * ridge];
    }, 26, 64, hair);
  } else {
    const fade = hs === 'fade', crew = hs === 'crew';
    hairSurface((u, v) => {
      const a = 2 * Math.PI * v, front = Math.cos(a), side = Math.abs(Math.sin(a));
      const frontEdge = fade ? 1.11 : crew ? 1.08 : 1.35, sideEdge = fade ? 1.38 : crew ? 1.47 : 1.66;
      let edge = front >= 0 ? frontEdge + (sideEdge - frontEdge) * Math.pow(side, 1.45) : sideEdge + (2.18 - sideEdge) * Math.pow(-front, 1.2);
      edge += (crew ? .007 : fade ? .035 : .105) * Math.sin(a * 7 + .7) * Math.max(0, front);
      const th = .001 + (edge - .001) * u, crown = Math.max(0, Math.cos(th));
      let yy = .022 + .35 * Math.cos(th) + (fade ? .065 : crew ? .012 : .027) * crown; if (crew) yy = Math.min(yy, .365);
      return [(.307 + (fade ? .012 * crown : 0)) * Math.sin(th) * Math.sin(a), yy, .307 * Math.sin(th) * Math.cos(a)];
    }, 26, 64, hair);
  }
  if (female && hs === 'long') {
    hairSurface((u, v) => {
      const a = 1.03 + v * (2 * Math.PI - 2.06), flare = 1 + .13 * Math.sin(u * Math.PI) - .27 * Math.pow(u, 5);
      const rx = .307 * flare, rz = .302 * (1 - .31 * u), w = .023 * Math.sin(u * 10 + a * 3) * Math.sin(u * Math.PI);
      return [(rx + w) * Math.sin(a), .025 - .86 * u + .035 * Math.cos(a * 6) * Math.pow(u, 4), (rz + w) * Math.cos(a) - .07 * u];
    }, 30, 56, hair);
  } else if (hs === 'ponytail') {
    const tail = tailored(hair, [[-.76,.001,.001],[-.68,.055,.06],[-.54,.085,.09],[-.35,.105,.10],[-.16,.10,.11],[.03,.065,.065],[.08,.001,.001]], 24); tail.position.set(0, -.04, -.285); tail.rotation.x = -.21; headPivot.add(tail); parts.hairTail = tail;
  }

  // Gorra / casco
  const hatColor = role.helmet || role.cap;
  if (hatColor) {
    const dome = sphere(hatColor, role.helmet ? .335 : .313, role.helmet ? .17 : .105, role.helmet ? .33 : .309); dome.position.set(0, role.helmet ? .27 : .295, 0); headPivot.add(dome);
    const brim = box(hatColor, role.helmet ? .40 : .37, .035, role.helmet ? .22 : .22); brim.position.set(0, role.helmet ? .20 : .255, .295); headPivot.add(brim);
    if (role.helmet) { const stripe = box('#2d6cdf', .04, .03, .34); stripe.position.set(0, .435, 0); headPivot.add(stripe); }
    if (opts.role === 'guard') { const badge = box('#d9c36a', .08, .05, .018); badge.position.set(0, .33, .275); headPivot.add(badge); }
  }

  // Brazos
  const makeArm = side => {
    const g = new THREE.Group(); g.position.set(side * (female ? .247 : .276), 1.745, 0); root.add(g);
    const sleeve = role.blazer ? shade(topColor, 1) : topColor;
    const shoulder = sphere(sleeve, .119, .122, .128); shoulder.position.y = .005; g.add(shoulder);
    const upper = tailored(long ? sleeve : skin, [[-.515,.001,.001],[-.49,.074,.077],[-.43,.083,.086],[-.30,.093,.097],[-.17,.102,.107],[-.06,.108,.115],[.035,.107,.113],[.095,.073,.08],[.125,.001,.001]], 24); g.add(upper);
    if (!long) g.add(tailored(sleeve, [[-.245,.092,.098],[-.228,.105,.112],[-.12,.117,.121],[-.015,.121,.128],[.065,.103,.11],[.115,.064,.072],[.132,.001,.001]], 24));
    const joint = new THREE.Group(); joint.position.y = -.46; g.add(joint);
    const elbow = sphere(long ? sleeve : skin, .084, .094, .087); joint.add(elbow);
    joint.add(tailored(long ? sleeve : skin, [[-.35,.052,.054],[-.32,.060,.063],[-.24,.068,.070],[-.14,.078,.080],[-.06,.084,.086],[.04,.081,.084],[.095,.001,.001]], 24));
    if (long) joint.add(tailored(sleeve, [[-.35,.053,.055],[-.33,.066,.066],[-.29,.068,.068],[-.28,.060,.060]], 24));
    const handColor = role.gloves || skin;
    const hand = sphere(handColor, .055, .083, .044); hand.position.set(0, -.365, .013); joint.add(hand);
    for (let i = 0; i < 4; i++) { const f = sphere(handColor, .011, .031, .013); f.position.set((i - 1.5) * .019, -.425 + (i === 0 || i === 3 ? .009 : 0), .014); joint.add(f); }
    const thumb = sphere(handColor, .022, .039, .023); thumb.position.set(-side * .048, -.347, .028); thumb.rotation.z = -side * .4; joint.add(thumb);
    return {group: g, joint};
  };
  parts.leftArm = makeArm(-1); parts.rightArm = makeArm(1);

  // Piernas
  const makeLeg = side => {
    const g = new THREE.Group(); g.position.set(side * .125, 1.02, 0); root.add(g);
    g.add(tailored(pants, [[-.65,.001,.001],[-.62,.083,.086],[-.54,.091,.096],[-.40,.101,.108],[-.20,.112,.115],[-.045,.12,.12],[.09,.11,.11],[.13,.001,.001]], 24));
    const knee = new THREE.Group(); knee.position.y = -.58; g.add(knee);
    knee.add(tailored(pants, [[-.54,.001,.001],[-.525,.076,.083],[-.45,.080,.086],[-.26,.084,.089],[-.09,.088,.095],[.035,.089,.095],[.09,.001,.001]], 24));
    const ankle = new THREE.Group(); ankle.position.y = -.55; knee.add(ankle);
    const shoe = sphere(shoeColor, .105, .083, .174); shoe.position.set(0, -.03, .057); ankle.add(shoe);
    const sole = sphere('#14161a', .11, .025, .181); sole.position.set(0, -.08, .057); ankle.add(sole);
    return {group: g, knee};
  };
  parts.leftLeg = makeLeg(-1); parts.rightLeg = makeLeg(1);

  // Accesorios de rol
  if (role.prop === 'mop') {
    const j = parts.rightArm.joint;
    const pole = box('#a9774a', .028, 1.9, .028); pole.position.set(0, -.55, .075); j.add(pole);
    const headM = box('#d8d44a', .26, .07, .13); headM.position.set(0, -1.46, .13); j.add(headM);
    for (let i = -2; i <= 2; i++) { const s = box('#f2f0d0', .03, .13, .05); s.position.set(i * .05, -1.53, .13); j.add(s); }
    parts.mop = pole;
    const bucket = new THREE.Group(); bucket.position.set(.7, 0, .3); holder.add(bucket);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.17, .13, .32, 18), mat('#e2b72a', .6)); b.position.y = .16; bucket.add(b);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(.155, .155, .01, 16), mat('#6bb3d6', .2)); water.position.y = .27; bucket.add(water);
    parts.bucket = bucket;
  }
  if (role.radio) { const r = box('#10141a', .07, .13, .04); r.position.set(-.2, 1.2, contour(.2, 1.2) + .03); root.add(r); const an = box('#10141a', .012, .08, .012); an.position.set(-.2, 1.30, contour(.2, 1.2) + .03); root.add(an); }
  if (opts.prop === 'clipboard') { const c = box('#8a6a3d', .16, .22, .015); c.position.set(0, -.34, .12); c.rotation.x = -.2; parts.leftArm.joint.add(c); const p = box('#ffffff', .13, .18, .008); p.position.set(0, -.34, .13); p.rotation.x = -.2; parts.leftArm.joint.add(p); }

  // Utensilio / bocado invisible por defecto (se activa en poseEat)
  const spoon = box('#d5dde6', .022, .012, .16);
  spoon.position.set(0, -.37, .09);
  spoon.visible = false;
  parts.rightArm.joint.add(spoon);
  parts.spoon = spoon;

  holder.userData.npc = {role: opts.role || 'student2', label: role.label, revision: NPC_REVISION};
  holder.traverse(o => { if (o.isMesh) o.userData.visualOnly = true; });
  const person = {
    group: holder,
    parts,
    legs: [parts.leftLeg.group, parts.rightLeg.group],
    knees: [parts.leftLeg.knee, parts.rightLeg.knee],
    arms: [parts.leftArm.group, parts.rightArm.group],
    elbows: [parts.leftArm.joint, parts.rightArm.joint],
    head: headPivot,
    role: opts.role || 'student2'
  };
  npcActors.set(holder, person);
  if (opts.seated) poseSeated(person);
  return person;
}

export function getNpcActor(holder) {
  return npcActors.get(holder) || null;
}

/** Reinicia postura antes de aplicar una nueva pose (evita quedar sentado al caminar). */
export function poseStand(p) {
  p.legs.forEach(l => { l.rotation.set(0, 0, 0); });
  p.knees.forEach(k => { k.rotation.set(0, 0, 0); });
  p.arms.forEach(a => { a.rotation.set(0, 0, 0); });
  p.elbows.forEach(e => { e.rotation.set(0, 0, 0); });
  p.head.rotation.set(0, 0, 0);
  p.parts.body.position.y = 0;
  p.parts.body.rotation.set(0, 0, 0);
  p.parts.body.userData.seated = false;
  if (p.parts.spoon) p.parts.spoon.visible = false;
}

/** Ciclo de caminata: phase en radianes (p. ej. t*6), amp ≈ .3. */
export function poseWalk(p, phase, amp = .3) {
  if (p.parts.body.userData.seated) poseStand(p);
  if (p.parts.spoon) p.parts.spoon.visible = false;
  const s = Math.sin(phase);
  p.legs[0].rotation.x = amp * s; p.legs[1].rotation.x = -amp * s;
  p.knees[0].rotation.x = Math.max(0, -s) * amp * 1.2; p.knees[1].rotation.x = Math.max(0, s) * amp * 1.2;
  if (!p.parts.mop) { p.arms[0].rotation.x = -amp * .8 * s; p.arms[1].rotation.x = amp * .8 * s; }
  else { p.arms[1].rotation.x = -.12; p.arms[0].rotation.x = -amp * .6 * s; }
  p.parts.body.position.y = Math.abs(Math.cos(phase)) * .012;
}

export function poseIdle(p, t = 0) {
  if (p.parts.body.userData.seated) poseStand(p);
  if (p.parts.spoon) p.parts.spoon.visible = false;
  for (const l of p.legs) l.rotation.x = 0;
  for (const k of p.knees) k.rotation.x = 0;
  p.arms[0].rotation.x = .02 * Math.sin(t * 1.3);
  p.arms[1].rotation.x = -.02 * Math.sin(t * 1.3);
  p.head.rotation.y = .18 * Math.sin(t * .4);
  p.parts.body.position.y = 0;
}

/** Barrido de limpieza: la persona se queda en su sitio moviendo el trapeador. */
export function poseSweep(p, t) {
  if (p.parts.body.userData.seated) poseStand(p);
  const s = Math.sin(t * 2.2);
  p.arms[1].rotation.x = -.55 + .22 * s; p.arms[1].rotation.z = -.04 * s; p.elbows[1].rotation.x = -.25 + .1 * s;
  p.arms[0].rotation.x = -.15; p.legs[0].rotation.x = .08 * s; p.legs[1].rotation.x = -.08 * s;
  p.parts.body.rotation.x = .06; p.head.rotation.x = .18;
}

/** Hablar / explicar (profesor, cajera): gesto de manos suave. */
export function poseTalk(p, t) {
  if (p.parts.body.userData.seated) poseStand(p);
  const s = Math.sin(t * 2.4);
  p.arms[1].rotation.x = -.7 + .25 * s; p.elbows[1].rotation.x = -.7 + .2 * Math.sin(t * 3.1); p.arms[0].rotation.x = -.15 + .06 * Math.sin(t * 1.7);
  p.head.rotation.y = .22 * Math.sin(t * .5); p.head.rotation.x = .03 * Math.sin(t * 1.1);
}

/** Sentado en silla/escritorio: cadera baja, muslos al frente, manos sobre la mesa. */
export function poseSeated(p) {
  p.legs.forEach(l => { l.rotation.x = -1.5; });
  p.knees.forEach(k => { k.rotation.x = 1.5; });
  p.arms.forEach(a => { a.rotation.x = -1.0; });
  p.elbows.forEach(e => { e.rotation.x = -.55; });
  p.parts.body.position.y = -.37;
  p.parts.body.userData.seated = true;
  if (p.parts.spoon) p.parts.spoon.visible = false;
}

/** Estudiando / usando PC en clase: sentado + movimiento sutil de manos y cabeza. */
export function poseStudy(p, t = 0) {
  poseSeated(p);
  p.arms[0].rotation.x = -1.02 + .03 * Math.sin(t * 7.5);
  p.arms[1].rotation.x = -1.02 + .03 * Math.cos(t * 8.1);
  p.elbows[0].rotation.x = -.58 + .04 * Math.sin(t * 9.0);
  p.elbows[1].rotation.x = -.58 + .04 * Math.cos(t * 8.4);
  p.head.rotation.x = .10 + .03 * Math.sin(t * .9);
  p.head.rotation.y = .08 * Math.sin(t * .6);
}

/** Comiendo sentado en el comedor: lleva la cuchara del plato a la boca y mastica. */
export function poseEat(p, t = 0) {
  poseSeated(p);
  if (p.parts.spoon) p.parts.spoon.visible = true;

  // Ciclo de 3.2s por bocado: levantar cuchara -> boca -> bajar al plato -> masticar
  const cycle = (t * 1.9) % (Math.PI * 2);
  const lift = Math.max(0, Math.sin(cycle)); // 0 en plato, 1 en boca
  const chew = lift < 0.2 ? Math.sin(t * 11) * 0.045 : 0;

  // Brazo derecho sube hacia la boca
  p.arms[1].rotation.x = -1.0 - lift * 0.55;
  p.arms[1].rotation.z = -lift * 0.18;
  p.elbows[1].rotation.x = -0.55 - lift * 1.25;

  // Brazo izquierdo apoyado relajado en la mesa
  p.arms[0].rotation.x = -0.95;
  p.elbows[0].rotation.x = -0.50;

  // Cabeza se inclina ligeramente al comer y se mueve al masticar
  p.head.rotation.x = 0.08 + lift * 0.07 + chew;
  p.head.rotation.y = 0.06 * Math.sin(t * 0.7);
}