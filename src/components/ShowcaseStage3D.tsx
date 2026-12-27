import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

type StageView = 'core' | 'esp32' | 'grid';

const _dummy = new THREE.Object3D();

const VIEW_COPY: Record<StageView, { title: string; body: string }> = {
  core: {
    title: 'Idea to Working Prototype',
    body: 'Break every product into concrete features, build fast with web & AI-assisted workflows, review every line, test thoroughly, and ship.',
  },
  esp32: {
    title: 'Embedded Hardware & Deskbot / Arch',
    body: 'Compact ESP32 microcontroller architecture uniting an OLED display, capacitive touch input, piezo buzzer, and planned web control.',
  },
  grid: {
    title: '220 kV Smart-Grid Protection',
    body: 'Top 10 finalist architecture from the IIT Bombay Atomic Hackathon: selective fault isolation keeping parallel transmission lines energized.',
  },
};

export function ShowcaseStage3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeView, setActiveView] = useState<StageView>('core');
  const viewRef = useRef<StageView>('core');

  useEffect(() => {
    viewRef.current = activeView;
  }, [activeView]);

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
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => e.preventDefault();
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50,
    );
    camera.position.set(0, 1.4, 7.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.65;

    // Dramatic dark studio lighting with crimson accent rim
    scene.add(new THREE.HemisphereLight(0xffe0e0, 0x050505, 0.45));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 5);
    scene.add(key);

    const redLight = new THREE.PointLight(0xdc2626, 36, 18, 1.8);
    redLight.position.set(0, 0, 2.2);
    scene.add(redLight);

    const rim = new THREE.DirectionalLight(0xff4d4d, 1.6);
    rim.position.set(-5, 3, -5);
    scene.add(rim);

    // Materials
    const brushedDark = new THREE.MeshStandardMaterial({
      color: 0x1b1c20,
      roughness: 0.28,
      metalness: 0.9,
    });
    const coreShellMat = new THREE.MeshPhysicalMaterial({
      color: 0x17181c,
      roughness: 0.22,
      metalness: 0.92,
      clearcoat: 0.75,
      clearcoatRoughness: 0.16,
    });
    const crimsonMetal = new THREE.MeshPhysicalMaterial({
      color: 0xdc143c,
      roughness: 0.2,
      metalness: 0.7,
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

    // Multi-part precision orbital sculpture
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.052, 24, 140),
      brushedDark,
    );
    outerRing.rotation.x = Math.PI * 0.36;
    coreGroup.add(outerRing);

    // Machined radial index lugs around outer ring
    const lugCount = 24;
    const lugGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.13, 12);
    const lugs = new THREE.InstancedMesh(lugGeo, chrome, lugCount);
    for (let i = 0; i < lugCount; i++) {
      const a = (i / lugCount) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 2.05, Math.sin(a) * 2.05, 0);
      _dummy.rotation.set(0, 0, a + Math.PI / 2);
      _dummy.scale.setScalar(i % 6 === 0 ? 1.45 : 0.9);
      _dummy.updateMatrix();
      lugs.setMatrixAt(i, _dummy.matrix);
    }
    lugs.instanceMatrix.needsUpdate = true;
    outerRing.add(lugs);

    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.028, 20, 120),
      crimsonMetal,
    );
    midRing.rotation.set(Math.PI * 0.42, 0.55, 0.2);
    coreGroup.add(midRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.022, 20, 100),
      chrome,
    );
    innerRing.rotation.set(-Math.PI * 0.38, 0.3, 0);
    coreGroup.add(innerRing);

    // Machined multi-layered core housing with recessed ruby crystal
    const coreShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.66, 2),
      coreShellMat,
    );
    coreGroup.add(coreShell);

    const coreCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.69, 0.024, 16, 64),
      chrome,
    );
    coreCollar.rotation.x = Math.PI / 2;
    coreShell.add(coreCollar);

    const innerGlow = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.38, 1),
      rubyGlowMat,
    );
    coreGroup.add(innerGlow);

    const glassHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.94, 40, 40),
      glassMat,
    );
    glassHalo.renderOrder = 2;
    coreGroup.add(glassHalo);

    // Realistic beveled hexagonal precision hardware modules (28 assemblies)
    const nodeCount = 28;
    const hexShape = new THREE.Shape();
    const hr = 0.068;
    for (let s = 0; s < 6; s++) {
      const ang = (s / 6) * Math.PI * 2;
      const hx = Math.cos(ang) * hr;
      const hy = Math.sin(ang) * hr;
      if (s === 0) hexShape.moveTo(hx, hy);
      else hexShape.lineTo(hx, hy);
    }
    hexShape.closePath();

    const moduleGeo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 0.056,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.014,
      bevelSegments: 3,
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

    const collarGeo = new THREE.TorusGeometry(0.095, 0.011, 10, 28);
    const nodeCollars = new THREE.InstancedMesh(collarGeo, chrome, nodeCount);
    nodeCollars.frustumCulled = false;

    const beaconGeo = new THREE.SphereGeometry(0.026, 14, 14);
    const nodeBeacons = new THREE.InstancedMesh(beaconGeo, rubyGlowMat, nodeCount);
    nodeBeacons.frustumCulled = false;

    const cCrimson = new THREE.Color('#E11D48');
    const cTitanium = new THREE.Color('#71717A');
    const cObsidian = new THREE.Color('#27272A');
    for (let i = 0; i < nodeCount; i++) {
      const col = i % 3 === 0 ? cCrimson : i % 2 === 0 ? cTitanium : cObsidian;
      nodes.setColorAt(i, col);
    }
    if (nodes.instanceColor) nodes.instanceColor.needsUpdate = true;

    coreGroup.add(nodes);
    coreGroup.add(nodeCollars);
    coreGroup.add(nodeBeacons);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let isVisible = false;
    let spread = 1;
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

    const tick = () => {
      if (disposed || !isVisible) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const motion = prefersReduced ? 0 : 1;
      const mode = viewRef.current;

      const targetSpread = mode === 'esp32' ? 1.28 : mode === 'grid' ? 1.48 : 1.0;
      spread = THREE.MathUtils.damp(spread, targetSpread, 5, delta);

      const speedMult = mode === 'grid' ? 1.75 : mode === 'esp32' ? 0.65 : 1.0;
      outerRing.rotation.z = elapsed * 0.25 * speedMult * motion;
      midRing.rotation.y = 0.55 - elapsed * 0.42 * speedMult * motion;
      innerRing.rotation.x = -Math.PI * 0.38 + elapsed * 0.52 * speedMult * motion;
      coreShell.rotation.y = elapsed * 0.3 * motion;
      coreShell.rotation.x = elapsed * 0.16 * motion;
      innerGlow.rotation.y = -elapsed * 0.7 * motion;

      outerRing.scale.setScalar(spread);
      midRing.scale.setScalar(0.95 + (spread - 1) * 0.6);
      coreShellMat.wireframe = mode === 'grid';

      for (let i = 0; i < nodeCount; i++) {
        const ang = (i / nodeCount) * Math.PI * 2 + elapsed * 0.32 * speedMult * motion;
        const r = (mode === 'grid' ? 2.55 : mode === 'esp32' ? 2.25 : 1.98) + (i % 2) * 0.28;
        const y =
          mode === 'grid'
            ? (i % 2 === 0 ? 0.42 : -0.42)
            : Math.sin(ang * 2 + i) * 0.55;
        const nx = Math.cos(ang) * r;
        const nz = Math.sin(ang) * r;
        const nScale = i % 3 === 0 ? 1.18 : 0.86;

        _dummy.position.set(nx, y, nz);
        _dummy.rotation.set(
          elapsed * 0.45 * motion + i * 0.3,
          -ang + elapsed * 0.35 * motion,
          Math.sin(elapsed * 0.6 + i) * 0.25 * motion,
        );
        _dummy.scale.setScalar(nScale);
        _dummy.updateMatrix();
        nodes.setMatrixAt(i, _dummy.matrix);

        _dummy.rotation.set(
          elapsed * 0.8 * motion + i * 0.5,
          ang * 1.2,
          elapsed * 0.3 * motion,
        );
        _dummy.scale.setScalar(nScale);
        _dummy.updateMatrix();
        nodeCollars.setMatrixAt(i, _dummy.matrix);

        _dummy.scale.setScalar(i % 3 === 0 ? 1.25 : 0.72);
        _dummy.updateMatrix();
        nodeBeacons.setMatrixAt(i, _dummy.matrix);
      }
      nodes.instanceMatrix.needsUpdate = true;
      nodeCollars.instanceMatrix.needsUpdate = true;
      nodeBeacons.instanceMatrix.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);

      scheduleNext();
    };

    renderer.render(scene, camera);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      visibilityObserver.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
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

  const copy = VIEW_COPY[activeView];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0606]">
      {/* Dramatic crimson backlit radial behind the 3D stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(185, 28, 28, 0.34) 0%, rgba(18, 6, 6, 0.85) 60%, #0A0A0A 100%)',
        }}
      />

      {/* Interactive WebGL Mount */}
      <div
        ref={mountRef}
        className="relative z-10 h-[380px] w-full cursor-grab active:cursor-grabbing sm:h-[460px]"
        aria-label="Interactive 3D obsidian and crimson engineering core"
      />

      {/* Clean bottom overlay bar (solid rgba, zero backdrop-blur over WebGL) */}
      <div className="relative z-20 flex flex-col justify-between gap-4 border-t border-white/10 bg-[rgba(12,12,12,0.92)] px-6 py-5 sm:flex-row sm:items-center">
        <div className="max-w-lg">
          <h3 className="text-base font-semibold text-white">{copy.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-neutral-400">
            {copy.body}
          </p>
        </div>

        <div className="flex w-fit items-center gap-1 rounded-lg bg-white/5 p-1">
          {(
            [
              { id: 'core', label: 'Core' },
              { id: 'esp32', label: 'ESP32' },
              { id: 'grid', label: '220 kV Grid' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === tab.id
                  ? 'bg-white text-[#0A0A0A]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
