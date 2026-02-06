"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ThreeSceneProps {
  progress: number; // 0-1 progress value from parent
}

export const ThreeScene: React.FC<ThreeSceneProps> = ({ progress }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Update ref when prop changes
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // Wait a frame to ensure the container is laid out
    const initTimeout = requestAnimationFrame(() => {
      try {
        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        console.log("[v0] ThreeScene init:", width, "x", height);

        // Setup
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0a192f, 0.04);

        const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
        camera.position.set(14, 10, 25);
        camera.lookAt(0, 1, 0);

        let renderer: THREE.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: false,
            powerPreference: "default",
          });
        } catch (e) {
          console.error("[v0] WebGL renderer creation failed:", e);
          setError("WebGL not available");
          return;
        }

        rendererRef.current = renderer;
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x0a192f, 1);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Style the canvas element directly
        renderer.domElement.style.display = "block";
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";

        container.appendChild(renderer.domElement);
        console.log("[v0] Canvas appended, size:", renderer.domElement.width, renderer.domElement.height);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
        sunLight.position.set(10, 20, 5);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 1024;
        sunLight.shadow.mapSize.height = 1024;
        scene.add(sunLight);

        const orangeFill = new THREE.PointLight(0xf97316, 1.5, 30);
        orangeFill.position.set(-5, 5, 10);
        scene.add(orangeFill);

        // Materials
        const woodMat = new THREE.MeshStandardMaterial({
          color: 0xebc393,
          roughness: 0.7,
          metalness: 0.1,
        });
        const woodDarkMat = new THREE.MeshStandardMaterial({
          color: 0xc69c6d,
          roughness: 0.8,
          metalness: 0.1,
        });
        const concreteMat = new THREE.MeshStandardMaterial({
          color: 0xa0a0a0,
          roughness: 0.9,
          metalness: 0.1,
        });

        interface ConstructionObject {
          mesh: THREE.Mesh;
          basePos: THREE.Vector3;
          initialRotQuat: THREE.Quaternion;
          finalRotQuat: THREE.Quaternion;
          randomOffset: THREE.Vector3;
        }

        const objects: ConstructionObject[] = [];

        const addPart = (
          geo: THREE.BufferGeometry,
          mat: THREE.Material,
          x: number,
          y: number,
          z: number,
          rx = 0,
          ry = 0,
          rz = 0
        ) => {
          const mesh = new THREE.Mesh(geo, mat);
          mesh.castShadow = true;
          mesh.receiveShadow = true;

          const basePos = new THREE.Vector3(x, y, z);
          const finalRotQuat = new THREE.Quaternion().setFromEuler(
            new THREE.Euler(rx, ry, rz)
          );
          const initialRotQuat = new THREE.Quaternion().setFromEuler(
            new THREE.Euler(
              Math.random() * Math.PI * 2,
              Math.random() * Math.PI * 2,
              Math.random() * Math.PI * 2
            )
          );

          const heightFactor = Math.max(y + 5, 0) * 2;
          const randomOffset = new THREE.Vector3(
            (Math.random() - 0.5) * 10,
            15 + Math.random() * 10 + heightFactor,
            (Math.random() - 0.5) * 10
          );

          mesh.position.copy(basePos).add(randomOffset);
          mesh.quaternion.copy(initialRotQuat);

          scene.add(mesh);
          objects.push({
            mesh,
            basePos,
            initialRotQuat,
            finalRotQuat,
            randomOffset,
          });
        };

        // House frame construction
        const widthX = 7;
        const depthZ = 8;
        const floorY = -2;
        const ceilingY = 1.5;
        const roofPeakY = 4.0;

        const xGrid = [-widthX / 2, -widthX / 6, widthX / 6, widthX / 2];
        const zGrid = [-depthZ / 2, -depthZ / 6, depthZ / 6, depthZ / 2];

        // Foundation & Vertical Posts
        const footingGeo = new THREE.BoxGeometry(0.6, 0.4, 0.6);
        const postGeo = new THREE.BoxGeometry(0.25, ceilingY - floorY, 0.25);

        xGrid.forEach((x) => {
          zGrid.forEach((z) => {
            addPart(footingGeo, concreteMat, x, floorY - 0.2, z);
            addPart(postGeo, woodMat, x, (ceilingY + floorY) / 2, z);
          });
        });

        // Horizontal Beams
        const beamXGeo = new THREE.BoxGeometry(widthX + 0.25, 0.25, 0.25);
        const beamZGeo = new THREE.BoxGeometry(0.25, 0.25, depthZ + 0.25);

        zGrid.forEach((z) => addPart(beamXGeo, woodDarkMat, 0, floorY, z));
        xGrid.forEach((x) => addPart(beamZGeo, woodDarkMat, x, floorY, 0));
        zGrid.forEach((z) => addPart(beamXGeo, woodMat, 0, ceilingY, z));
        xGrid.forEach((x) => addPart(beamZGeo, woodMat, x, ceilingY, 0));

        // Intermediate Beams
        const midY = floorY + (ceilingY - floorY) * 0.5;
        zGrid.forEach((z) => addPart(beamXGeo, woodMat, 0, midY, z));

        // Roof Structure
        const roofOverhang = 0.5;
        const pRidge = new THREE.Vector2(0, roofPeakY);
        const pWallTop = new THREE.Vector2(-widthX / 2, ceilingY);
        const roofSlope =
          (pRidge.y - pWallTop.y) / (pRidge.x - pWallTop.x);
        const pRafterEnd = new THREE.Vector2(
          pWallTop.x - roofOverhang,
          pRidge.y + (pWallTop.x - roofOverhang) * roofSlope
        );
        const rafterLength = pRidge.distanceTo(pRafterEnd);
        const rafterAngle = Math.atan2(
          pRidge.y - pRafterEnd.y,
          pRidge.x - pRafterEnd.x
        );
        const rafterCenter = new THREE.Vector2()
          .addVectors(pRidge, pRafterEnd)
          .multiplyScalar(0.5);

        const ridgeGeo = new THREE.BoxGeometry(0.3, 0.4, depthZ + 0.5);
        addPart(ridgeGeo, woodDarkMat, 0, roofPeakY, 0);

        const kingPostHeight = roofPeakY - ceilingY;
        const kingPostGeo = new THREE.BoxGeometry(
          0.25,
          kingPostHeight,
          0.25
        );
        zGrid.forEach((z) =>
          addPart(kingPostGeo, woodMat, 0, ceilingY + kingPostHeight / 2, z)
        );

        const rafterGeo = new THREE.BoxGeometry(rafterLength, 0.2, 0.2);
        const rafterSpacingZ = [-4, -2.8, -1.5, 0, 1.5, 2.8, 4];
        rafterSpacingZ.forEach((z) => {
          addPart(
            rafterGeo,
            woodDarkMat,
            rafterCenter.x,
            rafterCenter.y,
            z,
            0,
            0,
            rafterAngle
          );
          addPart(
            rafterGeo,
            woodDarkMat,
            -rafterCenter.x,
            rafterCenter.y,
            z,
            0,
            0,
            -rafterAngle
          );
        });

        console.log("[v0] Objects created:", objects.length);

        // Animation
        let animationId: number;
        const startCamPos = new THREE.Vector3(10, 8, 18);
        const endCamPos = new THREE.Vector3(10, 6, 15);
        const startTime = Date.now();
        let transitionStartTime: number | null = null;
        let hasEnteredOrbit = false;
        const startAngle = Math.atan2(endCamPos.z, endCamPos.x);

        const animate = () => {
          animationId = requestAnimationFrame(animate);

          const currentProgress = progressRef.current;
          const ease = (t: number) =>
            t < 0.5
              ? 4 * t * t * t
              : 1 - Math.pow(-2 * t + 2, 3) / 2;
          const smoothProgress = ease(currentProgress);

          objects.forEach((obj) => {
            const currentOffset = obj.randomOffset
              .clone()
              .multiplyScalar(1 - smoothProgress);
            obj.mesh.position.copy(obj.basePos).add(currentOffset);
            obj.mesh.quaternion
              .copy(obj.initialRotQuat)
              .slerp(obj.finalRotQuat, smoothProgress);
          });

          if (smoothProgress < 0.99 && !hasEnteredOrbit) {
            camera.position.lerpVectors(
              startCamPos,
              endCamPos,
              smoothProgress
            );
          } else {
            hasEnteredOrbit = true;
            if (transitionStartTime === null) {
              transitionStartTime = Date.now();
            }
            const timeInOrbit =
              (Date.now() - transitionStartTime) * 0.001;
            const orbitDuration = 3;
            const blendFactor = Math.min(timeInOrbit / orbitDuration, 1);
            const radius = 15;
            const orbitSpeed = 0.08;
            const heightSpeed = 0.15;
            const angle = startAngle + timeInOrbit * orbitSpeed;
            const orbitX = Math.cos(angle) * radius;
            const orbitZ = Math.sin(angle) * radius;
            const orbitY = 6 + Math.sin(timeInOrbit * heightSpeed) * 1.5;

            camera.position.x =
              endCamPos.x + (orbitX - endCamPos.x) * blendFactor;
            camera.position.z =
              endCamPos.z + (orbitZ - endCamPos.z) * blendFactor;
            camera.position.y =
              endCamPos.y + (orbitY - endCamPos.y) * blendFactor;
          }

          camera.lookAt(0, 1.5, 0);
          renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
          if (!container) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        window.addEventListener("resize", handleResize);

        // Store cleanup in a ref-accessible way
        const cleanup = () => {
          window.removeEventListener("resize", handleResize);
          cancelAnimationFrame(animationId);
          try {
            if (renderer.domElement && renderer.domElement.parentNode) {
              renderer.domElement.parentNode.removeChild(renderer.domElement);
            }
          } catch {
            // ignore cleanup errors
          }
          renderer.dispose();
          rendererRef.current = null;
        };

        // Store cleanup function
        (container as unknown as { _threeCleanup?: () => void })._threeCleanup = cleanup;
      } catch (e) {
        console.error("[v0] ThreeScene error:", e);
        setError(String(e));
      }
    });

    return () => {
      cancelAnimationFrame(initTimeout);
      const cleanup = (containerRef.current as unknown as { _threeCleanup?: () => void })?._threeCleanup;
      if (cleanup) cleanup();
    };
  }, []);

  if (error) {
    return (
      <div className="absolute inset-0 z-0 bg-[#0A192F] flex items-center justify-center">
        <p className="text-white/50 text-sm font-mono">3D scene unavailable</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0"
      style={{ width: "100%", height: "100%" }}
    />
  );
};
