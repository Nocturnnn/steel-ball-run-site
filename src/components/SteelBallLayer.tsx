import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  Sparkles,
  useGLTF,
} from "@react-three/drei";
import { useMotionValueEvent, useScroll } from "framer-motion";
import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
} from "react";
import {
  ACESFilmicToneMapping,
  Box3,
  Color,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PointLight,
  SRGBColorSpace,
  Vector3,
} from "three";
import ballModelUrl from "../assets/models/ball.glb?url";
import { scenes } from "../data/scenes";

type SteelBallLayerProps = {
  scrollTargetRef: RefObject<HTMLElement | null>;
};

type BallPose = {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  drift: [number, number, number];
};

const ballPoses: BallPose[] = [
  {
    position: [-2.45, 1.15, 0.1],
    rotation: [0.45, -0.8, 0.28],
    scale: 1.18,
    drift: [0.16, 0.18, 0.28],
  },
  {
    position: [-1.95, 0.15, 0.55],
    rotation: [0.95, 0.58, -0.22],
    scale: 1.12,
    drift: [0.2, 0.14, 0.34],
  },
  {
    position: [-2.6, -0.65, 0.4],
    rotation: [1.35, 1.4, 0.3],
    scale: 1.28,
    drift: [0.24, 0.16, 0.32],
  },
  {
    position: [-1.1, 1.85, -0.2],
    rotation: [1.9, 2.3, 0.92],
    scale: 1.06,
    drift: [0.14, 0.24, 0.22],
  },
];

const steelBallScaleFactor = 1 / 3;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === "undefined") {
      return true;
    }

    return window.matchMedia("(min-width: 761px)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 761px)");
    const updateMatch = () => {
      setIsDesktop(mediaQuery.matches);
    };

    updateMatch();
    mediaQuery.addEventListener("change", updateMatch);

    return () => {
      mediaQuery.removeEventListener("change", updateMatch);
    };
  }, []);

  return isDesktop;
}

function buildSteelMaterial(source: MeshStandardMaterial | null) {
  const material = new MeshPhysicalMaterial({
    color: source?.color?.clone() ?? new Color("#d6d9dd"),
    map: source?.map ?? null,
    normalMap: source?.normalMap ?? null,
    roughnessMap: source?.roughnessMap ?? null,
    metalnessMap: source?.metalnessMap ?? null,
    aoMap: source?.aoMap ?? null,
    bumpMap: source?.bumpMap ?? null,
    emissiveMap: source?.emissiveMap ?? null,
    alphaMap: source?.alphaMap ?? null,
    transparent: source?.transparent ?? false,
    opacity: source?.opacity ?? 1,
    side: source?.side,
    alphaTest: source?.alphaTest,
    emissiveIntensity: source?.emissiveIntensity ?? 0.25,
    metalness: 1,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    reflectivity: 1,
    iridescence: 0.62,
    iridescenceIOR: 1.3,
    iridescenceThicknessRange: [140, 360],
    sheen: 0.2,
    sheenColor: new Color("#f7f5ff"),
    sheenRoughness: 0.45,
    envMapIntensity: 2.6,
  });

  material.needsUpdate = true;

  return material;
}

function SteelBallModel({
  progressRef,
}: {
  progressRef: MutableRefObject<number>;
}) {
  const modelRef = useRef<Group>(null);
  const lightRigRef = useRef<Group>(null);
  const orbitRingRef = useRef<Group>(null);
  const prismRingRef = useRef<Group>(null);
  const orbitRingMaterialRef = useRef<MeshBasicMaterial>(null);
  const prismRingMaterialRef = useRef<MeshBasicMaterial>(null);
  const haloMaterialRef = useRef<MeshBasicMaterial>(null);
  const goldLightRef = useRef<PointLight>(null);
  const accentLightRef = useRef<PointLight>(null);
  const prismLightRef = useRef<PointLight>(null);
  const { scene } = useGLTF(ballModelUrl);

  const paletteStops = useMemo(
    () =>
      scenes.map((entry) => ({
        accent: new Color(entry.accent),
        strong: new Color(entry.accentStrong),
        glow: new Color(entry.glow),
      })),
    [],
  );

  const mixedAccent = useMemo(() => new Color(), []);
  const mixedStrong = useMemo(() => new Color(), []);
  const mixedGlow = useMemo(() => new Color(), []);
  const baseMetal = useMemo(() => new Color("#d6dde3"), []);

  const { model, materials } = useMemo(() => {
    const clonedScene = scene.clone(true);
    const surfaceMaterials: MeshPhysicalMaterial[] = [];
    const box = new Box3().setFromObject(clonedScene);
    const center = box.getCenter(new Vector3());
    const size = box.getSize(new Vector3());
    const maxDimension = Math.max(size.x, size.y, size.z) || 1;
    const normalizedScale = 2.45 / maxDimension;

    clonedScene.position.sub(center);
    clonedScene.scale.setScalar(normalizedScale);
    clonedScene.position.y -= size.y * normalizedScale * 0.08;

    clonedScene.traverse((child: Object3D) => {
      if (!(child instanceof Mesh)) {
        return;
      }

      child.castShadow = true;
      child.receiveShadow = true;

      const sourceMaterial = Array.isArray(child.material)
        ? child.material[0]
        : child.material;

      const standardSource =
        sourceMaterial instanceof MeshStandardMaterial ? sourceMaterial : null;
      const material = buildSteelMaterial(standardSource);

      child.material = material;
      surfaceMaterials.push(material);
    });

    return { model: clonedScene, materials: surfaceMaterials };
  }, [scene]);

  useEffect(() => {
    return () => {
      materials.forEach((material) => {
        material.dispose();
      });
    };
  }, [materials]);

  useFrame((state, delta) => {
    const scrollProgress = MathUtils.clamp(progressRef.current, 0, 1);
    const maxIndex = ballPoses.length - 1;
    const progressByScene = scrollProgress * maxIndex;
    const currentIndex = Math.min(Math.floor(progressByScene), maxIndex);
    const nextIndex = Math.min(currentIndex + 1, maxIndex);
    const mixAmount = progressByScene - currentIndex;
    const currentPose = ballPoses[currentIndex];
    const nextPose = ballPoses[nextIndex];
    const currentPalette = paletteStops[currentIndex];
    const nextPalette = paletteStops[nextIndex];
    const elapsed = state.clock.getElapsedTime();
    const scrollOrbit = scrollProgress * Math.PI * 6;
    const pulse = (Math.sin(elapsed * 2.5 + scrollOrbit) + 1) * 0.5;
    const sway = Math.sin(elapsed * 1.4 + scrollOrbit * 0.8);
    const bob = Math.cos(elapsed * 1.1 + scrollOrbit * 1.25);

    mixedAccent.copy(currentPalette.accent).lerp(nextPalette.accent, mixAmount);
    mixedStrong.copy(currentPalette.strong).lerp(nextPalette.strong, mixAmount);
    mixedGlow.copy(currentPalette.glow).lerp(nextPalette.glow, mixAmount);

    const targetX =
      MathUtils.lerp(currentPose.position[0], nextPose.position[0], mixAmount) +
      sway * MathUtils.lerp(currentPose.drift[0], nextPose.drift[0], mixAmount);
    const targetY =
      MathUtils.lerp(currentPose.position[1], nextPose.position[1], mixAmount) +
      bob * MathUtils.lerp(currentPose.drift[1], nextPose.drift[1], mixAmount);
    const targetZ =
      MathUtils.lerp(currentPose.position[2], nextPose.position[2], mixAmount) +
      Math.sin(elapsed * 0.9 + scrollOrbit) *
        MathUtils.lerp(currentPose.drift[2], nextPose.drift[2], mixAmount);
    const targetScale =
      MathUtils.lerp(currentPose.scale, nextPose.scale, mixAmount) *
      (1 + pulse * 0.04) *
      steelBallScaleFactor;
    const targetRotationX =
      MathUtils.lerp(currentPose.rotation[0], nextPose.rotation[0], mixAmount) +
      elapsed * 0.65;
    const targetRotationY =
      MathUtils.lerp(currentPose.rotation[1], nextPose.rotation[1], mixAmount) +
      elapsed * 1.45 +
      scrollOrbit * 0.6;
    const targetRotationZ =
      MathUtils.lerp(currentPose.rotation[2], nextPose.rotation[2], mixAmount) +
      Math.sin(elapsed * 1.3 + scrollOrbit) * 0.24;

    if (modelRef.current) {
      modelRef.current.position.x = MathUtils.damp(
        modelRef.current.position.x,
        targetX,
        4.8,
        delta,
      );
      modelRef.current.position.y = MathUtils.damp(
        modelRef.current.position.y,
        targetY,
        4.8,
        delta,
      );
      modelRef.current.position.z = MathUtils.damp(
        modelRef.current.position.z,
        targetZ,
        4.8,
        delta,
      );

      const currentScale = modelRef.current.scale.x || 1;
      const dampedScale = MathUtils.damp(
        currentScale,
        targetScale,
        4.2,
        delta,
      );
      modelRef.current.scale.setScalar(dampedScale);

      modelRef.current.rotation.x = MathUtils.damp(
        modelRef.current.rotation.x,
        targetRotationX,
        3.8,
        delta,
      );
      modelRef.current.rotation.y = MathUtils.damp(
        modelRef.current.rotation.y,
        targetRotationY,
        3.8,
        delta,
      );
      modelRef.current.rotation.z = MathUtils.damp(
        modelRef.current.rotation.z,
        targetRotationZ,
        3.8,
        delta,
      );
    }

    if (lightRigRef.current) {
      lightRigRef.current.position.x = MathUtils.damp(
        lightRigRef.current.position.x,
        targetX * 0.7,
        5,
        delta,
      );
      lightRigRef.current.position.y = MathUtils.damp(
        lightRigRef.current.position.y,
        targetY * 0.7,
        5,
        delta,
      );
      lightRigRef.current.position.z = MathUtils.damp(
        lightRigRef.current.position.z,
        targetZ * 0.45,
        5,
        delta,
      );
    }

    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.x += delta * 0.5;
      orbitRingRef.current.rotation.y += delta * 0.85;
    }

    if (prismRingRef.current) {
      prismRingRef.current.rotation.y -= delta * 0.58;
      prismRingRef.current.rotation.z += delta * 0.38;
    }

    if (goldLightRef.current) {
      goldLightRef.current.color.copy(mixedStrong);
      goldLightRef.current.intensity = 18 + pulse * 7;
    }

    if (accentLightRef.current) {
      accentLightRef.current.color.copy(mixedAccent);
      accentLightRef.current.intensity = 14 + pulse * 6;
    }

    if (prismLightRef.current) {
      prismLightRef.current.color.copy(mixedGlow);
      prismLightRef.current.intensity = 11 + pulse * 5;
    }

    if (orbitRingMaterialRef.current) {
      orbitRingMaterialRef.current.color.copy(mixedStrong);
      orbitRingMaterialRef.current.opacity = 0.16 + pulse * 0.05;
    }

    if (prismRingMaterialRef.current) {
      prismRingMaterialRef.current.color.copy(mixedAccent).lerp(mixedGlow, 0.5);
      prismRingMaterialRef.current.opacity = 0.13 + pulse * 0.04;
    }

    if (haloMaterialRef.current) {
      haloMaterialRef.current.color.copy(mixedGlow).lerp(mixedStrong, 0.36);
      haloMaterialRef.current.opacity = 0.1 + pulse * 0.03;
    }

    materials.forEach((material) => {
      material.color.copy(baseMetal).lerp(mixedStrong, 0.09);
      material.emissive.copy(mixedGlow).multiplyScalar(0.06 + pulse * 0.05);
      material.envMapIntensity = 2.35 + pulse * 0.45;
      material.iridescence = 0.56 + pulse * 0.12;
      material.needsUpdate = true;
    });
  });

  return (
    <>
      <ambientLight intensity={0.5} color="#ffffff" />
      <directionalLight
        position={[5.5, 4.5, 7]}
        intensity={2.4}
        color="#fff8de"
      />

      <group ref={lightRigRef}>
        <pointLight
          ref={goldLightRef}
          position={[2.2, 1.5, 2.8]}
          intensity={18}
          distance={12}
          decay={2}
          color="#f6d384"
        />
        <pointLight
          ref={accentLightRef}
          position={[-2.4, -0.6, 2.1]}
          intensity={14}
          distance={10}
          decay={2}
          color="#d2a34a"
        />
        <pointLight
          ref={prismLightRef}
          position={[0.2, 2.8, -2.6]}
          intensity={11}
          distance={11}
          decay={2}
          color="#7ec7ff"
        />
      </group>

      <group ref={modelRef}>
        <mesh position={[0, 0, -1.85]}>
          <circleGeometry args={[2.7, 48]} />
          <meshBasicMaterial
            ref={haloMaterialRef}
            color="#f6c164"
            transparent
            opacity={0.12}
            toneMapped={false}
          />
        </mesh>

        <group ref={orbitRingRef}>
          <mesh rotation={[Math.PI * 0.18, 0, Math.PI * 0.1]}>
            <torusGeometry args={[1.8, 0.038, 20, 180]} />
            <meshBasicMaterial
              ref={orbitRingMaterialRef}
              color="#f7ce73"
              transparent
              opacity={0.18}
              toneMapped={false}
            />
          </mesh>
        </group>

        <group ref={prismRingRef} rotation={[Math.PI * 0.28, 0, Math.PI * 0.18]}>
          <mesh>
            <torusGeometry args={[2.15, 0.024, 18, 180]} />
            <meshBasicMaterial
              ref={prismRingMaterialRef}
              color="#83cfff"
              transparent
              opacity={0.14}
              toneMapped={false}
            />
          </mesh>
        </group>

        <primitive object={model} />
      </group>

      <Sparkles
        count={28}
        size={2.1}
        scale={[10, 6, 4]}
        speed={0.24}
        opacity={0.45}
        color="#ffe2a9"
      />
      <Sparkles
        count={14}
        size={2.8}
        scale={[9, 5, 3]}
        speed={0.18}
        opacity={0.24}
        color="#8fd3ff"
      />

      <Environment resolution={256}>
        <Lightformer
          intensity={3.6}
          color="#fff6dd"
          position={[3.2, 2.1, 4.6]}
          rotation={[0, Math.PI / 6, 0]}
          scale={[4.6, 1.3, 1]}
        />
        <Lightformer
          intensity={2.2}
          color="#f6c164"
          position={[-3.4, -1.3, 3.8]}
          rotation={[0, -Math.PI / 5, 0]}
          scale={[4.4, 1.1, 1]}
        />
        <Lightformer
          intensity={1.8}
          color="#7fc3ff"
          position={[0.4, 3.4, -2.2]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[3.2, 3.8, 1]}
        />
        <Lightformer
          intensity={1.5}
          color="#7ce0b9"
          position={[-3.2, 1.2, -1.6]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[2.6, 2.1, 1]}
        />
      </Environment>
    </>
  );
}

export function SteelBallLayer({ scrollTargetRef }: SteelBallLayerProps) {
  const isDesktop = useIsDesktop();
  const progressRef = useRef(0);
  const { scrollYProgress } = useScroll({
    target: scrollTargetRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    progressRef.current = latest;
  });

  if (!isDesktop) {
    return null;
  }

  return (
    <div className="steel-ball-overlay" aria-hidden="true">
      <div className="steel-ball-overlay__aura" />
      <div className="steel-ball-overlay__prism" />

      <Canvas
        className="steel-ball-overlay__canvas"
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 9], fov: 27 }}
        gl={{
          alpha: true,
          antialias: true,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = SRGBColorSpace;
          gl.toneMapping = ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.18;
        }}
      >
        <Suspense fallback={null}>
          <SteelBallModel progressRef={progressRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(ballModelUrl);
