import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// ======================================
// Scene
// ======================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1c20);

// ======================================
// Camera
// ======================================
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(8, 8, 12);

// ======================================
// Renderer
// ======================================
const renderer = new THREE.WebGLRenderer({
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById("canvas-container").appendChild(renderer.domElement);

// ======================================
// Orbit Controls
// ======================================
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2 - 0.05;

// ======================================
// Lights
// ======================================
const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
dirLight.position.set(8, 12, 6);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
scene.add(dirLight);

// ======================================
// Day / Night Variables
// ======================================
let isNight = false;
const toggleBtn = document.getElementById("toggleTheme");

// ======================================
// Floor & IKEA Grid Helper
// ======================================
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({
        color: 0xeceff1,
        roughness: 0.6
    })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const gridHelper = new THREE.GridHelper(20, 40, 0x5c6bc0, 0xcfd8dc); 
gridHelper.position.y = 0.01;
scene.add(gridHelper);

// ======================================
// Walls (3-Wall System)
// ======================================
const wallMaterial = new THREE.MeshStandardMaterial({ 
    color: 0xefefef, 
    roughness: 0.5 
});

const backWall = new THREE.Mesh(new THREE.BoxGeometry(20, 10, 0.2), wallMaterial);
backWall.position.set(0, 5, -10);
backWall.receiveShadow = true;
scene.add(backWall);

const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 10, 20), wallMaterial);
leftWall.position.set(-10, 5, 0);
leftWall.receiveShadow = true;
scene.add(leftWall);

const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 10, 20), wallMaterial);
rightWall.position.set(10, 5, 0);
rightWall.receiveShadow = true;
scene.add(rightWall);

// ======================================
// State Variables & Config
// ======================================
const furniture = [];
let selectedObject = null;
const SNAP_SIZE = 0.5;

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let isDragging = false;
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const dragPoint = new THREE.Vector3();

// 🔥 FIX 1: Selection Box Helper initialize aur scene mein add kar diya
const selectionBox = new THREE.BoxHelper(new THREE.Mesh(), 0xffff00);
selectionBox.visible = false;
scene.add(selectionBox);

// ======================================
// Snapping Function
// ======================================
function snapToGrid(val, snap) {
    return Math.round(val / snap) * snap;
}

function updateSelectionVisual() {
    if (selectedObject) {
        selectionBox.setFromObject(selectedObject);
        selectionBox.visible = true;
    } else {
        selectionBox.visible = false;
    }
}

// ======================================
// Prepare & Load Model
// ======================================
function prepareModel(model, scale) {
    model.scale.set(scale, scale, scale);
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    model.position.sub(center);
    model.position.y += size.y / 2;

    model.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
        }
    });
}

function loadModel(file, scale, x, z) {
    const loader = new GLTFLoader();
    loader.load(
        `/models/${file}`,
        (gltf) => {
            const model = gltf.scene;
            prepareModel(model, scale);

            model.position.x = snapToGrid(x, SNAP_SIZE);
            model.position.z = snapToGrid(z, SNAP_SIZE);
model.userData.file = file;
model.userData.scale = scale;
            scene.add(model);
            furniture.push(model);

            selectObject(model);
        },
        undefined,
        (error) => console.error(error)
    );
}

function selectObject(obj) {
    selectedObject = obj;
    updateSelectionVisual();
}

function deselectObject() {
    selectedObject = null;
    updateSelectionVisual();
}

// ======================================
// Furniture Buttons
// ======================================
if(document.getElementById("addSofa")) document.getElementById("addSofa").onclick = () => loadModel("sofa.glb", 2.5, 2, -2);
if(document.getElementById("addTable")) document.getElementById("addTable").onclick = () => loadModel("table.glb", 4.0, 0, 0);
if(document.getElementById("addBed")) document.getElementById("addBed").onclick = () => loadModel("bed.glb", 4.0, 3, 3);
if(document.getElementById("addWardrobe")) document.getElementById("addWardrobe").onclick = () => loadModel("wardrobe.glb", 3.0, -3, -3);
if(document.getElementById("addPlant")) document.getElementById("addPlant").onclick = () => loadModel("plant.glb", 0.6, 4, 2);

// ======================================
// Color Buttons
// ======================================
if(document.getElementById("brownColor")) document.getElementById("brownColor").onclick = () => changeFurnitureColor(0x8B4513);
if(document.getElementById("whiteColor")) document.getElementById("whiteColor").onclick = () => changeFurnitureColor(0xffffff);
if(document.getElementById("blackColor")) document.getElementById("blackColor").onclick = () => changeFurnitureColor(0x222222);
if(document.getElementById("redColor")) document.getElementById("redColor").onclick = () => changeFurnitureColor(0xff4444);
if(document.getElementById("greenColor")) document.getElementById("greenColor").onclick = () => changeFurnitureColor(0x44aa44);
if(document.getElementById("blueColor")) document.getElementById("blueColor").onclick = () => changeFurnitureColor(0x4488ff);

// ======================================
// Interaction Events
// ======================================
renderer.domElement.addEventListener("pointerdown", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(scene.children, true);

    if (intersects.length) {
        let object = intersects[0].object;
        while (object.parent && !furniture.includes(object)) {
            object = object.parent;
        }

        if (furniture.includes(object)) {
            selectObject(object);
            isDragging = true;
            controls.enabled = false;
            return; // 🔥 Yahan se return hona zaroori hai taake neeche wala deselect execute na ho
        }
    }
    
    // 🔥 FIX 2: Sirf tabhi deselect hoga jab kisi furniture ke ilawa blank space par click ho
    deselectObject();
});

renderer.domElement.addEventListener("pointermove", (event) => {
    if (!isDragging || !selectedObject) return;

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    if (raycaster.ray.intersectPlane(dragPlane, dragPoint)) {
        let targetX = Math.max(-9, Math.min(9, dragPoint.x));
        let targetZ = Math.max(-9, Math.min(9, dragPoint.z));

        selectedObject.position.x = snapToGrid(targetX, SNAP_SIZE);
        selectedObject.position.z = snapToGrid(targetZ, SNAP_SIZE);

        updateSelectionVisual();
    }
});

renderer.domElement.addEventListener("pointerup", () => {
    isDragging = false;
    controls.enabled = true;
});

// ======================================
// Keyboard Controls
// ======================================
window.addEventListener("keydown", (event) => {
    if (!selectedObject) return;

    switch (event.key) {
        case "ArrowUp":
            selectedObject.position.z = snapToGrid(selectedObject.position.z - SNAP_SIZE, SNAP_SIZE);
            break;
        case "ArrowDown":
            selectedObject.position.z = snapToGrid(selectedObject.position.z + SNAP_SIZE, SNAP_SIZE);
            break;
        case "ArrowLeft":
            selectedObject.position.x = snapToGrid(selectedObject.position.x - SNAP_SIZE, SNAP_SIZE);
            break;
        case "ArrowRight":
            selectedObject.position.x = snapToGrid(selectedObject.position.x + SNAP_SIZE, SNAP_SIZE);
            break;
        case "q":
        case "Q":
            selectedObject.rotation.y -= Math.PI / 4;
            break;
        case "e":
        case "E":
            selectedObject.rotation.y += Math.PI / 4;
            break;
        case "Delete":
            scene.remove(selectedObject);
            const index = furniture.indexOf(selectedObject);
            if (index > -1) furniture.splice(index, 1);
            deselectObject();
            break;
    }
    updateSelectionVisual();
});

// ======================================
// Furniture Color Changer
// ======================================
function changeFurnitureColor(color) {
    if (!selectedObject) {
        alert("Please select a furniture item first.");
        return;
    }

    selectedObject.traverse((child) => {
        if (child.isMesh) {
            child.material = child.material.clone();
            child.material.color.set(color);
        }
    });
}
// ======================================
// Save Design
// ======================================

if(document.getElementById("saveDesign")){

document.getElementById("saveDesign").addEventListener("click",()=>{

    const roomData = furniture.map(item=>({

        file:item.userData.file,
        scale:item.userData.scale,

        x:item.position.x,
        y:item.position.y,
        z:item.position.z,

        rotation:item.rotation.y

    }));

    localStorage.setItem(
        "roomDesign",
        JSON.stringify(roomData)
    );

    alert("Design Saved!");

});

}
// ======================================
// Load Design
// ======================================

if(document.getElementById("loadDesign")){

document.getElementById("loadDesign").addEventListener("click",()=>{

    const saved = JSON.parse(localStorage.getItem("roomDesign"));

    if(!saved){

        alert("No Saved Design Found!");
        return;

    }

    // Purana room clear karo
    furniture.forEach(item=>scene.remove(item));
    furniture.length = 0;

    // Dobara load karo
    saved.forEach(item=>{

        loadModel(
            item.file,
            item.scale,
            item.x,
            item.z
        );

    });

});

}
// ======================================
// Reset Room
// ======================================
if(document.getElementById("resetRoom")) {
    document.getElementById("resetRoom").addEventListener("click", () => {
        furniture.forEach(item => scene.remove(item));
        furniture.length = 0;
        deselectObject();
    });
}

// ======================================
// Window Resize
// ======================================
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ======================================
// Animation Loop
// ======================================
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

// ======================================
// Theme Toggle
// ======================================
if(toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        isNight = !isNight;
        if (isNight) {
            scene.background = new THREE.Color(0x0b1020);
            ambientLight.intensity = 0.4;
            dirLight.intensity = 0.6;
            dirLight.color.set(0xbfdcff);
            toggleBtn.innerHTML = "☀️ Day Mode";
        } else {
            scene.background = new THREE.Color(0x20232a);
            ambientLight.intensity = 1.5;
            dirLight.intensity = 2;
            dirLight.color.set(0xffffff);
            toggleBtn.innerHTML = "🌙 Night Mode";
        }
    });
}

animate();