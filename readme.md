# 3D Lessons — Live Coding Examples

This repository contains the example scenes you should have at the end of each live coding session. Use it to **discover** the structure, **run** the project, and **modify** the code to experiment with Three.js.

---

## Quick start

### Prerequisites

- **Node.js** (v18 or newer recommended)
- A terminal and a code editor (e.g. VS Code, Cursor)

### Run the project

1. **Clone or download** this repository and open its folder in your terminal.

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the dev server:**

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`) in your browser. You should see the active scene.

5. **Build for production** (optional):
   ```bash
   npm run build
   ```
   Output is in the `dist/` folder.

---

## Project structure

| File / folder           | Role                                                                             |
| ----------------------- | -------------------------------------------------------------------------------- |
| `index.html`            | Entry page; contains the `<canvas class="webgl">` and loads `main.js`.           |
| `main.js`               | Imports all scenes and **runs one of them**. You switch scenes here.             |
| `style.css`             | Base styles (full-screen canvas, no scroll).                                     |
| `scenes/`               | One file per session. Each exports a function that sets up and renders a scene.  |
| `scenes/firstScene.js`  | Session 1: scene, camera, cube, renderer.                                        |
| `scenes/secondScene.js` | Session 2: transforms, groups, axes helper.                                      |
| `scenes/animation.js`   | Session 3: animation loop, timer, resize handling.                               |
| `helpers/resize.js`     | Resize handler used by the animation scene (camera + renderer on window resize). |

---

## Switching scenes

Only **one** scene runs at a time. You choose it in `main.js` by **commenting out** the others and **uncommenting** the one you want.

**Example — run the first scene:**

```javascript
// Comment out the scene you don't want, uncomment the one you want
firstScene();
// secondScene();
// animationScene();
```

**Example — run the animation scene:**

```javascript
// firstScene();
// secondScene();
animationScene();
```

Use `//` to comment a line. Save the file; Vite will reload the page automatically.

---

## What each scene does (and what to try)

### Lesson 1 — `firstScene.js`

- Creates a **scene**, **camera**, **green cube**, and **renderer**.
- Single static render (no animation).

**Ideas to try:**

- Change the cube color: e.g. `color: 0xff0000` (red), `0x0000ff` (blue).
- Change `BoxGeometry(1, 1, 1)` to `(2, 0.5, 3)` and see how the shape changes.
- Move the camera: e.g. `camera.position.z = 10` or `camera.position.set(3, 2, 5)`.

---

### Lesson 2 — `secondScene.js`

- **Axes helper** (X, Y, Z).
- One cube with **position**, **rotation**, and **scale**.
- A **group** with three cubes (red, blue, green); many lines are commented so you can enable them step by step.

**Ideas to try:**

- Uncomment `scene.add(group)` to show the group.
- Uncomment the `group.scale` and `group.rotation` lines to transform the whole group.
- Uncomment `camera.lookAt(cube.position)` or `camera.lookAt(group.position)` to aim the camera.
- Change `cube.position`, `cube.rotation`, `cube.scale` and see how the cube moves and deforms.

---

### Lesson 3 — `animation.js`

- **Animation loop** with `requestAnimationFrame`.
- **THREE.Timer** for time-based motion.
- **Resize handling** so the canvas and camera adapt when you resize the window.

**Ideas to try:**

- Uncomment the cube rotation lines (`cube.rotation.x/y += 0.01` or with `elapsedTime`) to rotate the cube.
- Uncomment the cube position lines (`Math.cos(elapsedTime)`, `Math.sin(elapsedTime)`) to move the cube in a circle.
- Comment out the camera orbit lines and uncomment cube motion to compare.
- Change the numbers (e.g. speed, radius) and see how the motion changes.

---

## Tips for modifying the code

1. **One scene at a time**  
   In `main.js`, keep only one scene uncommented so the app is easy to reason about.

2. **Save and reload**  
   With `npm run dev`, saving a file triggers a hot reload; refresh the browser if something doesn’t update.

3. **Use the browser console**  
   Open DevTools (F12 or right‑click → Inspect → Console) to see errors and `console.log` output.

4. **Experiment with commented blocks**  
   Many comments in the scene files say “uncomment this…”. Uncomment one block at a time to see its effect.

5. **Colors in Three.js**  
   Colors are often given as hex numbers: `0xRRGGBB` (e.g. `0x00ff00` = green, `0xff0000` = red).

6. **Angles in radians**  
   Rotation uses radians: `Math.PI` is 180°, `Math.PI / 2` is 90°.

---

## Tech stack

- **Three.js** — 3D library (scene, camera, meshes, renderer).
- **Vite** — dev server and build tool (ES modules, fast refresh).

If something doesn’t run, check that you’re in the project folder when you run `npm install` and `npm run dev`, and that the URL you open is the one printed by Vite.
