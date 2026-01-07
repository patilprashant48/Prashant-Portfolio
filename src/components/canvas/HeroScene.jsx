import { Suspense, useRef, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Preload, OrbitControls } from '@react-three/drei';
import FloatingModel from './FloatingModel';
import Lights from './Lights';

// Camera controller that responds to scroll
const CameraController = ({ scrollProgress }) => {
  const { camera } = useThree();
  
  useEffect(() => {
    // Adjust camera position based on scroll
    camera.position.z = 5 + scrollProgress * 2;
    camera.position.y = scrollProgress * 1;
    camera.lookAt(0, 0, 0);
  }, [scrollProgress, camera]);
  
  return null;
};

const HeroScene = () => {
  const canvasRef = useRef();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const progress = Math.min(scrollY / windowHeight, 1);
      setScrollProgress(progress);
      
      // Pause rendering when canvas is off-screen
      setIsVisible(scrollY < windowHeight * 1.5);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 2]}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        frameloop={isVisible ? 'always' : 'never'}
      >
        <Suspense fallback={null}>
          <Lights />
          <FloatingModel scrollProgress={scrollProgress} />
          <CameraController scrollProgress={scrollProgress} />
          <Preload all />
        </Suspense>
        
        {/* Optional: Enable orbit controls for development */}
        {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
      </Canvas>
    </div>
  );
};

export default HeroScene;
