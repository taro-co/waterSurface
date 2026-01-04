import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

//Scene
const scene = new THREE.Scene();

//Camera
const camera = new THREE.OrthographicCamera(
  -1, 1, 1, -1, 0, 10
);
camera.position.z = 1;

//Renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//Time
const clock = new THREE.Clock();

//Shader読み込み)
async function loadShader(url) {
    const res = await fetch(url);
    return await res.text();
}

Promise.all([
    loadShader('./shaders/water.vert'),
    loadShader('./shaders/water.frag'),
]).then(([vertexShader, fragmentShader]) => {

    ///Material(
    const material = new THREE.ShaderMaterial({
    uniforms: {
        time: { value: 0.0 },
        monochrome: { value: 0.0 }
    },
    vertexShader,
    fragmentShader,
    });

//Geometry
const geometry = new THREE.PlaneGeometry(2, 2, 256, 256);

//Mesh
const plane = new THREE.Mesh(geometry, material);
scene.add(plane);

//Animate Roop
function animate() {
    requestAnimationFrame(animate);
    material.uniforms.time.value = clock.getElapsedTime();
    renderer.render(scene, camera);
}

animate();
});

