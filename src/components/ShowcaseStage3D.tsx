import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ArrowUpRight, ExternalLink, RotateCw, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectCardVisual } from './ProjectCardVisual';

type PlanetId = 'web' | 'commerce' | 'hardware' | 'grid';

interface PlanetSpec {
  id: PlanetId;
  code: string;
  label: string;
  fieldLabel: string;
  orbitRadius: number;
  tiltX: number;
  tiltZ: number;
  baseAngle: number;
  orbitSpeed: number;
  projectIds: string[];
}

const PLANETS: PlanetSpec[] = [
  {
    id: 'web',
    code: '01',
    label: 'Web',
    fieldLabel: 'Web Platforms & Storefronts',
    orbitRadius: 1.52,
    tiltX: Math.PI * 0.34,
    tiltZ: 0.16,
    baseAngle: 0.45,
    orbitSpeed: 0.38,
    projectIds: ['it-adda', 'ecommerce-stores'],
  },
  {
    id: 'commerce',
    code: '02',
    label: 'Commerce & QR',
    fieldLabel: 'Commerce & QR Workflows',
    orbitRadius: 1.98,
    tiltX: Math.PI * 0.44,
    tiltZ: -0.28,
    baseAngle: 2.1,
    orbitSpeed: 0.29,
    projectIds: ['exam-book-store', 'stationery-print'],
  },
  {
    id: 'hardware',
    code: '03',
    label: 'Hardware',
    fieldLabel: 'ESP32 & Embedded Hardware',
    orbitRadius: 2.44,
    tiltX: -Math.PI * 0.38,
    tiltZ: 0.22,
    baseAngle: 3.7,
    orbitSpeed: 0.24,
    projectIds: ['deskbot-arch'],
  },
  {
    id: 'grid',
    code: '04',
    label: 'Smart Grid',
    fieldLabel: '220 kV Smart-Grid Simulation',
    orbitRadius: 2.9,
    tiltX: Math.PI * 0.39,
    tiltZ: 0.42,
    baseAngle: 5.2,
    orbitSpeed: 0.19,
    projectIds: ['power-grid-sim'],
  },
];

const _dummy = new THREE.Object3D();
const _raycaster = new THREE.Raycaster();
const _pointerNdc = new THREE.Vector2();
const _worldPos = new THREE.Vector3();
const _projPos = new THREE.Vector3();

interface ShowcaseStage3DProps {
  onSelectProject?: (project: ProjectItem) => void;
}

export function ShowcaseStage3D({ onSelectProject }: ShowcaseStage3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const badgeRefs = useRef<Record<PlanetId, HTMLButtonElement | null>>({
    web: null,
    commerce: null,
    hardware: null,
    grid: null,
  });
  const cardDockRef = useRef<HTMLDivElement | null>(null);
  const tetherLineRef = useRef<SVGLineElement | null>(null);
  const tetherDotRef = useRef<SVGCircleElement | null>(null);

  const [selectedPlanet, setSelectedPlanet] = useState<PlanetId | null>('web');
  const [hoveredPlanet, setHoveredPlanet] = useState<PlanetId | null>(null);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [showLiveSite, setShowLiveSite] = useState(true);
  const [spinHintCount, setSpinHintCount] = useState(0);

  const selectedRef = useRef<PlanetId | null>('web');
  const hoveredRef = useRef<PlanetId | null>(null);
  const spinBoostRef = useRef(0);
  const reprojectRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setSelectedProjectIdx(0);
    setShowLiveSite(true);
  }, [selectedPlanet]);

  useLayoutEffect(() => {
    selectedRef.current = selectedPlanet;
    reprojectRef.current?.();
  }, [selectedPlanet, selectedProjectIdx, showLiveSite]);

  useEffect(() => {
    hoveredRef.current = hoveredPlanet;
  }, [hoveredPlanet]);

  const activeSpec = useMemo(
    () => PLANETS.find((p) => p.id === selectedPlanet) ?? null,
    [selectedPlanet],
  );

  const relatedProjects = useMemo(
    () =>
      activeSpec
        ? PROJECTS.filter((proj) => activeSpec.projectIds.includes(proj.id))
        : [],
    [activeSpec],
  );

  const activeProject =
    relatedProjects[selectedProjectIdx] ?? relatedProjects[0] ?? null;

  const handleSpinBoost = () => {
    spinBoostRef.current = Math.min(spinBoostRef.current + 3.6, 8);
    setSpinHintCount((c) => c + 1);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => e.preventDefault();
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      60,
    );
    camera.position.set(0, 2.35, 8.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.62;

    scene.add(new THREE.HemisphereLight(0xffe0e0, 0x050505, 0.5));
    const key = new THREE.DirectionalLight(0xffffff, 2.35);
    key.position.set(5, 7, 5);
    scene.add(key);

    const redLight = new THREE.PointLight(0xdc143c, 42, 22, 1.6);
    redLight.position.set(0, 0.2, 1.2);
    scene.add(redLight);

    const rim = new THREE.DirectionalLight(0xff4d6d, 1.55);
    rim.position.set(-5, 3, -5);
    scene.add(rim);

    // Materials
    const coreShellMat = new THREE.MeshPhysicalMaterial({
      color: 0x17181c,
      roughness: 0.22,
      metalness: 0.92,
      clearcoat: 0.8,
      clearcoatRoughness: 0.16,
    });
    const crimsonMetal = new THREE.MeshPhysicalMaterial({
      color: 0xdc143c,
      roughness: 0.2,
      metalness: 0.72,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
      emissive: 0x520816,
      emissiveIntensity: 0.95,
    });
    const rubyGlowMat = new THREE.MeshStandardMaterial({
      color: 0xff3b5c,
      roughness: 0.15,
      metalness: 0.2,
      emissive: 0xdc143c,
      emissiveIntensity: 2.2,
    });
    const chrome = new THREE.MeshStandardMaterial({
      color: 0xe2e4e9,
      roughness: 0.14,
      metalness: 0.97,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0,
      transparent: true,
      opacity: 0.22,
      clearcoat: 1,
      depthWrite: false,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0e,
      roughness: 0.45,
      metalness: 0.75,
      transparent: true,
      opacity: 0.84,
    });

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Clickable architectural floor disc underneath the tilted orbits
    const orbitalFloorGroup = new THREE.Group();
    orbitalFloorGroup.position.y = -1.65;
    coreGroup.add(orbitalFloorGroup);

    const floorDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(3.25, 3.35, 0.04, 64),
      floorMat,
    );
    floorDisc.userData = { kind: 'floor' };
    orbitalFloorGroup.add(floorDisc);

    const tickGeo = new THREE.BoxGeometry(0.018, 0.01, 0.12);
    const floorTicks = new THREE.InstancedMesh(tickGeo, chrome, 36);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 3.1, 0.025, Math.sin(a) * 3.1);
      _dummy.rotation.set(0, -a + Math.PI / 2, 0);
      _dummy.scale.setScalar(i % 9 === 0 ? 1.45 : 0.85);
      _dummy.updateMatrix();
      floorTicks.setMatrixAt(i, _dummy.matrix);
    }
    floorTicks.instanceMatrix.needsUpdate = true;
    orbitalFloorGroup.add(floorTicks);

    // Central core housing (same precision core architecture)
    const coreShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.58, 2),
      coreShellMat,
    );
    coreGroup.add(coreShell);

    const coreCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.61, 0.022, 16, 64),
      chrome,
    );
    coreCollar.rotation.x = Math.PI / 2;
    coreShell.add(coreCollar);

    const innerGlow = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 1),
      rubyGlowMat,
    );
    coreGroup.add(innerGlow);

    const glassHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.8, 36, 36),
      glassMat,
    );
    glassHalo.renderOrder = 2;
    coreGroup.add(glassHalo);

    // 20 Beveled hexagonal micro-modules circling the inner core
    const nodeCount = 20;
    const hexShape = new THREE.Shape();
    const hr = 0.052;
    for (let s = 0; s < 6; s++) {
      const ang = (s / 6) * Math.PI * 2;
      const hx = Math.cos(ang) * hr;
      const hy = Math.sin(ang) * hr;
      if (s === 0) hexShape.moveTo(hx, hy);
      else hexShape.lineTo(hx, hy);
    }
    hexShape.closePath();

    const moduleGeo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.013,
      bevelSize: 0.011,
      bevelSegments: 2,
    });
    moduleGeo.center();

    const moduleMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.88,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    });
    const nodes = new THREE.InstancedMesh(moduleGeo, moduleMat, nodeCount);
    nodes.frustumCulled = false;

    const collarGeo = new THREE.TorusGeometry(0.072, 0.008, 10, 24);
    const nodeCollars = new THREE.InstancedMesh(collarGeo, chrome, nodeCount);
    nodeCollars.frustumCulled = false;

    const cCrimson = new THREE.Color('#E11D48');
    const cTitanium = new THREE.Color('#71717A');
    const cObsidian = new THREE.Color('#27272A');
    for (let i = 0; i < nodeCount; i++) {
      nodes.setColorAt(i, i % 3 === 0 ? cCrimson : i % 2 === 0 ? cTitanium : cObsidian);
    }
    if (nodes.instanceColor) nodes.instanceColor.needsUpdate = true;

    coreGroup.add(nodes);
    coreGroup.add(nodeCollars);

    // 4 Multi-Size Tilted Concentric Orbits + Their Orbiting Field Planets
    const clickableMeshes: THREE.Object3D[] = [floorDisc];
    const hitGeo = new THREE.SphereGeometry(0.46, 16, 16);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const haloGeo = new THREE.TorusGeometry(0.4, 0.015, 12, 48);

    const orbitEntries: Array<{
      spec: PlanetSpec;
      orbitPlane: THREE.Group;
      ringMat: THREE.MeshPhysicalMaterial;
      planetGroup: THREE.Group;
      body: THREE.Mesh;
      planetRing: THREE.Mesh;
      selectionHalo: THREE.Mesh;
      curScale: number;
    }> = [];

    PLANETS.forEach((spec, idx) => {
      // Each build sits on its own angled concentric orbit plane around the core
      const orbitPlane = new THREE.Group();
      orbitPlane.rotation.set(spec.tiltX, 0, spec.tiltZ);
      coreGroup.add(orbitPlane);

      const ringMat = new THREE.MeshPhysicalMaterial({
        color: idx % 2 === 0 ? 0x3f3f46 : 0xb91c1c,
        roughness: 0.24,
        metalness: 0.86,
        clearcoat: 0.85,
        emissive: 0x3b0610,
        emissiveIntensity: 0.4,
      });

      const orbitRingMesh = new THREE.Mesh(
        new THREE.TorusGeometry(spec.orbitRadius, 0.024, 20, 140),
        ringMat,
      );
      orbitRingMesh.userData = { kind: 'planet', planetId: spec.id };
      orbitPlane.add(orbitRingMesh);
      clickableMeshes.push(orbitRingMesh);

      // Planet assembly anchored right on that orbital ring
      const planetGroup = new THREE.Group();
      orbitPlane.add(planetGroup);

      let bodyGeo: THREE.BufferGeometry;
      let bodyMat: THREE.Material;
      let satelliteRingMat: THREE.Material;

      if (spec.id === 'web') {
        bodyGeo = new THREE.SphereGeometry(0.24, 32, 32);
        bodyMat = crimsonMetal.clone();
        satelliteRingMat = chrome.clone();
      } else if (spec.id === 'commerce') {
        bodyGeo = new THREE.IcosahedronGeometry(0.23, 2);
        bodyMat = new THREE.MeshPhysicalMaterial({
          color: 0xd4d4d8,
          roughness: 0.18,
          metalness: 0.92,
          clearcoat: 0.85,
        });
        satelliteRingMat = crimsonMetal.clone();
      } else if (spec.id === 'hardware') {
        bodyGeo = new THREE.CylinderGeometry(0.19, 0.22, 0.24, 6);
        bodyMat = coreShellMat.clone();
        satelliteRingMat = chrome.clone();
      } else {
        bodyGeo = new THREE.OctahedronGeometry(0.25, 1);
        bodyMat = new THREE.MeshPhysicalMaterial({
          color: 0xff3b5c,
          roughness: 0.16,
          metalness: 0.65,
          emissive: 0x7f1d1d,
          emissiveIntensity: 1.15,
          clearcoat: 0.9,
        });
        satelliteRingMat = crimsonMetal.clone();
      }

      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.userData = { kind: 'planet', planetId: spec.id };
      planetGroup.add(body);

      const planetRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.014, 12, 48),
        satelliteRingMat,
      );
      planetRing.rotation.x = Math.PI * 0.4;
      planetRing.userData = { kind: 'planet', planetId: spec.id };
      planetGroup.add(planetRing);

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.044, 14, 14),
        rubyGlowMat,
      );
      beacon.position.set(0.32, 0, 0);
      planetRing.add(beacon);

      const selectionHalo = new THREE.Mesh(
        haloGeo,
        new THREE.MeshBasicMaterial({
          color: 0xdc143c,
          transparent: true,
          opacity: 0.9,
        }),
      );
      planetGroup.add(selectionHalo);

      const hitSphere = new THREE.Mesh(hitGeo, hitMat);
      hitSphere.userData = { kind: 'planet', planetId: spec.id };
      planetGroup.add(hitSphere);
      clickableMeshes.push(hitSphere);

      orbitEntries.push({
        spec,
        orbitPlane,
        ringMat,
        planetGroup,
        body,
        planetRing,
        selectionHalo,
        curScale: 1,
      });
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let downX = 0;
    let downY = 0;

    const getRaycastHit = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      _pointerNdc.y = -(((clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      _raycaster.setFromCamera(_pointerNdc, camera);
      const hits = _raycaster.intersectObjects(clickableMeshes, false);
      return hits[0]?.object?.userData as { kind?: string; planetId?: PlanetId } | undefined;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const hit = getRaycastHit(e.clientX, e.clientY);
      const hoveredId = hit?.kind === 'planet' && hit.planetId ? hit.planetId : null;
      if (hoveredRef.current !== hoveredId) {
        hoveredRef.current = hoveredId;
        setHoveredPlanet(hoveredId);
      }
      renderer.domElement.style.cursor = hoveredId
        ? 'pointer'
        : hit?.kind === 'floor'
          ? 'pointer'
          : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6) return;

      const hit = getRaycastHit(e.clientX, e.clientY);
      if (hit?.kind === 'planet' && hit.planetId) {
        setSelectedPlanet(hit.planetId);
        spinBoostRef.current = Math.min(spinBoostRef.current + 1.4, 7.5);
      } else {
        spinBoostRef.current = Math.min(spinBoostRef.current + 3.6, 8);
        setSpinHintCount((c) => c + 1);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    let frameId = 0;
    let disposed = false;
    let isVisible = false;
    let orbitPhase = 0;
    const clock = new THREE.Clock();

    const ro = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const scheduleNext = () => {
      if (disposed || !isVisible) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const nowVisible = entries.some((entry) => entry.isIntersecting);
        if (nowVisible === isVisible) return;
        isVisible = nowVisible;
        if (isVisible) {
          clock.getDelta();
          scheduleNext();
        } else {
          cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
        }
      },
      { rootMargin: '120px 0px' },
    );
    visibilityObserver.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed || !isVisible) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const updateScreenProjections = (activeId: PlanetId | null) => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;

      let activeScreenX = w * 0.5;
      let activeScreenY = h * 0.5;

      orbitEntries.forEach((entry) => {
        entry.planetGroup.getWorldPosition(_worldPos);
        _projPos.copy(_worldPos).project(camera);

        const sx = (_projPos.x * 0.5 + 0.5) * w;
        const sy = (-_projPos.y * 0.5 + 0.5) * h;

        const badge = badgeRefs.current[entry.spec.id];
        if (badge) {
          const clampedX = Math.min(Math.max(sx, 54), w - 54);
          const clampedY = Math.min(Math.max(sy - 26, 26), h - 26);
          badge.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0) translate(-50%, -100%)`;
          badge.style.opacity = _projPos.z > 1 ? '0' : '1';
        }

        if (entry.spec.id === activeId) {
          activeScreenX = sx;
          activeScreenY = sy;
        }
      });

      const dock = cardDockRef.current;
      const line = tetherLineRef.current;
      const dot = tetherDotRef.current;

      if (dock && activeId) {
        const cardW = dock.offsetWidth || 340;
        const cardH = dock.offsetHeight || 300;
        const pad = 16;

        let cardLeft = 0;
        let cardTop = 0;

        if (w < 720) {
          cardLeft = Math.max(pad, (w - cardW) / 2);
          cardTop = Math.max(pad, h - cardH - pad);
        } else {
          // Anchor live preview card right next to its planet on the live orbit
          const placeRight = activeScreenX < w * 0.52;
          cardLeft = placeRight
            ? Math.min(w - cardW - pad, activeScreenX + 54)
            : Math.max(pad, activeScreenX - cardW - 54);
          cardTop = Math.min(Math.max(activeScreenY - cardH * 0.45, pad), h - cardH - pad);
        }

        dock.style.transform = `translate3d(${cardLeft.toFixed(1)}px, ${cardTop.toFixed(1)}px, 0)`;

        if (line && dot) {
          const anchorX =
            activeScreenX < cardLeft + cardW / 2 ? cardLeft : cardLeft + cardW;
          const anchorY = cardTop + cardH * 0.38;
          line.setAttribute('x1', activeScreenX.toFixed(1));
          line.setAttribute('y1', activeScreenY.toFixed(1));
          line.setAttribute('x2', anchorX.toFixed(1));
          line.setAttribute('y2', anchorY.toFixed(1));
          dot.setAttribute('cx', activeScreenX.toFixed(1));
          dot.setAttribute('cy', activeScreenY.toFixed(1));
        }
      }
    };

    const tick = () => {
      if (disposed || !isVisible) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const motion = prefersReduced ? 0 : 1;

      spinBoostRef.current = THREE.MathUtils.damp(spinBoostRef.current, 0, 2.2, delta);
      const boost = spinBoostRef.current;
      // Gently slow auto-orbit while inspecting an on-orbit live card unless boosted
      const speedScale = selectedRef.current && boost < 0.15 ? 0.32 : 1 + boost;
      orbitPhase += delta * speedScale * motion;

      coreShell.rotation.y = orbitPhase * 0.35;
      coreShell.rotation.x = orbitPhase * 0.18;
      innerGlow.rotation.y = -orbitPhase * 0.72;
      orbitalFloorGroup.rotation.y = orbitPhase * 0.14;

      // Orbit the 20 beveled hexagonal micro-modules tightly around the center core
      for (let i = 0; i < nodeCount; i++) {
        const ang = (i / nodeCount) * Math.PI * 2 + orbitPhase * 0.52;
        const r = 1.05 + (i % 2) * 0.14;
        const y = Math.sin(ang * 2 + i) * 0.24;
        const nScale = i % 3 === 0 ? 1.12 : 0.82;

        _dummy.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
        _dummy.rotation.set(
          orbitPhase * 0.55 + i * 0.3,
          -ang + orbitPhase * 0.35,
          Math.sin(elapsed * 0.6 + i) * 0.25 * motion,
        );
        _dummy.scale.setScalar(nScale);
        _dummy.updateMatrix();
        nodes.setMatrixAt(i, _dummy.matrix);

        _dummy.rotation.set(orbitPhase * 0.85 + i * 0.5, ang * 1.2, orbitPhase * 0.35);
        _dummy.scale.setScalar(nScale);
        _dummy.updateMatrix();
        nodeCollars.setMatrixAt(i, _dummy.matrix);
      }
      nodes.instanceMatrix.needsUpdate = true;
      nodeCollars.instanceMatrix.needsUpdate = true;

      const activeId = selectedRef.current;
      const hoverId = hoveredRef.current;

      orbitEntries.forEach((entry, idx) => {
        const { spec, orbitPlane, ringMat, planetGroup, body, planetRing, selectionHalo } =
          entry;
        const isSelected = spec.id === activeId;
        const isHovered = spec.id === hoverId;

        // Subtle gyroscopic wobble of each angled orbital ring
        orbitPlane.rotation.y = orbitPhase * 0.08 * (idx % 2 === 0 ? 1 : -1);

        // Position planet directly on its XY ring plane
        const ang = spec.baseAngle + orbitPhase * spec.orbitSpeed;
        planetGroup.position.set(
          Math.cos(ang) * spec.orbitRadius,
          Math.sin(ang) * spec.orbitRadius,
          0,
        );

        body.rotation.y = orbitPhase * 0.9 + idx;
        body.rotation.x = orbitPhase * 0.35;
        planetRing.rotation.z = orbitPhase * 0.7;

        ringMat.emissive.setHex(isSelected ? 0xdc143c : 0x3b0610);
        ringMat.emissiveIntensity = isSelected ? 1.05 : isHovered ? 0.65 : 0.25;

        const targetScale = isSelected ? 1.32 : isHovered ? 1.15 : 0.96;
        entry.curScale = THREE.MathUtils.damp(entry.curScale, targetScale, 8, delta);
        planetGroup.scale.setScalar(entry.curScale);

        selectionHalo.visible = isSelected || isHovered;
        selectionHalo.rotation.z = orbitPhase * 1.4;
      });

      controls.update();
      renderer.render(scene, camera);
      updateScreenProjections(activeId);

      scheduleNext();
    };

    reprojectRef.current = () => updateScreenProjections(selectedRef.current);

    renderer.render(scene, camera);
    updateScreenProjections(selectedRef.current);

    return () => {
      disposed = true;
      reprojectRef.current = null;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      visibilityObserver.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      envTex.dispose();
      coreGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C0D10]">
      {/* Top Bar: 4 Orbiting Field Selectors + Spin Button */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] px-6 py-4 lg:flex-row lg:items-center lg:px-8">
        <div
          className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-[#07080A] p-1"
          role="tablist"
          aria-label="Orbiting field planets"
        >
          {PLANETS.map((planet) => {
            const isSelected = selectedPlanet === planet.id;
            return (
              <button
                key={planet.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedPlanet((prev) => (prev === planet.id ? null : planet.id));
                  spinBoostRef.current = Math.min(spinBoostRef.current + 1.4, 7.5);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#DC143C] text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {planet.code} · {planet.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 lg:justify-end">
          <span className="font-mono text-[11px] text-neutral-500">
            Drag to rotate · Click orbit or floor
          </span>
          <button
            type="button"
            onClick={handleSpinBoost}
            aria-label="Spin orbits around core"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DC143C]/45 bg-[#DC143C]/10 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#DC143C] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCw
              className={`h-3.5 w-3.5 transition-transform duration-500 ${
                spinHintCount > 0 ? 'rotate-180' : ''
              }`}
            />
            <span>Spin Orbit</span>
          </button>
        </div>
      </div>

      {/* Live 3D Multi-Orbit Stage with On-Orbit Floating Live Preview */}
      <div className="relative h-[540px] w-full overflow-hidden bg-[#07080A] sm:h-[600px]">
        <div ref={mountRef} className="h-full w-full" />

        {/* Dynamic SVG Leader Line connecting Selected Planet directly to On-Orbit Preview */}
        {selectedPlanet && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          >
            <line
              ref={tetherLineRef}
              stroke="#DC143C"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeOpacity="0.85"
            />
            <circle ref={tetherDotRef} r="4.5" fill="#DC143C" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        )}

        {/* Clickable Live Badges tracking each Orbiting Planet */}
        {PLANETS.map((planet) => {
          const isSelected = selectedPlanet === planet.id;
          const isHovered = hoveredPlanet === planet.id;
          return (
            <button
              key={planet.id}
              ref={(el) => {
                badgeRefs.current[planet.id] = el;
              }}
              type="button"
              onClick={() => {
                setSelectedPlanet((prev) => (prev === planet.id ? null : planet.id));
                spinBoostRef.current = Math.min(spinBoostRef.current + 1.2, 7.5);
              }}
              className={`absolute top-0 left-0 z-10 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'border-[#DC143C] bg-[#DC143C] text-white shadow-[0_0_20px_rgba(220,20,60,0.45)]'
                  : isHovered
                    ? 'border-[#DC143C] bg-[#141418] text-white'
                    : 'border-white/20 bg-[#0C0C0F] text-neutral-300 hover:border-[#DC143C]'
              }`}
            >
              {planet.code} {planet.label}
            </button>
          );
        })}

        {/* Floating Live Preview Window Tethered Directly ON the Selected Orbit */}
        {activeSpec && activeProject && (
          <div
            ref={cardDockRef}
            className="absolute top-0 left-0 z-20 w-[calc(100%-32px)] max-w-[360px] overflow-hidden rounded-2xl border border-[#DC143C]/45 bg-[#0B0C10] shadow-[0_24px_60px_rgba(0,0,0,0.92)]"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#111217] px-4 py-2.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-wider text-[#DC143C] truncate">
                  ORBIT {activeSpec.code} · {activeSpec.label.toUpperCase()}
                </p>
                <p className="font-display text-sm font-bold text-white truncate">
                  {activeProject.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlanet(null)}
                aria-label="Close orbit preview"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-neutral-400 transition-colors hover:border-[#DC143C] hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Project Switcher if this Orbit has multiple projects */}
            {relatedProjects.length > 1 && (
              <div className="flex items-center gap-1 border-b border-white/[0.08] bg-[#0B0C10] px-3 py-2">
                {relatedProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => {
                      setSelectedProjectIdx(idx);
                      setShowLiveSite(true);
                    }}
                    className={`flex-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors truncate cursor-pointer ${
                      idx === selectedProjectIdx
                        ? 'bg-[#DC143C]/20 text-white border border-[#DC143C]/50'
                        : 'text-neutral-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {proj.title}
                  </button>
                ))}
              </div>
            )}

            {/* Live Website Frame OR Studio Schematic Visual directly on the Orbit */}
            <div className="p-3">
              {activeProject.liveUrl && showLiveSite ? (
                <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                  <iframe
                    src={activeProject.liveUrl}
                    title={`Live preview of ${activeProject.title}`}
                    loading="lazy"
                    className="h-[200%] w-[200%] origin-top-left scale-50 border-0 bg-white"
                    sandbox="allow-scripts allow-same-origin allow-popups"
                  />
                </div>
              ) : (
                <div className="group [&>div]:h-48 [&>div]:sm:h-48 [&>div]:px-3 [&>div]:pt-4">
                  <ProjectCardVisual project={activeProject} />
                </div>
              )}

              {/* Actions */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {activeProject.liveUrl && (
                    <>
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#DC143C] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#b51031] whitespace-nowrap"
                      >
                        <span>Visit Live</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setShowLiveSite((v) => !v)}
                        className="rounded-full border border-white/15 px-2.5 py-1.5 text-[11px] text-neutral-300 transition-colors hover:border-white/40 hover:text-white cursor-pointer whitespace-nowrap"
                      >
                        {showLiveSite ? 'Card View' : 'Live View'}
                      </button>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject?.(activeProject)}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white cursor-pointer whitespace-nowrap"
                >
                  <span>Details</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
