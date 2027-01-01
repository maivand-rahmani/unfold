/**
 * The Living Sculpture in space. Records are stone slips whose height is their
 * key, so sorting them raises a circular stair. The index hangs over it as a
 * canopy, and a search is a light travelling down one branch of that canopy.
 */
import {
  BufferGeometry,
  BoxGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  PointLight,
  Raycaster,
  Scene,
  ShadowMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import {
  DEPTH,
  RECORDS,
  choicesMade,
  clamp,
  ease,
  mix,
  nodeAngle,
  nodeRange,
  noise,
  scanOrder,
  scanned,
  slotAngle,
} from "./model";

const RADIUS = 5;
const ROOT_HEIGHT = 5.2;
const NODES = RECORDS - 1;
const EDGES = RECORDS * 2 - 2;

const INK = new Color("#2b251f");
const PALE = new Color("#cbc1b0");
const SIGNAL = new Color("#d63c17");
const BRASS = new Color("#6d5a45");

/** A record's height is its key. */
const height = (slot: number) => 0.3 + (slot / (RECORDS - 1)) * 2.3;

const onRing = (radius: number, angle: number, y: number) =>
  new Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);

/** Where an index entry hangs: the root highest, the leaves on their records. */
function nodePosition(level: number, index: number) {
  const { first, last } = nodeRange(level, index);
  const down = level / DEPTH;
  const rest = height((first + last) / 2);
  return onRing(
    RADIUS * down,
    nodeAngle(level, index),
    mix(ROOT_HEIGHT, rest, down ** 1.6),
  );
}

const nodes = Array.from({ length: DEPTH + 1 }, (_, level) =>
  Array.from({ length: 1 << level }, (_, index) => nodePosition(level, index)),
);

const scattered = Array.from({ length: RECORDS }, (_, slot) => ({
  position: onRing(
    Math.sqrt(noise(slot + 1)) * 4.7,
    noise(slot + 500) * Math.PI * 2,
    0.08 + noise(slot + 40) * 0.12,
  ),
  turn: noise(slot + 900) * Math.PI * 2,
}));

type Shot = [time: number, around: number, above: number, lookAt: number];

/** The camera holds on each structure long enough for it to be read. */
function shot(time: number, target: number): Shot {
  // Stand a little to the side of the found record, so its path reads across.
  let facing = Math.PI / 2 - slotAngle(target) + 0.55;
  facing = Math.atan2(Math.sin(facing - 0.35), Math.cos(facing - 0.35)) + 0.35;
  const shots: Shot[] = [
    [0, -0.25, 1.22, 0],
    [2.2, -0.1, 1.15, 0],
    [4.3, 0.05, 0.6, 1.2],
    [6, 0.35, 0.52, 1.7],
    [9, facing, 0.68, 1.4],
  ];
  const next = shots.findIndex(([at]) => time < at);
  if (next <= 0) return next === 0 ? shots[0] : shots[shots.length - 1];
  const from = shots[next - 1];
  const to = shots[next];
  const t = ease((time - from[0]) / (to[0] - from[0]));
  return [
    time,
    mix(from[1], to[1], t),
    mix(from[2], to[2], t),
    mix(from[3], to[3], t),
  ];
}

export function createSculptureScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 1, 100);

  scene.add(new HemisphereLight("#fffaf0", "#8c7a66", 1.7));
  const sun = new DirectionalLight("#fff1dc", 2.2);
  sun.position.set(-6, 12, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
  scene.add(sun);

  const floor = new Mesh(
    new PlaneGeometry(40, 40),
    new ShadowMaterial({ opacity: 0.16 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const instanced = (geometry: BufferGeometry, count: number, shine: number) => {
    const mesh = new InstancedMesh(
      geometry,
      new MeshStandardMaterial({ roughness: 1 - shine, metalness: shine / 2 }),
      count,
    );
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  };
  const records = instanced(new BoxGeometry(1, 1, 1), RECORDS, 0.25);
  records.receiveShadow = true;
  const struts = instanced(new CylinderGeometry(1, 1, 1, 6), EDGES, 0.5);
  const joints = instanced(new SphereGeometry(1, 12, 8), NODES, 0.5);

  const bead = new Mesh(
    new SphereGeometry(0.2, 24, 16),
    new MeshBasicMaterial({ color: SIGNAL }),
  );
  const glow = new PointLight("#ff6a3a", 0, 7, 1.6);
  scene.add(bead, glow);

  const dummy = new Object3D();
  const up = new Vector3(0, 1, 0);
  const hide = (mesh: InstancedMesh, index: number) => {
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
  };

  /** A strut from `from` toward `to`, drawn for the given fraction of the way. */
  function strut(
    index: number,
    from: Vector3,
    to: Vector3,
    fraction: number,
    thickness: number,
    color: Color,
  ) {
    const end = from.clone().lerp(to, fraction);
    const along = end.clone().sub(from);
    const length = along.length();
    if (length < 1e-3) return hide(struts, index);
    dummy.position.copy(from).addScaledVector(along, 0.5);
    dummy.quaternion.setFromUnitVectors(up, along.divideScalar(length));
    dummy.scale.set(thickness, length, thickness);
    dummy.updateMatrix();
    struts.setMatrixAt(index, dummy.matrix);
    struts.setColorAt(index, color);
  }

  function drawRecords(time: number, target: number, made: number) {
    const finding = time > 6.05;
    const range = nodeRange(made, target >> (DEPTH - made));
    const visited = time < 2.2 ? scanOrder.slice(0, scanned(time)) : [];
    for (let slot = 0; slot < RECORDS; slot++) {
      const from = scattered[slot];
      const sorted = ease((time - 2.2 - (slot / RECORDS) * 0.7) / 1.3);
      const checking = slot === visited[visited.length - 1];
      const found = finding && made === DEPTH && slot === target;
      const inRange = !finding || (slot >= range.first && slot <= range.last);

      // Lying flat and anonymous, then standing as tall as its key.
      const tall = height(slot);
      const angle = slotAngle(slot);
      const stood = onRing(RADIUS, angle, tall / 2);
      dummy.position.lerpVectors(from.position, stood, sorted);
      dummy.position.y +=
        Math.sin(Math.PI * sorted) * 1.4 + (checking ? 0.45 : 0);
      let turn = -angle - from.turn;
      turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      dummy.rotation.set(0, from.turn + turn * sorted, 0);
      dummy.scale.set(
        mix(0.62, 0.5, sorted),
        mix(0.13, tall, sorted),
        mix(0.15, 0.14, sorted),
      );
      if (found) dummy.scale.multiply(new Vector3(1.35, 1, 1.7));
      dummy.updateMatrix();
      records.setMatrixAt(slot, dummy.matrix);
      const checked = !checking && visited.includes(slot);
      records.setColorAt(
        slot,
        checking || found ? SIGNAL : checked || !inRange ? PALE : INK,
      );
    }
  }

  function drawIndex(time: number, target: number, made: number) {
    const finding = time > 6.05;
    const travelled = clamp((time - 6.2) / 2.4) * DEPTH;
    let edge = 0;
    for (let level = 0; level < DEPTH; level++) {
      // The index grows from the records upward: leaves first, root last.
      const grown = ease((time - 4.3 - (DEPTH - 1 - level) * 0.17) / 0.6);
      for (let child = 0; child < 2 << level; child++, edge++) {
        const parent = child >> 1;
        const start = nodes[level][parent];
        const end = nodes[level + 1][child];
        const onPath = finding && child === target >> (DEPTH - level - 1);
        const open = !finding || parent === target >> (DEPTH - level);
        if (onPath && travelled > level) {
          strut(edge, start, end, Math.min(1, travelled - level), 0.055, SIGNAL);
        } else if (grown === 0) hide(struts, edge);
        else {
          const color = !finding || (open && level >= made) ? BRASS : PALE;
          strut(edge, end, start, grown, level < 3 ? 0.024 : 0.013, color);
        }
      }
    }
    let joint = 0;
    for (let level = 0; level < DEPTH; level++) {
      const grown = ease((time - 4.6 - (DEPTH - 1 - level) * 0.17) / 0.4);
      for (let index = 0; index < 1 << level; index++, joint++) {
        const lit =
          finding && level <= made && index === target >> (DEPTH - level);
        dummy.position.copy(nodes[level][index]);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(
          grown * (lit ? 0.11 : Math.max(0.025, 0.09 - level * 0.012)),
        );
        dummy.updateMatrix();
        joints.setMatrixAt(joint, dummy.matrix);
        joints.setColorAt(joint, lit ? SIGNAL : finding ? PALE : BRASS);
      }
    }

    bead.visible = finding;
    glow.intensity = finding ? 6 : 0;
    const level = Math.min(DEPTH - 1, Math.floor(travelled));
    bead.position.lerpVectors(
      nodes[level][target >> (DEPTH - level)],
      nodes[level + 1][target >> (DEPTH - level - 1)],
      travelled - level,
    );
    glow.position.copy(bead.position).y += 0.35;
  }

  function frame(time: number, target: number, orbit: number) {
    const [, around, above, lookAt] = shot(time, target);
    // Far enough that the whole ring fits the narrower side of the frame.
    const half = Math.tan((camera.fov * Math.PI) / 360);
    const distance = 5.6 / (half * Math.min(1.12, camera.aspect));
    const turn = around + orbit;
    camera.position.set(
      Math.sin(turn) * Math.cos(above) * distance,
      lookAt + Math.sin(above) * distance,
      Math.cos(turn) * Math.cos(above) * distance,
    );
    camera.lookAt(0, lookAt, 0);
  }

  const ray = new Raycaster();

  return {
    resize(width: number, high: number, ratio: number) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, high, false);
      camera.aspect = width / high;
      camera.updateProjectionMatrix();
    },
    draw(time: number, target: number, orbit: number) {
      const made = time > 6.2 ? choicesMade(time) : 0;
      drawRecords(time, target, made);
      drawIndex(time, target, made);
      for (const mesh of [records, struts, joints]) {
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        mesh.boundingSphere = null;
      }
      frame(time, target, orbit);
      renderer.render(scene, camera);
    },
    /** The record under a point given from -1 to 1 across the canvas. */
    pick(x: number, y: number) {
      ray.setFromCamera(new Vector2(x, y), camera);
      const hit = ray.intersectObject(records)[0];
      if (hit?.instanceId !== undefined) return hit.instanceId;
      // A near miss still counts: take the record nearest on the ring.
      const point = ray.ray.intersectPlane(new Plane(up, -1), new Vector3());
      if (!point || Math.abs(Math.hypot(point.x, point.z) - RADIUS) > 0.9)
        return null;
      const turn = Math.atan2(point.z, point.x) + Math.PI / 2 - 0.09;
      const wrapped = (turn + Math.PI * 2) % (Math.PI * 2);
      const slot = Math.floor((wrapped / (Math.PI * 2 - 0.18)) * RECORDS);
      return slot < RECORDS ? slot : null;
    },
    dispose() {
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        (object.material as MeshStandardMaterial).dispose();
      });
      renderer.dispose();
    },
  };
}

export type SculptureScene = ReturnType<typeof createSculptureScene>;
