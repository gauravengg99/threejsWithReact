
import  { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment  } from "@react-three/drei";
import Model from "./Model";
import Loader from "./Loader";









export default function BabylonModelViewer() {

  return (
    <div className="flex justify-center rounded-2xl ">
      <Canvas style={{width:'900px' , height:'500px'}}  camera={{ position: [-15/2, -4, 22/2] }}  >
        <ambientLight  />
        <directionalLight position={[0, 0, 0]}    />

        <OrbitControls />

        <Environment preset="sunset" />

        <Suspense fallback={<Loader />}>
          <Model 
          rotation={[0.4, -0.2, 0.80]}  
          scale={[3 , 3 , 3]} 
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

/*
USAGE:
---------
1. Install:
   npm install @react-three/fiber @react-three/drei three
*/