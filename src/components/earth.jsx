import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

const Earth = () => {
  const earthRef = useRef();
  const { camera, size } = useThree();

  // Rotate Earth slowly
  useFrame(() => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.002;
    }
  });

  // Update camera aspect ratio & position on size change
  useEffect(() => {
    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();

    // Position camera so that Earth is half-visible from right side
    camera.position.set(3, 0, 4);
    camera.lookAt(6.5, 0, 0); // Look at the center of Earth mesh (which is at x=6.5)
  }, [camera, size]);

  return (
    <>
      <ambientLight intensity={3} />
      <directionalLight position={[8, 5, 5]} />
      <Stars
        radius={100} // how far the stars spread
        depth={50} // star depth
        count={5000} // number of stars
        factor={4} // size factor
        saturation={0}
        fade
        speed={1}
      />

      {/* Position Earth mesh shifted to the right at x=6.5 */}
      <group ref={earthRef} position={[6.5, 0, 0]}>
        <mesh>
          <sphereGeometry args={[3, 64, 64]} />
          <meshStandardMaterial
            map={new THREE.TextureLoader().load("/images/2k_earth_daymap.jpg")}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[3.02, 64, 64]} />{" "}

          <meshStandardMaterial
            map={new THREE.TextureLoader().load("/images/2k_earth_clouds.jpg")}
            transparent={true}
            opacity={0.4}
            depthWrite={false} 
          />
        </mesh>
        
          <mesh>
          <sphereGeometry args={[1.73, 64, 64]} />
          <meshBasicMaterial
            color={"#3df0ff"}
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>
   
      </group>
    </>
  );
};

export default Earth;
