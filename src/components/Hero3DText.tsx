"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface Hero3DTextProps {
  accentHex: string;
}

interface LetterNode {
  mesh: THREE.Mesh;
  baseX: number;
  baseY: number;
  baseZ: number;
  phase: number;
  hoverAmount: number;
  clickVelocity: number;
  clickOffset: number;
  sideMat: THREE.MeshPhysicalMaterial;
  frontMat: THREE.MeshPhysicalMaterial;
}

export default function Hero3DText({ accentHex }: Hero3DTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef(accentHex);

  useEffect(() => {
    accentRef.current = accentHex;
  }, [accentHex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let animId = 0;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Soft studio HDRI environment for glossy capsule reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // 3-point sculptural lighting
    const hemiLight = new THREE.HemisphereLight(0xf6f9ff, 0x162438, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 9);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(new THREE.Color(accentRef.current), 1.4);
    rimLight.position.set(-6, -3, -5);
    scene.add(rimLight);

    const pointerLight = new THREE.PointLight(new THREE.Color(accentRef.current), 3.2, 22);
    pointerLight.position.set(0, 1, 6);
    scene.add(pointerLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const letters: LetterNode[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    let totalSpanWidth = 10;

    const updateCameraFit = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
      const distForWidth = (totalSpanWidth * 0.62) / Math.tan(hFovRad / 2);
      const distForHeight = 3.2 / Math.tan(vFovRad / 2);
      camera.position.z = Math.max(distForWidth, distForHeight, 8.8);
    };

    const buildLine = (
      font: ReturnType<FontLoader["parse"]>,
      text: string,
      size: number,
      depth: number,
      yOffset: number,
      phaseStart: number
    ) => {
      const chars = Array.from(text);
      const tempMeshes: {
        mesh: THREE.Mesh;
        width: number;
        sideMat: THREE.MeshPhysicalMaterial;
        frontMat: THREE.MeshPhysicalMaterial;
      }[] = [];

      const letterGap = size * 0.085;
      const spaceGap = size * 0.36;
      let cursor = 0;
      const positions: number[] = [];

      chars.forEach((ch) => {
        if (ch === " ") {
          cursor += spaceGap;
          return;
        }
        const geo = new TextGeometry(ch, {
          font,
          size,
          depth,
          curveSegments: 14,
          bevelEnabled: true,
          bevelThickness: size * 0.055,
          bevelSize: size * 0.032,
          bevelSegments: 5,
        });
        geo.computeBoundingBox();
        const bb = geo.boundingBox!;
        const glyphW = bb.max.x - bb.min.x;
        const glyphH = bb.max.y - bb.min.y;
        // Center glyph around its own local origin so hover/click rotation feels natural
        geo.translate(-(bb.min.x + glyphW / 2), -(bb.min.y + glyphH / 2), -depth / 2);
        geometries.push(geo);

        const frontMat = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#f7f5f0"),
          metalness: 0.14,
          roughness: 0.18,
          clearcoat: 1.0,
          clearcoatRoughness: 0.12,
          reflectivity: 0.9,
        });

        const sideColor = new THREE.Color(accentRef.current).lerp(
          new THREE.Color("#182736"),
          0.35
        );
        const sideMat = new THREE.MeshPhysicalMaterial({
          color: sideColor,
          metalness: 0.38,
          roughness: 0.24,
          clearcoat: 0.85,
          clearcoatRoughness: 0.18,
        });
        materials.push(frontMat, sideMat);

        const mesh = new THREE.Mesh(geo, [frontMat, sideMat]);
        positions.push(cursor + glyphW / 2);
        cursor += glyphW + letterGap;
        tempMeshes.push({ mesh, width: glyphW, sideMat, frontMat });
      });

      const lineWidth = Math.max(cursor - letterGap, 0);
      const half = lineWidth / 2;

      tempMeshes.forEach((item, idx) => {
        const bx = positions[idx] - half;
        item.mesh.position.set(bx, yOffset, 0);
        rootGroup.add(item.mesh);
        letters.push({
          mesh: item.mesh,
          baseX: bx,
          baseY: yOffset,
          baseZ: 0,
          phase: phaseStart + idx * 0.42,
          hoverAmount: 0,
          clickVelocity: 0,
          clickOffset: 0,
          sideMat: item.sideMat,
          frontMat: item.frontMat,
        });
      });

      return lineWidth;
    };

    const loader = new FontLoader();
    loader.load("/fonts/retro-capsule.json", (font) => {
      if (disposed) return;
      const topW = buildLine(font, "Hii", 1.15, 0.34, 0.95, 0);
      const botW = buildLine(font, "Its Aman Here", 1.08, 0.34, -0.58, 1.4);
      totalSpanWidth = Math.max(topW, botW, 9.5);
      updateCameraFit(
        container.clientWidth || window.innerWidth,
        container.clientHeight || window.innerHeight
      );
    });

    // Pointer interaction state
    const pointerNdc = new THREE.Vector2(99, 99);
    const targetRot = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    let hoveredMesh: THREE.Object3D | null = null;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerNdc.set(nx, ny);
      targetRot.y = THREE.MathUtils.clamp(nx * 0.28, -0.34, 0.34);
      targetRot.x = THREE.MathUtils.clamp(-ny * 0.2, -0.24, 0.24);
    };

    const onPointerLeave = () => {
      pointerNdc.set(99, 99);
      targetRot.x = 0;
      targetRot.y = 0;
    };

    const onPointerDown = () => {
      if (letters.length === 0) return;
      // Trigger a tactile wave impulse across all letters
      letters.forEach((l, i) => {
        setTimeout(() => {
          l.clickVelocity += 0.22;
        }, i * 28);
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointerdown", onPointerDown);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      updateCameraFit(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    const targetAccent = new THREE.Color(accentRef.current);
    const baseFront = new THREE.Color("#f7f5f0");
    const hoverFront = new THREE.Color("#ffffff");
    const darkMix = new THREE.Color("#182736");
    const tempSide = new THREE.Color();

    const animate = () => {
      if (disposed) return;
      animId = requestAnimationFrame(animate);

      const t = clock.getElapsedTime();
      targetAccent.set(accentRef.current);

      // Update accent lights smoothly
      rimLight.color.lerp(targetAccent, 0.08);
      pointerLight.color.lerp(targetAccent, 0.08);
      pointerLight.position.x = THREE.MathUtils.lerp(
        pointerLight.position.x,
        THREE.MathUtils.clamp(pointerNdc.x, -1, 1) * 5.5,
        0.08
      );
      pointerLight.position.y = THREE.MathUtils.lerp(
        pointerLight.position.y,
        THREE.MathUtils.clamp(pointerNdc.y, -1, 1) * 3.2,
        0.08
      );

      // Smooth overall 3D tilt toward cursor
      rootGroup.rotation.y = THREE.MathUtils.lerp(
        rootGroup.rotation.y,
        targetRot.y + Math.sin(t * 0.45) * 0.035,
        0.07
      );
      rootGroup.rotation.x = THREE.MathUtils.lerp(
        rootGroup.rotation.x,
        targetRot.x + Math.cos(t * 0.35) * 0.02,
        0.07
      );

      // Raycast individual letters for crisp hover pop
      hoveredMesh = null;
      if (letters.length > 0 && Math.abs(pointerNdc.x) <= 1 && Math.abs(pointerNdc.y) <= 1) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(
          letters.map((l) => l.mesh),
          false
        );
        if (hits.length > 0) {
          hoveredMesh = hits[0].object;
        }
      }
      container.style.cursor = hoveredMesh ? "pointer" : "default";

      // Animate per-letter float, hover pop, and click spring
      tempSide.copy(targetAccent).lerp(darkMix, 0.32);

      for (let i = 0; i < letters.length; i++) {
        const l = letters[i];
        const isHovered = l.mesh === hoveredMesh;
        l.hoverAmount = THREE.MathUtils.lerp(l.hoverAmount, isHovered ? 1 : 0, 0.14);

        // Simple spring for click wave
        const springForce = -l.clickOffset * 0.16;
        l.clickVelocity = (l.clickVelocity + springForce) * 0.82;
        l.clickOffset += l.clickVelocity;

        const floatY = Math.sin(t * 1.35 + l.phase) * 0.055;
        l.mesh.position.y = l.baseY + floatY + l.hoverAmount * 0.14 + l.clickOffset * 0.5;
        l.mesh.position.z = l.baseZ + l.hoverAmount * 0.55 + Math.abs(l.clickOffset) * 0.7;
        l.mesh.rotation.x = l.hoverAmount * -0.14 + l.clickOffset * 0.35;
        l.mesh.rotation.y = l.hoverAmount * 0.16;
        const s = 1 + l.hoverAmount * 0.07;
        l.mesh.scale.set(s, s, s);

        l.sideMat.color.lerp(tempSide, 0.08);
        l.frontMat.color.copy(baseFront).lerp(hoverFront, l.hoverAmount * 0.5);
        l.frontMat.emissive.copy(targetAccent);
        l.frontMat.emissiveIntensity = l.hoverAmount * 0.18;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTex.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        pointerEvents: "auto",
      }}
      aria-label="Hii, Its Aman Here"
    />
  );
}
