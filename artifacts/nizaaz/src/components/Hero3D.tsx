import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    return !!gl;
  } catch {
    return false;
  }
}

function AnimatedBottle() {
  return (
    <div className="absolute inset-0 z-0 flex items-center justify-end px-8 md:px-20 pointer-events-none overflow-hidden">
      <motion.div
        animate={{ rotate: [0, 4, -4, 0], y: [0, -14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative hidden md:flex items-center justify-center"
        style={{ width: 200, height: 340 }}
      >
        {/* Outer glow */}
        <div
          className="absolute inset-0 rounded-sm pointer-events-none"
          style={{
            boxShadow: "0 0 80px 20px rgba(201,168,76,0.12), 0 0 40px 10px rgba(201,168,76,0.08)",
          }}
        />

        {/* Bottle body */}
        <div
          className="relative w-36 h-64 rounded-sm border border-primary/30 flex flex-col items-center justify-center overflow-hidden"
          style={{
            background: "linear-gradient(160deg, rgba(201,168,76,0.12) 0%, rgba(15,10,8,0.85) 50%, rgba(201,168,76,0.06) 100%)",
          }}
        >
          {/* Liquid fill */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: "65%",
              background: "linear-gradient(0deg, rgba(201,168,76,0.35) 0%, rgba(201,168,76,0.08) 100%)",
            }}
          />

          {/* Label */}
          <div className="relative z-10 flex flex-col items-center">
            <div
              className="w-20 h-20 border border-primary/40 flex items-center justify-center mb-2"
              style={{ background: "rgba(201,168,76,0.08)" }}
            >
              <span
                className="font-serif text-[10px] tracking-[0.35em] text-primary font-light"
                style={{ letterSpacing: "0.3em" }}
              >
                NIZAAZ
              </span>
            </div>
            <div className="w-14 h-px bg-primary/30" />
          </div>

          {/* Shine */}
          <div
            className="absolute top-0 left-0 bottom-0 w-6 pointer-events-none"
            style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.06), transparent)" }}
          />
        </div>

        {/* Cap */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2"
          style={{ width: 56, top: "calc(50% - 32px - 64px)" }}
        >
          <div
            className="w-14 h-4 border border-primary/40 rounded-sm"
            style={{ background: "linear-gradient(180deg, #C9A84C 0%, #8a6a25 100%)" }}
          />
          <div
            className="mx-auto w-8 h-10 rounded-full border border-primary/30"
            style={{ background: "linear-gradient(160deg, #1a1510 0%, #0d0c0a 100%)" }}
          />
        </div>
      </motion.div>
    </div>
  );
}

function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationId: number;
    let renderer: import("three").WebGLRenderer | null = null;

    const init = async () => {
      try {
        const THREE = await import("three");
        if (!mountRef.current) return;

        const w = mountRef.current.clientWidth;
        const h = mountRef.current.clientHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
        camera.position.set(0, 0, 8);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(w, h);
        renderer.setClearColor(0x000000, 0);
        mountRef.current.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        const bodyGeo = new THREE.BoxGeometry(2, 3.2, 1);
        const bodyMat = new THREE.MeshPhysicalMaterial({
          color: 0x0a0804,
          transparent: true,
          opacity: 0.9,
          roughness: 0.05,
          metalness: 0.1,
          transmission: 0.6,
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        group.add(body);

        const liquidGeo = new THREE.BoxGeometry(1.7, 2.0, 0.7);
        const liquidMat = new THREE.MeshPhysicalMaterial({
          color: 0xc9a84c,
          transparent: true,
          opacity: 0.75,
          roughness: 0,
          metalness: 0.2,
        });
        const liquid = new THREE.Mesh(liquidGeo, liquidMat);
        liquid.position.y = -0.4;
        group.add(liquid);

        const capGeo = new THREE.CylinderGeometry(0.55, 0.7, 0.3, 32);
        const capMat = new THREE.MeshStandardMaterial({ color: 0xc9a84c, metalness: 1, roughness: 0.15 });
        const cap = new THREE.Mesh(capGeo, capMat);
        cap.position.y = 1.75;
        group.add(cap);

        const topGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.9, 32);
        const topMat = new THREE.MeshStandardMaterial({ color: 0x111008, metalness: 0.5, roughness: 0.1 });
        const top = new THREE.Mesh(topGeo, topMat);
        top.position.y = 2.4;
        group.add(top);

        const labelGeo = new THREE.PlaneGeometry(1.1, 1.1);
        const labelMat = new THREE.MeshStandardMaterial({ color: 0xc9a84c, metalness: 1, roughness: 0.35 });
        const label = new THREE.Mesh(labelGeo, labelMat);
        label.position.set(0, 0.1, 0.51);
        group.add(label);

        scene.add(new THREE.AmbientLight(0xffffff, 0.4));
        const spot = new THREE.SpotLight(0xffffff, 1.2, 20, 0.15, 1);
        spot.position.set(6, 8, 6);
        scene.add(spot);
        const gold = new THREE.PointLight(0xc9a84c, 1.5, 12);
        gold.position.set(-4, -2, 3);
        scene.add(gold);

        const clock = new THREE.Clock();
        const animate = () => {
          const t = clock.getElapsedTime();
          group.rotation.y = Math.sin(t / 4) * 0.4;
          group.position.y = Math.sin(t / 1.5) * 0.12;
          renderer!.render(scene, camera);
          animationId = requestAnimationFrame(animate);
        };
        animate();
      } catch {
        // WebGL unavailable
      }
    };

    init();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (renderer && mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
        renderer.dispose();
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0" style={{ opacity: 0.7 }} />;
}

export function Hero3D() {
  const [useNative] = useState(() => checkWebGL());

  if (!useNative) {
    return <AnimatedBottle />;
  }

  return (
    <div className="absolute inset-0 z-0 mix-blend-screen pointer-events-none">
      <ThreeScene />
    </div>
  );
}
