import Image from 'next/image'
import Link from 'next/link'

const BASE = 'https://www.learnhouse.app'

const img = (path: string) => `${BASE}${path}`

const nextImg = (path: string, w = 3840, q = 75) =>
  `${BASE}/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=${q}`

// ─── Icons ───────────────────────────────────────────────────────────────────

const Icon = {
  Building: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M136,32V216H40V85.35a8,8,0,0,1,3.56-6.66l80-53.33A8,8,0,0,1,136,32Z" opacity="0.2" />
      <path d="M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z" />
    </svg>
  ),
  Users: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M136,108A52,52,0,1,1,84,56,52,52,0,0,1,136,108Z" opacity="0.2" />
      <path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z" />
    </svg>
  ),
  Chart: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M208,40V208H152V40Z" opacity="0.2" />
      <path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" />
    </svg>
  ),
  Shield: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,56v56c0,96-88,120-88,120S40,208,40,112V56a8,8,0,0,1,8-8H208A8,8,0,0,1,216,56Z" opacity="0.2" />
      <path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" />
    </svg>
  ),
  Book: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M232,56V200H160a32,32,0,0,0-32,32V88a32,32,0,0,1,32-32Z" opacity="0.2" />
      <path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z" />
    </svg>
  ),
  Sparkle: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z" />
    </svg>
  ),
  UserGear: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M228.25,63.07l-4.66-2.69a23.6,23.6,0,0,0,0-8.76l4.66-2.69a8,8,0,0,0-8-13.86l-4.67,2.7A23.92,23.92,0,0,0,208,33.38V28a8,8,0,0,0-16,0v5.38a23.92,23.92,0,0,0-7.58,4.39l-4.67-2.7a8,8,0,1,0-8,13.86l4.66,2.69a23.6,23.6,0,0,0,0,8.76l-4.66,2.69a8,8,0,0,0,4,14.93,7.92,7.92,0,0,0,4-1.07l4.67-2.7A23.92,23.92,0,0,0,192,78.62V84a8,8,0,0,0,16,0V78.62a23.92,23.92,0,0,0,7.58-4.39l4.67,2.7a7.92,7.92,0,0,0,4,1.07,8,8,0,0,0,4-14.93ZM200,64a8,8,0,1,1,8-8A8,8,0,0,1,200,64ZM128,76a44,44,0,1,1-44,44A44,44,0,0,1,128,76Zm102.56,34.68a103.92,103.92,0,1,1-85.24-85.24,8,8,0,0,1-2.64,15.78A88.07,88.07,0,0,0,40,128a87.62,87.62,0,0,0,22.24,58.41A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.81,59.81,0,0,0,78.27,0,4,4,0,0,1,4.84-.32,79.86,79.86,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128a88.85,88.85,0,0,0-1.22-14.68,8,8,0,1,1,15.78-2.64Z" />
    </svg>
  ),
  Analytics: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M200,152a31.84,31.84,0,0,0-19.53,6.68l-23.11-18A31.65,31.65,0,0,0,160,128c0-.74,0-1.48-.08-2.21l13.23-4.41A32,32,0,1,0,168,104c0,.74,0,1.48.08,2.21l-13.23,4.41A32,32,0,0,0,128,96a32.59,32.59,0,0,0-5.27.44L115.89,81A32,32,0,1,0,96,88a32.59,32.59,0,0,0,5.27-.44l6.84,15.4a31.92,31.92,0,0,0-8.57,39.64L73.83,165.44a32.06,32.06,0,1,0,10.63,12l25.71-22.84a31.91,31.91,0,0,0,37.36-1.24l23.11,18A31.65,31.65,0,0,0,168,184a32,32,0,1,0,32-32Zm0-64a16,16,0,1,1-16,16A16,16,0,0,1,200,88ZM80,56A16,16,0,1,1,96,72,16,16,0,0,1,80,56ZM56,208a16,16,0,1,1,16-16A16,16,0,0,1,56,208Zm144-8a16,16,0,1,1,16-16A16,16,0,0,1,200,200Z" />
    </svg>
  ),
  Chat: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M132,24A100.11,100.11,0,0,0,32,124v84a16,16,0,0,0,16,16h84a100,100,0,0,0,0-200ZM88,140a12,12,0,1,1,12-12A12,12,0,0,1,88,140Zm44,0a12,12,0,1,1,12-12A12,12,0,0,1,132,140Zm44,0a12,12,0,1,1,12-12A12,12,0,0,1,176,140Z" />
    </svg>
  ),
  Assignment: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,36H40A20,20,0,0,0,20,56V216a12,12,0,0,0,17.37,10.73L64,213.42l26.63,13.31a12,12,0,0,0,10.74,0L128,213.42l26.63,13.31a12,12,0,0,0,10.74,0L192,213.42l26.63,13.31A12,12,0,0,0,236,216V56A20,20,0,0,0,216,36Zm-4,160.58-14.63-7.31a12,12,0,0,0-10.74,0L160,202.58l-26.63-13.31a12,12,0,0,0-10.74,0L96,202.58,69.37,189.27a12,12,0,0,0-10.74,0L44,196.58V60H212ZM62.63,170.73a12,12,0,0,0,16.1-5.36L81.42,160h37.16l2.69,5.37a12,12,0,1,0,21.46-10.74l-32-64a12,12,0,0,0-21.46,0l-32,64A12,12,0,0,0,62.63,170.73ZM106.58,136H93.42L100,122.83ZM144,128a12,12,0,0,1,12-12h4v-4a12,12,0,0,1,24,0v4h4a12,12,0,0,1,0,24h-4v4a12,12,0,0,1-24,0v-4h-4A12,12,0,0,1,144,128Z" />
    </svg>
  ),
  PaperPlane: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 12} height={p.size || 12} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z" />
    </svg>
  ),
  GraduationCap: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 22} height={p.size || 22} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M176,207.24a119,119,0,0,0,16-7.73V240a8,8,0,0,1-16,0Zm11.76-88.43-56-29.87a8,8,0,0,0-7.52,14.12L171,128l17-9.06Zm64-29.87-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V130.67L171,128l-43,22.93L43.83,106l0,0L25,96,128,41.07,231,96l-18.78,10-.06,0L188,118.94a8,8,0,0,1,4,6.93v73.64a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12Z" />
    </svg>
  ),
  Arrow: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
    </svg>
  ),
  Money: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M192,168a40,40,0,0,1-40,40H128V128h24A40,40,0,0,1,192,168ZM112,48a40,40,0,0,0,0,80h16V48Z" opacity="0.2" />
      <path d="M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z" />
    </svg>
  ),
  AI: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M240,124a48,48,0,0,1-32,45.27h0V176a40,40,0,0,1-80,0,40,40,0,0,1-80,0v-6.73h0a48,48,0,0,1,0-90.54V72a40,40,0,0,1,80,0,40,40,0,0,1,80,0v6.73A48,48,0,0,1,240,124Z" opacity="0.2" />
      <path d="M248,124a56.11,56.11,0,0,0-32-50.61V72a48,48,0,0,0-88-26.49A48,48,0,0,0,40,72v1.39a56,56,0,0,0,0,101.2V176a48,48,0,0,0,88,26.49A48,48,0,0,0,216,176v-1.41A56.09,56.09,0,0,0,248,124ZM88,208a32,32,0,0,1-31.81-28.56A55.87,55.87,0,0,0,64,180h8a8,8,0,0,0,0-16H64A40,40,0,0,1,50.67,86.27,8,8,0,0,0,56,78.73V72a32,32,0,0,1,64,0v68.26A47.8,47.8,0,0,0,88,128a8,8,0,0,0,0,16,32,32,0,0,1,0,64Zm104-44h-8a8,8,0,0,0,0,16h8a55.87,55.87,0,0,0,7.81-.56A32,32,0,1,1,168,144a8,8,0,0,0,0-16,47.8,47.8,0,0,0-32,12.26V72a32,32,0,0,1,64,0v6.73a8,8,0,0,0,5.33,7.54A40,40,0,0,1,192,164Zm16-52a8,8,0,0,1-8,8h-4a36,36,0,0,1-36-36V80a8,8,0,0,1,16,0v4a20,20,0,0,0,20,20h4A8,8,0,0,1,208,112ZM60,120H56a8,8,0,0,1,0-16h4A20,20,0,0,0,80,84V80a8,8,0,0,1,16,0v4A36,36,0,0,1,60,120Z" />
    </svg>
  ),
  Mic: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M168,64v64a40,40,0,0,1-40,40h0a40,40,0,0,1-40-40V64a40,40,0,0,1,40-40h0A40,40,0,0,1,168,64Z" opacity="0.2" />
      <path d="M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" />
    </svg>
  ),
  Terminal: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,80V192H40V64H200A16,16,0,0,1,216,80Z" opacity="0.2" />
      <path d="M117.31,134l-72,64a8,8,0,1,1-10.63-12L100,128,34.69,70A8,8,0,1,1,45.32,58l72,64a8,8,0,0,1,0,12ZM216,184H120a8,8,0,0,0,0,16h96a8,8,0,0,0,0-16Z" />
    </svg>
  ),
  Palette: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,127.17a96.48,96.48,0,0,1-2.39,22.18A24,24,0,0,1,198.21,168H152a24,24,0,0,0-24,24,24,24,0,0,1-32,22.61C58.73,201.44,32,169.81,32,128a96,96,0,0,1,95-96C179.84,31.47,223.55,74.35,224,127.17Z" opacity="0.2" />
      <path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z" />
    </svg>
  ),
  Briefcase: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,118.31V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V118.31h0A191.14,191.14,0,0,0,128,144,191.08,191.08,0,0,0,224,118.31Z" opacity="0.2" />
      <path d="M104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112ZM232,72V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8ZM40,72v41.62A184.07,184.07,0,0,0,128,136a184,184,0,0,0,88-22.39V72ZM216,200V131.63A200.25,200.25,0,0,1,128,152a200.19,200.19,0,0,1-88-20.36V200H216Z" />
    </svg>
  ),
  User: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,128a95.76,95.76,0,0,1-31.8,71.37A72,72,0,0,0,128,160a40,40,0,1,0-40-40,40,40,0,0,0,40,40,72,72,0,0,0-64.2,39.37h0A96,96,0,1,1,224,128Z" opacity="0.2" />
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" />
    </svg>
  ),
  Code: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M240,128l-48,40H64L16,128,64,88H192Z" opacity="0.2" />
      <path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z" />
    </svg>
  ),
  Plug: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M76,124l56,56-29,29a24,24,0,0,1-33.94,0L47,186.91A24,24,0,0,1,47,153ZM209,69.09,186.91,47A24,24,0,0,0,153,47L124,76l56,56,29-29A24,24,0,0,0,209,69.09Z" opacity="0.2" />
      <path d="M149.66,138.34a8,8,0,0,0-11.32,0L120,156.69,99.31,136l18.35-18.34a8,8,0,0,0-11.32-11.32L88,124.69,69.66,106.34a8,8,0,0,0-11.32,11.32L64.69,124,41.37,147.31a32,32,0,0,0,0,45.26l5.38,5.37-28.41,28.4a8,8,0,0,0,11.32,11.32l28.4-28.41,5.37,5.38a32,32,0,0,0,45.26,0L132,191.31l6.34,6.35a8,8,0,0,0,11.32-11.32L131.31,168l18.35-18.34A8,8,0,0,0,149.66,138.34Zm-52.29,65a16,16,0,0,1-22.62,0L52.69,181.25a16,16,0,0,1,0-22.62L76,135.31,120.69,180Zm140.29-185a8,8,0,0,0-11.32,0l-28.4,28.41-5.37-5.38a32.05,32.05,0,0,0-45.26,0L124,64.69l-6.34-6.35a8,8,0,0,0-11.32,11.32l80,80a8,8,0,0,0,11.32-11.32L191.31,132l23.32-23.31a32,32,0,0,0,0-45.26l-5.38-5.37,28.41-28.4A8,8,0,0,0,237.66,18.34Zm-34.35,79L180,120.69,135.31,76l23.32-23.31a16,16,0,0,1,22.62,0l22.06,22A16,16,0,0,1,203.31,97.37Z" />
    </svg>
  ),
  Scales: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M56,88l32,80c0,17.67-20,24-32,24s-32-6.33-32-24ZM200,56l-32,80c0,17.67,20,24,32,24s32-6.33,32-24Z" opacity="0.2" />
      <path d="M239.43,133l-32-80h0a8,8,0,0,0-9.16-4.84L136,62V40a8,8,0,0,0-16,0V65.58L54.26,80.19A8,8,0,0,0,48.57,85h0v.06L16.57,165a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133ZM56,184c-7.53,0-22.76-3.61-23.93-14.64L56,109.54l23.93,59.82C78.76,180.39,63.53,184,56,184Zm144-32c-7.53,0-22.76-3.61-23.93-14.64L200,77.54l23.93,59.82C222.76,148.39,207.53,152,200,152Z" />
    </svg>
  ),
  GitHub: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 24 24" className={p.className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
  Globe: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm78.36,64H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM216,128a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM128,43a115.27,115.27,0,0,1,26,45H102A115.11,115.11,0,0,1,128,43ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48Zm50.35,61.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z" />
    </svg>
  ),
}

// ─── Explore More Cards ───────────────────────────────────────────────────────

const exploreCards = [
  { href: '/features/courses', label: 'Courses', desc: 'Block-based editor with video, docs, and code blocks.', icon: Icon.Book },
  { href: '/features/payments', label: 'Payments', desc: 'Accept payments in 40+ countries with 0% platform fees.', icon: Icon.Money },
  { href: '/features/ai', label: 'AI Tools', desc: 'AI study assistant, playgrounds, and content generation.', icon: Icon.AI },
  { href: '/features/communities', label: 'Communities', desc: 'Threaded forums with upvotes and moderation.', icon: Icon.Chat },
  { href: '/features/podcasts', label: 'Podcasts', desc: 'Host and distribute to Apple Podcasts, Spotify, and more.', icon: Icon.Mic },
  { href: '/code', label: 'Code', desc: 'Real code playgrounds with execution and auto-grading.', icon: Icon.Terminal },
  { href: '/creators', label: 'For Creators', desc: 'Build and monetize your online academy.', icon: Icon.Palette },
  { href: '/business', label: 'For Business', desc: 'Internal training, onboarding, and compliance.', icon: Icon.Briefcase },
  { href: '/personal', label: 'For Personal Use', desc: 'AI study tools, flashcards, and progress tracking.', icon: Icon.User },
  { href: '/developers', label: 'For Developers', desc: 'REST API, CLI, self-hosting, and open-source.', icon: Icon.Code },
  { href: '/agencies', label: 'For Agencies', desc: 'White-label LMS for deploying client learning platforms.', icon: Icon.Building },
  { href: '/integrations', label: 'Integrations', desc: 'Connect YouTube, Vimeo, Figma, Loom, and more.', icon: Icon.Plug },
  { href: '/pricing', label: 'Pricing', desc: 'Free to start. Transparent plans for every scale.', icon: Icon.Money },
  { href: '/compare/closed-source', label: 'Compare', desc: 'See how StudyVerse stacks up against alternatives.', icon: Icon.Scales },
  { href: '/enterprise', label: 'Enterprise', desc: 'Multi-tenancy, SSO, RBAC, and dedicated support.', icon: Icon.Building },
]

// ─── Footer Links ─────────────────────────────────────────────────────────────

const footerLinks = [
  {
    title: 'Product',
    links: [
      { label: 'Creators', href: '/creators' },
      { label: 'Academia', href: '/academia' },
      { label: 'Personal', href: '/personal' },
      { label: 'Business', href: '/business' },
      { label: 'Agencies', href: '/agencies' },
      { label: 'Developers', href: '/developers' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Features',
    links: [
      { label: 'Courses', href: '/features/courses' },
      { label: 'AI', href: '/features/ai' },
      { label: 'Payments', href: '/features/payments' },
      { label: 'Communities', href: '/features/communities' },
      { label: 'Podcasts', href: '/features/podcasts' },
      { label: 'Integrations', href: '/integrations' },
    ],
  },
  {
    title: 'Compare',
    links: [
      { label: 'StudyVerse vs Udemy', href: '/compare/closed-source/udemy' },
      { label: 'StudyVerse vs Moodle', href: '/compare/open-source/moodle' },
      { label: 'StudyVerse vs Teachable', href: '/compare/closed-source/teachable' },
      { label: 'StudyVerse vs Open edX', href: '/compare/open-source/open-edx' },
      { label: 'StudyVerse vs Thinkific', href: '/compare/closed-source/thinkific' },
      { label: 'StudyVerse vs Canvas', href: '/compare/open-source/canvas-lms' },
      { label: 'StudyVerse vs Kajabi', href: '/compare/closed-source/kajabi' },
      { label: 'StudyVerse vs Skool', href: '/compare/closed-source/skool' },
      { label: 'StudyVerse vs Podia', href: '/compare/closed-source/podia' },
      { label: 'StudyVerse vs Coursera', href: '/compare/closed-source/coursera' },
    ],
  },
  {
    title: 'Alternatives',
    links: [
      { label: 'Udemy Alternative', href: '/alternative/udemy' },
      { label: 'Teachable Alternative', href: '/alternative/teachable' },
      { label: 'Thinkific Alternative', href: '/alternative/thinkific' },
      { label: 'Kajabi Alternative', href: '/alternative/kajabi' },
      { label: 'Skool Alternative', href: '/alternative/skool' },
      { label: 'Podia Alternative', href: '/alternative/podia' },
      { label: 'Coursera Alternative', href: '/alternative/coursera' },
      { label: 'Moodle Alternative', href: '/alternative/moodle' },
      { label: 'Open edX Alternative', href: '/alternative/open-edx' },
      { label: 'Canvas LMS Alternative', href: '/alternative/canvas' },
      { label: 'Skillshare Alternative', href: '/alternative/skillshare' },
      { label: 'Mighty Networks Alternative', href: '/alternative/mighty-networks' },
      { label: 'LearnWorlds Alternative', href: '/alternative/learnworlds' },
      { label: 'Circle Alternative', href: '/alternative/circle' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: 'https://docs.learnhouse.app', external: true },
      { label: 'University', href: 'https://university.learnhouse.io', external: true },
      { label: 'GitHub', href: 'https://github.com/learnhouse/learnhouse', external: true },
      { label: 'Changelog', href: 'https://github.com/learnhouse/learnhouse/releases', external: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Security', href: '/security' },
      { label: 'Cookie Policy', href: '/privacy' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

// ─── Feature Cards Data ───────────────────────────────────────────────────────

const featureCards = [
  {
    icon: <Icon.Building size={28} className="text-black/70" />,
    title: 'Multi-Department',
    desc: 'Organize courses across faculties, departments, and programs. Each with its own space, branding, and permissions.',
    bg: 'linear-gradient(135deg, rgba(0,0,0,0.07) 2px, transparent 2px, transparent 4px, rgba(0,0,0,0.04) 4px, rgba(0,0,0,0.04) 5px, transparent 5px, transparent 10px, rgba(0,0,0,0.07) 10px, rgba(0,0,0,0.07) 12px, transparent 12px)',
    bgSize: '20px 20px',
  },
  {
    icon: <Icon.Users size={28} className="text-black/70" />,
    title: 'Student Management',
    desc: 'Enroll students in bulk, manage cohorts, track attendance, and monitor academic progress across your institution.',
    bg: 'repeating-linear-gradient(135deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 8px)',
    bgSize: '12px 12px',
  },
  {
    icon: <Icon.Chart size={28} className="text-black/70" />,
    title: 'Institutional Analytics',
    desc: "Get a bird's-eye view of engagement, completion rates, and performance metrics across your entire institution.",
    bg: 'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)',
    bgSize: '24px 24px',
  },
  {
    icon: <Icon.Shield size={28} className="text-black/70" />,
    title: 'Security & Compliance',
    desc: 'Enterprise-grade security with SSO, role-based access, data privacy controls, and compliance-ready infrastructure.',
    bg: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.07) 0px, rgba(0,0,0,0.07) 1px, transparent 1px, transparent 6px)',
    bgSize: '6px 6px',
  },
]

// ─── Departments Data ─────────────────────────────────────────────────────────

const departments = [
  { color: 'bg-blue-400', name: 'Computer Science', count: '24' },
  { color: 'bg-emerald-400', name: 'Business Administration', count: '18' },
  { color: 'bg-amber-400', name: 'Liberal Arts', count: '31' },
]

// ─── Roles Data ───────────────────────────────────────────────────────────────

const roles = [
  { color: 'bg-red-400', name: 'Admin', desc: 'Full access', count: '3' },
  { color: 'bg-blue-400', name: 'Instructor', desc: 'Courses, Grading, Analytics', count: '47' },
  { color: 'bg-emerald-400', name: 'Teaching Assistant', desc: 'Grading, Communities', count: '82' },
  { color: 'bg-amber-400', name: 'Student', desc: 'Courses, Submissions', count: '2840' },
]

// ─── Analytics Stats Data ─────────────────────────────────────────────────────

const stats = [
  { label: 'Active Students', value: '2,840', change: '+12%' },
  { label: 'Courses', value: '186', change: '+8' },
  { label: 'Completion Rate', value: '78%', change: '+5%' },
  { label: 'Avg. Engagement', value: '4.2h', change: '+18%' },
]

const enrollmentBars = [
  { height: '40%' },
  { height: '52%' },
  { height: '48%' },
  { height: '65%' },
  { height: '58%' },
  { height: '78%' },
]

// ─── Assignment Submissions Data ──────────────────────────────────────────────

const submissions = [
  { name: 'Emily Chen', status: 'Graded', grade: 'A', gradeColor: 'text-green-400', bg: 'bg-green-500/20', ring: 'ring-green-500/20' },
  { name: 'James Wilson', status: 'Graded', grade: 'B+', gradeColor: 'text-blue-400', bg: 'bg-blue-500/20', ring: 'ring-blue-500/20' },
  { name: 'Maria Santos', status: 'AI Review', grade: '...', gradeColor: 'text-purple-400', bg: 'bg-purple-500/10', ring: 'ring-purple-500/20' },
  { name: 'David Park', status: 'Pending', grade: '—', gradeColor: 'text-white/30', bg: 'bg-white/5', ring: 'ring-white/5' },
]

// ─── Scattered Graduation Cap Icons (Roles section) ───────────────────────────

const scatteredCaps = [
  { size: 22, top: '8%', left: '5%', rotate: '25deg' },
  { size: 18, top: '20%', right: '8%', rotate: '-15deg' },
  { size: 26, top: '55%', left: '9%', rotate: '40deg' },
  { size: 20, top: '72%', right: '6%', rotate: '-30deg' },
  { size: 16, top: '35%', left: '20%', rotate: '10deg' },
  { size: 24, top: '85%', left: '16%', rotate: '-20deg' },
  { size: 20, top: '10%', right: '24%', rotate: '35deg' },
  { size: 18, top: '80%', right: '20%', rotate: '-45deg' },
  { size: 28, top: '42%', right: '4%', rotate: '15deg' },
]

// ─── Scattered Chat Icons (AI Assistant section) ──────────────────────────────

const scatteredChats = [
  { size: 32, top: '10%', left: '6%' },
  { size: 24, top: '18%', right: '10%', scaleX: -1 },
  { size: 20, top: '50%', left: '10%' },
  { size: 28, top: '65%', right: '5%', scaleX: -1 },
  { size: 18, top: '30%', left: '22%', scaleX: -1 },
  { size: 26, top: '75%', left: '18%' },
  { size: 30, top: '8%', right: '28%' },
  { size: 16, top: '82%', right: '22%', scaleX: -1 },
  { size: 22, top: '40%', right: '4%' },
  { size: 34, top: '88%', left: '42%', scaleX: -1 },
  { size: 14, top: '14%', left: '38%' },
  { size: 26, top: '55%', right: '18%', scaleX: -1 },
]

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AcademiaPage() {
  return (
    <main className="h-full bg-white relative">
      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.12]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.8) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* ═══ Hero Section ═══ */}
      <section className="relative -mt-[52px] min-h-[90vh] bg-black overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #002147 0%, #003066 40%, #001a3d 100%)' }} />
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(120,165,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(120,165,255,0.6) 1px, transparent 1px), linear-gradient(rgba(120,165,255,0.3) 0.5px, transparent 0.5px), linear-gradient(90deg, rgba(120,165,255,0.3) 0.5px, transparent 0.5px)',
              backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(120,165,255,0.9) 1.5px, transparent 1.5px)',
              backgroundSize: '120px 120px',
            }}
          />
          <div className="absolute inset-0" style={{ opacity: 1 }}>
            <Image
              alt="StudyVerse feature preview"
              fill
              className="object-cover object-top scale-110"
              sizes="100vw"
              src={nextImg('/new/illustrations/academia.png')}
            />
          </div>
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 pt-32 md:pt-44 pb-32 md:pb-44 px-6 md:px-12 lg:px-20">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-white font-black text-[36px] md:text-[60px] lg:text-[76px] leading-[1.05] tracking-tight max-w-4xl">
              Empower your<br />institution.
            </h1>
            <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-start gap-10 md:justify-end">
              <div className="flex-1 h-px bg-white/40 mt-3" />
              <div className="max-w-lg">
                <p className="text-white/80 text-base md:text-lg leading-relaxed font-medium">
                  A modern learning platform built for universities, schools, and academic institutions. Manage curriculum, track student progress, and deliver world-class education — all in one place.
                </p>
                <div className="flex flex-row space-x-3 mt-8">
                  <Link className="px-5 py-2 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors" href="/signup?ref=academia">Get Started</Link>
                  <Link className="px-5 py-2 text-[15px] font-bold border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors" href="/pricing">See Plans</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Feature Cards (4 cards) ═══ */}
      <div className="px-6 md:px-12 lg:px-20 -mt-10 relative z-20">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-x divide-y md:divide-y-0 divide-neutral-100/50">
            {featureCards.map((card, i) => (
              <div key={i} className="p-8 bg-white relative overflow-hidden">
                <div
                  className="absolute top-0 left-0 right-0 h-[50%] pointer-events-none"
                  style={{
                    backgroundImage: card.bg,
                    backgroundSize: card.bgSize,
                    maskImage: 'linear-gradient(to bottom, black, transparent)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
                  }}
                />
                <div className="relative z-10">
                  {card.icon}
                  <h3 className="mt-5 text-lg font-bold text-black">{card.title}</h3>
                  <p className="mt-2 text-sm text-black/50 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ Curriculum Section ═══ */}
      <div className="h-6 md:h-10" />
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden relative bg-white p-10 md:p-16">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            {/* Left: Text */}
            <div className="max-w-xl">
              <h2 className="text-black font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight">
                Your curriculum.<br />Fully structured.
              </h2>
              <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
                Design and manage your entire academic curriculum from a single dashboard. Create courses, assign instructors, set prerequisites, and organize semesters — everything your institution needs.
              </p>
              <Link className="inline-block mt-6 px-6 py-3 text-[15px] font-bold bg-black text-white rounded-lg hover:bg-black/85 transition-colors" href="/signup?ref=academia">
                Get Started
              </Link>
            </div>
            {/* Right: Mockup */}
            <div className="flex-shrink-0 hidden md:flex flex-col gap-3 w-[340px]">
              {/* Departments card */}
              <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold text-black/40 uppercase tracking-wide">Departments</p>
                  <Icon.Building size={14} className="text-black/20" />
                </div>
                {departments.map((dept) => (
                  <div key={dept.name} className="flex items-center gap-3 py-2">
                    <div className={`w-2 h-2 rounded-full ${dept.color}`} />
                    <p className="text-sm font-medium text-black/70 flex-1 truncate">{dept.name}</p>
                    <span className="text-[11px] font-bold text-black/30">{dept.count}</span>
                  </div>
                ))}
              </div>
              {/* Course card */}
              <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon.Book size={16} className="text-black/40" />
                    <p className="text-sm font-bold text-black">CS 301 — Algorithms</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3 text-[11px] text-black/40 font-medium">
                  <span>Fall 2026</span>
                  <span>·</span>
                  <span>Prof. Williams</span>
                  <span>·</span>
                  <span>142 students</span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-neutral-200 overflow-hidden">
                    <div className="h-full w-[65%] rounded-full bg-blue-400" />
                  </div>
                  <span className="text-[10px] font-bold text-black/30">65%</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex -space-x-1.5">
                    <div className="w-5 h-5 rounded-full bg-blue-200 border-2 border-white" />
                    <div className="w-5 h-5 rounded-full bg-emerald-200 border-2 border-white" />
                    <div className="w-5 h-5 rounded-full bg-rose-200 border-2 border-white" />
                    <div className="w-5 h-5 rounded-full bg-amber-200 border-2 border-white" />
                  </div>
                  <span className="text-[10px] font-medium text-black/25">+138 enrolled</span>
                </div>
              </div>
            </div>
          </div>
          {/* Background pattern */}
          <div
            className="absolute top-0 left-0 right-0 h-[50%] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(45deg, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(-45deg, rgba(0,0,0,0.04) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
              maskImage: 'linear-gradient(to bottom, black, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
            }}
          />
        </div>
      </section>

      {/* ═══ AI Assessment Section ═══ */}
      <div className="h-6 md:h-10" />
      <section className="px-6 md:px-12 lg:px-20">
        <div
          className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden relative"
          style={{ background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%), radial-gradient(105.16% 105.16% at 50% -5.16%, rgba(255, 255, 255, 0.18) 0%, rgba(0, 0, 0, 0) 100%), rgb(2 1 25 / 98%)' }}
        >
          <div className="relative z-10 flex flex-col lg:flex-row min-h-[480px]">
            {/* Left: Text */}
            <div className="p-10 md:p-16 lg:w-[45%] flex-shrink-0 flex flex-col justify-center">
              <div
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold mb-5 w-fit text-purple-300"
                style={{ background: 'conic-gradient(from 32deg at 53.75% 50%, rgb(35, 40, 93) 4deg, rgba(20, 0, 52, 0.95) 59deg, rgba(164, 45, 238, 0.88) 281deg)' }}
              >
                <Icon.Sparkle size={14} />
                StudyVerse AI
              </div>
              <h2 className="text-white font-black text-[32px] md:text-[44px] leading-[1.08] tracking-tight">
                AI-assisted<br />assessment.
              </h2>
              <p className="mt-4 text-white/45 text-base md:text-lg leading-relaxed font-medium">
                Save hours of manual grading. AI helps instructors evaluate assignments, provide detailed feedback, and identify students who need extra support — all while maintaining academic integrity.
              </p>
              <Link className="inline-block mt-8 px-6 py-3 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors w-fit" href="/signup?ref=academia">
                Learn More
              </Link>
            </div>
            {/* Right: Mockup */}
            <div className="flex-1 p-6 md:p-10 lg:py-10 lg:pr-10 lg:pl-0">
              <div className="h-full flex rounded-xl overflow-hidden ring-1 ring-inset ring-white/10">
                {/* Submissions list */}
                <div className="flex-1 bg-white/[0.03] p-5 border-r border-white/10 hidden md:block">
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ background: 'conic-gradient(from 32deg at 53.75% 50%, rgb(35, 40, 93) 4deg, rgba(20, 0, 52, 0.95) 59deg, rgba(164, 45, 238, 0.88) 281deg)' }}
                    >
                      <Icon.Assignment size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Assignment Submissions</p>
                      <p className="text-[11px] text-white/30">CS 301 · Midterm Project</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {submissions.map((sub) => (
                      <div key={sub.name} className={`rounded-lg px-3 py-2.5 ${sub.bg} ring-1 ring-inset ${sub.ring}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-white/10" />
                            <p className="text-xs font-medium text-white/70">{sub.name}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-white/25 font-medium">{sub.status}</span>
                            <span className={`text-xs font-bold ${sub.gradeColor}`}>{sub.grade}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* AI Feedback chat */}
                <div className="w-full md:w-[220px] bg-white/[0.02] flex flex-col">
                  <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
                    <Icon.Sparkle size={14} className="text-purple-400" />
                    <p className="text-xs font-bold text-white/60">AI Feedback</p>
                  </div>
                  <div className="flex-1 p-3 space-y-2.5 overflow-hidden">
                    <div className="bg-white/5 ring-1 ring-inset ring-white/10 rounded-lg rounded-bl-sm px-3 py-2 max-w-[90%]">
                      <p className="text-[10px] text-white/70 leading-relaxed">Strong implementation of the sorting algorithm. Code is well-structured and handles edge cases.</p>
                    </div>
                    <div className="bg-purple-600/60 rounded-lg rounded-br-sm px-3 py-2 ml-auto max-w-[85%]">
                      <p className="text-[10px] text-white leading-relaxed">What about time complexity?</p>
                    </div>
                    <div className="bg-white/5 ring-1 ring-inset ring-white/10 rounded-lg rounded-bl-sm px-3 py-2 max-w-[90%]">
                      <p className="text-[10px] text-white/70 leading-relaxed">The solution achieves O(n log n) average case. Consider noting the worst-case scenario in feedback.</p>
                    </div>
                  </div>
                  <div className="p-3 border-t border-white/10">
                    <div className="flex items-center gap-2 bg-white/[0.03] ring-1 ring-inset ring-white/10 rounded-lg px-3 py-2">
                      <p className="text-[10px] text-white/20 flex-1">Ask about this submission...</p>
                      <Icon.PaperPlane size={12} className="text-purple-400/50" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow effects */}
          <div className="absolute top-0 left-0 w-[500px] h-[500px] pointer-events-none z-[1]" style={{ background: 'radial-gradient(ellipse at top left, rgba(164,45,238,0.15) 0%, transparent 60%)' }} />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] pointer-events-none z-[1]" style={{ background: 'radial-gradient(ellipse at bottom right, rgba(35,40,93,0.3) 0%, transparent 60%)' }} />
        </div>
      </section>

      {/* ═══ Roles & Permissions Section ═══ */}
      <div className="h-6 md:h-10" />
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden relative bg-white p-10 md:p-16">
          <div className="relative z-10 flex flex-col lg:flex-row-reverse lg:items-center lg:justify-between gap-10">
            {/* Right (visually left): Text */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-600 rounded-lg px-2.5 py-1 text-xs font-bold mb-5 w-fit">
                <Icon.UserGear size={14} />
                Roles &amp; Permissions
              </div>
              <h2 className="text-black font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight">
                The right access<br />for everyone.
              </h2>
              <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
                Admins, deans, instructors, teaching assistants, students — everyone gets tailored access. Define custom roles, set granular permissions, and keep your institution organized and secure.
              </p>
              <Link className="inline-block mt-6 px-6 py-3 text-[15px] font-bold bg-black text-white rounded-lg hover:bg-black/85 transition-colors" href="/signup?ref=academia">
                Get Started
              </Link>
            </div>
            {/* Left (visually right): Mockup */}
            <div className="flex-shrink-0 hidden md:flex flex-col gap-3 w-[340px]">
              <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold text-black/40 uppercase tracking-wide">Roles</p>
                  <Icon.UserGear size={14} className="text-black/20" />
                </div>
                {roles.map((role) => (
                  <div key={role.name} className="flex items-center gap-3 py-2.5 border-b border-neutral-100/50 last:border-0">
                    <div className={`w-2 h-2 rounded-full ${role.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-black/70">{role.name}</p>
                      <p className="text-[10px] text-black/30 truncate">{role.desc}</p>
                    </div>
                    <span className="text-[11px] font-bold text-black/30">{role.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Scattered graduation cap icons */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
            {scatteredCaps.map((cap, i) => (
              <div
                key={i}
                className="absolute text-black"
                style={{
                  top: cap.top,
                  left: cap.left,
                  right: cap.right,
                  transform: `rotate(${cap.rotate})`,
                }}
              >
                <Icon.GraduationCap size={cap.size} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Analytics Section ═══ */}
      <div className="h-6 md:h-10" />
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden relative bg-white p-10 md:p-16">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            {/* Left: Text */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 bg-teal-500/10 text-teal-600 rounded-lg px-2.5 py-1 text-xs font-bold mb-5 w-fit">
                <Icon.Analytics size={14} />
                Analytics
              </div>
              <h2 className="text-black font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight">
                Data-driven<br />decisions.
              </h2>
              <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
                Track enrollment trends, course completion rates, student engagement, and instructor performance. Get actionable insights to improve outcomes across your entire institution.
              </p>
              <Link className="inline-block mt-6 px-6 py-3 text-[15px] font-bold bg-black text-white rounded-lg hover:bg-black/85 transition-colors" href="/signup?ref=academia">
                Get Started
              </Link>
            </div>
            {/* Right: Mockup */}
            <div className="flex-shrink-0 hidden md:flex flex-col gap-3 w-[340px]">
              {/* Stats grid */}
              <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4">
                <p className="text-xs font-bold text-black/40 uppercase tracking-wide mb-4">Institution Overview</p>
                <div className="grid grid-cols-2 gap-3">
                  {stats.map((stat) => (
                    <div key={stat.label} className="bg-white rounded-lg p-3 ring-1 ring-inset ring-neutral-100">
                      <p className="text-[10px] text-black/30 font-medium">{stat.label}</p>
                      <p className="text-lg font-bold text-black mt-0.5">{stat.value}</p>
                      <p className="text-[10px] font-bold text-emerald-500 mt-0.5">{stat.change}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Enrollment trend chart */}
              <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold text-black/40">Enrollment Trend</p>
                  <span className="text-[10px] font-medium text-black/25">Last 6 months</span>
                </div>
                <div className="flex items-end gap-1.5 h-16">
                  {enrollmentBars.map((bar, i) => (
                    <div key={i} className="flex-1 rounded-t-sm bg-teal-400/70" style={{ height: bar.height }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Background pattern */}
          <div
            className="absolute top-0 left-0 right-0 h-[50%] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
              maskImage: 'linear-gradient(to bottom, black, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
            }}
          />
        </div>
      </section>

      {/* ═══ AI Assistant Section ═══ */}
      <div className="h-6 md:h-10" />
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden bg-white relative z-10">
          {/* Scattered chat icons */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.04]">
            {scatteredChats.map((chat, i) => (
              <div
                key={i}
                className="absolute text-black"
                style={{
                  top: chat.top,
                  left: chat.left,
                  right: chat.right,
                  transform: chat.scaleX ? 'scaleX(-1)' : undefined,
                }}
              >
                <Icon.Chat size={chat.size} />
              </div>
            ))}
          </div>
          {/* Header */}
          <div className="pt-10 md:pt-14 px-8 md:px-12 text-center relative z-20">
            <div
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold mb-4 text-purple-300"
              style={{ background: 'conic-gradient(from 32deg at 53.75% 50%, rgb(35, 40, 93) 4deg, rgba(20, 0, 52, 0.95) 59deg, rgba(164, 45, 238, 0.88) 281deg)' }}
            >
              <Icon.Sparkle size={14} />
              StudyVerse AI
            </div>
            <h3 className="text-black font-black text-[28px] md:text-[36px] leading-[1.1] tracking-tight">
              An AI assistant for your institution.
            </h3>
            <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium max-w-2xl mx-auto">
              Students get instant help with course material. Instructors get grading assistance. Administrators get institutional insights — all powered by context-aware AI.
            </p>
          </div>
          {/* Chat mockup */}
          <div className="relative h-[300px] md:h-[380px] overflow-hidden mt-2">
            <div className="absolute left-1/2 -translate-x-1/2 top-4 w-[440px] max-w-[90%]">
              <div className="rounded-xl bg-neutral-50 border border-neutral-200 overflow-hidden shadow-sm">
                {/* Chat header */}
                <div className="px-4 py-3 border-b border-neutral-100 flex items-center gap-2.5">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: 'conic-gradient(from 32deg at 53.75% 50%, rgb(35, 40, 93) 4deg, rgba(20, 0, 52, 0.95) 59deg, rgba(164, 45, 238, 0.88) 281deg)' }}
                  >
                    <Icon.Chat size={14} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-black">Institutional Assistant</p>
                    <p className="text-[10px] text-black/30">CS 301 · Algorithms</p>
                  </div>
                </div>
                {/* Chat messages */}
                <div className="p-4 space-y-3">
                  <div className="flex justify-end">
                    <div className="bg-black rounded-xl rounded-br-sm px-4 py-2.5 max-w-[75%]">
                      <p className="text-xs text-white leading-relaxed">Can you explain the difference between BFS and DFS?</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-white border border-neutral-100 rounded-xl rounded-bl-sm px-4 py-2.5 max-w-[80%] shadow-sm">
                      <p className="text-xs text-black/70 leading-relaxed">BFS (Breadth-First Search) explores nodes level by level using a queue, making it ideal for finding the shortest path. DFS (Depth-First Search) goes as deep as possible along each branch using a stack, which is useful for topological sorting and cycle detection.</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-black rounded-xl rounded-br-sm px-4 py-2.5 max-w-[75%]">
                      <p className="text-xs text-white leading-relaxed">Which one is better for maze solving?</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-white border border-neutral-100 rounded-xl rounded-bl-sm px-4 py-3 shadow-sm">
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" style={{ animationDelay: '0.2s' }} />
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" style={{ animationDelay: '0.4s' }} />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Input */}
                <div className="px-4 pb-4">
                  <div className="flex items-center gap-2 bg-neutral-100 rounded-lg px-3 py-2.5">
                    <p className="text-xs text-black/25 flex-1">Ask about this course...</p>
                    <Icon.PaperPlane size={14} className="text-black/15" />
                  </div>
                </div>
              </div>
            </div>
            {/* Fade gradients */}
            <div className="absolute bottom-0 left-0 right-0 h-[40%] z-10" style={{ background: 'linear-gradient(to top, white, transparent)' }} />
            <div className="absolute top-0 bottom-0 left-0 w-[10%] z-10" style={{ background: 'linear-gradient(to right, white, transparent)' }} />
            <div className="absolute top-0 bottom-0 right-0 w-[10%] z-10" style={{ background: 'linear-gradient(to left, white, transparent)' }} />
          </div>
        </div>
      </section>

      {/* ═══ CTA Section ═══ */}
      <div className="h-10 md:h-16" />
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden relative">
          <img
            alt="Built for institutions"
            loading="lazy"
            className="w-full h-auto block"
            src={nextImg('/new/illustrations/cta.png')}
          />
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-10 md:pt-16 px-6">
            <h2 className="text-white font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight text-center">
              Built for institutions
            </h2>
            <p className="mt-4 text-white/70 text-base md:text-lg leading-relaxed font-medium max-w-2xl text-center">
              Get enterprise-grade features, dedicated support, and custom onboarding for your university or school.
            </p>
            <div className="mt-8 flex flex-row justify-center gap-3">
              <Link className="px-6 py-2.5 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors" href="/contact?subject=business">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Explore More ═══ */}
      <div className="h-16 md:h-24" />
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-black font-black text-[22px] md:text-[28px] tracking-tight">Explore more</h3>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {exploreCards.map((card) => {
              const CardIcon = card.icon
              return (
                <Link key={card.href} className="group flex flex-col items-center text-center gap-2 px-4 py-5 rounded-xl bg-white nice-shadow hover:scale-[1.03] transition-transform" href={card.href}>
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black/50 group-hover:text-black transition-colors">
                    <CardIcon size={18} />
                  </div>
                  <div>
                    <span className="text-[13px] font-bold text-black flex items-center justify-center gap-1">
                      {card.label}
                      <Icon.Arrow size={11} className="text-black/25 group-hover:text-black transition-colors" />
                    </span>
                    <p className="mt-0.5 text-[11px] text-black/35 font-medium leading-snug line-clamp-2">{card.desc}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══ Footer ═══ */}
      <footer className="relative bg-white overflow-hidden mt-16">
        <div
          className="absolute bottom-0 left-0 right-0 h-[60%] opacity-[0.12] pointer-events-none"
          style={{
            maskImage: 'linear-gradient(to top, black 10%, transparent)',
            WebkitMaskImage: 'linear-gradient(to top, black 10%, transparent)',
            backgroundImage:
              'linear-gradient(rgba(0,0,0,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.4) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.2) 0.5px, transparent 0.5px), linear-gradient(90deg, rgba(0,0,0,0.2) 0.5px, transparent 0.5px)',
            backgroundSize: '80px 80px, 80px 80px, 16px 16px, 16px 16px',
          }}
        />
        <div className="container mx-auto px-6 pt-16 pb-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between gap-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-x-8 gap-y-8 flex-1">
              {footerLinks.map((col) => (
                <div key={col.title} className="space-y-3">
                  <h3 className="font-medium text-neutral-900 text-xs uppercase tracking-wider">{col.title}</h3>
                  <ul className="space-y-2">
                    {col.links.map((link: any) => (
                      <li key={link.label}>
                        <a
                          className="text-neutral-400 hover:text-neutral-600 text-sm transition-colors"
                          href={link.href}
                          {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="flex md:flex-col items-start gap-4">
              <a href="https://twitter.com/learnhouseapp" target="_blank" rel="noopener noreferrer" className="text-neutral-300 hover:text-neutral-500 transition-colors" aria-label="Follow us on X">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><title>X</title><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>
              </a>
              <a href="https://github.com/learnhouse/learnhouse" target="_blank" rel="noopener noreferrer" className="text-neutral-300 hover:text-neutral-500 transition-colors" aria-label="Visit our GitHub">
                <Icon.GitHub size={20} className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/company/learnhouseapp" target="_blank" rel="noopener noreferrer" className="text-neutral-300 hover:text-neutral-500 transition-colors" aria-label="Follow us on LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href="http://learnhouse.to/discord" target="_blank" rel="noopener noreferrer" className="text-neutral-300 hover:text-neutral-500 transition-colors" aria-label="Join our Discord">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><title>Discord</title><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" /></svg>
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-2">
            <iframe src="https://learnhouse.betteruptime.com/badge?theme=light" width="200" height="30" frameBorder="0" scrolling="no" style={{ colorScheme: 'normal', display: 'block' }} />
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white nice-shadow">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5 flex-shrink-0 text-[#3DA639]"><title>Open Source Initiative</title><path d="M11.959.447A11.938 11.938 0 000 12.407c0 5.576 3.874 10.097 7.783 11.114.193.05.392-.05.467-.234l2.771-6.822a.396.396 0 00-.246-.528C9.365 15.47 8.53 14.32 8.48 12.4c-.024-1.828 1.5-3.45 3.561-3.447 1.931.003 3.479 1.632 3.479 3.453 0 .966-.203 1.687-.575 2.238-.371.552-.922.951-1.695 1.239a.396.396 0 00-.23.515l2.685 6.903a.396.396 0 00.465.24C20.163 22.534 24 18.062 24 12.406 24 5.804 18.603.447 11.959.447z" /></svg>
                <div>
                  <p className="text-[12px] font-bold leading-tight text-neutral-900">Open Source</p>
                  <p className="text-[10px] font-medium leading-snug mt-0.5 text-black/30">AGPLv3 licensed, self-hostable</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white nice-shadow">
                <svg viewBox="0 0 24 24" className="h-5 w-5 flex-shrink-0" aria-label="European Union" role="img">
                  <circle cx="12" cy="12" r="12" fill="#003399" />
                  <polygon points="12.000,3.650 12.257,4.446 13.094,4.445 12.416,4.935 12.676,5.730 12.000,5.237 11.324,5.730 11.584,4.935 10.906,4.445 11.743,4.446" fill="#FFCC00" />
                  <polygon points="15.600,4.615 15.857,5.411 16.694,5.410 16.016,5.900 16.276,6.695 15.600,6.202 14.924,6.695 15.184,5.900 14.506,5.410 15.343,5.411" fill="#FFCC00" />
                  <polygon points="18.235,7.250 18.492,8.046 19.329,8.045 18.651,8.535 18.911,9.330 18.235,8.837 17.559,9.330 17.819,8.535 17.141,8.045 17.978,8.046" fill="#FFCC00" />
                  <polygon points="19.200,10.850 19.457,11.646 20.294,11.645 19.616,12.135 19.876,12.930 19.200,12.437 18.524,12.930 18.784,12.135 18.106,11.645 18.943,11.646" fill="#FFCC00" />
                  <polygon points="18.235,14.450 18.492,15.246 19.329,15.245 18.651,15.735 18.911,16.530 18.235,16.037 17.559,16.530 17.819,15.735 17.141,15.245 17.978,15.246" fill="#FFCC00" />
                  <polygon points="15.600,17.085 15.857,17.881 16.694,17.880 16.016,18.370 16.276,19.165 15.600,18.672 14.924,19.165 15.184,18.370 14.506,17.880 15.343,17.881" fill="#FFCC00" />
                  <polygon points="12.000,18.050 12.257,18.846 13.094,18.845 12.416,19.335 12.676,20.130 12.000,19.637 11.324,20.130 11.584,19.335 10.906,18.845 11.743,18.846" fill="#FFCC00" />
                  <polygon points="8.400,17.085 8.657,17.881 9.494,17.880 8.816,18.370 9.076,19.165 8.400,18.672 7.724,19.165 7.984,18.370 7.306,17.880 8.143,17.881" fill="#FFCC00" />
                  <polygon points="5.765,14.450 6.022,15.246 6.859,15.245 6.181,15.735 6.441,16.530 5.765,16.037 5.089,16.530 5.349,15.735 4.671,15.245 5.508,15.246" fill="#FFCC00" />
                  <polygon points="4.800,10.850 5.057,11.646 5.894,11.645 5.216,12.135 5.476,12.930 4.800,12.437 4.124,12.930 4.384,12.135 3.706,11.645 4.543,11.646" fill="#FFCC00" />
                  <polygon points="5.765,7.250 6.022,8.046 6.859,8.045 6.181,8.535 6.441,9.330 5.765,8.837 5.089,9.330 5.349,8.535 4.671,8.045 5.508,8.046" fill="#FFCC00" />
                  <polygon points="8.400,4.615 8.657,5.411 9.494,5.410 8.816,5.900 9.076,6.695 8.400,6.202 7.724,6.695 7.984,5.900 7.306,5.410 8.143,5.411" fill="#FFCC00" />
                </svg>
                <div>
                  <p className="text-[12px] font-bold leading-tight text-neutral-900">GDPR Ready</p>
                  <p className="text-[10px] font-medium leading-snug mt-0.5 text-black/30">EU data protection compliant</p>
                </div>
              </div>
              <a href="https://www.g2.com/products/learnhouse" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-opacity hover:opacity-80 bg-white nice-shadow">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5 flex-shrink-0 text-[#FF492C]"><title>G2</title><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm.122 5.143c.45 0 .9.044 1.342.132l-1.342 2.806C9.962 8.08 8.203 9.84 8.203 12s1.76 3.92 3.92 3.92c.937 0 1.844-.338 2.553-.951l1.483 2.572A6.856 6.856 0 0 1 5.266 12a6.856 6.856 0 0 1 6.856-6.856Z" /></svg>
                <div>
                  <p className="text-[12px] font-bold leading-tight text-neutral-900">G2</p>
                  <p className="text-[10px] font-medium leading-snug mt-0.5 text-black/30">Review us on G2</p>
                </div>
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-black/40 font-medium">
              © 2026 StudyVerse, Inc. Designed by{' '}
              <a href="https://sweave.co" target="_blank" rel="noopener noreferrer" className="text-lg font-bold tracking-tight text-black/60 hover:text-black transition-colors" style={{ fontFamily: "'Zilla Slab', serif" }}>sweave</a>
            </p>
            <div className="flex items-center gap-4">
              <div className="relative inline-block">
                <button className="flex items-center gap-1.5 text-sm text-black/40 hover:text-black/60 transition-colors font-medium">
                  <Icon.Globe size={14} />
                  <span>English</span>
                </button>
              </div>
              <p className="text-sm text-black/40 font-medium">The next gen modern open source learning platform</p>
            </div>
          </div>
        </div>
        {/* Footer logo */}
        <div className="w-full flex justify-center items-center gap-4 pointer-events-none select-none mt-4 text-black/[0.08] relative z-10" style={{ marginBottom: '-3%' }}>
          <img src="/studyverse_logo.svg" alt="StudyVerse" className="h-[12vw] md:h-[10vw] w-auto brightness-0 opacity-30" />
          <span className="text-[10vw] md:text-[8vw] font-black tracking-tight leading-none text-black/30">StudyVerse</span>
        </div>
      </footer>
    </main>
  )
}
