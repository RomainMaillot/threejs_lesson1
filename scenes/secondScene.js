import * as THREE from "three";

export default function secondScene() {
  const canvas = document.querySelector(".webgl");
  const scene = new THREE.Scene();

  // We create a new axes helper
  const axesHelper = new THREE.AxesHelper(2);

  // We add the axes helper to the scene
  scene.add(axesHelper);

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

  // Apply modifications to the cube position
  cube.position.x = 1;
  cube.position.y = 1;
  cube.position.z = 1;

  // Alternative way to set the cube position
  // cube.position.set(1, 1, 1);

  // Apply modifications to the cube rotation
  cube.rotation.x = Math.PI / 4;
  cube.rotation.y = Math.PI / 4;
  // Alternative way to set the cube rotation
  // cube.rotation.set(Math.PI / 4, Math.PI / 4, Math.PI / 4);

  // Apply modifications to the cube scale
  cube.scale.x = 0.8;
  cube.scale.y = 0.4;
  cube.scale.z = 0.5;
  // Alternative way to set the cube scale
  // cube.scale.set(0.8, 0.4, 0.5);

  scene.add(cube);

  // Create a group of objects to group multiple objects together
  const group = new THREE.Group();
  group.position.x = -2;
  group.rotation.x = Math.PI / 4;

  // uncomment this to add the group to the scene
  // scene.add(group);

  // Create a red cube with the same geometry as the cube
  const redMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });

  // Create a blue cube with the same geometry as the cube
  const blueMaterial = new THREE.MeshBasicMaterial({ color: 0x0000ff });

  // Create a left cube with the same geometry as the cube and the red material
  const leftCube = new THREE.Mesh(geometry, redMaterial);
  leftCube.position.x = -2;

  // Create a right cube with the same geometry as the cube and the blue material
  const rightCube = new THREE.Mesh(geometry, blueMaterial);
  rightCube.position.x = 2;

  // Create a top cube with the same geometry as the cube and the green material
  const topCube = new THREE.Mesh(geometry, material);
  topCube.position.y = 2;

  // Add the cubes to the group
  group.add(leftCube);
  group.add(rightCube);
  group.add(topCube);

  // uncomment this to apply modifications to the group
  // group.scale.x = 0.5;
  // group.scale.y = 0.5;
  // group.scale.z = 0.5;
  // group.rotation.x = Math.PI / 4;
  // group.rotation.y = Math.PI / 4;
  // group.rotation.z = Math.PI / 4;

  // Apply modifications to the camera position
  // camera.position.x = 2;
  // camera.position.y = 2;
  // camera.position.z = 2;
  // camera.position.set(5, 5, 5);

  // Apply modifications to the camera rotation
  // camera.rotation.x = Math.PI / 4;
  // camera.rotation.y = Math.PI / 4;
  // camera.rotation.set(Math.PI / 4, Math.PI / 4, Math.PI / 4);

  // Make the camera look at something or the cube
  // camera.lookAt(1, 1, 1);
  // camera.lookAt(cube.position);

  // uncomment this to make the camera look at the group
  // camera.lookAt(group.position);

  const renderer = new THREE.WebGLRenderer({ canvas });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.render(scene, camera);
}
