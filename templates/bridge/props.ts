// Code-drawn props: replaces the Kenney GLB models, so the project loads no external files.
// Every prop is a THREE.Group of primitives, base at y = 0, front facing +z. build.ts rescales each one to the
// height it asks for, converts the materials to the shared two-tone Lambert (toLambert) and merges them.
import * as THREE from "three";
import type { Kit } from "./build";

const mats = new Map<string, THREE.MeshStandardMaterial>();
const mat = (c: string, side: THREE.Side = THREE.FrontSide) => {
  const k = c + side;
  let m = mats.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({ color: new THREE.Color(c), side }); mats.set(k, m); }
  return m;
};
const part = (g: THREE.Group, geo: THREE.BufferGeometry, c: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, side: THREE.Side = THREE.FrontSide) => {
  const m = new THREE.Mesh(geo, mat(c, side));
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  g.add(m);
  return m;
};
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt: number, rb: number, h: number, n = 12) => new THREE.CylinderGeometry(rt, rb, h, n);

const WOOD = "#a8724a", WOOD_D = "#7a4f33", CREAM = "#efe3c8", IRON = "#4a4a50", GOLD = "#e8b84a";

const lantern = () => {
  const g = new THREE.Group();
  part(g, cyl(0.06, 0.09, 2.2), IRON, 0, 1.1, 0);
  part(g, box(0.5, 0.06, 0.5), IRON, 0, 2.2, 0);
  part(g, box(0.34, 0.5, 0.34), GOLD, 0, 2.5, 0);
  part(g, new THREE.ConeGeometry(0.34, 0.3, 4), IRON, 0, 2.9, 0, 0, Math.PI / 4, 0);
  return g;
};

const stall = (cloth: string) => () => {
  const g = new THREE.Group();
  for (const sx of [-1, 1]) {
    part(g, box(0.12, 2.4, 0.12), WOOD_D, sx * 1.4, 1.2, 0.8);
    part(g, box(0.12, 2.9, 0.12), WOOD_D, sx * 1.4, 1.45, -0.8);
  }
  part(g, box(3, 1.0, 1.0), WOOD, 0, 0.5, 0.55);          // counter
  part(g, box(3, 0.08, 1.2), WOOD_D, 0, 1.04, 0.55);      // counter top
  part(g, box(2.9, 1.8, 0.06), WOOD, 0, 1.9, -0.82);      // back wall
  for (let i = 0; i < 8; i++) {                           // striped awning, sloping down to the front
    part(g, box(0.375, 0.06, 1.9), i % 2 ? CREAM : cloth, -1.31 + i * 0.375, 2.75, 0.05, 0.22, 0, 0);
  }
  for (let i = 0; i < 8; i++) part(g, box(0.375, 0.28, 0.04), i % 2 ? CREAM : cloth, -1.31 + i * 0.375, 2.49, 1.0);
  part(g, box(0.6, 0.25, 0.4), "#d9a441", -0.7, 1.2, 0.55);  // goods
  part(g, box(0.5, 0.2, 0.4), "#c4553c", 0.5, 1.18, 0.55);
  return g;
};

const bench = () => {
  const g = new THREE.Group();
  part(g, box(1.6, 0.08, 0.5), WOOD, 0, 0.5, 0);
  part(g, box(1.6, 0.4, 0.06), WOOD, 0, 0.85, -0.22, -0.12, 0, 0);
  for (const sx of [-1, 1]) part(g, box(0.08, 0.5, 0.45), WOOD_D, sx * 0.7, 0.25, 0);
  return g;
};

const cart = () => {
  const g = new THREE.Group();
  part(g, box(1.8, 0.1, 1.0), WOOD, 0, 0.62, 0);
  for (const sz of [-1, 1]) part(g, box(1.8, 0.4, 0.06), WOOD_D, 0, 0.84, sz * 0.5);
  part(g, box(0.06, 0.4, 1.0), WOOD_D, -0.9, 0.84, 0);
  part(g, box(0.06, 0.4, 1.0), WOOD_D, 0.9, 0.84, 0);
  for (const sz of [-1, 1]) {
    part(g, cyl(0.45, 0.45, 0.1, 16), WOOD_D, 0, 0.45, sz * 0.58, Math.PI / 2, 0, 0);
    part(g, cyl(0.08, 0.08, 0.14, 8), IRON, 0, 0.45, sz * 0.58, Math.PI / 2, 0, 0);
  }
  for (const sz of [-1, 1]) part(g, box(1.3, 0.06, 0.06), WOOD, 1.5, 0.55, sz * 0.4, 0, 0, 0.1);   // shafts
  part(g, box(0.5, 0.3, 0.5), "#d9a441", -0.3, 0.82, 0);
  part(g, box(0.4, 0.25, 0.4), "#b8553a", 0.4, 0.8, 0.1);
  return g;
};

const windmill = () => {
  const g = new THREE.Group();
  part(g, cyl(1.2, 2.0, 5.5, 16), "#e6d8bc", 0, 2.75, 0);
  part(g, cyl(1.3, 1.3, 0.2, 16), WOOD_D, 0, 5.55, 0);
  part(g, new THREE.ConeGeometry(1.5, 1.6, 16), "#b8553a", 0, 6.4, 0);
  part(g, box(0.6, 1.0, 0.1), WOOD_D, 0, 0.5, 1.95);
  part(g, box(0.4, 0.5, 0.1), "#6a8fb0", 0, 3.4, 1.4);
  const hub = new THREE.Group();
  hub.position.set(0, 5.4, 1.6);
  part(hub, cyl(0.2, 0.2, 0.4, 10), IRON, 0, 0, 0.1, Math.PI / 2, 0, 0);
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI) / 2 + 0.4;
    part(arm, box(0.12, 4.6, 0.08), WOOD_D, 0, 2.3, 0.25);
    part(arm, box(0.8, 3.2, 0.04), CREAM, 0.46, 2.7, 0.27);
    hub.add(arm);
  }
  g.add(hub);
  return g;
};

const canoe = () => {
  const g = new THREE.Group();
  const hull = part(g, new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), "#b8683e", 0, 0.3, 0, 0, 0, 0, THREE.DoubleSide);
  hull.scale.set(0.38, 0.3, 1.4);
  part(g, box(0.5, 0.04, 0.12), WOOD_D, 0, 0.28, 0.2);
  part(g, box(0.5, 0.04, 0.12), WOOD_D, 0, 0.28, -0.4);
  return g;
};

const lily = () => {
  const g = new THREE.Group();
  part(g, cyl(0.35, 0.35, 0.04, 16), "#4f9a46", 0, 0.02, 0, 0, 0, 0, THREE.DoubleSide);
  return g;
};

const flower = (petal: string) => () => {
  const g = new THREE.Group();
  part(g, cyl(0.02, 0.02, 0.35, 6), "#4f9a46", 0, 0.175, 0);
  part(g, new THREE.SphereGeometry(0.09, 8, 6), petal, 0, 0.42, 0);
  part(g, new THREE.SphereGeometry(0.04, 6, 5), "#f2d34a", 0, 0.5, 0.04);
  return g;
};

/** the props the town asks for by name (trees, bushes, hedges and banners are drawn in build.ts) */
export const makeKit = (): Kit => ({
  lantern: lantern(),
  "stall-red": stall("#b8553a")(),
  "stall-green": stall("#4f8a5a")(),
  "stall-bench": bench(),
  cart: cart(),
  windmill: windmill(),
  canoe: canoe(),
  lily_large: lily(),
  flower_redA: flower("#d6453a")(),
  flower_yellowA: flower("#f0c53a")(),
  flower_purpleA: flower("#8f5bbf")(),
});
