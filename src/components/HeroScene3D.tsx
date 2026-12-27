import { useEffect, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroScene3DProps {
  scrollRef: RefObject<number>;
}

const _dummy = new THREE.Object3D();
const _baseC = new THREE.Color('#24040A');
const _hotC = new THREE.Color('#DC143C');
const _tmpC = new THREE.Color();

export function HeroScene3D({ scrollRef }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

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
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => e.preventDefault();
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      40,
    );
    camera.position.set(0, 0, 10.5);

    // Dramatic crimson studio lighting
    const hemi = new THREE.HemisphereLight(0xff8080, 0x0a0202, 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xff4d4d, 2.4);
    keyLight.position.set(4.5, 3.0, 6.0);
    scene.add(keyLight);

    const hotSpot = new THREE.PointLight(0xff3b30, 28, 18, 1.8);
    hotSpot.position.set(2.2, 0.6, 3.8);
    scene.add(hotSpot);

    const coolRim = new THREE.DirectionalLight(0xffd6d6, 0.9);
    coolRim.position.set(-5.0, 4.0, 2.5);
    scene.add(coolRim);

    // Architectural beveled glass-block tile wall (11 x 7 = 77 tiles)
    const cols = 11;
    const rows = 7;
    const total = cols * rows;
    const tileSize = 1.06;
    const gap = 0.08;

    const tileShape = new THREE.Shape();
    const s = tileSize / 2;
    const r = 0.06;
    tileShape.moveTo(-s + r, -s);
    tileShape.lineTo(s - r, -s);
    tileShape.quadraticCurveTo(s, -s, s, -s + r);
    tileShape.lineTo(s, s - r);
    tileShape.quadraticCurveTo(s, s, s - r, s);
    tileShape.lineTo(-s + r, s);
    tileShape.quadraticCurveTo(-s, s, -s, s - r);
    tileShape.lineTo(-s, -s + r);
    tileShape.quadraticCurveTo(-s, -s, -s + r, -s);

    const tileGeo = new THREE.ExtrudeGeometry(tileShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 3,
    });
    tileGeo.center();

    const tileMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.26,
      metalness: 0.35,
      clearcoat: 0.9,
      clearcoatRoughness: 0.18,
    });

    const tiles = new THREE.InstancedMesh(tileGeo, tileMat, total);
    tiles.frustumCulled = false;

    const gridMeta: Array<{ x: number; y: number; distFromHot: number }> = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = (col - (cols - 1) / 2) * (tileSize + gap);
        const y = (row - (rows - 1) / 2) * (tileSize + gap);
        const dist = Math.hypot(x - 1.9, y - 0.35);
        gridMeta.push({ x, y, distFromHot: dist });

        const intensity = Math.exp(-dist * 0.28);
        _tmpC.copy(_baseC).lerp(_hotC, Math.min(intensity * 0.95, 0.95));
        tiles.setColorAt(row * cols + col, _tmpC);
      }
    }
    if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;

    const wallGroup = new THREE.Group();
    wallGroup.add(tiles);
    wallGroup.rotation.y = -0.14;
    wallGroup.position.set(1.2, 0.1, 0);
    scene.add(wallGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerY = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let frameId = 0;
    let disposed = false;
    let isVisible = true;
    const clock = new THREE.Clock();

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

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
      { rootMargin: '100px 0px' },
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
      const scroll = scrollRef.current ?? 0;

      smoothX = THREE.MathUtils.damp(smoothX, pointerX * motion, 3.8, delta);
      smoothY = THREE.MathUtils.damp(smoothY, pointerY * motion, 3.8, delta);

      // Move crimson spotlight gently with pointer for dramatic living reflections
      hotSpot.position.x = 1.9 + smoothX * 2.8;
      hotSpot.position.y = 0.4 + smoothY * 1.9;

      wallGroup.rotation.y = -0.14 + smoothX * 0.14;
      wallGroup.rotation.x = -smoothY * 0.07 + scroll * 0.12;
      wallGroup.position.y = 0.1 - scroll * 0.9;

      for (let i = 0; i < total; i++) {
        const { x, y, distFromHot } = gridMeta[i];
        const px = smoothX * 3.8 + 1.2;
        const py = smoothY * 2.2;
        const cursorDist = Math.hypot(x - px, y - py);
        const push = Math.exp(-cursorDist * 0.42) * 0.55 * motion;
        const wave =
          Math.sin(distFromHot * 0.85 - elapsed * 1.25 * motion) * 0.18 * motion;

        _dummy.position.set(x, y, wave + push);
        _dummy.rotation.set(
          Math.sin(elapsed * 0.5 + i * 0.2) * 0.025 * motion,
          Math.cos(elapsed * 0.45 + i * 0.18) * 0.03 * motion,
          0,
        );
        _dummy.scale.setScalar(1);
        _dummy.updateMatrix();
        tiles.setMatrixAt(i, _dummy.matrix);
      }
      tiles.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      scheduleNext();
    };

    scheduleNext();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      tileGeo.dispose();
      tileMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollRef]);

  return <div ref={mountRef} aria-hidden="true" className="h-full w-full" />;
}
