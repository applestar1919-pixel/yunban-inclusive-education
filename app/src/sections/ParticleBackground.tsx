import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export default function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const disposedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    disposedRef.current = false;

    const COUNT = 6000;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0d1117, 0.025);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x0d1117, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.6, 0.5, 0.25);
    composer.addPass(bloom);

    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 10;
      positions[i3 + 1] = (Math.random() - 0.5) * 8;
      positions[i3 + 2] = (Math.random() - 0.5) * 5;
      velocities[i3] = (Math.random() - 0.5) * 0.008;
      velocities[i3 + 1] = Math.random() * 0.004 + 0.001;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.008;
      const t = (positions[i3 + 1] + 4) / 8;
      const c = new THREE.Color().setHSL(0.5 + t * 0.18, 0.65, 0.45 + Math.random() * 0.2);
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute vec3 color;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uTime;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float s = 2.8 * uPixelRatio * (1.0 + 0.4 * sin(uTime * 1.5 + position.x * 8.0));
          gl_PointSize = s * (8.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
          vAlpha = smoothstep(0.0, 1.0, 1.0 / (1.0 + length(position.xy) * 0.12));
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float g = 1.0 - smoothstep(0.0, 0.5, d);
          g = pow(g, 1.4);
          gl_FragColor = vec4(vColor * (1.0 + g * 0.5), g * vAlpha * 0.8);
        }
      `,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const mouse = new THREE.Vector2(0, 0);
    const follow = new THREE.Vector2(0, 0);
    const onMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMove);

    const clock = new THREE.Clock();
    let raf = 0;
    const GRAVITY = 0.002;
    const DAMPING = 0.988;
    const MOUSE_R = 0.3;
    const MOUSE_F = 0.012;
    const posArr = geometry.attributes.position.array as Float32Array;

    const animate = () => {
      if (disposedRef.current) return;
      raf = requestAnimationFrame(animate);
      clock.getDelta();
      const time = clock.elapsedTime;
      follow.x += (mouse.x - follow.x) * 0.07;
      follow.y += (mouse.y - follow.y) * 0.07;
      const mw = new THREE.Vector3(follow.x * 5, follow.y * 4, 0);

      for (let i = 0; i < COUNT; i++) {
        const i3 = i * 3;
        velocities[i3] += Math.sin(time * 0.4 + posArr[i3 + 1] * 0.3) * 0.0015;
        velocities[i3 + 2] += Math.cos(time * 0.4 + posArr[i3] * 0.3) * 0.0015;

        const dx = posArr[i3] - mw.x, dy = posArr[i3 + 1] - mw.y, dz = posArr[i3 + 2] - mw.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < MOUSE_R && dist > 0.001) {
          const f = (1.0 - dist / MOUSE_R) * MOUSE_F;
          velocities[i3] += (dx / dist) * f;
          velocities[i3 + 1] += (dy / dist) * f;
          velocities[i3 + 2] += (dz / dist) * f;
        }
        velocities[i3 + 1] -= GRAVITY;
        velocities[i3] *= DAMPING; velocities[i3 + 1] *= DAMPING; velocities[i3 + 2] *= DAMPING;
        posArr[i3] += velocities[i3]; posArr[i3 + 1] += velocities[i3 + 1]; posArr[i3 + 2] += velocities[i3 + 2];
        if (posArr[i3 + 1] < -5) { posArr[i3 + 1] = -4 + Math.random(); velocities[i3 + 1] = Math.random() * 0.006 + 0.002; }
        if (Math.abs(posArr[i3]) > 6) posArr[i3] *= -0.9;
        if (Math.abs(posArr[i3 + 2]) > 4) posArr[i3 + 2] *= -0.9;
      }
      geometry.attributes.position.needsUpdate = true;
      material.uniforms.uTime.value = time;
      bloom.strength = 0.5 + (Math.abs(mouse.x - follow.x) + Math.abs(mouse.y - follow.y)) * 1.5;
      composer.render();
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
      bloom.resolution.set(window.innerWidth, window.innerHeight);
      material.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    };
    window.addEventListener('resize', onResize);

    return () => {
      disposedRef.current = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      composer.dispose(); renderer.dispose(); geometry.dispose(); material.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }} />
  );
}
