"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  RotateCw,
  Grid3X3,
  Box,
  RefreshCw,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface ModelViewer3DProps {
  modelUrl: string;
  modelName: string;
  accentColor?: string;
}

/**
 * Exact Blender linear-RGB PBR fallbacks for procedural shader-node materials
 * whose baseColorFactor is omitted by Blender's glTF exporter (defaulting to white).
 */
const PROCEDURAL_MATERIAL_FIXES: Record<
  string,
  { color: [number, number, number]; metalness?: number; roughness?: number }
> = {
  // Weapon, Axe & Pickaxe Pack procedural materials
  Mat_Wood_Raw: { color: [0.27, 0.165, 0.092], metalness: 0.0, roughness: 0.84 },
  Mat_Bark_Timber: { color: [0.16, 0.108, 0.071], metalness: 0.0, roughness: 0.88 },
  Mat_Dark_Oak: { color: [0.125, 0.072, 0.037], metalness: 0.0, roughness: 0.78 },
  Mat_Grey_Flint: { color: [0.22, 0.24, 0.27], metalness: 0.05, roughness: 0.52 },
  Mat_Cast_Bronze: { color: [0.58, 0.28, 0.105], metalness: 0.88, roughness: 0.40 },
  Mat_Forged_Iron: { color: [0.24, 0.255, 0.28], metalness: 0.90, roughness: 0.42 },
  Mat_Iridescent_Crystal: {
    color: [0.95, 0.80, 0.46],
    metalness: 0.42,
    roughness: 0.12,
  },
  // Ore Vein Pack procedural materials
  Mat_Stone_Quarry: { color: [0.38, 0.35, 0.31], metalness: 0.0, roughness: 0.84 },
  Mat_Stone_Quartz_Accent: { color: [0.78, 0.76, 0.71], metalness: 0.0, roughness: 0.38 },
  Mat_Coal_Shale_Host: { color: [0.28, 0.24, 0.20], metalness: 0.0, roughness: 0.88 },
  Mat_Anthracite_Coal: { color: [0.025, 0.028, 0.036], metalness: 0.18, roughness: 0.28 },
  Mat_Bronze_Host_Rock: { color: [0.19, 0.15, 0.12], metalness: 0.0, roughness: 0.86 },
  Mat_Cast_Bronze_Ore: { color: [0.72, 0.35, 0.11], metalness: 0.90, roughness: 0.30 },
  Mat_Bronze_Verdigris: { color: [0.14, 0.50, 0.42], metalness: 0.0, roughness: 0.68 },
  Mat_Iron_Granite_Host: { color: [0.13, 0.135, 0.155], metalness: 0.0, roughness: 0.86 },
  Mat_Forged_Iron_Ore: { color: [0.46, 0.49, 0.54], metalness: 0.94, roughness: 0.28 },
  Mat_Iron_Oxide_Crust: { color: [0.42, 0.155, 0.068], metalness: 0.22, roughness: 0.74 },
  Mat_Dark_Slate_Basalt: { color: [0.058, 0.072, 0.098], metalness: 0.22, roughness: 0.58 },
  Mat_Mythril_Frost_Rock: { color: [0.10, 0.145, 0.21], metalness: 0.22, roughness: 0.68 },
};

export default function ModelViewer3D({
  modelUrl,
  modelName,
  accentColor = "#38BDF8",
}: ModelViewer3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const currentModelRef = useRef<THREE.Object3D | null>(null);
  const gridRef = useRef<THREE.GridHelper | null>(null);
  const defaultCameraPosRef = useRef<THREE.Vector3>(new THREE.Vector3(2.4, 1.3, 3.2));
  const autoRotateRef = useRef(autoRotate);
  const wireframeRef = useRef(wireframe);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    wireframeRef.current = wireframe;
    if (currentModelRef.current) {
      currentModelRef.current.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const mats = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          mats.forEach((mat) => {
            if ("wireframe" in mat) {
              (mat as THREE.MeshStandardMaterial).wireframe = wireframe;
            }
          });
        }
      });
    }
  }, [wireframe]);

  useEffect(() => {
    if (gridRef.current) {
      gridRef.current.visible = showGrid;
    }
  }, [showGrid]);

  // Initialize Three.js WebGL Scene once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 100);
    camera.position.copy(defaultCameraPosRef.current);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.45;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.45);
    keyLight.position.set(4.5, 6.5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xcbd5e1, 0.45);
    fillLight.position.set(-4.5, 1.5, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.65);
    rimLight.position.set(-1, 3.5, -5);
    scene.add(rimLight);

    const grid = new THREE.GridHelper(6, 16, 0x38bdf8, 0x222222);
    grid.position.y = -1.1;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.25;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.25;
    }
    grid.visible = showGrid;
    scene.add(grid);
    gridRef.current = grid;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.minDistance = 0.8;
    controls.maxDistance = 9;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.6;
    controls.target.set(0, 0, 0);
    controls.update();
    controlsRef.current = controls;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      gridRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load GLB model whenever modelUrl changes
  useEffect(() => {
    const scene = sceneRef.current;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!scene || !camera || !controls) return;

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    const disposeObject = (obj: THREE.Object3D) => {
      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.geometry?.dispose();
          const mats = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          mats.forEach((m) => m?.dispose());
        }
      });
    };

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (cancelled) {
          disposeObject(gltf.scene);
          return;
        }

        if (currentModelRef.current) {
          scene.remove(currentModelRef.current);
          disposeObject(currentModelRef.current);
          currentModelRef.current = null;
        }

        const root = gltf.scene;

        const initialBox = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        initialBox.getSize(size);
        initialBox.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetSize = 1.95;
        const scale = targetSize / maxDim;

        const pivot = new THREE.Group();
        root.position.sub(center);
        root.scale.setScalar(scale);
        pivot.add(root);

        pivot.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            mats.forEach((mat) => {
              if (!mat) return;
              const stdMat = mat as THREE.MeshStandardMaterial;

              const fix = PROCEDURAL_MATERIAL_FIXES[stdMat.name];
              if (fix && stdMat.color) {
                stdMat.color.setRGB(fix.color[0], fix.color[1], fix.color[2]);
                if (fix.metalness !== undefined) {
                  stdMat.metalness = fix.metalness;
                }
                if (fix.roughness !== undefined) {
                  stdMat.roughness = fix.roughness;
                }
              }

              if (
                typeof stdMat.emissiveIntensity === "number" &&
                stdMat.emissiveIntensity > 1.8
              ) {
                stdMat.emissiveIntensity = 1.8;
              }

              if ("wireframe" in stdMat) {
                stdMat.wireframe = wireframeRef.current;
              }
              stdMat.needsUpdate = true;
            });
          }
        });

        const normalizedBox = new THREE.Box3().setFromObject(pivot);
        const normSize = new THREE.Vector3();
        normalizedBox.getSize(normSize);

        if (gridRef.current) {
          gridRef.current.position.y = normalizedBox.min.y - 0.14;
        }

        scene.add(pivot);
        currentModelRef.current = pivot;

        const vFovRad = (camera.fov * Math.PI) / 180;
        const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * camera.aspect);
        const fitHeightDist = normSize.y / 2 / Math.tan(vFovRad / 2);
        const fitWidthDist =
          Math.max(normSize.x, normSize.z) / 2 / Math.tan(hFovRad / 2);
        const dist = Math.max(fitHeightDist, fitWidthDist, 1.8) * 1.48;

        const nextCamPos = new THREE.Vector3(
          dist * 0.55,
          dist * 0.25,
          dist * 0.85
        );
        defaultCameraPosRef.current.copy(nextCamPos);
        camera.position.copy(nextCamPos);
        controls.target.set(0, 0, 0);
        controls.update();

        setIsLoading(false);
      },
      undefined,
      () => {
        if (!cancelled) {
          setError("Could not load 3D model file.");
          setIsLoading(false);
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [modelUrl]);

  const handleResetView = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.copy(defaultCameraPosRef.current);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[420px] bg-[#070709] overflow-hidden select-none">
      {/* Subtle radial spotlight backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${accentColor}16 0%, rgba(8,8,8,0.92) 70%)`,
        }}
      />

      {/* WebGL Canvas Mount */}
      <div
        ref={containerRef}
        className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D viewport displaying ${modelName}`}
      />

      {/* Top-Left Active Model HUD */}
      <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-2 px-2.5 py-1.5 bg-[#080808]/85 backdrop-blur-sm border border-white/10 text-[10px] font-mono">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: accentColor }}
        />
        <span className="text-white uppercase tracking-wider">{modelName}</span>
      </div>

      {/* Top-Right Viewport Controls */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          title={autoRotate ? "Pause Turntable" : "Auto-Rotate Turntable"}
          className={`p-2 border text-xs font-mono transition-colors ${
            autoRotate
              ? "bg-sky-400/15 border-sky-400/50 text-sky-300"
              : "bg-[#080808]/85 border-white/15 text-neutral-400 hover:text-white"
          }`}
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setWireframe((v) => !v)}
          title={wireframe ? "Solid Shading" : "Wireframe Shading"}
          className={`p-2 border text-xs font-mono transition-colors ${
            wireframe
              ? "bg-sky-400/15 border-sky-400/50 text-sky-300"
              : "bg-[#080808]/85 border-white/15 text-neutral-400 hover:text-white"
          }`}
        >
          <Box className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setShowGrid((v) => !v)}
          title={showGrid ? "Hide Floor Grid" : "Show Floor Grid"}
          className={`p-2 border text-xs font-mono transition-colors ${
            showGrid
              ? "bg-sky-400/15 border-sky-400/50 text-sky-300"
              : "bg-[#080808]/85 border-white/15 text-neutral-400 hover:text-white"
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={handleResetView}
          title="Reset Camera View"
          className="p-2 bg-[#080808]/85 border border-white/15 text-neutral-400 hover:text-white transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bottom Interactive Controls Hint */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-neutral-400">
        <span className="px-2.5 py-1 bg-[#080808]/80 border border-white/10">
          DRAG: ORBIT · SCROLL: ZOOM · RIGHT-DRAG: PAN
        </span>
        <span className="hidden sm:inline px-2.5 py-1 bg-[#080808]/80 border border-white/10 text-neutral-500">
          {wireframe ? "SHADING: WIREFRAME" : "SHADING: STUDIO PBR"}
        </span>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#080808]/75 backdrop-blur-[2px] gap-2.5">
          <Loader2 className="w-6 h-6 text-sky-400 animate-spin" />
          <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-300">
            Loading 3D Mesh...
          </span>
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#080808]/90 gap-2 p-6 text-center">
          <AlertCircle className="w-6 h-6 text-red-400" />
          <span className="text-xs font-mono text-red-300">{error}</span>
        </div>
      )}
    </div>
  );
}
