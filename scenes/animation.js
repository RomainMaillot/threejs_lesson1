import * as THREE from "three";

// We import the resize helper
import resize from "../helpers/resize.js";

// We create a new timer
const timer = new THREE.Timer();

export default function animationScene() {
  const canvas = document.querySelector(".webgl");
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );
  camera.position.z = 5;
  scene.add(camera);

  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
  const cube = new THREE.Mesh(geometry, material);
  scene.add(cube);

  const renderer = new THREE.WebGLRenderer({ canvas });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.render(scene, camera);

  // We resize the camera and renderer
  resize(camera, renderer);

  // We animate the cube
  animate(cube, scene, camera, renderer);
}

// We create a new animate function
const animate = (cube, scene, camera, renderer) => {
  // We update the timer
  timer.update();
  // Example simple rotation of the cube
  //   cube.rotation.x += 0.01;
  //   cube.rotation.y += 0.01;

  // Example with timer
  const elapsedTime = timer.getElapsed();
  //   cube.rotation.x = elapsedTime;
  //   cube.rotation.y = elapsedTime;

  // Move the position with time to move the cube around
  //   cube.position.x = Math.cos(elapsedTime);
  //   cube.position.y = Math.sin(elapsedTime);

  // Show the example of animation with camera
  camera.position.x = Math.cos(elapsedTime);
  camera.position.y = Math.sin(elapsedTime);
  camera.lookAt(cube.position);

  // We render the scene
  renderer.render(scene, camera);

  // We make a recursive call to the animate function
  requestAnimationFrame(() => animate(cube, scene, camera, renderer));
};
