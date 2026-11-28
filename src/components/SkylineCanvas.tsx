"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export type Pin = { label: string; x: number; y: number; z: number; href: string };

/* The Sorbet skyline: pastel Riyadh at golden hour, built from code (no model files).
   Kingdom Centre's arch, Al Faisaliah's globe, KAFD towers, palms, cars and drifting clouds.
   Buildings pop up on load; clicking the scene makes the pins hop; pins link to real listings. */
function rng(s: number) { return () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export default function SkylineCanvas({ pins }: { pins: Pin[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = wrap.current!;
    const canvas = stage.querySelector("canvas")!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = innerWidth < 700;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { stage.dataset.fallback = "1"; return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    if (!mobile) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf7c6c0, 22, 58);
    const mk = (c: number) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0 });
    scene.add(new THREE.HemisphereLight(0xffe9f0, 0xb8a3ff, 1.6));
    const sun = new THREE.DirectionalLight(0xffd2b0, 2.2); sun.position.set(9, 16, 7); sun.castShadow = true;
    Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 70 });
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0008; scene.add(sun);
    const disposables: { dispose: () => void }[] = [];
    const add = <T extends THREE.Object3D>(m: T, cast = true) => { m.castShadow = cast; m.receiveShadow = true; scene.add(m); return m; };

    const ground = add(new THREE.Mesh(new THREE.PlaneGeometry(160, 160), mk(0xffd9c7)), false); ground.rotation.x = -Math.PI / 2;
    const roadM = mk(0xfff4ec);
    const r1 = add(new THREE.Mesh(new THREE.PlaneGeometry(70, 1.6), roadM), false); r1.rotation.x = -Math.PI / 2; r1.position.set(0, 0.01, 3.2);
    const r2 = add(new THREE.Mesh(new THREE.PlaneGeometry(1.3, 34), roadM), false); r2.rotation.x = -Math.PI / 2; r2.position.set(-6.5, 0.012, -6);

    // city blocks
    const r = rng(11); const city: { x: number; z: number; h: number; w: number; d: number; c: number; dist: number }[] = [];
    let tries = 0;
    while (city.length < (mobile ? 200 : 360) && tries++ < 6000) {
      const x = (r() * 2 - 1) * 19, z = -13 + r() * 19;
      if ((Math.abs(x) < 5 && z > -6.5 && z < 2.4) || Math.abs(z - 3.2) < 1.2 || Math.abs(x + 6.5) < 1 || Math.hypot(x - 6.4, z + 4) < 2.6) continue;
      city.push({ x, z, h: 0.35 + Math.pow(r(), 2.6) * 2.6, w: 0.6 + r() * 0.5, d: 0.6 + r() * 0.5, c: r(), dist: Math.hypot(x, z) });
    }
    const pal = [0xffc8dd, 0xbde0fe, 0xcdeac0, 0xfff1a8, 0xffd6a5, 0xe4c1f9, 0xffffff];
    const box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0);
    const cityMat = mk(0xffffff);
    const cityMesh = add(new THREE.InstancedMesh(box, cityMat, city.length));
    const col = new THREE.Color();
    city.forEach((b, i) => { col.set(pal[Math.floor(b.c * pal.length)]); cityMesh.setColorAt(i, col); });
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3();
    const ease = (x: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
    const setCity = (p: number) => {
      city.forEach((b, i) => { const k = Math.min(1, Math.max(0, p * 1.7 - b.dist / 26)); const h = b.h * (0.28 + 0.72 * (k < 1 ? ease(k) : 1));
        P.set(b.x, 0, b.z); S.set(b.w, h, b.d); m4.compose(P, q, S); cityMesh.setMatrixAt(i, m4); });
      cityMesh.instanceMatrix.needsUpdate = true;
    };
    const lm = (geo: THREE.BufferGeometry, c: number, x: number, y: number, z: number) => { const m = add(new THREE.Mesh(geo, mk(c))); m.position.set(x, y, z); disposables.push(geo); return m; };
    // Kingdom Centre with its open parabolic arch and sky bridge
    const sh = new THREE.Shape();
    sh.moveTo(-0.75, 0); sh.lineTo(0.75, 0); sh.lineTo(0.5, 7.1); sh.lineTo(0.42, 7.1); sh.quadraticCurveTo(0, 4.4, -0.42, 7.1); sh.lineTo(-0.5, 7.1); sh.lineTo(-0.75, 0);
    const kg = new THREE.ExtrudeGeometry(sh, { depth: 0.9, bevelEnabled: false, curveSegments: 24 }); kg.translate(0, 0, -0.45);
    lm(kg, 0xffffff, 0.6, 0, -1);
    lm(new THREE.BoxGeometry(0.62, 0.1, 0.5), 0xff6f91, 0.6, 6.15, -1);
    // Al Faisaliah and its golden globe
    const fg = new THREE.CylinderGeometry(0.08, 0.85, 6, 4, 1); fg.rotateY(Math.PI / 4); fg.translate(0, 3, 0);
    lm(fg, 0xffe5ec, -3.6, 0, 0.6);
    const orb = lm(new THREE.SphereGeometry(0.38, 32, 16), 0xffb703, -3.6, 4.55, 0.6);
    // KAFD cluster
    ([[0, 5.4, 0.8], [1.1, 4.2, 0.7], [-0.9, 3.7, 0.6], [0.5, 2.9, 0.9], [1.9, 3.3, 0.55]] as const).forEach(([x, h, w], i) => {
      const g = new THREE.BoxGeometry(w, h, w); g.translate(0, h / 2, 0);
      const t = lm(g, [0xbde0fe, 0xe4c1f9, 0xffc8dd, 0xcdeac0, 0xfff1a8][i], 6.4 + x, 0, -4 + (i % 2 ? -0.8 : 0.3)); t.rotation.y = i * 0.35;
    });
    // palms
    const palmPos: [number, number][] = [];
    for (let x = -18; x <= 18; x += 2.3) { if (Math.abs(x + 6.5) < 1.4) continue; palmPos.push([x, 2.05], [x + 1.1, 4.35]); }
    ([[-2, -3], [3.2, -2.6], [-1.5, 1.8], [2.8, 1.6], [-6, -2], [-5.6, 1]] as [number, number][]).forEach(p => palmPos.push(p));
    const trG = new THREE.CylinderGeometry(0.06, 0.09, 1.3, 6); trG.translate(0, 0.65, 0);
    const crG = new THREE.SphereGeometry(0.42, 10, 8); crG.scale(1, 0.62, 1);
    const tr = add(new THREE.InstancedMesh(trG, mk(0xc99a6b), palmPos.length)), cr = add(new THREE.InstancedMesh(crG, mk(0x7bc47f), palmPos.length));
    palmPos.forEach(([x, z], i) => { P.set(x, 0, z); S.set(1, 1, 1); m4.compose(P, q, S); tr.setMatrixAt(i, m4); P.set(x, 1.38, z); m4.compose(P, q, S); cr.setMatrixAt(i, m4); });
    // clouds
    const clouds: THREE.Group[] = []; const cg = new THREE.SphereGeometry(1, 14, 10), cm = mk(0xfff6f0);
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      for (let j = 0; j < 4; j++) { const s = new THREE.Mesh(cg, cm); s.scale.setScalar(0.5 + r() * 0.45); s.position.set(j * 1.1 - 1.6, r() * 0.4, r() * 0.6); s.castShadow = true; g.add(s); }
      g.position.set(-24 + i * 9, 11 + r() * 2.5, -10 + r() * 10); g.userData.v = 0.25 + r() * 0.3; scene.add(g); clouds.push(g);
    }
    // cars on King Fahd Road
    const CN = mobile ? 24 : 46; const carGeo = new THREE.BoxGeometry(0.42, 0.22, 0.24); carGeo.translate(0, 0.11, 0);
    const cars = add(new THREE.InstancedMesh(carGeo, mk(0xffffff), CN)); const cd: { x: number; z: number; v: number }[] = [];
    const carPal = [0xff4d8d, 0xffffff, 0x7b2cbf, 0xffb703];
    for (let i = 0; i < CN; i++) { const lane = i % 2; cd.push({ x: (r() * 2 - 1) * 28, z: 3.2 + (lane ? 0.38 : -0.38), v: (lane ? -1 : 1) * (1.4 + r() * 1.6) }); col.set(carPal[i % 4]); cars.setColorAt(i, col); }
    // pins
    const pinCols = [0xff4d8d, 0x7b2cbf, 0xff9f1c, 0x2ec4b6];
    const pg = new THREE.SphereGeometry(0.34, 20, 14), pc = new THREE.ConeGeometry(0.2, 0.5, 16); pc.rotateX(Math.PI); pc.translate(0, -0.42, 0);
    const pinObjs = pins.map((p, i) => {
      const g = new THREE.Group(); const c = mk(pinCols[i % 4]); const a = new THREE.Mesh(pg, c), b = new THREE.Mesh(pc, c);
      a.userData.i = b.userData.i = i; g.add(a, b); g.position.set(p.x, p.y, p.z); scene.add(g);
      const el = stage.querySelector<HTMLAnchorElement>(`[data-pin="${i}"]`)!;
      return { g, y: p.y, hop: 0, el, meshes: [a, b], v: new THREE.Vector3() };
    });
    const pinMeshes = pinObjs.flatMap(p => p.meshes);

    const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
    let W = 1, H = 1;
    const size = () => { W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; renderer.setSize(W, H, false); cam.aspect = W / H; cam.fov = W / H < 1.1 ? 54 : 38; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(() => { size(); frame(true); }); ro.observe(stage); size();
    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => { const b = stage.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width * 2 - 1; ty = (e.clientY - b.top) / b.height * 2 - 1; };
    stage.addEventListener("pointermove", onMove);
    const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a")) return;
      const b = stage.getBoundingClientRect(); v2.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); ray.setFromCamera(v2, cam);
      const hit = ray.intersectObjects(pinMeshes, false)[0];
      if (hit) { pinObjs[hit.object.userData.i].el.click(); return; }
      pinObjs.forEach((p, j) => { const t0 = performance.now() + j * 60; p.g.userData.hopAt = t0; });
      if (!running) frame(true);
    };
    stage.addEventListener("click", onClick);

    let grow = RM ? 1 : 0.3, running = false, raf = 0; const clock = new THREE.Clock(); setCity(grow);
    function frame(once = false) {
      const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime, now = performance.now();
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      if (grow < 1 && !once) { grow = Math.min(1, grow + dt * 0.5); setCity(grow); }
      const a = (RM ? 0 : Math.sin(t * 0.07) * 0.18) + mx * 0.3, D = W / H < 1.1 ? 26 : 20;
      const wide = W >= 1024, shift = wide ? -6.5 : 0;
      cam.position.set(Math.sin(a) * D + shift, 4 - my * 1.3, Math.cos(a) * D + 2); cam.lookAt(shift, 2.6, -1.5);
      cd.forEach((c, i) => { if (!once && !RM) { c.x += c.v * dt; if (c.x > 28) c.x = -28; if (c.x < -28) c.x = 28; } P.set(c.x, 0, c.z); S.set(1, 1, 1); m4.compose(P, q, S); cars.setMatrixAt(i, m4); });
      cars.instanceMatrix.needsUpdate = true;
      if (!once && !RM) clouds.forEach(g => { g.position.x += g.userData.v * dt; if (g.position.x > 30) g.position.x = -30; });
      orb.rotation.y = t * 0.4;
      pinObjs.forEach((p, i) => {
        const since = (now - (p.g.userData.hopAt ?? -1e9)) / 1000; const hop = since > 0 && since < 0.64 ? Math.sin((since / 0.64) * Math.PI) * 1.3 : 0;
        p.g.position.y = p.y + (RM ? 0 : Math.sin(t * 2 + i) * 0.16) + hop; p.g.rotation.y = t * 0.8;
        p.v.copy(p.g.position); p.v.y += 0.6; p.v.project(cam);
        const x = (p.v.x + 1) / 2 * W, y = (1 - p.v.y) / 2 * H;
        p.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-115%)`;
        const clearOfCopy = W < 1024 ? y < H * 0.42 : x > W * 0.52;
        p.el.style.opacity = p.v.z < 1 && x > 60 && x < W - 60 && y > 40 && clearOfCopy ? "1" : "0";
        p.el.style.pointerEvents = p.el.style.opacity === "1" ? "auto" : "none";
      });
      renderer.render(scene, cam);
      if (running && !RM && !once) raf = requestAnimationFrame(() => frame());
    }
    const io = new IntersectionObserver(([en]) => { const was = running; running = en.isIntersecting; if (running && !was) { clock.getDelta(); frame(); } else if (!running) cancelAnimationFrame(raf); }, { threshold: 0.05 });
    io.observe(stage); frame(true);
    const onVis = () => { if (document.hidden) { running = false; cancelAnimationFrame(raf); } };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      stage.removeEventListener("pointermove", onMove); stage.removeEventListener("click", onClick); document.removeEventListener("visibilitychange", onVis);
      scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); const mat = m.material as THREE.Material | THREE.Material[] | undefined; (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach(x => x.dispose()); });
      disposables.forEach(x => x.dispose()); renderer.dispose();
    };
  }, [pins]);

  return (
    <div ref={wrap} className="absolute inset-0 group/sky" aria-hidden="false">
      <canvas className="absolute inset-0 size-full" aria-label="Animated 3D illustration of the Riyadh skyline with this week's event pins" role="img" />
      {pins.map((p, i) => (
        <a key={i} data-pin={i} href={p.href}
          className="absolute left-0 top-0 z-[2] whitespace-nowrap rounded-full bg-plum px-3 py-1.5 text-xs font-bold text-cream shadow-lift transition-opacity will-change-transform hover:bg-pink"
          style={{ opacity: 0 }}>{p.label}</a>
      ))}
    </div>
  );
}
