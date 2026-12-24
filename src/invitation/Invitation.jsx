
import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import "./Invitation.css";

function Door({ side, opened }) {
  const direction = side === "left" ? -1 : 1;

  return (
    <group
      position={[direction * 0.72, 0, 0]}
      rotation={[0, opened ? direction * 0.95 : 0, 0]}
    >
      {/* Battant en bois */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1.42, 3, 0.16]} />
        <meshStandardMaterial
          color="#54251c"
          roughness={0.65}
        />
      </mesh>

      {/* Panneau central sculpté */}
      <mesh position={[0, 1.5, 0.095]}>
        <boxGeometry args={[1.12, 2.65, 0.04]} />
        <meshStandardMaterial
          color="#713c2b"
          roughness={0.55}
        />
      </mesh>

      {/* Décoration dorée verticale */}
      {[-0.43, 0.43].map((x) => (
        <mesh key={x} position={[x, 1.5, 0.13]}>
          <boxGeometry args={[0.035, 2.35, 0.035]} />
          <meshStandardMaterial
            color="#c6a46a"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Motifs géométriques */}
      {[0.65, 1.5, 2.35].map((y) => (
        <mesh
          key={y}
          position={[0, y, 0.14]}
          rotation={[0, 0, Math.PI / 4]}
        >
          <boxGeometry args={[0.32, 0.32, 0.035]} />
          <meshStandardMaterial
            color="#d5b77d"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Poignée */}
      <mesh position={[direction * -0.48, 1.5, 0.18]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial
          color="#d5b77d"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

export default function Invitation() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="invitation-page">
      <div className="invitation-heading">
        <span>بسم الله الرحمن الرحيم</span>
        <h1>Une invitation royale</h1>
        <p>Un moment unique mérite une entrée exceptionnelle.</p>
      </div>

      <div className="door-scene">
        <Canvas camera={{ position: [0, 1.8, 7], fov: 42 }}>
          <ambientLight intensity={1.5} />
          <directionalLight
            position={[3, 5, 5]}
            intensity={2}
          />
          <pointLight
            position={[-3, 3, 2]}
            intensity={1.5}
            color="#d9a65b"
          />

          <Door side="left" opened={opened} />
          <Door side="right" opened={opened} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 2.5}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>

      <button
        className="open-invitation"
        onClick={() => setOpened(!opened)}
      >
        {opened ? "Refermer les portes" : "Ouvrir l'invitation"}
      </button>
    </div>
  );
}
