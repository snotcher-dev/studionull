import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

export default function WireframeObject() {
  const mountRef = useRef(null)

  useEffect(() => {
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(850, 850)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    
    const currentMount = mountRef.current
    currentMount.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableZoom = false
    controls.enablePan = false
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.4
    controls.enableDamping = true
    controls.dampingFactor = 0.05

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8)
    scene.add(ambientLight)

    const dirLight = new THREE.DirectionalLight(0xffffff, 2)
    dirLight.position.set(5, 8, 5)
    scene.add(dirLight)

    const fillLight = new THREE.DirectionalLight(0xfaf8f0, 0.8)
    fillLight.position.set(-5, 2, -3)
    scene.add(fillLight)

    const loader = new GLTFLoader()
    loader.load('/building.glb', (gltf) => {
      const model = gltf.scene

      // Center the model
      const box = new THREE.Box3().setFromObject(model)
      const center = box.getCenter(new THREE.Vector3())
      model.position.sub(center)

      // Auto-scale to fit view
      const size = box.getSize(new THREE.Vector3())
      const maxDim = Math.max(size.x, size.y, size.z)
      model.scale.setScalar(2.2 / maxDim)

      // Materials override
      model.traverse((child) => {
        if (child.isMesh) {
          // Keep original materials but ensure they work on light bg
          child.material.transparent = false
          child.castShadow = false
          child.receiveShadow = false
        }
      })

      scene.add(model)
    })

    let animId
    const animate = () => {
      animId = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      controls.dispose()
      renderer.dispose()
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{ width: '850px', height: '850px', cursor: 'grab' }}
      onPointerDown={(e) => e.currentTarget.style.cursor = 'grabbing'}
      onPointerUp={(e) => e.currentTarget.style.cursor = 'grab'}
    />
  )
}
