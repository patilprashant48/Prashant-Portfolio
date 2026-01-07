const Lights = () => {
  return (
    <>
      {/* Ambient light for overall scene illumination */}
      <ambientLight intensity={0.4} />
      
      {/* Main directional light */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        color="#ffffff"
      />
      
      {/* Secondary fill light */}
      <directionalLight
        position={[-10, -10, -5]}
        intensity={0.3}
        color="#6366f1"
      />
      
      {/* Accent light from below */}
      <pointLight
        position={[0, -10, 0]}
        intensity={0.5}
        color="#8b5cf6"
      />
    </>
  );
};

export default Lights;
