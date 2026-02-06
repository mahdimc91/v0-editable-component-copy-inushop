"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeBackgroundProps {
  progress: number; // 0-1 progress value from parent
}

export const ThreeBackground: React.FC<ThreeBackgroundProps> = ({ progress }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  
  // Update ref when prop changes
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // Use fallback dimensions if container has no size yet
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    
    // Setup
    const scene = new THREE.Scene();
    // Dark blue fog to blend with the navy background
    scene.fog = new THREE.FogExp2(0x0A192F, 0.04);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    // Isometric-ish angle to see the roof and structure clearly
    camera.position.set(14, 10, 25);
    camera.lookAt(0, 1, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x0A192F, 1); // Navy background
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
    sunLight.position.set(10, 20, 5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    scene.add(sunLight);

    // Warm fill light for the wood
    const orangeFill = new THREE.PointLight(0xF97316, 1.5, 30);
    orangeFill.position.set(-5, 5, 10);
    scene.add(orangeFill);

    // Materials - matching the fresh timber look
    const woodMat = new THREE.MeshStandardMaterial({ 
      color: 0xEBC393, // Fresh light wood
      roughness: 0.7, 
      metalness: 0.1 
    });
    const woodDarkMat = new THREE.MeshStandardMaterial({ 
      color: 0xC69C6D, // Slightly darker/older wood for contrast
      roughness: 0.8, 
      metalness: 0.1 
    });
    const concreteMat = new THREE.MeshStandardMaterial({ 
      color: 0xA0A0A0, // Concrete grey
      roughness: 0.9,
      metalness: 0.1
    });

    interface ConstructionObject {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      initialRotQuat: THREE.Quaternion;
      finalRotQuat: THREE.Quaternion;
      randomOffset: THREE.Vector3;
    }
    
    const objects: ConstructionObject[] = [];

    // Helper to add parts
    const addPart = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx=0, ry=0, rz=0) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      
      const basePos = new THREE.Vector3(x, y, z);
      const finalRotQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz));
      const initialRotQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2
      ));
      
      // Start position (Scattered high up)
      const heightFactor = Math.max(y + 5, 0) * 2; 
      
      const randomOffset = new THREE.Vector3(
        (Math.random() - 0.5) * 10,
        15 + Math.random() * 10 + heightFactor, // Roof parts start way higher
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

    // --- HOUSE FRAME CONSTRUCTION (REVISED FOR ACCURACY) ---
    // Dimensions
    const widthX = 7;
    const depthZ = 8;
    const floorY = -2;
    const ceilingY = 1.5;
    const roofPeakY = 4.0;

    // Grid System
    const xGrid = [-widthX/2, -widthX/6, widthX/6, widthX/2]; // [-3.5, -1.16, 1.16, 3.5]
    const zGrid = [-depthZ/2, -depthZ/6, depthZ/6, depthZ/2]; // [-4, -1.33, 1.33, 4]

    // 1. Foundation & Vertical Posts
    const footingGeo = new THREE.BoxGeometry(0.6, 0.4, 0.6);
    const postGeo = new THREE.BoxGeometry(0.25, ceilingY - floorY, 0.25);

    xGrid.forEach(x => {
      zGrid.forEach(z => {
        addPart(footingGeo, concreteMat, x, floorY - 0.2, z);
        addPart(postGeo, woodMat, x, (ceilingY + floorY) / 2, z);
      });
    });

    // 2. Horizontal Beams (Floor & Ceiling Levels)
    const beamXGeo = new THREE.BoxGeometry(widthX + 0.25, 0.25, 0.25);
    const beamZGeo = new THREE.BoxGeometry(0.25, 0.25, depthZ + 0.25);

    // Floor Level
    zGrid.forEach(z => { addPart(beamXGeo, woodDarkMat, 0, floorY, z); });
    xGrid.forEach(x => { addPart(beamZGeo, woodDarkMat, x, floorY, 0); });

    // Ceiling Level (Top Plates)
    zGrid.forEach(z => { addPart(beamXGeo, woodMat, 0, ceilingY, z); });
    xGrid.forEach(x => { addPart(beamZGeo, woodMat, x, ceilingY, 0); });
    
    // 3. Intermediate "Nuki" Beams
    const midY = floorY + (ceilingY - floorY) * 0.5;
    zGrid.forEach(z => { addPart(beamXGeo, woodMat, 0, midY, z); });

    // 4. ROOF STRUCTURE (FIXED WITH GEOMETRIC ACCURACY)
    const roofOverhang = 0.5;

    // Define key points of the roof triangle
    const pRidge = new THREE.Vector2(0, roofPeakY);
    const pWallTop = new THREE.Vector2(-widthX / 2, ceilingY);

    // Calculate roof slope based on wall top and ridge
    const roofSlope = (pRidge.y - pWallTop.y) / (pRidge.x - pWallTop.x);

    // Calculate the end point of the rafter including overhang
    const pRafterEnd = new THREE.Vector2(
      pWallTop.x - roofOverhang,
      pRidge.y + ( (pWallTop.x - roofOverhang) * roofSlope)
    );

    // Calculate rafter properties
    const rafterLength = pRidge.distanceTo(pRafterEnd);
    const rafterAngle = Math.atan2(pRidge.y - pRafterEnd.y, pRidge.x - pRafterEnd.x);
    const rafterCenter = new THREE.Vector2().addVectors(pRidge, pRafterEnd).multiplyScalar(0.5);

    // Ridge Beam (Top center)
    const ridgeGeo = new THREE.BoxGeometry(0.3, 0.4, depthZ + 0.5);
    addPart(ridgeGeo, woodDarkMat, 0, roofPeakY, 0);

    // King Posts (Vertical supports for ridge beam)
    const kingPostHeight = roofPeakY - ceilingY;
    const kingPostGeo = new THREE.BoxGeometry(0.25, kingPostHeight, 0.25);
    zGrid.forEach(z => {
       addPart(kingPostGeo, woodMat, 0, ceilingY + kingPostHeight/2, z);
    });
    
    // Rafters (Diagonal beams)
    const rafterGeo = new THREE.BoxGeometry(rafterLength, 0.2, 0.2);
    const rafterSpacingZ = [-4, -2.8, -1.5, 0, 1.5, 2.8, 4];

    rafterSpacingZ.forEach(z => {
        // Left Rafter
        addPart(rafterGeo, woodDarkMat, rafterCenter.x, rafterCenter.y, z, 0, 0, rafterAngle);
        
        // Right Rafter (symmetrical)
        addPart(rafterGeo, woodDarkMat, -rafterCenter.x, rafterCenter.y, z, 0, 0, -rafterAngle);
    });


    // Animation Loop - Uses progress from props via ref
    let animationId: number;
    const startCamPos = new THREE.Vector3(10, 8, 18);
    const endCamPos = new THREE.Vector3(10, 6, 15);
    const startTime = Date.now();
    let transitionStartTime: number | null = null;
    let hasEnteredOrbit = false; // Track if we've entered orbit mode
    
    // Calculate the starting angle based on endCamPos position
    const startAngle = Math.atan2(endCamPos.z, endCamPos.x);

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      // Use progress from ref (updated by parent component)
      const currentProgress = progressRef.current;
      
      // Use a smoother easing function (easeInOutCubic)
      const ease = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const smoothProgress = ease(currentProgress);

      objects.forEach((obj) => {
        // Interpolate Position
        const currentOffset = obj.randomOffset.clone().multiplyScalar(1 - smoothProgress);
        obj.mesh.position.copy(obj.basePos).add(currentOffset);

        // Interpolate Rotation: Slerp from initial random to final rotation
        obj.mesh.quaternion.copy(obj.initialRotQuat).slerp(obj.finalRotQuat, smoothProgress);
      });

      // Camera Movement
      const time = (Date.now() - startTime) * 0.001; // Time in seconds
      
      if (smoothProgress < 0.99 && !hasEnteredOrbit) {
        // Initial animation: Move from start to end position
        camera.position.lerpVectors(startCamPos, endCamPos, smoothProgress);
      } else {
        // Mark that we've entered orbit - never go back
        hasEnteredOrbit = true;
        
        // Track when we first enter the orbit phase
        if (transitionStartTime === null) {
          transitionStartTime = Date.now();
        }
        
        const timeInOrbit = (Date.now() - transitionStartTime) * 0.001;
        const orbitDuration = 3; // 3 seconds to blend into orbit
        const blendFactor = Math.min(timeInOrbit / orbitDuration, 1);
        
        const radius = 15; // Distance from center
        const orbitSpeed = 0.08; // Speed of rotation (lower = slower)
        const heightSpeed = 0.15; // Speed of up/down movement
        
        // Circular orbit around the building - start from endCamPos angle
        const angle = startAngle + (timeInOrbit * orbitSpeed);
        const orbitX = Math.cos(angle) * radius;
        const orbitZ = Math.sin(angle) * radius;
        const orbitY = 6 + Math.sin(timeInOrbit * heightSpeed) * 1.5;
        
        // Blend from endCamPos to orbit position
        camera.position.x = endCamPos.x + (orbitX - endCamPos.x) * blendFactor;
        camera.position.z = endCamPos.z + (orbitZ - endCamPos.z) * blendFactor;
        camera.position.y = endCamPos.y + (orbitY - endCamPos.y) * blendFactor;
      }

      camera.lookAt(0, 1.5, 0); // Look at center of building

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (renderer.domElement && containerRef.current) {
         containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-none" />;
};
