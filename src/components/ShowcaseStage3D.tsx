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
    const crimsonMetal = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      roughness: 0.24,
      metalness: 0.65,
      emissive: 0x450a0a,
      emissiveIntensity: 0.9,
    });
    const chrome = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      roughness: 0.16,
      metalness: 0.95,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.1,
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
      new THREE.TorusGeometry(2.05, 0.045, 20, 120),
      brushedDark,
    );
    outerRing.rotation.x = Math.PI * 0.36;
    coreGroup.add(outerRing);

    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.025, 16, 100),
      crimsonMetal,
    );
    midRing.rotation.set(Math.PI * 0.42, 0.55, 0.2);
    coreGroup.add(midRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.02, 16, 90),
      chrome,
    );
    innerRing.rotation.set(-Math.PI * 0.38, 0.3, 0);
    coreGroup.add(innerRing);

    // Central faceted obsidian crystal / core shell
    const coreShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.68, 1),
      brushedDark,
    );
    coreGroup.add(coreShell);

    const innerGlow = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 0),
      crimsonMetal,
    );
    coreGroup.add(innerGlow);

    const glassHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.92, 32, 32),
      glassMat,
    );
    glassHalo.renderOrder = 2;
    coreGroup.add(glassHalo);

    // Instanced orbital precision nodes (28 nodes)
    const nodeCount = 28;
    const nodeGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.7,
    });
    const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    nodes.frustumCulled = false;
    const cCrimson = new THREE.Color('#EF4444');
    const cSteel = new THREE.Color('#A1A1AA');
    for (let i = 0; i < nodeCount; i++) {
      nodes.setColorAt(i, i % 3 === 0 ? cCrimson : cSteel);
    }
    if (nodes.instanceColor) nodes.instanceColor.needsUpdate = true;
    coreGroup.add(nodes);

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
      brushedDark.wireframe = mode === 'grid';

      for (let i = 0; i < nodeCount; i++) {
        const ang = (i / nodeCount) * Math.PI * 2 + elapsed * 0.32 * speedMult * motion;
        const r = (mode === 'grid' ? 2.55 : mode === 'esp32' ? 2.25 : 1.98) + (i % 2) * 0.28;
        const y =
          mode === 'grid'
            ? (i % 2 === 0 ? 0.42 : -0.42)
            : Math.sin(ang * 2 + i) * 0.55;
        _dummy.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
        _dummy.rotation.set(elapsed + i, elapsed * 0.7 + i, 0);
        _dummy.scale.setScalar(i % 3 === 0 ? 1.15 : 0.78);
        _dummy.updateMatrix();
        nodes.setMatrixAt(i, _dummy.matrix);
      }
      nodes.instanceMatrix.needsUpdate = true;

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
