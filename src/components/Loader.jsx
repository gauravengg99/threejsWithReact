
import {  Html, useProgress  } from "@react-three/drei";

export default function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div style={{
        background: "white",
        padding: "10px 20px",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
        fontSize: "14px",
        fontWeight: 600
      }}>
        Loading... {progress.toFixed(0)}%
      </div>
      <input type="range" value={progress} readOnly style={{ width: '100%' }} />
    </Html>
  );
}
