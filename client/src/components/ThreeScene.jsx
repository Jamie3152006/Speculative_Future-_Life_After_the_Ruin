import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import "./ThreeScene.css";
import hotspots from "../data/hotspots";

const debug_hover = true;

export default function ThreeScene({
  modelUrl = "/model/placeholder_model.glb",
}) {
  const mountRef = useRef(null);
  const [selectedSpot, setSelectedSpot] = useState(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    //Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000,
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    //Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2.5);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    //controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.minDistance = 0.5;
    controls.maxDistance = 30;
    controls.enableZoom = true;
    controls.zoomSpeed = 1.0;
    controls.enableDamping = true;
    controls.enablePan = false;

    // prevent camera from going under the model
    controls.minPolarAngle = 0;
    controls.maxPolarAngle = Math.PI / 2;

    //Load Model
    const loader = new GLTFLoader();
    let model = null;
    const hotspotsMeshes = [];

    loader.load(
      modelUrl,
      (gltf) => {
        model = gltf.scene;
        scene.add(model);

        //Center the model
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        model.position.sub(center);

        // Adjust camera position based on model size
        const maxDim = Math.max(size.x, size.y, size.z);
        const fov = camera.fov * (Math.PI / 180);
        let cameraZ = Math.abs(maxDim / (2 * Math.tan(fov / 2))) * 1.5; // 1.5 ensures the model fits well in view

        camera.position.set(0, maxDim * 0.25, cameraZ);
        camera.near = maxDim / 100;
        camera.far = maxDim * 100;
        camera.updateProjectionMatrix();

        controls.target.set(0, 0, 0);
        controls.minDistance = cameraZ * 0.7;
        controls.maxDistance = cameraZ * 2;
        controls.update();

        hotspots.forEach((spot) => {
          const pin = new THREE.Sprite(
            new THREE.SpriteMaterial({
              transparent: true,
              opacity: 0,
              depthTest: false,
            }),
          );
          pin.position.copy(spot.position);
          pin.scale.setScalar(maxDim * 0.08);
          pin.userData = spot;
          scene.add(pin);
          hotspotsMeshes.push(pin);
        });
      },

      undefined,
      (error) => {
        console.error("An error happened while loading the model:", error);
      },
    );

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDown = { x: 0, y: 0 };

    // raycaster within window
    const updateRaycaster = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
    };

    const handlePointerDown = (event) => {
      pointerDown = { x: event.clientX, y: event.clientY };
    };

    const handlePointerUp = (event) => {
      const moved = Math.hypot(
        event.clientX - pointerDown.x,
        event.clientY - pointerDown.y,
      );
      if (moved > 5 || !model) return;

      updateRaycaster(event);

      const pinHits = raycaster.intersectObjects(hotspotsMeshes);
      if (pinHits.length > 0) {
        const box = mount.parentElement.getBoundingClientRect();
        const x = event.clientX - box.left;
        const y = event.clientY - box.top;
        setSelectedSpot({
          ...pinHits[0].object.userData,
          x,
          y,
          flipX: x > box.width / 2,
          flipY: y > box.height / 2,
        });
        return;
      }

      const modelHits = raycaster.intersectObject(model, true);
      if (modelHits.length > 0) {
        const p = modelHits[0].point;
        if (debug_hover) {
          console.log(
            `new THREE.Vector3(${p.x.toFixed(3)}, ${p.y.toFixed(3)}, ${p.z.toFixed(3)})`,
          );
        }
      }
      setSelectedSpot(null);
    };

    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);
    renderer.domElement.addEventListener("pointermove", (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hotspotsMeshes);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'default';
    });

    //responsive resizing
    const resize = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width === 0 || height === 0) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });

    resize.observe(mount);

    //Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
      ambientLight.intensity = 3.25;
    };
    animate();

    //Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resize.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);

      scene.traverse((child) => {
        if (child.isMesh) child.geometry.dispose();
        if (child.material)
          [].concat(child.material).forEach((m) => m.dispose());
      });

      renderer.dispose();
      if (mount.contains(renderer.domElement))
        mount.removeChild(renderer.domElement);
    };
  }, [modelUrl]);

  return (
    <div className="flex-container">
      <div className="model-wrapper">
        <div ref={mountRef} className="model" />
        {selectedSpot && (
          <div className="popup" style = {{left: selectedSpot.x, top: selectedSpot.y, transform: `translate(${selectedSpot.flipX ? "-100%" : "0"}, ${selectedSpot.flipY ? "-100%" : "0"})`}}>
            <button className="popup-btn" onClick={() => setSelectedSpot(null)}>
              X
            </button>
            <h3>{selectedSpot.name}</h3>
            <p className="description">{selectedSpot.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
