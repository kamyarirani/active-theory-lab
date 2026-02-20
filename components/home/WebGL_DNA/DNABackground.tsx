"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { BlurShader } from '@/lib/shaders';

let globalScrollY = 0;

interface DNABackgroundProps {
    onProgressUpdate?: (p: number) => void;
    // 🟢 حالت login اضافه شد
    variant?: 'home' | 'projects' | 'login'; 
}

export default function DNABackground({ onProgressUpdate, variant = 'home' }: DNABackgroundProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInitialized = useRef(false);

    const updateCallbackRef = useRef(onProgressUpdate);
    useEffect(() => {
        updateCallbackRef.current = onProgressUpdate;
    }, [onProgressUpdate]);

    useEffect(() => {
        if (!containerRef.current || isInitialized.current) return;
        isInitialized.current = true;

        let animationId: number;
        let lastTime = performance.now();
        let touchStartY = 0;

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x000000, 0.02);
        
        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0, 6);

        const renderer = new THREE.WebGLRenderer({ 
            antialias: false, 
            alpha: true, 
            powerPreference: "high-performance",
            precision: "mediump"
        });
        
        renderer.setClearColor(0x000000, 0);
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        containerRef.current.innerHTML = '';
        containerRef.current.appendChild(renderer.domElement);

        const createBinaryTex = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 512; canvas.height = 128;
            const ctx = canvas.getContext('2d')!;
            ctx.font = "bold 60px monospace"; ctx.fillStyle = "white";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText("1 0 0 1 0 1 1 0", 256, 64);
            return new THREE.CanvasTexture(canvas);
        };

        const createLogoTex = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 256; canvas.height = 256;
            const ctx = canvas.getContext('2d')!;
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = (Math.PI / 3) * i;
                const x = 128 + 110 * Math.cos(a), y = 128 + 110 * Math.sin(a);
                if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.closePath(); ctx.strokeStyle = "white"; ctx.lineWidth = 15; ctx.stroke();
            ctx.beginPath(); ctx.arc(128, 128, 40, 0, Math.PI*2); ctx.fillStyle = "white"; ctx.fill();
            return new THREE.CanvasTexture(canvas);
        };

        const logoTex = createLogoTex();
        const binaryTex = createBinaryTex();

        const mainCluster = new THREE.Group();
        scene.add(mainCluster);

        const itemsPerHelix = 60;
        const strandCount = 12;
        
        const logoMesh = new THREE.InstancedMesh(
            new THREE.PlaneGeometry(0.35, 0.35),
            new THREE.MeshBasicMaterial({ map: logoTex, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }),
            (strandCount + 1) * itemsPerHelix * 2
        );
        
        const rungMesh = new THREE.InstancedMesh(
            new THREE.PlaneGeometry(1, 0.2),
            new THREE.MeshBasicMaterial({ map: binaryTex, transparent: true, opacity: 0.6, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
            (strandCount + 1) * itemsPerHelix
        );

        mainCluster.add(logoMesh, rungMesh);

        const composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.5, 0.4, 0.85);
        composer.addPass(bloom);
        const blurPass = new ShaderPass(BlurShader);
        composer.addPass(blurPass);

        let targetScroll = globalScrollY;
        let currentScroll = globalScrollY;
        let lastReportedProgress = -1; 

        const dummy = new THREE.Object3D();
        const mouse = new THREE.Vector2(), targetMouse = new THREE.Vector2();

        // 🟢 قفل کردن اسکرول برای حالت‌های پروژه‌ها و لاگین
        const handleWheel = (e: WheelEvent) => {
            if (variant === 'projects' || variant === 'login') return; 
            targetScroll += e.deltaY * 0.003; 
            targetScroll = Math.max(0, Math.min(targetScroll, 10));
            globalScrollY = targetScroll;
        };

        const handleTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY; };
        const handleTouchMove = (e: TouchEvent) => {
            if (variant === 'projects' || variant === 'login') return;
            const deltaY = touchStartY - e.touches[0].clientY;
            touchStartY = e.touches[0].clientY;
            targetScroll += deltaY * 0.012;
            targetScroll = Math.max(0, Math.min(targetScroll, 10));
            globalScrollY = targetScroll;
        };

        const handleMouseMove = (e: MouseEvent) => {
            targetMouse.set((e.clientX/window.innerWidth)*2-1, -(e.clientY/window.innerHeight)*2+1);
        };

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            composer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('wheel', handleWheel, { passive: true });
        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchmove', handleTouchMove, { passive: true });
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleResize);

        const animate = (now: number) => {
            animationId = requestAnimationFrame(animate);
            
            const deltaTime = Math.min((now - lastTime) / 1000, 0.1);
            lastTime = now;

            if (variant === 'home') {
                currentScroll = THREE.MathUtils.lerp(currentScroll, targetScroll, 1 - Math.exp(-6 * deltaTime));
            } else {
                currentScroll = 0; 
            }

            const progress = currentScroll / 10;

            if (updateCallbackRef.current) {
                const progressInt = Math.floor(progress * 100);
                if (progressInt !== lastReportedProgress) {
                    updateCallbackRef.current(progress);
                    lastReportedProgress = progressInt;
                }
            }

            const isMobile = window.innerWidth < 768;

            if (variant === 'projects' || variant === 'login') {
                // 🟢 تفاوت زوم و موقعیت بین صفحه لاگین و پروژه‌ها
                mainCluster.position.x = variant === 'login' ? (isMobile ? 1.5 : 4.5) : (isMobile ? 1.0 : 3.5);
                
                // 🟢 زوم لاگین بسیار نزدیک‌تر از صفحه پروژه‌هاست
                camera.position.z = variant === 'login' ? (isMobile ? 10 : 7) : (isMobile ? 12 : 10); 
                
                blurPass.enabled = false;
                bloom.enabled = false;
            } else {
                const startX = isMobile ? 1.0 : 2; 
                const targetX = isMobile ? 1.5 : 8; 
                mainCluster.position.x = THREE.MathUtils.lerp(startX, targetX, progress);
                camera.position.z = 6 + (progress * 16.8);
                bloom.enabled = true;
                
                if (isMobile) {
                    blurPass.enabled = true;
                    blurPass.uniforms.strength.value = Math.max(0, (progress - 0.7) * 10.0);
                } else {
                    blurPass.enabled = false;
                    blurPass.uniforms.strength.value = 0;
                }
            }

            let logoIdx = 0, rungIdx = 0;
            const drawHelix = (ox: number, oz: number, phase: number, opacity: number) => {
                const radius = 1.3, length = 45, turns = 4;
                const baseScale = Math.max(0, Math.min(opacity, 1)); 

                for (let i = 0; i < itemsPerHelix; i++) {
                    const tBase = i / itemsPerHelix;
                    let tWrap = (tBase + currentScroll * 0.03) % 1.0;
                    if (tWrap < 0) tWrap += 1.0;

                    const angle = tWrap * Math.PI * 2 * turns + phase + (now * 0.0005) + (currentScroll * 0.3);
                    const y = (tWrap - 0.5) * length;
                    
                    let edgeFade = 1.0;
                    if (tWrap < 0.1) edgeFade = tWrap / 0.1;
                    else if (tWrap > 0.9) edgeFade = (1.0 - tWrap) / 0.1;

                    const scale = baseScale * edgeFade;

                    const x1 = ox + Math.cos(angle) * radius, z1 = oz + Math.sin(angle) * radius;
                    const x2 = ox + Math.cos(angle + Math.PI) * radius, z2 = oz + Math.sin(angle + Math.PI) * radius;

                    dummy.position.set(x1, y, z1); dummy.lookAt(camera.position);
                    dummy.scale.set(scale, scale, scale); dummy.updateMatrix();
                    logoMesh.setMatrixAt(logoIdx++, dummy.matrix);
                    
                    dummy.position.set(x2, y, z2); dummy.lookAt(camera.position);
                    dummy.updateMatrix(); logoMesh.setMatrixAt(logoIdx++, dummy.matrix);
                    
                    dummy.position.set(ox, y, oz);
                    dummy.scale.set(radius * 2 * scale, scale, scale);
                    dummy.rotation.set(0, -angle, 0); dummy.updateMatrix();
                    rungMesh.setMatrixAt(rungIdx++, dummy.matrix);
                }
            };

            drawHelix(0, 0, 0, 1.0);
            
            const visibleStrands = (variant === 'projects' || variant === 'login') ? 0 : (isMobile ? 4 : strandCount);
            
            for (let j = 0; j < visibleStrands; j++) {
                const a = (j / visibleStrands) * Math.PI * 2;
                const dist = THREE.MathUtils.lerp(20, 9, progress);
                const staggerDelay = (j / visibleStrands) * 0.17; 
                const strandOpacity = (progress - staggerDelay) * 5; 
                drawHelix(Math.cos(a) * dist, Math.sin(a) * dist, j * 0.5, strandOpacity);
            }

            logoMesh.count = logoIdx;
            rungMesh.count = rungIdx;

            logoMesh.instanceMatrix.needsUpdate = true;
            rungMesh.instanceMatrix.needsUpdate = true;
            mouse.x += (targetMouse.x - mouse.x) * 0.05;
            mouse.y += (targetMouse.y - mouse.y) * 0.05;
            mainCluster.rotation.y = mouse.x * 0.15;
            mainCluster.rotation.x = -mouse.y * 0.15;

            composer.render();
        };

        animate(performance.now());

        return () => {
            isInitialized.current = false;
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationId);
            
            composer.dispose();
            renderer.dispose();
            renderer.forceContextLoss();
            
            scene.traverse((object: any) => {
                if (object.geometry) object.geometry.dispose();
                if (object.material) {
                    if (Array.isArray(object.material)) object.material.forEach((m: any) => m.dispose());
                    else object.material.dispose();
                }
            });

            if (containerRef.current) containerRef.current.innerHTML = '';
        };
    }, [variant]); 

    return <div ref={containerRef} className="fixed inset-0 z-0 bg-black pointer-events-none" />;
}