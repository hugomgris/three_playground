import * as THREE from 'three'

export function createMask(scene: THREE.Scene, width: number, height: number): THREE.Mesh {
    const geometry = new THREE.PlaneGeometry(width, height)
    const material = new THREE.MeshBasicMaterial({
        // this mesh writes to the stencil buffer, draws no color
        colorWrite: false,
        depthWrite: false,
        stencilWrite: true,
        stencilRef: 1,
        stencilFunc: THREE.AlwaysStencilFunc,
        stencilZPass: THREE.ReplaceStencilOp
    })
    const mask = new THREE.Mesh(geometry, material)
    mask.renderOrder = 0
    scene.add(mask)
    return mask
}

// setup function to test materials through the stencil buffer
export function applyStencilTest(material: THREE.Material): void {
    material.stencilWrite = true
    material.stencilRef = 1
    material.stencilFunc = THREE.EqualStencilFunc
    material.depthWrite = true
}

