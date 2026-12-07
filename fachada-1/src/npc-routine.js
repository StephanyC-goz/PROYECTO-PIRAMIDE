import { getNpcActor, poseIdle, poseSweep, poseTalk, poseWalk } from './npc-people.js';

/**
 * SISTEMA DE RUTINA HORARIA Y MOVIMIENTO AUTÓNOMO DE NPCS
 * Conecta las aulas del 1er piso (Lab. 110 y Salón 210) con la Cafetería/Comedor exterior (R34).
 */

// 1. Nodos de navegación del campus (coordenadas base del mundo sin escalar)
const CAMPUS_WAYPOINTS = {
  // Pasillo interior del edificio principal (1er piso)
  HALL_110_DOOR:   { x: -12.80, z: -2.65 },
  HALL_210_DOOR:   { x: -12.80, z:  4.50 },
  HALL_TURN_1:     { x: -14.20, z:  1.00 },
  HALL_TURN_2:     { x: -16.80, z:  1.00 },
  HALL_EXIT_INNER: { x: -18.50, z: -0.40 },
  MAIN_DOOR_EXIT:  { x: -20.20, z: -0.40 },

  // Plaza exterior y recorrido hacia cafetería R34
  PLAZA_OUT_1:     { x: -24.50, z:  0.80 },
  PLAZA_MID:       { x: -34.00, z:  2.20 },
  PLAZA_CAFE_APR:  { x: -44.50, z:  3.13 },

  // Acceso real de la cafetería R34 (vano corredizo en x = -49.68, z = 3.13)
  CAFETERIA_DOOR:  { x: -48.30, z:  3.13 },
  CAFETERIA_HALL:  { x: -50.80, z:  3.13 }
};

// 2. Puestos en el comedor de la cafetería R34
// Mesas en x = [-51.75, -53.65, -55.55, -57.45], z = 4.98
// Sillas en z = 4.22 (mirando +Z hacia la mesa) | Banqueta en z = 5.72 (mirando -Z hacia la mesa)
const CAFETERIA_SLOTS = [
  { id: 'cafe-1', x: -51.75, z: 4.22, yaw: 0 },        // Silla mesa 4
  { id: 'cafe-2', x: -51.75, z: 5.72, yaw: Math.PI },  // Banqueta mesa 4
  { id: 'cafe-3', x: -53.65, z: 4.22, yaw: 0 },        // Silla mesa 3
  { id: 'cafe-4', x: -53.65, z: 5.72, yaw: Math.PI },  // Banqueta mesa 3
  { id: 'cafe-5', x: -55.55, z: 4.22, yaw: 0 },        // Silla mesa 2
  { id: 'cafe-6', x: -55.55, z: 5.72, yaw: Math.PI },  // Banqueta mesa 2
  { id: 'cafe-7', x: -57.45, z: 4.22, yaw: 0 },        // Silla mesa 1
  { id: 'cafe-8', x: -57.45, z: 5.72, yaw: Math.PI }   // Banqueta mesa 1 (profesor)
];

// Puestos de atención frente al mostrador (lado +Z), uno por NPC.
const CAFETERIA_COUNTER_SLOTS = [
  { x: -58.10, z: 0.78 },
  { x: -57.52, z: 0.78 },
  { x: -56.94, z: 0.78 },
  { x: -56.36, z: 0.78 },
  { x: -55.78, z: 0.78 },
  { x: -55.20, z: 0.78 },
  { x: -54.62, z: 0.78 },
  { x: -54.04, z: 0.78 }
];

const CAFETERIA_AISLE = { x: -50.80, z: 0.78 };

// 3. Definición de los NPCs del campus y sus puestos en aula
const NPC_ROSTER = [
  // Estudiantes en Laboratorio 110 (Ala Norte)
  {
    id: 'est-110-1',
    name: 'Carlos M.',
    role: 'student',
    room: 'Lab. 110',
    colors: { shirt: 0x1e3a8a, pants: 0x1e293b, skin: 0xd99b66, hair: 0x111827 },
    deskPos: { x: -8.6, z: -12.6, yaw: Math.PI },
    doorNode: 'HALL_110_DOOR',
    cafeSlot: 0,
    departDelay: 0.5
  },
  {
    id: 'est-110-2',
    name: 'Valeria R.',
    role: 'student',
    room: 'Lab. 110',
    colors: { shirt: 0x0f766e, pants: 0x0f172a, skin: 0xe6b082, hair: 0x291d18 },
    deskPos: { x: -4.2, z: -12.6, yaw: Math.PI },
    doorNode: 'HALL_110_DOOR',
    cafeSlot: 1,
    departDelay: 2.2
  },
  {
    id: 'est-110-3',
    name: 'Diego P.',
    role: 'student',
    room: 'Lab. 110',
    colors: { shirt: 0x334155, pants: 0x1e293b, skin: 0xc68652, hair: 0x090d16 },
    deskPos: { x: -8.6, z: -8.8, yaw: Math.PI },
    doorNode: 'HALL_110_DOOR',
    cafeSlot: 2,
    departDelay: 4.0
  },
  {
    id: 'est-110-4',
    name: 'Lucía T.',
    role: 'student',
    room: 'Lab. 110',
    colors: { shirt: 0x4338ca, pants: 0x1e293b, skin: 0xf1c29b, hair: 0x3b2314 },
    deskPos: { x: -4.2, z: -8.8, yaw: Math.PI },
    doorNode: 'HALL_110_DOOR',
    cafeSlot: 3,
    departDelay: 5.5
  },

  // Estudiantes y Docente en Salón 210 (Ala Sur)
  {
    id: 'est-210-1',
    name: 'Andrés G.',
    role: 'student',
    room: 'Salón 210',
    colors: { shirt: 0x0369a1, pants: 0x1e293b, skin: 0xd59663, hair: 0x18181b },
    deskPos: { x: -8.6, z: 8.8, yaw: 0 },
    doorNode: 'HALL_210_DOOR',
    cafeSlot: 4,
    departDelay: 1.5
  },
  {
    id: 'est-210-2',
    name: 'Sofía C.',
    role: 'student',
    room: 'Salón 210',
    colors: { shirt: 0xb91c1c, pants: 0x0f172a, skin: 0xe8b68a, hair: 0x1f1612 },
    deskPos: { x: -4.2, z: 8.8, yaw: 0 },
    doorNode: 'HALL_210_DOOR',
    cafeSlot: 5,
    departDelay: 3.3
  },
  {
    id: 'est-210-3',
    name: 'Mateo L.',
    role: 'student',
    room: 'Salón 210',
    colors: { shirt: 0x1d4ed8, pants: 0x1e293b, skin: 0xc98855, hair: 0x0f172a },
    deskPos: { x: -8.6, z: 12.6, yaw: 0 },
    doorNode: 'HALL_210_DOOR',
    cafeSlot: 6,
    departDelay: 5.0
  },
  {
    id: 'prof-210',
    name: 'Ing. Ramírez',
    role: 'teacher',
    room: 'Salón 210',
    colors: { shirt: 0xf8fafc, pants: 0x0f172a, skin: 0xd19462, hair: 0x475569 },
    deskPos: { x: -10.8, z: 10.6, yaw: Math.PI / 2 },
    doorNode: 'HALL_210_DOOR',
    cafeSlot: 7,
    departDelay: 7.0
  }
];

/**
 * Construye una malla articulada ligera para un estudiante o docente.
 */
function createHumanoidNPC(spec, THREE) {
  const group = new THREE.Group();

  const skinMat  = new THREE.MeshStandardMaterial({ color: spec.colors.skin, roughness: 0.72 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: spec.colors.shirt, roughness: 0.78 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: spec.colors.pants, roughness: 0.85 });
  const hairMat  = new THREE.MeshStandardMaterial({ color: spec.colors.hair, roughness: 0.9 });
  const shoeMat  = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 });

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.24), shirtMat);
  torso.position.y = 1.08;
  torso.castShadow = true;
  group.add(torso);

  // Detalle de corbata / gafete si es docente
  if (spec.role === 'teacher') {
    const tie = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.34, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.6 })
    );
    tie.position.set(0, 1.13, 0.13);
    group.add(tie);
  }

  // Cabeza y cabello
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.52, 0);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.26), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.28), hairMat);
  hair.position.set(0, 0.12, -0.01);
  headGroup.add(hair);
  group.add(headGroup);

  // Brazos articulados desde el hombro
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.27, 1.32, 0);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.48, 0.12), shirtMat);
  leftArm.position.y = -0.22;
  leftArm.castShadow = true;
  leftArmPivot.add(leftArm);
  group.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.27, 1.32, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.48, 0.12), shirtMat);
  rightArm.position.y = -0.22;
  rightArm.castShadow = true;
  rightArmPivot.add(rightArm);
  group.add(rightArmPivot);

  // Piernas articuladas desde la cadera
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.11, 0.80, 0);
  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.74, 0.15), pantsMat);
  leftLeg.position.y = -0.37;
  leftLeg.castShadow = true;
  const leftShoe = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.08, 0.24), shoeMat);
  leftShoe.position.set(0, -0.76, 0.04);
  leftLegPivot.add(leftLeg, leftShoe);
  group.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.11, 0.80, 0);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.74, 0.15), pantsMat);
  rightLeg.position.y = -0.37;
  rightLeg.castShadow = true;
  const rightShoe = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.08, 0.24), shoeMat);
  rightShoe.position.set(0, -0.76, 0.04);
  rightLegPivot.add(rightLeg, rightShoe);
  group.add(rightLegPivot);

  return {
    group,
    parts: { torso, headGroup, leftArmPivot, rightArmPivot, leftLegPivot, rightLegPivot }
  };
}

/**
 * Inicializa el controlador de rutina horaria y los NPCs del campus.
 * @param {Object} options
 * @param {THREE.Scene} options.scene Escena principal de Three.js
 * @param {number} [options.sx=1] Factor de escala en eje X del campus
 * @param {number} [options.sz=1] Factor de escala en eje Z del campus
 * @param {number} [options.startHour=12.85] Hora inicial de simulación (12.85 = 12:51 PM)
 * @param {number} [options.timeScale=60] Minutos simulados por cada minuto real (60 = 1h/min)
 * @param {Object} [options.exterior=null] Referencia opcional al objeto retornado por buildExteriorCampus
 * @param {boolean} [options.showHud=true] Muestra indicador horario flotante con cambio manual
 */
export function initNpcRoutine(options) {
  const {
    THREE,
    scene,
    sx = 1,
    sz = 1,
    startHour = 12.85,
    timeScale = 60,
    exterior = null,
    showHud = true
  } = options;
  if (!THREE) throw new TypeError('Se requiere THREE para crear la rutina de NPCs.');

  const rootGroup = new THREE.Group();
  rootGroup.name = 'CampusNPCRoutineGroup';
  scene.add(rootGroup);

  const scalePt = (pt) => ({ x: pt.x * sx, z: pt.z * sz });

  // Estado horario: 'CLASS' o 'LUNCH' (13:00 a 14:00)
  let simHour = startHour;
  let currentPhase = (simHour >= 13.0 && simHour < 14.0) ? 'LUNCH' : 'CLASS';
  let phaseTimer = 0;

  // Registro global ligero de posiciones para puertas automáticas del exterior
  if (typeof window !== 'undefined') {
    window.__campusNpcPositions = [];
  }

  // Crear agentes
  const agents = NPC_ROSTER.map((spec, idx) => {
    const npc = createHumanoidNPC(spec, THREE);
    const startPt = scalePt(spec.deskPos);
    const startY = (exterior && typeof exterior.heightAt === 'function')
      ? exterior.heightAt(startPt.x, startPt.z)
      : 0;

    npc.group.position.set(startPt.x, startY, startPt.z);
    npc.group.rotation.y = spec.deskPos.yaw;
    rootGroup.add(npc.group);

    return {
      spec,
      npc,
      state: currentPhase === 'LUNCH' ? 'AT_CAFE' : 'AT_DESK',
      activity: currentPhase === 'LUNCH'
        ? 'eating'
        : (spec.role === 'teacher' ? 'teaching' : 'studying'),
      activityTime: idx * 0.7,
      path: [],
      pathIndex: 0,
      waitTimer: 0,
      walkCycle: idx * 1.1,
      speed: 2.35 + (idx % 3) * 0.15
    };
  });

  const campusActors = [];
  scene.traverse((object) => {
    const person = getNpcActor(object);
    if (person) campusActors.push(person);
  });

  // Construye ruta hasta el mostrador o de regreso al aula.
  function buildPathForAgent(agent, targetPhase) {
    const wp = CAMPUS_WAYPOINTS;
    const doorPt = wp[agent.spec.doorNode];

    if (targetPhase === 'LUNCH') {
      const counterSlot = CAFETERIA_COUNTER_SLOTS[
        agent.spec.cafeSlot % CAFETERIA_COUNTER_SLOTS.length
      ];
      return [
        scalePt(doorPt),
        scalePt(wp.HALL_TURN_1),
        scalePt(wp.HALL_TURN_2),
        scalePt(wp.HALL_EXIT_INNER),
        scalePt(wp.MAIN_DOOR_EXIT),
        scalePt(wp.PLAZA_OUT_1),
        scalePt(wp.PLAZA_MID),
        scalePt(wp.PLAZA_CAFE_APR),
        scalePt(wp.CAFETERIA_DOOR),
        scalePt(wp.CAFETERIA_HALL),
        scalePt(CAFETERIA_AISLE),
        scalePt(counterSlot)
      ];
    }

    return [
      scalePt(CAFETERIA_AISLE),
      scalePt(wp.CAFETERIA_HALL),
      scalePt(wp.CAFETERIA_DOOR),
      scalePt(wp.PLAZA_CAFE_APR),
      scalePt(wp.PLAZA_MID),
      scalePt(wp.PLAZA_OUT_1),
      scalePt(wp.MAIN_DOOR_EXIT),
      scalePt(wp.HALL_EXIT_INNER),
      scalePt(wp.HALL_TURN_2),
      scalePt(wp.HALL_TURN_1),
      scalePt(doorPt),
      scalePt(agent.spec.deskPos)
    ];
  }

  function triggerPhaseTransition(newPhase) {
    if (currentPhase === newPhase) return;
    currentPhase = newPhase;
    phaseTimer = 0;

    agents.forEach((ag) => {
      ag.path = buildPathForAgent(ag, newPhase);
      ag.pathIndex = 0;
      ag.waitTimer = ag.spec.departDelay;
      ag.activity = newPhase === 'LUNCH' ? 'walking-to-cafeteria' : 'walking-to-class';
      ag.state = 'WAITING_DEPART';
    });
  }

  // Anima las acciones de clase, compra y comida sobre la altura real del piso.
  function applyPose(agent, isMoving, isSeated, dt) {
    const { parts, group } = agent.npc;
    agent.activityTime += dt;
    parts.leftArmPivot.rotation.z = 0;
    parts.rightArmPivot.rotation.z = 0;
    const groundY = (exterior && typeof exterior.heightAt === 'function')
      ? exterior.heightAt(group.position.x, group.position.z)
      : 0;

    if (isSeated && agent.activity !== 'teaching') {
      group.position.y = groundY - 0.34;
      parts.leftLegPivot.rotation.x = -Math.PI / 2.1;
      parts.rightLegPivot.rotation.x = -Math.PI / 2.1;
      parts.leftArmPivot.rotation.x = -0.55;
      parts.rightArmPivot.rotation.x = -0.55;
      parts.torso.rotation.x = 0.06;
      parts.headGroup.rotation.x = 0;

      if (agent.activity === 'studying') {
        const writing = Math.sin(agent.activityTime * 2.8);
        parts.rightArmPivot.rotation.x = -0.72 + writing * 0.08;
        parts.rightArmPivot.rotation.z = 0.08 + Math.max(0, writing) * 0.12;
        parts.headGroup.rotation.x = 0.06 + Math.sin(agent.activityTime * 1.1) * 0.025;
      } else if (agent.activity === 'eating') {
        const bite = Math.max(0, Math.sin(agent.activityTime * 1.5));
        parts.rightArmPivot.rotation.x = -0.48 - bite * 0.38;
        parts.headGroup.rotation.x = -bite * 0.035;
      } else if (agent.activity === 'resting') {
        parts.leftArmPivot.rotation.x = -0.18;
        parts.rightArmPivot.rotation.x = -0.18;
        parts.torso.rotation.x = 0;
        parts.headGroup.rotation.y = Math.sin(agent.activityTime * 0.55) * 0.08;
      } else if (agent.activity === 'talking') {
        const gesture = Math.sin(agent.activityTime * 2.4);
        parts.leftArmPivot.rotation.x = -0.52 + Math.max(0, gesture) * 0.22;
        parts.rightArmPivot.rotation.x = -0.52 - Math.max(0, -gesture) * 0.28;
        parts.leftArmPivot.rotation.z = -gesture * 0.12;
        parts.rightArmPivot.rotation.z = gesture * 0.12;
        parts.headGroup.rotation.x = Math.sin(agent.activityTime * 1.1) * 0.035;
        parts.headGroup.rotation.y = Math.sin(agent.activityTime * 0.8) * 0.12;
      }
      return;
    }

    group.position.y = groundY;
    parts.torso.rotation.x = 0;
    parts.headGroup.rotation.x = 0;
    parts.leftArmPivot.rotation.z = 0;
    parts.rightArmPivot.rotation.z = 0;

    if (isMoving) {
      agent.walkCycle += dt * agent.speed * 3.4;
      const swing = Math.sin(agent.walkCycle) * 0.55;
      parts.leftLegPivot.rotation.x = swing;
      parts.rightLegPivot.rotation.x = -swing;
      parts.leftArmPivot.rotation.x = -swing * 0.7;
      parts.rightArmPivot.rotation.x = swing * 0.7;
      group.position.y = groundY + Math.abs(Math.cos(agent.walkCycle)) * 0.035;
    } else {
      parts.leftLegPivot.rotation.x = 0;
      parts.rightLegPivot.rotation.x = 0;
      parts.leftArmPivot.rotation.x = 0;
      parts.rightArmPivot.rotation.x = 0;
    }

    if (!isMoving && agent.activity === 'teaching') {
      const gesture = Math.sin(agent.activityTime * 1.4);
      parts.rightArmPivot.rotation.x = -0.75 - Math.max(0, gesture) * 0.3;
      parts.rightArmPivot.rotation.z = 0.12 + gesture * 0.08;
      parts.leftArmPivot.rotation.x = -0.12;
      parts.headGroup.rotation.x = Math.sin(agent.activityTime * 0.7) * 0.025;
    } else if (!isMoving && agent.activity === 'buying') {
      parts.rightArmPivot.rotation.x = -0.85 + Math.sin(agent.activityTime * 4) * 0.08;
      parts.leftArmPivot.rotation.x = -0.18;
    }
  }

  // Si empieza directamente en hora de almuerzo, ubicar en los puestos del comedor
  if (currentPhase === 'LUNCH') {
    agents.forEach((ag) => {
      const slot = CAFETERIA_SLOTS[ag.spec.cafeSlot % CAFETERIA_SLOTS.length];
      const pt = scalePt(slot);
      ag.npc.group.position.set(pt.x, 0, pt.z);
      ag.npc.group.rotation.y = slot.yaw;
      applyPose(ag, false, true, 0);
    });
  } else {
    agents.forEach((ag) => applyPose(ag, false, ag.spec.role !== 'teacher', 0));
  }

  // HUD discreto para visualizar la hora y probar el cambio entre clases y almuerzo
  let hudClockEl = null;
  let hudStatusEl = null;
  let hudBtnEl = null;

  if (showHud && typeof document !== 'undefined') {
    const hud = document.createElement('div');
    hud.style.cssText = [
      'position:fixed',
      'bottom:16px',
      'right:16px',
      'z-index:1200',
      'background:rgba(15,23,42,0.88)',
      'color:#f8fafc',
      'border:1px solid rgba(148,163,184,0.35)',
      'border-radius:10px',
      'padding:10px 14px',
      'font-family:system-ui,-apple-system,sans-serif',
      'font-size:12px',
      'display:flex',
      'align-items:center',
      'gap:10px',
      'backdrop-filter:blur(6px)',
      'box-shadow:0 8px 20px rgba(0,0,0,0.35)'
    ].join(';');

    hudClockEl = document.createElement('strong');
    hudClockEl.style.fontSize = '13px';
    hudClockEl.style.color = '#38bdf8';

    hudStatusEl = document.createElement('span');
    hudStatusEl.style.color = '#cbd5e1';

    hudBtnEl = document.createElement('button');
    hudBtnEl.textContent = 'Ir a almuerzo / clases';
    hudBtnEl.style.cssText = [
      'background:#2563eb',
      'color:#fff',
      'border:none',
      'border-radius:6px',
      'padding:5px 9px',
      'font-size:11px',
      'font-weight:600',
      'cursor:pointer'
    ].join(';');

    hudBtnEl.addEventListener('click', () => {
      if (currentPhase === 'CLASS') {
        simHour = 13.0;
        triggerPhaseTransition('LUNCH');
      } else {
        simHour = 14.0;
        triggerPhaseTransition('CLASS');
      }
    });

    hud.append(hudClockEl, hudStatusEl, hudBtnEl);
    document.body.appendChild(hud);
  }

  function formatHour(h) {
    const hrs = Math.floor(h) % 24;
    const mins = Math.floor((h - Math.floor(h)) * 60);
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
  }

  function updateStationaryActivity(agent) {
    if (agent.state === 'AT_CAFE') {
      const actionTime = phaseTimer % 36;
      agent.activity = actionTime < 16
        ? 'eating'
        : actionTime < 25
          ? 'resting'
          : 'talking';
      return;
    }

    if (agent.state === 'AT_DESK') {
      if (agent.spec.role === 'teacher') {
        agent.activity = 'teaching';
      } else {
        const actionTime = phaseTimer % 36;
        agent.activity = actionTime >= 26 && actionTime < 33
          ? 'talking'
          : 'studying';
      }
    }
  }

  function faceConversationPartner(agent) {
    if (agent.activity !== 'talking') return;
    const sameArea = agents.filter((other) =>
      other !== agent &&
      other.activity === 'talking' &&
      other.state === agent.state &&
      (agent.state !== 'AT_DESK' || other.spec.room === agent.spec.room)
    );
    if (!sameArea.length) return;

    const pos = agent.npc.group.position;
    const partner = sameArea.reduce((nearest, other) => {
      const nearestPos = nearest.npc.group.position;
      const otherPos = other.npc.group.position;
      return Math.hypot(pos.x - otherPos.x, pos.z - otherPos.z) <
        Math.hypot(pos.x - nearestPos.x, pos.z - nearestPos.z)
        ? other
        : nearest;
    });
    const partnerPos = partner.npc.group.position;
    const desiredYaw = Math.atan2(partnerPos.x - pos.x, partnerPos.z - pos.z);
    let diff = desiredYaw - agent.npc.group.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    agent.npc.group.rotation.y += diff * 0.08;
  }

  /**
   * Actualiza reloj y movimiento de todos los NPCs en cada frame.
   * @param {number} dt Delta time en segundos
   */
  function update(dt) {
    const safeDt = Math.min(dt, 0.1);
    phaseTimer += safeDt;

    // Avanzar reloj simulado
    simHour = (simHour + (safeDt * timeScale) / 3600) % 24;

    // Cambio automático a las 13:00 (almuerzo) y 14:00 (retorno a clases)
    if (simHour >= 13.0 && simHour < 14.0 && currentPhase !== 'LUNCH') {
      triggerPhaseTransition('LUNCH');
    } else if ((simHour >= 14.0 || simHour < 13.0) && currentPhase !== 'CLASS') {
      triggerPhaseTransition('CLASS');
    }

    let movingCount = 0;

    agents.forEach((ag, i) => {
      if (ag.state === 'WAITING_DEPART') {
        ag.waitTimer -= safeDt;
        applyPose(ag, false, ag.spec.role !== 'teacher' || currentPhase === 'LUNCH', safeDt);
        if (ag.waitTimer <= 0) {
          ag.state = 'WALKING';
        }
        return;
      }

      if (ag.state === 'BUYING') {
        ag.waitTimer -= safeDt;
        applyPose(ag, false, false, safeDt);
        if (ag.waitTimer <= 0) {
          const slot = CAFETERIA_SLOTS[ag.spec.cafeSlot % CAFETERIA_SLOTS.length];
          ag.path = [scalePt(CAFETERIA_AISLE), scalePt(slot)];
          ag.pathIndex = 0;
          ag.activity = 'walking-to-seat';
          ag.state = 'WALKING';
        }
        return;
      }

      if (ag.state === 'WALKING') {
        movingCount++;
        const target = ag.path[ag.pathIndex];
        if (!target) {
          ag.state = currentPhase === 'LUNCH' ? 'AT_CAFE' : 'AT_DESK';
          ag.activity = currentPhase === 'LUNCH'
            ? 'eating'
            : (ag.spec.role === 'teacher' ? 'teaching' : 'studying');
          return;
        }

        const pos = ag.npc.group.position;
        let dx = target.x - pos.x;
        let dz = target.z - pos.z;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.18) {
          pos.x = target.x;
          pos.z = target.z;
          ag.pathIndex++;

          if (ag.pathIndex >= ag.path.length) {
            if (currentPhase === 'LUNCH' && ag.activity === 'walking-to-cafeteria') {
              ag.npc.group.rotation.y = Math.PI;
              ag.activity = 'buying';
              ag.waitTimer = 2.5;
              ag.state = 'BUYING';
              applyPose(ag, false, false, safeDt);
            } else {
              const atCafe = currentPhase === 'LUNCH';
              const finalYaw = atCafe
                ? CAFETERIA_SLOTS[ag.spec.cafeSlot % CAFETERIA_SLOTS.length].yaw
                : ag.spec.deskPos.yaw;
              ag.npc.group.rotation.y = finalYaw;
              ag.state = atCafe ? 'AT_CAFE' : 'AT_DESK';
              ag.activity = atCafe
                ? 'eating'
                : (ag.spec.role === 'teacher' ? 'teaching' : 'studying');
              applyPose(ag, false, atCafe || ag.spec.role !== 'teacher', safeDt);
            }
          }
          return;
        }

        // Dirección normalizada hacia el nodo objetivo
        let dirX = dx / dist;
        let dirZ = dz / dist;

        // Separación suave entre NPCs que caminan cerca en el pasillo
        for (let j = 0; j < agents.length; j++) {
          if (i === j || agents[j].state !== 'WALKING') continue;
          const other = agents[j].npc.group.position;
          const ox = pos.x - other.x;
          const oz = pos.z - other.z;
          const dOther = Math.hypot(ox, oz);
          if (dOther > 0.001 && dOther < 0.72) {
            const push = (0.72 - dOther) * 0.9;
            dirX += (ox / dOther) * push;
            dirZ += (oz / dOther) * push;
          }
        }

        const norm = Math.hypot(dirX, dirZ) || 1;
        dirX /= norm;
        dirZ /= norm;

        pos.x += dirX * ag.speed * safeDt;
        pos.z += dirZ * ag.speed * safeDt;

        // Rotación suave hacia la dirección de avance
        const desiredYaw = Math.atan2(dirX, dirZ);
        let diff = desiredYaw - ag.npc.group.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ag.npc.group.rotation.y += diff * Math.min(1, safeDt * 10);

        applyPose(ag, true, false, safeDt);
        return;
      }

      // Estudiando en el aula, enseñando o comiendo en la cafetería.
      updateStationaryActivity(ag);
      faceConversationPartner(ag);
      applyPose(ag, false, ag.state === 'AT_CAFE' || ag.spec.role !== 'teacher', safeDt);
    });

    campusActors.forEach((person) => {
      if (person.role === 'cleaner') {
        poseSweep(person, phaseTimer);
      } else if (person.role === 'cashier') {
        poseTalk(person, phaseTimer);
      } else if (person.role === 'nurse') {
        poseIdle(person, phaseTimer);
      } else {
        poseWalk(person, phaseTimer * 6, person.role === 'maintenance' ? 0.28 : 0.3);
      }
    });

    // Publicar posiciones actuales de los NPCs para sensores de puertas correderas
    if (typeof window !== 'undefined' && Array.isArray(window.__campusNpcPositions)) {
      window.__campusNpcPositions.length = 0;
      for (let i = 0; i < agents.length; i++) {
        const p = agents[i].npc.group.position;
        window.__campusNpcPositions.push({ x: p.x, z: p.z });
      }
    }

    if (hudClockEl && hudStatusEl) {
      hudClockEl.textContent = formatHour(simHour);
      const buyingCount = agents.filter((ag) => ag.state === 'BUYING').length;
      const eatingCount = agents.filter((ag) => ag.state === 'AT_CAFE').length;
      const talkingCount = agents.filter((ag) => ag.activity === 'talking').length;
      const restingCount = agents.filter((ag) => ag.activity === 'resting').length;
      if (movingCount > 0) {
        hudStatusEl.textContent = currentPhase === 'LUNCH'
          ? `Saliendo al comedor (${movingCount} en tránsito)`
          : `Regresando a aulas (${movingCount} en tránsito)`;
      } else if (buyingCount > 0) {
        hudStatusEl.textContent = `Comprando en cafetería (${buyingCount})`;
      } else if (talkingCount > 0) {
        hudStatusEl.textContent = `Conversando (${talkingCount})`;
      } else if (restingCount > 0) {
        hudStatusEl.textContent = `Descansando en cafetería (${restingCount})`;
      } else {
        hudStatusEl.textContent = currentPhase === 'LUNCH'
          ? `Comiendo en cafetería (${eatingCount})`
          : 'Horario de clases · Lab. 110 / Salón 210';
      }
    }
  }

  function dispose() {
    hudClockEl?.parentElement?.remove();
    rootGroup.traverse((object) => {
      if (!object.isMesh) return;
      object.geometry.dispose();
      for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
        material.dispose();
      }
    });
    rootGroup.removeFromParent();
    if (typeof window !== 'undefined') window.__campusNpcPositions = [];
  }

  function setPhase(phase) {
    simHour = phase === 'LUNCH' ? 13.0 : 14.0;
    triggerPhaseTransition(phase);
  }

  return {
    update,
    setPhase,
    getPhase: () => currentPhase,
    getAgents: () => agents,
    dispose
  };
}

export function createNpcRoutineManager(scene, options = {}) {
  return initNpcRoutine({
    THREE: options.THREE,
    scene,
    sx: options.scaleX || 1,
    sz: options.scaleZ || 1,
    startHour: options.startHour === undefined ? 12.85 : options.startHour,
    timeScale: options.timeScale === undefined ? 60 : options.timeScale,
    exterior: options.exterior || null,
    showHud: options.showHud === undefined ? true : options.showHud
  });
}