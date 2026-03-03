// We start by importing the THREE library
import * as THREE from "three";

export default function firstScene() {
  // We get the canvas element from the HTML file
  const canvas = document.querySelector(".webgl");

  // We create a new scene
  const scene = new THREE.Scene();

  // We create a new camera
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );

  // We move the camera back 5 units so we can see the cube
  camera.position.z = 5;

  // We add the camera to the scene
  scene.add(camera);

  // We create a new geometry for the cube
  const geometry = new THREE.BoxGeometry(1, 1, 1);

  // We create a new material for the cube
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });

  // We create a new mesh for the cube using the geometry and material
  const cube = new THREE.Mesh(geometry, material);

  // We add the cube to the scene
  scene.add(cube);

  // We create a new renderer
  const renderer = new THREE.WebGLRenderer({ canvas });

  // We set the size of the renderer to the window width and height
  renderer.setSize(window.innerWidth, window.innerHeight);

  // We render the scene with the camera
  renderer.render(scene, camera);
}
