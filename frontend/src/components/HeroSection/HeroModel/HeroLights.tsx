const HeroLights = () => {
  return (
    <>
      <spotLight
        position={[-4, 5, -5]}
        intensity={70}
        angle={0.4}
        penumbra={0.2}
        color={"#5CC2C0"}
      />
      <spotLight
        position={[-2, 5, -5]}
        intensity={40}
        angle={0.6}
        penumbra={0.2}
        color={"#5CC2C0"}
      />
      <spotLight
        position={[-8, 6, 0]}
        intensity={80}
        angle={0.8}
        penumbra={0.2}
        color={"#5CC2C0"}
      />

      <spotLight
        position={[4, 5, -4]}
        intensity={60}
        angle={0.4}
        penumbra={0.2}
        color={"#5CC2C0"}
      />
      <spotLight
        position={[4, 5, -4]}
        intensity={40}
        angle={0.6}
        penumbra={0.2}
        color={"#5CC2C0"}
      />

      <spotLight
        position={[-2, 10, 8]}
        intensity={200}
        angle={0.2}
        penumbra={0.2}
        color={"#5CC2C0"}
      />

      <rectAreaLight position={[-5, -2, 7]} intensity={1.5} color={"#8FC6C9"} />
    </>
  );
};

export default HeroLights;
