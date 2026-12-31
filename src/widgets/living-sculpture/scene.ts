import * as THREE from "three";
import { COUNT, MARKED, forms, type Point } from "./model";

const MORPH_SECONDS = 2.2;
const STAGGER = 0.35;
const IVORY = new THREE.Color("#d9c9b4");
const EMBER = new THREE.Color("#ff6a3d");

const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp = (t: number) => Math.min(1, Math.max(0, t));

export type SculptureScene = {
  show(form: number): void;
  setStill(still: boolean): void;
  dispose(): void;
};

/** Returns null when WebGL is unavailable, so the caller keeps its still frame. */
export function createScene(
  canvas: HTMLCanvasElement,
  initialForm: number,
  still: boolean,
): SculptureScene | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const sculpture = new THREE.Group();
  scene.add(sculpture);
  scene.add(new THREE.HemisphereLight("#fff1dc", "#2a140c", 1.5));
  const key = new THREE.DirectionalLight("#ffd9b0", 2.6);
  key.position.set(-5, 6, 8);
  const rim = new THREE.DirectionalLight("#ff5a2a", 2.2);
  rim.position.set(7, -2, -4);
  scene.add(key, rim);

  const box = new THREE.BoxGeometry(1, 1, 1);
  const stone = new THREE.MeshStandardMaterial({
    roughness: 0.34,
    metalness: 0.25,
  });
  const pieces = new THREE.InstancedMesh(box, stone, COUNT);
  for (let i = 0; i < COUNT; i++)
    pieces.setColorAt(i, i === MARKED ? EMBER : IVORY);
  sculpture.add(pieces);

  const linkSets = forms.map((form) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(form.links.length * 6), 3),
    );
    const material = new THREE.LineBasicMaterial({
      color: "#c9a488",
      transparent: true,
      opacity: 0,
    });
    const lines = new THREE.LineSegments(geometry, material);
    lines.frustumCulled = false;
    sculpture.add(lines);
    return { geometry, material, lines };
  });

  // WebGL lines are one pixel wide, so the route is drawn as thin solid rods.
  const rod = new THREE.CylinderGeometry(1, 1, 1, 8);
  const glow = new THREE.MeshBasicMaterial({ color: EMBER });
  const longest = Math.max(...forms.map((form) => form.route.length));
  const rods = new THREE.InstancedMesh(rod, glow, longest);
  rods.frustumCulled = false;
  const ball = new THREE.SphereGeometry(0.13, 16, 12);
  const pulseMaterial = new THREE.MeshBasicMaterial({ color: "#ffe1bd" });
  const pulse = new THREE.Mesh(ball, pulseMaterial);
  sculpture.add(rods, pulse);

  const current = forms[initialForm].positions.map(
    (p) => new THREE.Vector3(...p),
  );
  let from: Point[] = forms[initialForm].positions;
  let target = initialForm;
  let morph = 1;
  let settled = 0;
  let elapsed = 0;
  let isStill = still;
  let visible = true;
  let frame = 0;
  let previous = 0;
  const pointer = new THREE.Vector2();
  const dummy = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);
  const direction = new THREE.Vector3();

  function update(delta: number) {
    elapsed += delta;
    if (morph < 1) {
      morph = isStill ? 1 : clamp(morph + delta / MORPH_SECONDS);
      settled = 0;
    } else {
      settled += delta;
    }
    const form = forms[target];

    for (let i = 0; i < COUNT; i++) {
      const local = ease(clamp(morph * (1 + STAGGER) - (i / COUNT) * STAGGER));
      const [ax, ay, az] = from[i];
      const [bx, by, bz] = form.positions[i];
      const lift = Math.sin(local * Math.PI) * 1.1;
      current[i].set(
        ax + (bx - ax) * local,
        ay + (by - ay) * local,
        az + (bz - az) * local + lift,
      );
      dummy.position.copy(current[i]);
      // Memory cells are flat addressed tiles; the other forms are compact nodes.
      const tile = target === 0 ? local : 1 - local;
      const solid = i === MARKED ? 1.25 : 1;
      dummy.scale.set(
        (0.22 + 0.56 * tile) * solid,
        (0.22 + 0.42 * tile) * solid,
        0.22 * solid,
      );
      const turn = isStill ? 0 : Math.sin(local * Math.PI) * 1.4;
      dummy.rotation.set(turn, turn, 0);
      dummy.updateMatrix();
      pieces.setMatrixAt(i, dummy.matrix);
    }
    pieces.instanceMatrix.needsUpdate = true;

    linkSets.forEach(({ geometry, material, lines }, index) => {
      const goal = index === target ? clamp((morph - 0.65) / 0.35) * 0.4 : 0;
      material.opacity = isStill
        ? goal
        : index === target
          ? goal
          : Math.max(0, material.opacity - delta * 1.6);
      lines.visible = material.opacity > 0;
      if (!lines.visible) return;
      const position = geometry.getAttribute("position");
      forms[index].links.forEach(([a, b], n) => {
        position.setXYZ(n * 2, current[a].x, current[a].y, current[a].z);
        position.setXYZ(n * 2 + 1, current[b].x, current[b].y, current[b].z);
      });
      position.needsUpdate = true;
    });

    const hops = form.route.length - 1;
    const travel = isStill ? hops : clamp(settled / (0.42 * (hops || 1))) * hops;
    for (let n = 0; n < longest; n++) {
      const reach = morph < 1 ? 0 : clamp(travel - n);
      const a = current[form.route[n] ?? MARKED];
      const b = current[form.route[n + 1] ?? MARKED];
      direction.subVectors(b, a);
      const length = direction.length() * reach;
      dummy.position.copy(a).addScaledVector(direction, reach / 2);
      dummy.quaternion.setFromUnitVectors(up, direction.normalize());
      dummy.scale.set(
        length ? 0.035 : 0,
        length,
        length ? 0.035 : 0,
      );
      dummy.updateMatrix();
      rods.setMatrixAt(n, dummy.matrix);
    }
    rods.instanceMatrix.needsUpdate = true;

    const hop = Math.min(Math.floor(travel), Math.max(0, hops - 1));
    pulse.position.lerpVectors(
      current[form.route[hop]],
      current[form.route[hop + 1] ?? MARKED],
      hops ? travel - hop : 1,
    );
    pulse.visible = morph === 1 && hops > 0 && travel < hops;

    const drift = isStill ? 0 : Math.sin(elapsed * 0.22);
    // The grid and tree face the visitor; the network turns to show its depth.
    const sway = target === 2 ? 0.5 : 0.16;
    const goalY = drift * sway + pointer.x * 0.14;
    const goalX = -0.06 + pointer.y * 0.08;
    const blend = isStill ? 1 : 1 - Math.exp(-delta * 3);
    sculpture.rotation.y += (goalY - sculpture.rotation.y) * blend;
    sculpture.rotation.x += (goalX - sculpture.rotation.x) * blend;
  }

  function render(delta: number) {
    update(delta);
    renderer.render(scene, camera);
  }

  function tick(now: number) {
    frame = 0;
    render(Math.min((now - previous) / 1000, 0.05));
    previous = now;
    start();
  }

  function start() {
    if (frame || isStill || !visible || document.hidden) return;
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function wake() {
    stop();
    previous = performance.now();
    render(0);
    start();
  }

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.z = Math.max(4.1 / half, 5.9 / (half * camera.aspect));
    camera.updateProjectionMatrix();
    wake();
  }

  const onPointer = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    pointer.set(
      clamp((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      clamp((event.clientY - bounds.top) / bounds.height) * 2 - 1,
    );
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
    else stop();
  });
  sight.observe(canvas);
  const onVisibility = () => (document.hidden ? stop() : wake());
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("pointermove", onPointer);
  resize();

  return {
    show(next) {
      if (next === target) return;
      from = current.map((p) => [p.x, p.y, p.z]);
      target = next;
      morph = 0;
      settled = 0;
      wake();
    },
    setStill(value) {
      isStill = value;
      wake();
    },
    dispose() {
      stop();
      sizes.disconnect();
      sight.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointermove", onPointer);
      [box, rod, ball, ...linkSets.map((set) => set.geometry)].forEach((g) =>
        g.dispose(),
      );
      [stone, glow, pulseMaterial, ...linkSets.map((set) => set.material)]
        .forEach((m) => m.dispose());
      pieces.dispose();
      rods.dispose();
      renderer.dispose();
    },
  };
}
