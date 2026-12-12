import * as THREE from 'three'
import cloudflareSvg from 'simple-icons/icons/cloudflare.svg?raw'
import cSvg from 'simple-icons/icons/c.svg?raw'
import cppSvg from 'simple-icons/icons/cplusplus.svg?raw'
import cssSvg from 'simple-icons/icons/css.svg?raw'
import expressSvg from 'simple-icons/icons/express.svg?raw'
import firebaseSvg from 'simple-icons/icons/firebase.svg?raw'
import gitSvg from 'simple-icons/icons/git.svg?raw'
import githubSvg from 'simple-icons/icons/github.svg?raw'
import geminiSvg from 'simple-icons/icons/googlegemini.svg?raw'
import htmlSvg from 'simple-icons/icons/html5.svg?raw'
import javascriptSvg from 'simple-icons/icons/javascript.svg?raw'
import nodeSvg from 'simple-icons/icons/nodedotjs.svg?raw'
import javaSvg from 'simple-icons/icons/openjdk.svg?raw'
import pythonSvg from 'simple-icons/icons/python.svg?raw'
import reactSvg from 'simple-icons/icons/react.svg?raw'
import tailwindSvg from 'simple-icons/icons/tailwindcss.svg?raw'
import typescriptSvg from 'simple-icons/icons/typescript.svg?raw'
import viteSvg from 'simple-icons/icons/vite.svg?raw'
import vscodeSvg from '../../assets/vscode.svg?raw'

export interface TechBallDef {
  id: string
  label: string
  svg: string
  color?: string
}

export const TECH_BALLS: TechBallDef[] = [
  { id: 'react', label: 'React', svg: reactSvg, color: '#61DAFB' },
  { id: 'javascript', label: 'JavaScript', svg: javascriptSvg, color: '#F7DF1E' },
  { id: 'typescript', label: 'TypeScript', svg: typescriptSvg, color: '#3178C6' },
  { id: 'html5', label: 'HTML5', svg: htmlSvg, color: '#E34F26' },
  { id: 'css3', label: 'CSS3', svg: cssSvg, color: '#1572B6' },
  { id: 'tailwind', label: 'Tailwind CSS', svg: tailwindSvg, color: '#06B6D4' },
  { id: 'vite', label: 'Vite', svg: viteSvg, color: '#646CFF' },
  { id: 'nodejs', label: 'Node.js', svg: nodeSvg, color: '#339933' },
  { id: 'express', label: 'Express.js', svg: expressSvg, color: '#171717' },
  { id: 'python', label: 'Python', svg: pythonSvg, color: '#3776AB' },
  { id: 'java', label: 'Java', svg: javaSvg, color: '#007396' },
  { id: 'c', label: 'C', svg: cSvg, color: '#A8B9CC' },
  { id: 'cpp', label: 'C++', svg: cppSvg, color: '#00599C' },
  { id: 'firebase', label: 'Firebase', svg: firebaseSvg, color: '#FFCA28' },
  { id: 'gemini', label: 'Google Gemini', svg: geminiSvg, color: '#4F46E5' },
  { id: 'cloudflare', label: 'Cloudflare', svg: cloudflareSvg, color: '#F38020' },
  { id: 'git', label: 'Git', svg: gitSvg, color: '#F05032' },
  { id: 'github', label: 'GitHub', svg: githubSvg, color: '#181717' },
  { id: 'vscode', label: 'VS Code', svg: vscodeSvg },
]

export function createTechTexture(def: TechBallDef): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  if (!ctx) {
    throw new Error('Unable to create the technology logo canvas texture.')
  }

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4

  const logo = new Image()
  logo.onload = () => {
    ctx.drawImage(logo, 68, 68, 120, 120)
    ctx.drawImage(logo, 324, 68, 120, 120)
    texture.needsUpdate = true
  }
  logo.onerror = () => {
    console.error(`Unable to load the ${def.label} logo asset.`)
  }

  const svg = def.color
    ? def.svg.replace('<svg ', `<svg fill="${def.color}" `)
    : def.svg
  logo.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

  return texture
}
