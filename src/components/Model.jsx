import  { useEffect,useRef  } from "react";

import { useGLTF } from "@react-three/drei";
import * as THREE from 'three'; 

export default function Model(props) {
    const textureRef = useRef(null);
    const video = document.createElement("video");
    useEffect(()=>{

      video.src = "/assets/machine-video.mp4"; // your video
      video.crossOrigin = "anonymous";
      video.loop = true;
      video.muted = true;
      video.autoplay = true;
      video.playsInline = true;
      video.play();
    },[])
    
    
    const { nodes, materials } = useGLTF('/glb/upit1_tactical_tablet.glb')
    const texture = new THREE.VideoTexture(video);

  
  texture.needsUpdate = true;
  textureRef.current = texture;
  return (
      <group {...props} dispose={null}>
      <group rotation={[-0.75, 0.75, -0.5]}>  
        <group rotation={[Math.PI / 1, 0.5, 0.2]} scale={10}>
         
          <group >
            <primitive object={nodes.GLTF_created_0_rootJoint} />
            <skinnedMesh
              geometry={nodes.Object_7.geometry}
              material={materials.UPIT1_Material}
              skeleton={nodes.Object_7.skeleton}
            />
            <skinnedMesh
              geometry={nodes.Object_9.geometry}
              material={materials.UPIT1_Material}
              skeleton={nodes.Object_9.skeleton}
            />
            <skinnedMesh
              geometry={nodes.Object_10.geometry}
              material={materials.Upit1_Screen}
              skeleton={nodes.Object_10.skeleton}
              
            >
              <meshStandardMaterial map={texture}/>
            </skinnedMesh>
          </group>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Object_14.geometry}
            material={materials['UPIT1_Material.001']}
            position={[0.322, 0.014, 0.003]}
            rotation={[-Math.PI, 0, -Math.PI]}
            scale={0.01}
          />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/glb/upit1_tactical_tablet.glb')