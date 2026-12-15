import {
  DoubleSide, Mesh, PlaneGeometry, Scene, ShaderMaterial, WebGLRenderer,
} from 'three'
import { createProjectionView } from './projectionView.js'

// z is vertical. Each slice, tangent and label is projected through the same
// camera as the mesh, so the SVG annotations stay sharp at any zoom.
function surfaceMesh(heightAt, extent) {
  const geometry = new PlaneGeometry(2 * extent, 2 * extent, 80, 80)
  const positions = geometry.attributes.position
  for (let i = 0; i < positions.count; i++) {
    positions.setZ(i, heightAt(positions.getX(i), positions.getY(i)))
  }
  const material = new ShaderMaterial({
    side: DoubleSide,
    uniforms: { extent: { value: extent } },
    vertexShader: `
      varying vec3 p;
      void main() {
        p = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 p;
      uniform float extent;
      void main() {
        // Shade by height and slope; draw a square grid in the xy domain.
        vec3 normal = normalize(cross(dFdx(p), dFdy(p)));
        float light = 0.85 + 0.15 * dot(normal, normalize(vec3(-0.6, -0.4, 0.8)));
        float t = smoothstep(-extent, extent, p.z);
        vec3 color = mix(vec3(0.24, 0.23, 0.65), vec3(0.63, 0.52, 0.93), t);
        color = mix(color, vec3(0.65, 0.84, 1.0), 0.56 * (1.0 - abs(2.0*t - 1.0)));
        vec2 cell = p.xy * 8.0 / extent;
        vec2 dist = abs(fract(cell + 0.5) - 0.5) / max(fwidth(cell), vec2(0.0001));
        float line = 1.0 - smoothstep(0.08, 0.9, min(dist.x, dist.y));
        gl_FragColor = vec4(mix(color * light, vec3(0.17, 0.12, 0.42), 0.52 * line), 1.0);
      }
    `,
  })
  return new Mesh(geometry, material)
}

// Keep the same camera and controls on classroom machines without WebGL 2.
function softwareSurface(canvas, extent, heightAt) {
  const ctx = canvas.getContext('2d')
  const n = 16
  const grid = Array.from({ length: n + 1 }, (_, i) => (
    Array.from({ length: n + 1 }, (_, j) => {
      const x = extent * (2 * i / n - 1)
      const y = extent * (2 * j / n - 1)
      return [x, y, heightAt(x, y)]
    })
  ))
  return (project, width, height, pixelRatio) => {
    if (!ctx) return
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    ctx.clearRect(0, 0, width, height)
    const cells = []
    const vertices = grid.map(row => row.map(p => project(...p)))
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const corners = [vertices[i][j], vertices[i + 1][j], vertices[i + 1][j + 1], vertices[i][j + 1]]
        const depth = corners.reduce((sum, p) => sum + p[2], 0)
        const h = (grid[i][j][2] + grid[i + 1][j + 1][2]) / (2 * extent)
        cells.push({ corners, depth, h })
      }
    }
    ctx.strokeStyle = '#514689'
    ctx.lineWidth = 0.85
    for (const { corners, h } of cells.sort((a, b) => b.depth - a.depth)) {
      ctx.fillStyle = 'hsl(' + (245 + h * 12) + ' 63% ' + (68 + 14 * h) + '%)'
      ctx.beginPath()
      for (const [x, y] of corners) ctx.lineTo(x, y)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
  }
}

export function createSurfaceScene(canvas, heightAt, extent, onProject) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true })
  const renderer = context && new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const scene = new Scene()
  const mesh = renderer && surfaceMesh(heightAt, extent)
  if (mesh) scene.add(mesh)
  const fallback = !renderer && softwareSurface(canvas, extent, heightAt)
  let ratio
  const view = createProjectionView(canvas, {
    position: [5, -8, 4.8],
    span: [6.5 * extent / 2, 6.15 * extent / 2],
    onResize(width, height, pixelRatio) {
      ratio = pixelRatio
      if (renderer) {
        renderer.setPixelRatio(ratio)
        renderer.setSize(width, height, false)
      } else {
        canvas.width = width * ratio
        canvas.height = height * ratio
      }
    },
    onProject(project, width, height, camera) {
      if (renderer) renderer.render(scene, camera)
      else fallback(project, width, height, ratio)
      onProject(project)
    },
  })
  canvas.addEventListener('webglcontextrestored', view.render)
  return {
    setView: view.setView,
    dispose() {
      canvas.removeEventListener('webglcontextrestored', view.render)
      view.dispose()
      mesh?.geometry.dispose()
      mesh?.material.dispose()
      renderer?.dispose()
    },
  }
}
