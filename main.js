//code for texture cube example 
// import * as THREE from 'three';

// function main() {

//     const canvas = document.querySelector('#c');
//     const renderer = new THREE.WebGLRenderer({antialias: true, canvas});

//     const fov = 75;
//     const aspect = 2;
//     const near = 0.1;
//     const far = 5;

//     const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
//     camera.position.z = 4;

//     const scene = new THREE.Scene();

//     const geometry = new THREE.BoxGeometry(1, 1, 1);

//     const loader = new THREE.TextureLoader();

//     function loadColorTexture(path) {
//         const texture = loader.load(path);
//         texture.colorSpace = THREE.SRGBColorSpace;
//         return texture;
//     }
//     //   function makeInstance(geometry, color, x) {
//     //     const material = new THREE.MeshPhongMaterial({color});
//     //     const cube = new THREE.Mesh(geometry, material);
//     //     scene.add(cube);
//     //     cube.position.x = x;
//     //     return cube;
//     //   }
//     const texture = loadColorTexture('./wall.jpg');
//     const material = new THREE.MeshBasicMaterial({
//         map: texture,
//     });


//     //   const cubes = [
//     //     makeInstance(geometry, 0x44aa88, 0),
//     //     makeInstance(geometry, 0x8844aa, -2),
//     //     makeInstance(geometry, 0xaa8844, 2),
//     //   ];
//     const cube = new THREE.Mesh(geometry, material);
//     scene.add(cube);

//     // const light = new THREE.DirectionalLight(0xFFFFFF, 3);
//     // light.position.set(-1, 2, 4);
//     // scene.add(light);
//     function resizeRendererToDisplaySize(renderer) {
//     const canvas = renderer.domElement;
//     const width = canvas.clientWidth;
//     const height = canvas.clientHeight;
//     const needResize = canvas.width !== width || canvas.height !== height;

//     if (needResize) {
//         renderer.setSize(width, height, false);
//     }

//     return needResize;
//     }

//     function render(time) {
//     time *= 0.001;

//     if (resizeRendererToDisplaySize(renderer)) {
//         const canvas = renderer.domElement;
//         camera.aspect = canvas.clientWidth / canvas.clientHeight;
//         camera.updateProjectionMatrix();
//     }

//     cube.rotation.x = time;
//     cube.rotation.y = time;

//     renderer.render(scene, camera);
//     requestAnimationFrame(render);
//   }

//   requestAnimationFrame(render);
// }

// main();

//load obj 
import * as THREE from 'three';
import {OBJLoader} from 'three/addons/loaders/OBJLoader.js';
//camera 
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

function main() {
    const canvas = document.querySelector('#c');
    const renderer = new THREE.WebGLRenderer({antialias: true, canvas});
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const fov = 45;
    const aspect = 2;
    const near = 0.1;
    const far = 1000;
    const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
    camera.position.set(0, 2, 10);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.target.set(0, 0, 0);
    controls.update();

    const scene = new THREE.Scene();

    const textureLoader = new THREE.TextureLoader();
    const wallTexture = textureLoader.load('./wall.jpg');
    wallTexture.colorSpace = THREE.SRGBColorSpace;
    const stoneTexture = textureLoader.load('./black-stacked-stones.jpg');
    stoneTexture.colorSpace = THREE.SRGBColorSpace;
    
    stoneTexture.wrapS = THREE.RepeatWrapping;
    stoneTexture.wrapT = THREE.RepeatWrapping;
    stoneTexture.repeat.set(1, 8);

    const geometry = new THREE.BoxGeometry(1, 1, 1);

    function makeInstance(geometry, x, y, z) {
        const material = new THREE.MeshStandardMaterial({
            map: wallTexture,
        });

        const cube = new THREE.Mesh(geometry, material);
        cube.position.set(x, y, z);
        scene.add(cube);
        

        return cube;
    }

    const cubes = [
        makeInstance(geometry, 0, 3, 6),
        makeInstance(geometry, -3, 3, 0),
        makeInstance(geometry, 3, 3, 0),
        makeInstance(geometry, 0, 3, -6),
    ];

    const cubeTargets = cubes.map((cube) => cube.position.clone());

    const loader = new THREE.CubeTextureLoader();

    const skybox = loader.load([
        './skybox/posx.png',
        './skybox/negx.png',
        './skybox/posy.png',
        './skybox/negy.png',
        './skybox/posz.png',
        './skybox/negz.png',
    ]);

    scene.background = skybox;

    // Light 1: HemisphereLight
    const hemiLight = new THREE.HemisphereLight(0xb1e1ff, 0x444422, 1.5);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);

    // Light 2: DirectionalLight
    const dirLight = new THREE.DirectionalLight(0xffffff, 2);
    dirLight.position.set(5, 10, 5);
    scene.add(dirLight);

    // Light 3: PointLight
    const pointLight = new THREE.PointLight(0xffaa88, 80, 30);
    pointLight.position.set(-5, 5, 5);
    scene.add(pointLight);

    // // ground plane
    // const groundGeo = new THREE.PlaneGeometry(50, 50);
    // const groundMat = new THREE.MeshStandardMaterial({color: 0x334455});
    // const ground = new THREE.Mesh(groundGeo, groundMat);
    // ground.rotation.x = -Math.PI / 2;
    // ground.position.y = -1;
    // scene.add(ground);

    // 6 spheres
    const pillarPositions = [
        [-18, 2, -18],
        [ 18, 2, -18],
        [-18, 2,  0],
        [ 18, 2,  0],
        [-18, 2,  18],
        [ 18, 2,  18],
    ];
    pillarPositions.forEach(([x, y, z]) => {
        const cylGeo = new THREE.CylinderGeometry(1, 1, 100, 100);
        // const cylMat = new THREE.MeshStandardMaterial({color: 0x8888aa});
        const cylMat = new THREE.MeshStandardMaterial({
            map: stoneTexture,
        });
        const pillar = new THREE.Mesh(cylGeo, cylMat);
        pillar.position.set(x, y, z);
        scene.add(pillar);
    });

    // 6 spheres as stones/orbs
    const spherePositions = [
        [-14, 1, -20],
        [ 0, 1, -20],
        [ 14, 1, -20],
        [-14, 1,  20],
        [ 0, 1,  20],
        [ 14, 1,  20],
    ];

    spherePositions.forEach(([x, y, z]) => {
        const sphereGeo = new THREE.SphereGeometry(1, 24, 16);
        // const sphereMat = new THREE.MeshStandardMaterial({color: 0x666666});
        const sphereMat = new THREE.MeshStandardMaterial({
            map: stoneTexture,
        });
        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        sphere.position.set(x, y, z);
        scene.add(sphere);
    });


    // 4 cones
    const conePositions = [
        //Middle- UP/down
        [-9, 1, -10],
        [ 9, 1, -10],
        [-9, 1,  10],
        [ 9, 1,  10],
    ];

    conePositions.forEach(([x, y, z]) => {
        const coneGeo = new THREE.ConeGeometry(1, 2, 20);
        const coneMat = new THREE.MeshStandardMaterial({color: 0x000000});
        const cone = new THREE.Mesh(coneGeo, coneMat);
        cone.position.set(x, y, z);
        scene.add(cone);
    });

    const objLoader = new OBJLoader();

    objLoader.load('./dragon.obj', (root) => {
        scene.add(root);

        root.scale.set(1, 1, 1);
        root.position.set(0, 0, 0);

        // center camera on model automatically
        const box = new THREE.Box3().setFromObject(root);
        const boxSize = box.getSize(new THREE.Vector3()).length();
        const boxCenter = box.getCenter(new THREE.Vector3());

        frameArea(boxSize * 1.2, boxSize, boxCenter, camera);

        // camera.lookAt(boxCenter);
        controls.maxDistance = boxSize * 10;
        controls.target.copy(boxCenter);
        controls.update();
    });

    function frameArea(sizeToFitOnScreen, boxSize, boxCenter, camera) {
        const halfSizeToFitOnScreen = sizeToFitOnScreen * 0.5;
        const halfFovY = THREE.MathUtils.degToRad(camera.fov * 0.5);
        const distance = halfSizeToFitOnScreen / Math.tan(halfFovY);

        const direction = new THREE.Vector3()
            .subVectors(camera.position, boxCenter)
            .multiply(new THREE.Vector3(1, 0, 1))
            .normalize();

        camera.position.copy(direction.multiplyScalar(distance).add(boxCenter));

        camera.near = boxSize / 100;
        camera.far = boxSize * 100;
        camera.updateProjectionMatrix();

        camera.lookAt(boxCenter.x, boxCenter.y, boxCenter.z);

    }

    function resizeRendererToDisplaySize(renderer) {
        const canvas = renderer.domElement;
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const needResize = canvas.width !== width || canvas.height !== height;

        if (needResize) {
        renderer.setSize(width, height, false);
        }
        return needResize;
    }

    function render() {
        if (resizeRendererToDisplaySize(renderer)) {
            const canvas = renderer.domElement;
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            camera.updateProjectionMatrix();
        }

        const time = performance.now() * 0.001;

        //moves back and fowards -save for later 
        // cubes.forEach((cube, ndx) => {
        //     const nextIndex = (ndx + 1) % cubeTargets.length;
        //     const start = cubeTargets[ndx];
        //     const end = cubeTargets[nextIndex];

        //     const t = (Math.sin(time) + 1) / 2;

        //     cube.position.lerpVectors(start, end, t);

        //     cube.rotation.x = time * (1 + ndx * 0.2);
        //     cube.rotation.y = time * (1.2 + ndx * 0.2);
        // });
        const radius = 6;
        const centerX = 0;
        const centerZ = 0;
        const speed = 0.8;

        cubes.forEach((cube, ndx) => {
            const angle = time * speed + ndx * (Math.PI / 2);

            cube.position.x = centerX + Math.cos(angle) * radius;
            cube.position.z = centerZ + Math.sin(angle) * radius;
            cube.position.y = 3 + Math.sin(time * 2 + ndx) * 0.2;

            cube.rotation.x = time * (1 + ndx * 0.2);
            cube.rotation.y = time * (1.2 + ndx * 0.2);
        });


        controls.update();
        renderer.render(scene, camera);
        requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
}

main();
