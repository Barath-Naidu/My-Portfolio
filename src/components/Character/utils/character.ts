import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const PART_COLORS: Array<{ match: string[]; color: string; roughness: number; metalness?: number }> = [
  // Skin parts
  {
    match: ["plane007", "plane.007", "ear001", "ear.001", "neck", "hand"],
    color: "#e6b493",
    roughness: 0.55,
    metalness: 0.02,
  },
  // Shirt
  {
    match: ["bodyshirt", "body.shirt"],
    color: "#3f2e73",
    roughness: 0.72,
    metalness: 0.05,
  },
  // Pants
  {
    match: ["pant"],
    color: "#1b1d2b",
    roughness: 0.8,
    metalness: 0.05,
  },
  // Shoes & Soles
  {
    match: ["shoe"],
    color: "#292638",
    roughness: 0.6,
    metalness: 0.1,
  },
  {
    match: ["sole"],
    color: "#dcd8e8",
    roughness: 0.65,
    metalness: 0.05,
  },
  // Desk & Chair props
  {
    match: ["cube002", "cube.002"],
    color: "#1d1926",
    roughness: 0.68,
    metalness: 0.12,
  },
  {
    match: ["plane002", "plane.002"],
    color: "#15121c",
    roughness: 0.55,
    metalness: 0.15,
  },
  {
    match: ["plane003", "plane.003"],
    color: "#2b243d",
    roughness: 0.75,
    metalness: 0.05,
  },
];

function applyCharacterColors(root: THREE.Object3D) {
  root.traverse((child: THREE.Object3D) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = true;

    const name = mesh.name.toLowerCase();
    const rule = PART_COLORS.find((entry) =>
      entry.match.some((token) => name === token || name.startsWith(token))
    );
    if (!rule) return;

    const applyToMat = (mat: THREE.Material) => {
      const cloned = mat.clone() as THREE.MeshStandardMaterial;
      if (cloned.color) {
        cloned.color.set(rule.color);
      }
      if (typeof cloned.roughness === "number") {
        cloned.roughness = rule.roughness;
      }
      if (typeof rule.metalness === "number" && typeof cloned.metalness === "number") {
        cloned.metalness = rule.metalness;
      }
      cloned.needsUpdate = true;
      return cloned;
    };

    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(applyToMat)
      : applyToMat(mesh.material);
  });
}

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF | null> => {
    const encryptedBlob = await decryptFile(
      "/models/character.enc",
      "Character3D#@"
    );
    const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

    return new Promise<GLTF | null>((resolve, reject) => {
      loader.load(
        blobUrl,
        async (gltf) => {
          URL.revokeObjectURL(blobUrl);
          const character = gltf.scene;
          applyCharacterColors(character);
          await renderer.compileAsync(character, camera, scene);
          resolve(gltf);
          setCharTimeline(character, camera);
          setAllTimeline();
          const footR = character.getObjectByName("footR");
          const footL = character.getObjectByName("footL");
          if (footR) footR.position.y = 3.36;
          if (footL) footL.position.y = 3.36;
          dracoLoader.dispose();
        },
        undefined,
        (error) => {
          URL.revokeObjectURL(blobUrl);
          console.error("Error loading GLTF model:", error);
          reject(error);
        }
      );
    });
  };

  return { loadCharacter };
};

export default setCharacter;
