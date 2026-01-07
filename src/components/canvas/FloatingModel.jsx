import { useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MeshDistortMaterial, Float, Edges, Stars, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const FloatingModel = ({ scrollProgress = 0 }) => {
  const meshRef = useRef();
  const groupRef = useRef();
  const orbit1Ref = useRef();
  const orbit2Ref = useRef();
  const ringRef = useRef();
  const mouseOrbRef = useRef();
  const { viewport } = useThree();
  
  // State for interactive elements
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const [hoveredMesh, setHoveredMesh] = useState(null);
  
  // Create gradient colors for the material
  const gradientColors = useMemo(() => ({
    primary: new THREE.Color('#6366f1'),
    secondary: new THREE.Color('#8b5cf6'),
    accent: new THREE.Color('#a78bfa'),
    glow: new THREE.Color('#c4b5fd'),
  }), []);

  // Mouse move handler for orb tracking
  const handlePointerMove = (event) => {
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = -(event.clientY / window.innerHeight) * 2 + 1;
    setMousePosition({ x: x * viewport.width / 2, y: y * viewport.height / 2 });
  };

  // Click handler for particle explosions
  const handleClick = (event) => {
    const point = event.point;
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: Date.now() + i,
      position: [point.x, point.y, point.z],
      velocity: [
        (Math.random() - 0.5) * 0.5,
        (Math.random() - 0.5) * 0.5,
        (Math.random() - 0.5) * 0.5,
      ],
      life: 1.0,
    }));
    setParticles(prev => [...prev, ...newParticles]);
  };

  // Animate mesh based on time and scroll
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Update mouse-following orb
    if (mouseOrbRef.current) {
      mouseOrbRef.current.position.x = THREE.MathUtils.lerp(
        mouseOrbRef.current.position.x,
        mousePosition.x,
        0.1
      );
      mouseOrbRef.current.position.y = THREE.MathUtils.lerp(
        mouseOrbRef.current.position.y,
        mousePosition.y,
        0.1
      );
      // Pulsating effect
      const scale = 1 + Math.sin(time * 3) * 0.2;
      mouseOrbRef.current.scale.set(scale, scale, scale);
    }

    // Update particles
    setParticles(prev => 
      prev.map(p => ({
        ...p,
        position: [
          p.position[0] + p.velocity[0],
          p.position[1] + p.velocity[1],
          p.position[2] + p.velocity[2],
        ],
        velocity: [
          p.velocity[0] * 0.98,
          p.velocity[1] * 0.98 - 0.01, // gravity
          p.velocity[2] * 0.98,
        ],
        life: p.life - 0.02,
      })).filter(p => p.life > 0)
    );
    
    if (meshRef.current) {
      // Subtle continuous rotation
      meshRef.current.rotation.x = time * 0.1;
      meshRef.current.rotation.y = time * 0.15;
    }
    
    if (groupRef.current) {
      // React to scroll - move model slightly
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -scrollProgress * 2,
        0.1
      );
      groupRef.current.rotation.z = scrollProgress * 0.5;
    }

    // Animate orbiting elements
    if (orbit1Ref.current) {
      orbit1Ref.current.rotation.y = time * 0.5;
    }
    if (orbit2Ref.current) {
      orbit2Ref.current.rotation.y = -time * 0.3;
      orbit2Ref.current.rotation.x = time * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(time * 0.5) * 0.1;
      ringRef.current.rotation.z = time * 0.1;
    }
  });

  return (
    <>
      {/* Animated stars background */}
      <Stars 
        radius={100} 
        depth={50} 
        count={3000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={0.5}
      />

      <Float
        speed={2}
        rotationIntensity={0.5}
        floatIntensity={1}
      >
        <group 
          ref={groupRef}
          onPointerMove={handlePointerMove}
        >
          {/* Mouse-following orb */}
          <mesh ref={mouseOrbRef} position={[0, 0, 2]}>
            <sphereGeometry args={[0.15, 32, 32]} />
            <meshStandardMaterial
              color={gradientColors.glow}
              emissive={gradientColors.glow}
              emissiveIntensity={1.5}
              transparent
              opacity={0.8}
            />
            {/* Outer glow ring */}
            <mesh scale={1.5}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshBasicMaterial
                color={gradientColors.primary}
                transparent
                opacity={0.3}
                wireframe
              />
            </mesh>
          </mesh>

          {/* Click-triggered particles */}
          {particles.map((particle) => (
            <mesh key={particle.id} position={particle.position}>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial
                color={gradientColors.accent}
                emissive={gradientColors.accent}
                emissiveIntensity={particle.life * 2}
                transparent
                opacity={particle.life}
              />
            </mesh>
          ))}

          {/* Main geometric shape - Icosahedron with hover effect */}
          <mesh 
            ref={meshRef} 
            scale={hoveredMesh === 'main' ? 1.6 : 1.5}
            onClick={handleClick}
            onPointerEnter={() => setHoveredMesh('main')}
            onPointerLeave={() => setHoveredMesh(null)}
            style={{ cursor: 'pointer' }}
          >
            <icosahedronGeometry args={[1, 1]} />
            <MeshDistortMaterial
              color={hoveredMesh === 'main' ? gradientColors.glow : gradientColors.primary}
              attach="material"
              distort={hoveredMesh === 'main' ? 0.5 : 0.3}
              speed={hoveredMesh === 'main' ? 3 : 1.5}
              roughness={0.2}
              metalness={0.8}
            />
            <Edges
              scale={1.01}
              threshold={15}
              color={hoveredMesh === 'main' ? gradientColors.glow : gradientColors.secondary}
            />
          </mesh>

          {/* Rotating ring around main shape */}
          <mesh ref={ringRef} scale={2.2}>
            <torusGeometry args={[1, 0.05, 16, 100]} />
            <meshStandardMaterial
              color={gradientColors.accent}
              metalness={0.9}
              roughness={0.1}
              emissive={gradientColors.accent}
              emissiveIntensity={0.2}
            />
          </mesh>

          {/* Orbit 1 - Horizontal plane with hover effects */}
          <group ref={orbit1Ref}>
            <mesh 
              position={[2.5, 0, 0]} 
              scale={hoveredMesh === 'orb1' ? 0.35 : 0.3}
              onClick={handleClick}
              onPointerEnter={() => setHoveredMesh('orb1')}
              onPointerLeave={() => setHoveredMesh(null)}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={hoveredMesh === 'orb1' ? gradientColors.glow : gradientColors.secondary}
                roughness={0.3}
                metalness={0.9}
                emissive={hoveredMesh === 'orb1' ? gradientColors.glow : gradientColors.secondary}
                emissiveIntensity={hoveredMesh === 'orb1' ? 0.5 : 0.1}
              />
            </mesh>

            <mesh 
              position={[-2.5, 0, 0]} 
              scale={hoveredMesh === 'orb2' ? 0.3 : 0.25}
              onClick={handleClick}
              onPointerEnter={() => setHoveredMesh('orb2')}
              onPointerLeave={() => setHoveredMesh(null)}
            >
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial
                color={hoveredMesh === 'orb2' ? gradientColors.primary : gradientColors.glow}
                roughness={0.2}
                metalness={0.9}
                emissive={hoveredMesh === 'orb2' ? gradientColors.primary : gradientColors.glow}
                emissiveIntensity={hoveredMesh === 'orb2' ? 0.5 : 0.15}
              />
            </mesh>
          </group>

          {/* Orbit 2 - Tilted plane with hover effects */}
          <group ref={orbit2Ref}>
            <mesh 
              position={[0, 2, 1.5]} 
              scale={hoveredMesh === 'orb3' ? 0.3 : 0.25}
              onClick={handleClick}
              onPointerEnter={() => setHoveredMesh('orb3')}
              onPointerLeave={() => setHoveredMesh(null)}
            >
              <tetrahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={hoveredMesh === 'orb3' ? gradientColors.accent : gradientColors.primary}
                roughness={0.3}
                metalness={0.9}
                emissive={hoveredMesh === 'orb3' ? gradientColors.accent : gradientColors.primary}
                emissiveIntensity={hoveredMesh === 'orb3' ? 0.5 : 0.1}
              />
            </mesh>

            <mesh 
              position={[0, -2, -1.5]} 
              scale={hoveredMesh === 'orb4' ? 0.25 : 0.2}
              onClick={handleClick}
              onPointerEnter={() => setHoveredMesh('orb4')}
              onPointerLeave={() => setHoveredMesh(null)}
            >
              <dodecahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={hoveredMesh === 'orb4' ? gradientColors.glow : gradientColors.accent}
                roughness={0.5}
                metalness={0.7}
                emissive={hoveredMesh === 'orb4' ? gradientColors.glow : gradientColors.accent}
                emissiveIntensity={hoveredMesh === 'orb4' ? 0.5 : 0.1}
              />
            </mesh>
          </group>

          {/* Additional floating geometric shapes with hover */}
          <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
            <mesh 
              position={[3, 1.5, -1]} 
              scale={hoveredMesh === 'float1' ? 0.18 : 0.15}
              onClick={handleClick}
              onPointerEnter={() => setHoveredMesh('float1')}
              onPointerLeave={() => setHoveredMesh(null)}
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial
                color={gradientColors.glow}
                roughness={0.1}
                metalness={1}
                emissive={gradientColors.glow}
                emissiveIntensity={hoveredMesh === 'float1' ? 0.8 : 0.3}
              />
            </mesh>
          </Float>

          <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.7}>
            <mesh 
              position={[-2.5, -1.5, 1.5]} 
              scale={hoveredMesh === 'float2' ? 0.22 : 0.18}
              onClick={handleClick}
              onPointerEnter={() => setHoveredMesh('float2')}
              onPointerLeave={() => setHoveredMesh(null)}
            >
              <coneGeometry args={[1, 1.5, 4]} />
              <meshStandardMaterial
                color={hoveredMesh === 'float2' ? gradientColors.primary : gradientColors.secondary}
                roughness={0.2}
                metalness={0.9}
                emissive={hoveredMesh === 'float2' ? gradientColors.primary : gradientColors.secondary}
                emissiveIntensity={hoveredMesh === 'float2' ? 0.4 : 0}
              />
            </mesh>
          </Float>

          {/* Particle ring effect */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const radius = 3.5;
            return (
              <mesh
                key={i}
                position={[
                  Math.cos(angle) * radius,
                  Math.sin(angle) * radius * 0.3,
                  Math.sin(angle) * radius,
                ]}
                scale={0.08}
              >
                <sphereGeometry args={[1, 8, 8]} />
                <meshStandardMaterial
                  color={i % 2 === 0 ? gradientColors.primary : gradientColors.secondary}
                  emissive={i % 2 === 0 ? gradientColors.primary : gradientColors.secondary}
                  emissiveIntensity={0.5}
                  transparent
                  opacity={0.6}
                />
              </mesh>
            );
          })}
        </group>
      </Float>
    </>
  );
};

export default FloatingModel;
