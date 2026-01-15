import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { GLTF } from "three-stdlib";

type GLTFResult = GLTF & {
  nodes: {
    Object_4: THREE.Mesh;
    Object_5: THREE.Mesh;
  };
  materials: {
    Material: THREE.MeshStandardMaterial;
    Yeet: THREE.MeshStandardMaterial;
  };
  animations: GLTFAction[];
};

export function Room(props: JSX.IntrinsicElements["group"]) {
  const { nodes, materials } = useGLTF("/models/room.glb") as GLTFResult;
  return (
    <group {...props} dispose={null}>
      <group position={[0, 0, 0]}>
        <mesh
          geometry={nodes.Object_4.geometry}
          material={materials.Material}
        />
        <mesh geometry={nodes.Object_5.geometry} material={materials.Yeet} />
      </group>
    </group>
  );
}

useGLTF.preload("/models/room.glb");
