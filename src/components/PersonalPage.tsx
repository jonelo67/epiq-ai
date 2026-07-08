import Image from 'next/image'
import Link from 'next/link'

const BASE = 'https://www.learnhouse.app'

// Helper to build full image URLs
const img = (path: string) => `${BASE}${path}`

// ─── Icons ───────────────────────────────────────────────────────────────────

const Icon = {
  Book: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M80,40V216H48a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8Z" opacity="0.2" />
      <path d="M184,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h64A8,8,0,0,1,184,112Zm-8,24H112a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm48-88V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM48,208H72V48H48Zm160,0V48H88V208H208Z" />
    </svg>
  ),
  Folder: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M208,88v24H69.77a8,8,0,0,0-7.59,5.47L32,208V64a8,8,0,0,1,8-8H93.33a8,8,0,0,1,4.8,1.6L128,80h72A8,8,0,0,1,208,88Z" opacity="0.2" />
      <path d="M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Zm112,136H43.1l26.67-80H232Z" />
    </svg>
  ),
  AI: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M240,124a48,48,0,0,1-32,45.27h0V176a40,40,0,0,1-80,0,40,40,0,0,1-80,0v-6.73h0a48,48,0,0,1,0-90.54V72a40,40,0,0,1,80,0,40,40,0,0,1,80,0v6.73A48,48,0,0,1,240,124Z" opacity="0.2" />
      <path d="M248,124a56.11,56.11,0,0,0-32-50.61V72a48,48,0,0,0-88-26.49A48,48,0,0,0,40,72v1.39a56,56,0,0,0,0,101.2V176a48,48,0,0,0,88,26.49A48,48,0,0,0,216,176v-1.41A56.09,56.09,0,0,0,248,124ZM88,208a32,32,0,0,1-31.81-28.56A55.87,55.87,0,0,0,64,180h8a8,8,0,0,0,0-16H64A40,40,0,0,1,50.67,86.27,8,8,0,0,0,56,78.73V72a32,32,0,0,1,64,0v68.26A47.8,47.8,0,0,0,88,128a8,8,0,0,0,0,16,32,32,0,0,1,0,64Zm104-44h-8a8,8,0,0,0,0,16h8a55.87,55.87,0,0,0,7.81-.56A32,32,0,1,1,168,144a8,8,0,0,0,0-16,47.8,47.8,0,0,0-32,12.26V72a32,32,0,0,1,64,0v6.73a8,8,0,0,0,5.33,7.54A40,40,0,0,1,192,164Zm16-52a8,8,0,0,1-8,8h-4a36,36,0,0,1-36-36V80a8,8,0,0,1,16,0v4a20,20,0,0,0,20,20h4A8,8,0,0,1,208,112ZM60,120H56a8,8,0,0,1,0-16h4A20,20,0,0,0,80,84V80a8,8,0,0,1,16,0v4A36,36,0,0,1,60,120Z" />
    </svg>
  ),
  ListChecks: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,64V192H128V64Z" opacity="0.2" />
      <path d="M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" />
    </svg>
  ),
  Plus: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z" />
    </svg>
  ),
  Dots: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z" />
    </svg>
  ),
  Share: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 12} height={p.size || 12} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M176,156a43.78,43.78,0,0,0-29.09,11L106.1,140.8a44.07,44.07,0,0,0,0-25.6L146.91,89a43.83,43.83,0,1,0-13-20.17L93.09,95a44,44,0,1,0,0,65.94L133.9,187.2A44,44,0,1,0,176,156Zm0-120a20,20,0,1,1-20,20A20,20,0,0,1,176,36ZM64,148a20,20,0,1,1,20-20A20,20,0,0,1,64,148Zm112,72a20,20,0,1,1,20-20A20,20,0,0,1,176,220Z" />
    </svg>
  ),
  Sparkle: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z" />
    </svg>
  ),
  Cube: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,120,47.65,76,128,32l80.35,44Zm8,99.64V133.83l80-43.78v85.76Z" />
    </svg>
  ),
  Bolt: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 12} height={p.size || 12} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z" />
    </svg>
  ),
  BookOpen: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z" opacity="0.2" />
      <path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z" />
    </svg>
  ),
  FileText: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 10} height={p.size || 10} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M208,88H152V32Z" opacity="0.2" />
      <path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-42.34-61.66a8,8,0,0,1,0,11.32l-24,24a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L120,164.69V120a8,8,0,0,1,16,0v44.69l10.34-10.35A8,8,0,0,1,157.66,154.34Z" />
    </svg>
  ),
  Send: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 12} height={p.size || 12} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z" />
    </svg>
  ),
  Chat: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M231.66,213.73a8,8,0,0,1-9.93,9.93L194,215.5A72.05,72.05,0,0,1,92.06,175.89h0c1.31.07,2.62.11,3.94.11a72,72,0,0,0,67.93-95.88h0A72,72,0,0,1,223.5,186Z" opacity="0.2" />
      <path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z" />
    </svg>
  ),
  Boards: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,56V168H160v32H32V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z" opacity="0.2" />
      <path d="M240,192h-8V168a8,8,0,0,0-8-8H160a8,8,0,0,0-8,8v24H40V56H216v80a8,8,0,0,0,16,0V56a16,16,0,0,0-16-16H40A16,16,0,0,0,24,56V192H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16Zm-72-16h48v16H168Z" />
    </svg>
  ),
  Mic: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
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
  Plug: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M76,124l56,56-29,29a24,24,0,0,1-33.94,0L47,186.91A24,24,0,0,1,47,153ZM209,69.09,186.91,47A24,24,0,0,0,153,47L124,76l56,56,29-29A24,24,0,0,0,209,69.09Z" opacity="0.2" />
      <path d="M149.66,138.34a8,8,0,0,0-11.32,0L120,156.69,99.31,136l18.35-18.34a8,8,0,0,0-11.32-11.32L88,124.69,69.66,106.34a8,8,0,0,0-11.32,11.32L64.69,124,41.37,147.31a32,32,0,0,0,0,45.26l5.38,5.37-28.41,28.4a8,8,0,0,0,11.32,11.32l28.4-28.41,5.37,5.38a32,32,0,0,0,45.26,0L132,191.31l6.34,6.35a8,8,0,0,0,11.32-11.32L131.31,168l18.35-18.34A8,8,0,0,0,149.66,138.34Zm-52.29,65a16,16,0,0,1-22.62,0L52.69,181.25a16,16,0,0,1,0-22.62L76,135.31,120.69,180Zm140.29-185a8,8,0,0,0-11.32,0l-28.4,28.41-5.37-5.38a32.05,32.05,0,0,0-45.26,0L124,64.69l-6.34-6.35a8,8,0,0,0-11.32,11.32l80,80a8,8,0,0,0,11.32-11.32L191.31,132l23.32-23.31a32,32,0,0,0,0-45.26l-5.38-5.37,28.41-28.4A8,8,0,0,0,237.66,18.34Zm-34.35,79L180,120.69,135.31,76l23.32-23.31a16,16,0,0,1,22.62,0l22.06,22A16,16,0,0,1,203.31,97.37Z" />
    </svg>
  ),
  Palette: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,127.17a96.48,96.48,0,0,1-2.39,22.18A24,24,0,0,1,198.21,168H152a24,24,0,0,0-24,24,24,24,0,0,1-32,22.61C58.73,201.44,32,169.81,32,128a96,96,0,0,1,95-96C179.84,31.47,223.55,74.35,224,127.17Z" opacity="0.2" />
      <path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z" />
    </svg>
  ),
  Graduation: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,113.07v53.22a8,8,0,0,1-2,5.31c-11.3,12.59-38.9,36.4-86,36.4s-74.68-23.81-86-36.4a8,8,0,0,1-2-5.31V113.07L128,160Z" opacity="0.2" />
      <path d="M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z" />
    </svg>
  ),
  Briefcase: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,118.31V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V118.31h0A191.14,191.14,0,0,0,128,144,191.08,191.08,0,0,0,224,118.31Z" opacity="0.2" />
      <path d="M104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112ZM232,72V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8ZM40,72v41.62A184.07,184.07,0,0,0,128,136a184,184,0,0,0,88-22.39V72ZM216,200V131.63A200.25,200.25,0,0,1,128,152a200.19,200.19,0,0,1-88-20.36V200H216Z" />
    </svg>
  ),
  Building: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M136,32V216H40V85.35a8,8,0,0,1,3.56-6.66l80-53.33A8,8,0,0,1,136,32Z" opacity="0.2" />
      <path d="M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z" />
    </svg>
  ),
  Code: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,80V192H40V64H200A16,16,0,0,1,216,80Z" opacity="0.2" />
      <path d="M117.31,134l-72,64a8,8,0,1,1-10.63-12L100,128,34.69,70A8,8,0,1,1,45.32,58l72,64a8,8,0,0,1,0,12ZM216,184H120a8,8,0,0,0,0,16h96a8,8,0,0,0,0-16Z" />
    </svg>
  ),
  Money: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M192,168a40,40,0,0,1-40,40H128V128h24A40,40,0,0,1,192,168ZM112,48a40,40,0,0,0,0,80h16V48Z" opacity="0.2" />
      <path d="M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z" />
    </svg>
  ),
  Scales: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M56,88l32,80c0,17.67-20,24-32,24s-32-6.33-32-24ZM200,56l-32,80c0,17.67,20,24,32,24s32-6.33,32-24Z" opacity="0.2" />
      <path d="M239.43,133l-32-80h0a8,8,0,0,0-9.16-4.84L136,62V40a8,8,0,0,0-16,0V65.58L54.26,80.19A8,8,0,0,0,48.57,85h0v.06L16.57,165a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133ZM56,184c-7.53,0-22.76-3.61-23.93-14.64L56,109.54l23.93,59.82C78.76,180.39,63.53,184,56,184Zm144-32c-7.53,0-22.76-3.61-23.93-14.64L200,77.54l23.93,59.82C222.76,148.39,207.53,152,200,152Z" />
    </svg>
  ),
  Arrow: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 11} height={p.size || 11} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
    </svg>
  ),
  Globe: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,187a113.4,113.4,0,0,1-20.39-35h40.82a116.94,116.94,0,0,1-10,20.77A108.61,108.61,0,0,1,128,207Zm-26.49-59a135.42,135.42,0,0,1,0-40h53a135.42,135.42,0,0,1,0,40ZM44,128a83.49,83.49,0,0,1,2.43-20H77.25a160.63,160.63,0,0,0,0,40H46.43A83.49,83.49,0,0,1,44,128Zm84-79a113.4,113.4,0,0,1,20.39,35H107.59a116.94,116.94,0,0,1,10-20.77A108.61,108.61,0,0,1,128,49Zm50.73,59h30.82a83.52,83.52,0,0,1,0,40H178.75a160.63,160.63,0,0,0,0-40Zm20.77-24H173.71a140.82,140.82,0,0,0-15.5-34.36A84.51,84.51,0,0,1,199.52,84ZM97.79,49.64A140.82,140.82,0,0,0,82.29,84H56.48A84.51,84.51,0,0,1,97.79,49.64ZM56.48,172H82.29a140.82,140.82,0,0,0,15.5,34.36A84.51,84.51,0,0,1,56.48,172Zm101.73,34.36A140.82,140.82,0,0,0,173.71,172h25.81A84.51,84.51,0,0,1,158.21,206.36Z" />
    </svg>
  ),
  GitHub: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 24 24" className={p.className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
  ChatBubble: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M132,24A100.11,100.11,0,0,0,32,124v84a16,16,0,0,0,16,16h84a100,100,0,0,0,0-200ZM88,140a12,12,0,1,1,12-12A12,12,0,0,1,88,140Zm44,0a12,12,0,1,1,12-12A12,12,0,0,1,132,140Zm44,0a12,12,0,1,1,12-12A12,12,0,0,1,176,140Z" />
    </svg>
  ),
}

// ─── Feature Cards Data ──────────────────────────────────────────────────────

const featureCards = [
  {
    title: 'Study Guides',
    desc: 'Create and organize study guides from your courses. Summarize, annotate, and build your own revision material.',
    icon: Icon.Book,
    pattern:
      'linear-gradient(135deg, rgba(0,0,0,0.07) 2px, transparent 2px, transparent 4px, rgba(0,0,0,0.04) 4px, rgba(0,0,0,0.04) 5px, transparent 5px, transparent 10px, rgba(0,0,0,0.07) 10px, rgba(0,0,0,0.07) 12px, transparent 12px)',
    patternSize: '20px 20px',
  },
  {
    title: 'Organize Everything',
    desc: 'Keep all your courses, notes, and resources in one place. Stay on top of deadlines and assignments.',
    icon: Icon.Folder,
    pattern:
      'repeating-linear-gradient(135deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 8px)',
    patternSize: '12px 12px',
  },
  {
    title: 'AI Study Assistant',
    desc: 'Ask questions, generate flashcards, and get explanations — an AI tutor that knows your course material.',
    icon: Icon.AI,
    pattern:
      'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)',
    patternSize: '24px 24px',
  },
  {
    title: 'Track Progress',
    desc: 'Monitor your progress across courses, set goals, and see what you need to review before exams.',
    icon: Icon.ListChecks,
    pattern:
      'repeating-linear-gradient(0deg, rgba(0,0,0,0.07) 0px, rgba(0,0,0,0.07) 1px, transparent 1px, transparent 6px)',
    patternSize: '6px 6px',
  },
]

// ─── Explore More Cards ───────────────────────────────────────────────────────

const exploreCards = [
  { href: '/features/courses', label: 'Courses', desc: 'Block-based editor with video, docs, and code blocks.', icon: Icon.BookOpen },
  { href: '/features/payments', label: 'Payments', desc: 'Accept payments in 40+ countries with 0% platform fees.', icon: Icon.Money },
  { href: '/features/ai', label: 'AI Tools', desc: 'AI study assistant, playgrounds, and content generation.', icon: Icon.AI },
  { href: '/features/communities', label: 'Communities', desc: 'Threaded forums with upvotes and moderation.', icon: Icon.Chat },
  { href: '/features/podcasts', label: 'Podcasts', desc: 'Host and distribute to Apple Podcasts, Spotify, and more.', icon: Icon.Mic },
  { href: '/code', label: 'Code', desc: 'Real code playgrounds with execution and auto-grading.', icon: Icon.Terminal },
  { href: '/creators', label: 'For Creators', desc: 'Build and monetize your online academy.', icon: Icon.Palette },
  { href: '/academia', label: 'For Academia', desc: 'Modern LMS for universities and schools.', icon: Icon.Graduation },
  { href: '/business', label: 'For Business', desc: 'Internal training, onboarding, and compliance.', icon: Icon.Briefcase },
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

// ─── AI Gradient Style ────────────────────────────────────────────────────────

const aiGradient =
  'conic-gradient(from 32deg at 53.75% 50%, rgb(35, 40, 93) 4deg, rgba(20, 0, 52, 0.95) 59deg, rgba(164, 45, 238, 0.88) 281deg)'

// ─── Decorative Icon Positions ────────────────────────────────────────────────

const cubePositions = [
  { top: '6%', left: '4%', size: 28, rotate: '12deg' },
  { top: '12%', right: '8%', size: 20, rotate: '-20deg' },
  { top: '45%', left: '7%', size: 16, rotate: '35deg' },
  { top: '70%', right: '6%', size: 24, rotate: '-10deg' },
  { top: '25%', left: '18%', size: 14, rotate: '45deg' },
  { top: '80%', left: '14%', size: 22, rotate: '-30deg' },
  { top: '5%', right: '22%', size: 30, rotate: '15deg' },
  { top: '85%', right: '18%', size: 18, rotate: '-45deg' },
  { top: '35%', right: '3%', size: 26, rotate: '25deg' },
  { top: '60%', left: '25%', size: 12, rotate: '-15deg' },
  { top: '90%', left: '38%', size: 20, rotate: '40deg' },
  { top: '15%', left: '32%', size: 16, rotate: '-25deg' },
]

const boardPositions = [
  { top: '8%', left: '5%', size: 22, rotate: '25deg' },
  { top: '20%', right: '8%', size: 18, rotate: '-15deg' },
  { top: '55%', left: '9%', size: 26, rotate: '40deg' },
  { top: '72%', right: '6%', size: 20, rotate: '-30deg' },
  { top: '35%', left: '20%', size: 16, rotate: '10deg' },
  { top: '85%', left: '16%', size: 24, rotate: '-20deg' },
  { top: '10%', right: '24%', size: 20, rotate: '35deg' },
  { top: '80%', right: '20%', size: 18, rotate: '-45deg' },
  { top: '42%', right: '4%', size: 28, rotate: '15deg' },
]

const chatPositions = [
  { top: '10%', left: '6%', size: 32 },
  { top: '18%', right: '10%', size: 24, scaleX: -1 },
  { top: '50%', left: '10%', size: 20 },
  { top: '65%', right: '5%', size: 28, scaleX: -1 },
  { top: '30%', left: '22%', size: 18, scaleX: -1 },
  { top: '75%', left: '18%', size: 26 },
  { top: '8%', right: '28%', size: 30 },
  { top: '82%', right: '22%', size: 16, scaleX: -1 },
  { top: '40%', right: '4%', size: 22 },
  { top: '88%', left: '42%', size: 34, scaleX: -1 },
  { top: '14%', left: '38%', size: 14 },
  { top: '55%', right: '18%', size: 26, scaleX: -1 },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function PersonalPage() {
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
      <div>
        <div className="relative -mt-[52px] min-h-[90vh] bg-black overflow-hidden">
          {/* Background layers */}
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(160deg, #002147 0%, #003066 40%, #001a3d 100%)' }}
            />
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
                src={img('/new/illustrations/students.png')}
              />
            </div>
            <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* Hero content */}
          <div className="relative z-10 pt-32 md:pt-44 pb-32 md:pb-44 px-6 md:px-12 lg:px-20">
            <div className="max-w-5xl mx-auto">
              <h1 className="text-white font-black text-[36px] md:text-[60px] lg:text-[76px] leading-[1.05] tracking-tight max-w-4xl">
                Study guides.
                <br />
                Quizzes &amp; flashcards.
                <br />
                Built for you.
              </h1>
              <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-start gap-10 md:justify-end">
                <div className="flex-1 h-px bg-white/40 mt-3" />
                <div className="max-w-lg">
                  <p className="text-white/80 text-base md:text-lg leading-relaxed font-medium">
                    Create study guides from your courses, practice with quizzes and flashcards, collaborate with classmates on shared boards, and track your progress — one platform for everything you need to ace your classes.
                  </p>
                  <div className="flex flex-row space-x-3 mt-8">
                    <Link
                      className="px-5 py-2 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors"
                      href="/signup?ref=personal"
                    >
                      Start Learning
                    </Link>
                    <Link
                      className="px-5 py-2 text-[15px] font-bold border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors"
                      href="/pricing?plan=personal"
                    >
                      See Plans
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ═══ Feature Cards ═══ */}
        <div className="px-6 md:px-12 lg:px-20 -mt-10 relative z-20">
          <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-x divide-y md:divide-y-0 divide-neutral-100/50">
              {featureCards.map((card) => {
                const CardIcon = card.icon
                return (
                  <div key={card.title} className="p-8 bg-white relative overflow-hidden">
                    <div
                      className="absolute top-0 left-0 right-0 h-[50%] pointer-events-none"
                      style={{
                        backgroundImage: card.pattern,
                        backgroundSize: card.patternSize,
                        maskImage: 'linear-gradient(to bottom, black, transparent)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
                      }}
                    />
                    <div className="relative z-10">
                      <CardIcon size={28} className="text-black/70" />
                      <h3 className="mt-5 text-lg font-bold text-black">{card.title}</h3>
                      <p className="mt-2 text-sm text-black/50 leading-relaxed">{card.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* ═══ "Your courses. Your study guides." Section ═══ */}
        <div className="h-6 md:h-10" />
        <section className="px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden relative bg-white p-10 md:p-16">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
              {/* Left: text */}
              <div className="max-w-xl">
                <h2 className="text-black font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight">
                  Your courses.
                  <br />
                  Your study guides.
                </h2>
                <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
                  Manage all your enrolled courses in one dashboard. Create study guides from any course material and share them with classmates to study together.
                </p>
                <Link
                  className="inline-block mt-6 px-6 py-3 text-[15px] font-bold bg-black text-white rounded-lg hover:bg-black/85 transition-colors"
                  href="/signup?ref=personal"
                >
                  Get Started
                </Link>
              </div>

              {/* Right: mockup cards */}
              <div className="flex-shrink-0 hidden md:flex flex-col gap-3 w-[340px]">
                {/* My Courses card */}
                <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-bold text-black/40 uppercase tracking-wide">My Courses</p>
                    <Icon.Plus size={14} className="text-black/20" />
                  </div>
                  <div className="flex items-center gap-3 py-2">
                    <div className="w-2 h-2 rounded-full bg-violet-400" />
                    <p className="text-sm font-medium text-black/70 flex-1 truncate">Introduction to Design</p>
                    <span className="text-[11px] font-bold text-black/30">72%</span>
                  </div>
                  <div className="flex items-center gap-3 py-2">
                    <div className="w-2 h-2 rounded-full bg-sky-400" />
                    <p className="text-sm font-medium text-black/70 flex-1 truncate">Data Science 101</p>
                    <span className="text-[11px] font-bold text-black/30">45%</span>
                  </div>
                  <div className="flex items-center gap-3 py-2">
                    <div className="w-2 h-2 rounded-full bg-amber-400" />
                    <p className="text-sm font-medium text-black/70 flex-1 truncate">Creative Writing</p>
                    <span className="text-[11px] font-bold text-black/30">90%</span>
                  </div>
                </div>

                {/* Study Guide card */}
                <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon.Book size={16} className="text-black/40" />
                      <p className="text-sm font-bold text-black">Design Principles Guide</p>
                    </div>
                    <Icon.Dots size={16} className="text-black/20" />
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="h-2 w-full rounded-full bg-neutral-200" />
                    <div className="h-2 w-4/5 rounded-full bg-neutral-200" />
                    <div className="h-2 w-3/5 rounded-full bg-neutral-200" />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex -space-x-1.5">
                      <div className="w-5 h-5 rounded-full bg-emerald-200 border-2 border-white" />
                      <div className="w-5 h-5 rounded-full bg-sky-200 border-2 border-white" />
                      <div className="w-5 h-5 rounded-full bg-rose-200 border-2 border-white" />
                    </div>
                    <div className="flex items-center gap-1 text-black/25">
                      <Icon.Share size={12} />
                      <span className="text-[10px] font-medium">Shared</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative pattern */}
            <div
              className="absolute top-0 left-0 right-0 h-[50%] pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(45deg, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(-45deg, rgba(0,0,0,0.04) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
                maskImage: 'linear-gradient(to bottom, black, transparent)',
                WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
              }}
            />
          </div>
        </section>

        {/* ═══ "Plan your learning with AI." Section ═══ */}
        <div className="h-6 md:h-10" />
        <section className="px-6 md:px-12 lg:px-20">
          <div
            className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden relative"
            style={{
              background:
                'linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%), radial-gradient(105.16% 105.16% at 50% -5.16%, rgba(255, 255, 255, 0.18) 0%, rgba(0, 0, 0, 0) 100%), rgb(2 1 25 / 98%)',
            }}
          >
            <div className="relative z-10 flex flex-col lg:flex-row min-h-[480px]">
              {/* Left: text */}
              <div className="p-10 md:p-16 lg:w-[45%] flex-shrink-0 flex flex-col justify-center">
                <div
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold mb-5 w-fit text-purple-300"
                  style={{ background: aiGradient }}
                >
                  <Icon.Sparkle size={14} />
                  StudyVerse AI
                </div>
                <h2 className="text-white font-black text-[32px] md:text-[44px] leading-[1.08] tracking-tight">
                  Plan your learning
                  <br />
                  with AI.
                </h2>
                <p className="mt-4 text-white/45 text-base md:text-lg leading-relaxed font-medium">
                  Describe what you want to learn and let AI build a personalized study plan. It structures chapters, suggests activities, and generates content — so you can focus on learning.
                </p>
                <Link
                  className="inline-block mt-8 px-6 py-3 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors w-fit"
                  href="/pricing?plan=personal"
                >
                  Included in Personal Plan
                </Link>
              </div>

              {/* Right: AI chat mockup */}
              <div className="flex-1 p-6 md:p-10 lg:py-10 lg:pr-10 lg:pl-0">
                <div className="h-full flex rounded-xl overflow-hidden ring-1 ring-inset ring-white/10">
                  {/* Course outline panel */}
                  <div className="flex-1 bg-white/[0.03] p-5 border-r border-white/10 hidden md:block">
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ background: aiGradient }}
                      >
                        <Icon.BookOpen size={16} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">Introduction to Machine Learning</p>
                        <p className="text-[11px] text-white/30">6 chapters · 18 activities</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {/* Completed chapters */}
                      <div className="rounded-lg px-3 py-2.5 bg-purple-500/10 ring-1 ring-inset ring-purple-500/20">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                          </div>
                          <p className="text-xs font-medium text-white/70 flex-1">What is ML?</p>
                          <span className="text-[10px] text-white/25 font-medium">3</span>
                        </div>
                      </div>
                      <div className="rounded-lg px-3 py-2.5 bg-purple-500/10 ring-1 ring-inset ring-purple-500/20">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                          </div>
                          <p className="text-xs font-medium text-white/70 flex-1">Supervised Learning</p>
                          <span className="text-[10px] text-white/25 font-medium">4</span>
                        </div>
                      </div>
                      {/* Current chapter with sub-items */}
                      <div className="rounded-lg px-3 py-2.5 bg-white/5 ring-1 ring-inset ring-white/5">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-white/10" />
                          <p className="text-xs font-medium text-white/70 flex-1">Neural Networks</p>
                          <span className="text-[10px] text-white/25 font-medium">3</span>
                        </div>
                        <div className="mt-2 ml-6 space-y-1">
                          <div className="flex items-center gap-1.5">
                            <Icon.FileText size={10} className="text-white/20" />
                            <p className="text-[10px] text-white/30">Perceptrons</p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Icon.FileText size={10} className="text-white/20" />
                            <p className="text-[10px] text-white/30">Backpropagation</p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Icon.FileText size={10} className="text-white/20" />
                            <p className="text-[10px] text-white/30">Activation Functions</p>
                          </div>
                        </div>
                      </div>
                      {/* Training Models */}
                      <div className="rounded-lg px-3 py-2.5 bg-white/5 ring-1 ring-inset ring-white/5">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-white/10" />
                          <p className="text-xs font-medium text-white/70 flex-1">Training Models</p>
                          <span className="text-[10px] text-white/25 font-medium">4</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chat panel */}
                  <div className="w-full md:w-[220px] bg-white/[0.02] flex flex-col">
                    <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
                      <Icon.Sparkle size={14} className="text-purple-400" />
                      <p className="text-xs font-bold text-white/60">AI Course Chat</p>
                      <span className="ml-auto text-[9px] font-bold text-white/20 bg-white/5 px-1.5 py-0.5 rounded">3/10</span>
                    </div>
                    <div className="flex-1 p-3 space-y-2.5 overflow-hidden">
                      <div className="bg-purple-600/60 rounded-lg rounded-br-sm px-3 py-2 ml-auto max-w-[85%]">
                        <p className="text-[10px] text-white leading-relaxed">I want to learn machine learning from scratch</p>
                      </div>
                      <div className="bg-white/5 ring-1 ring-inset ring-white/10 rounded-lg rounded-bl-sm px-3 py-2 max-w-[90%]">
                        <p className="text-[10px] text-white/70 leading-relaxed">
                          I&apos;ve created a 6-chapter course plan starting with the fundamentals and building up to neural networks and model training.
                        </p>
                      </div>
                      <div className="bg-purple-600/60 rounded-lg rounded-br-sm px-3 py-2 ml-auto max-w-[85%]">
                        <p className="text-[10px] text-white leading-relaxed">Add a chapter about evaluation metrics</p>
                      </div>
                      <div className="bg-white/5 ring-1 ring-inset ring-white/10 rounded-lg rounded-bl-sm px-3 py-2 max-w-[90%]">
                        <p className="text-[10px] text-white/70 leading-relaxed">
                          Done! Added &quot;Model Evaluation&quot; with accuracy, precision, recall and F1 score activities.
                        </p>
                      </div>
                    </div>
                    <div className="p-3 border-t border-white/10">
                      <div className="flex items-center gap-2 bg-white/[0.03] ring-1 ring-inset ring-white/10 rounded-lg px-3 py-2">
                        <p className="text-[10px] text-white/20 flex-1">Refine your plan...</p>
                        <Icon.Send size={12} className="text-purple-400/50" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glow effects */}
            <div
              className="absolute top-0 left-0 w-[500px] h-[500px] pointer-events-none z-[1]"
              style={{ background: 'radial-gradient(ellipse at top left, rgba(164,45,238,0.15) 0%, transparent 60%)' }}
            />
            <div
              className="absolute bottom-0 right-0 w-[400px] h-[400px] pointer-events-none z-[1]"
              style={{ background: 'radial-gradient(ellipse at bottom right, rgba(35,40,93,0.3) 0%, transparent 60%)' }}
            />
          </div>
        </section>

        {/* ═══ "Learn by doing." (Playgrounds) Section ═══ */}
        <div className="h-6 md:h-10" />
        <section className="px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden relative bg-white p-10 md:p-16">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
              {/* Left: text */}
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 bg-cyan-500/10 text-cyan-600 rounded-lg px-2.5 py-1 text-xs font-bold mb-5 w-fit">
                  <Icon.Cube size={14} />
                  Playgrounds
                </div>
                <h2 className="text-black font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight">
                  Learn by doing.
                </h2>
                <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
                  Turn your course material into interactive experiences. Generate quizzes, flashcards, and exercises directly from your lessons — a fun way to reinforce what you&apos;ve learned.
                </p>
                <Link
                  className="inline-block mt-6 px-6 py-3 text-[15px] font-bold bg-black text-white rounded-lg hover:bg-black/85 transition-colors"
                  href="/pricing?plan=personal"
                >
                  Included in Personal Plan
                </Link>
              </div>

              {/* Right: playground mockup */}
              <div className="flex-shrink-0 hidden md:flex flex-col gap-3 w-[340px]">
                {/* From Course card */}
                <div className="rounded-xl bg-neutral-50 border border-neutral-100 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon.BookOpen size={14} className="text-black/30" />
                    <p className="text-[11px] font-bold text-black/40 uppercase tracking-wide">From Course</p>
                  </div>
                  <p className="text-sm font-bold text-black">Introduction to Machine Learning</p>
                  <p className="text-xs text-black/30 mt-0.5">Chapter 3 · Neural Networks</p>
                </div>

                {/* Generate button */}
                <div className="flex items-center justify-center">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10">
                    <Icon.Bolt size={12} className="text-cyan-600" />
                    <span className="text-[10px] font-bold text-cyan-600">Generate Playground</span>
                  </div>
                </div>

                {/* Generated items */}
                <div className="rounded-xl bg-cyan-50/50 border border-cyan-200/40 p-4 space-y-2.5">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon.Cube size={14} className="text-cyan-600" />
                    <p className="text-[11px] font-bold text-cyan-700 uppercase tracking-wide">Generated</p>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-lg px-3 py-2.5 ring-1 ring-inset ring-cyan-200/30">
                    <div className="w-7 h-7 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-[9px] font-black text-cyan-600">Q</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-black truncate">Neural Network Basics</p>
                      <p className="text-[10px] text-black/30">8 questions</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-lg px-3 py-2.5 ring-1 ring-inset ring-cyan-200/30">
                    <div className="w-7 h-7 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-[9px] font-black text-cyan-600">F</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-black truncate">Key Concepts</p>
                      <p className="text-[10px] text-black/30">14 cards</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white rounded-lg px-3 py-2.5 ring-1 ring-inset ring-cyan-200/30">
                    <div className="w-7 h-7 rounded-md bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-[9px] font-black text-cyan-600">E</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-black truncate">Build a Perceptron</p>
                      <p className="text-[10px] text-black/30">Interactive</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative cube icons */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04]">
              {cubePositions.map((pos, i) => (
                <div
                  key={i}
                  className="absolute text-black"
                  style={{
                    top: pos.top,
                    left: pos.left,
                    right: pos.right,
                    transform: `rotate(${pos.rotate})`,
                  }}
                >
                  <Icon.Cube size={pos.size} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ "Your shared canvas." (Boards) Section ═══ */}
        <div className="h-6 md:h-10" />
        <section className="px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden relative bg-white p-10 md:p-16">
            <div className="relative z-10 flex flex-col lg:flex-row-reverse lg:items-center lg:justify-between gap-10">
              {/* Right (visually left): text */}
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 bg-orange-500/10 text-orange-600 rounded-lg px-2.5 py-1 text-xs font-bold mb-5 w-fit">
                  <Icon.Boards size={14} />
                  Boards
                </div>
                <h2 className="text-black font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight">
                  Your shared canvas.
                </h2>
                <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
                  A live, infinite canvas for you and your friends. Drop sticky notes, organize ideas, plan revisions, and brainstorm together in real time — like a whiteboard that never runs out of space.
                </p>
                <Link
                  className="inline-block mt-6 px-6 py-3 text-[15px] font-bold bg-black text-white rounded-lg hover:bg-black/85 transition-colors"
                  href="/signup?ref=personal"
                >
                  Get Started
                </Link>
              </div>

              {/* Left (visually right): board mockup */}
              <div className="flex-shrink-0 hidden md:block w-[480px] lg:w-[520px]">
                <div className="rounded-xl border border-neutral-200 overflow-hidden bg-white shadow-sm">
                  {/* Board header */}
                  <div className="px-3 py-2 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/80">
                    <div className="flex items-center gap-2">
                      <Icon.Boards size={14} className="text-orange-500" />
                      <p className="text-xs font-bold text-black">Biology Study Board</p>
                      <span className="text-[9px] font-medium text-green-600 bg-green-500/10 px-1.5 py-0.5 rounded flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        Live
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-1.5">
                        <div className="w-5 h-5 rounded-full border-2 border-white" style={{ background: '#10B98140' }} />
                        <div className="w-5 h-5 rounded-full border-2 border-white" style={{ background: '#3B82F640' }} />
                        <Image
                          alt="Michael"
                          width={20}
                          height={20}
                          className="w-5 h-5 rounded-full border-2 border-white object-cover"
                          src={img('/new/illustrations/michael-scott.png')}
                        />
                        <div className="w-5 h-5 rounded-full bg-violet-200 border-2 border-white" />
                      </div>
                    </div>
                  </div>

                  {/* Board canvas with sticky notes */}
                  <div className="relative h-[280px] overflow-hidden select-none" style={{ cursor: 'default' }}>
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />

                    {/* Sticky notes */}
                    <div
                      className="absolute rounded-lg shadow-sm p-2.5 transition-shadow hover:shadow-md z-10"
                      style={{ left: '30px', top: '25px', width: '130px', backgroundColor: '#FEF3C7', transform: 'rotate(-2deg)', cursor: 'grab', transition: 'all 0.15s' }}
                    >
                      <p className="text-[9px] font-medium text-black/70 leading-snug whitespace-pre-line">
                        Photosynthesis:{'\n'}light vs dark reactions
                      </p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <div className="w-3 h-3 rounded-full border border-white/80" style={{ backgroundColor: '#6EE7B7' }} />
                        <span className="text-[8px] font-medium text-black/25">Sarah</span>
                      </div>
                    </div>

                    <div
                      className="absolute rounded-lg shadow-sm p-2.5 transition-shadow hover:shadow-md z-10"
                      style={{ left: '200px', top: '40px', width: '110px', backgroundColor: '#DBEAFE', transform: 'rotate(1.5deg)', cursor: 'grab', transition: 'all 0.15s' }}
                    >
                      <p className="text-[9px] font-medium text-black/70 leading-snug whitespace-pre-line">
                        Key formula:{'\n'}E = mc²
                      </p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <div className="w-3 h-3 rounded-full border border-white/80" style={{ backgroundColor: '#7DD3FC' }} />
                        <span className="text-[8px] font-medium text-black/25">Alex</span>
                      </div>
                    </div>

                    <div
                      className="absolute rounded-lg shadow-sm p-2.5 transition-shadow hover:shadow-md z-10"
                      style={{ left: '345px', top: '15px', width: '135px', backgroundColor: '#FCE7F3', transform: 'rotate(-1deg)', cursor: 'grab', transition: 'all 0.15s' }}
                    >
                      <p className="text-[9px] font-medium text-black/70 leading-snug whitespace-pre-line">
                        Essay outline: trade routes &amp; culture
                      </p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <Image
                          alt="Michael"
                          width={12}
                          height={12}
                          className="w-3 h-3 rounded-full object-cover border border-white/80"
                          src={img('/new/illustrations/michael-scott.png')}
                        />
                        <span className="text-[8px] font-medium text-black/25">Michael</span>
                      </div>
                    </div>

                    <div
                      className="absolute rounded-lg shadow-sm p-2.5 transition-shadow hover:shadow-md z-10"
                      style={{ left: '80px', top: '150px', width: '125px', backgroundColor: '#EDE9FE', transform: 'rotate(2deg)', cursor: 'grab', transition: 'all 0.15s' }}
                    >
                      <p className="text-[9px] font-medium text-black/70 leading-snug whitespace-pre-line">
                        Mitosis vs Meiosis — add to flashcards
                      </p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <div className="w-3 h-3 rounded-full border border-white/80" style={{ backgroundColor: '#C4B5FD' }} />
                        <span className="text-[8px] font-medium text-black/25">You</span>
                      </div>
                    </div>

                    <div
                      className="absolute rounded-lg shadow-sm p-2.5 transition-shadow hover:shadow-md z-10"
                      style={{ left: '255px', top: '165px', width: '115px', backgroundColor: '#D1FAE5', transform: 'rotate(-1.5deg)', cursor: 'grab', transition: 'all 0.15s' }}
                    >
                      <p className="text-[9px] font-medium text-black/70 leading-snug whitespace-pre-line">
                        Ch. 7 done ✓{'\n'}Review ch. 8 next
                      </p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <div className="w-3 h-3 rounded-full border border-white/80" style={{ backgroundColor: '#6EE7B7' }} />
                        <span className="text-[8px] font-medium text-black/25">Sarah</span>
                      </div>
                    </div>

                    <div
                      className="absolute rounded-lg shadow-sm p-2.5 transition-shadow hover:shadow-md z-10"
                      style={{ left: '410px', top: '140px', width: '120px', backgroundColor: '#FFEDD5', transform: 'rotate(0.5deg)', cursor: 'grab', transition: 'all 0.15s' }}
                    >
                      <p className="text-[9px] font-medium text-black/70 leading-snug whitespace-pre-line">
                        Exam prep:{'\n'}Wk 1 Bio · Wk 2 Physics
                      </p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <div className="w-3 h-3 rounded-full border border-white/80" style={{ backgroundColor: '#7DD3FC' }} />
                        <span className="text-[8px] font-medium text-black/25">Alex</span>
                      </div>
                    </div>

                    {/* Cursors */}
                    <div className="absolute pointer-events-none z-40" style={{ left: '160px', top: '110px' }}>
                      <svg width="10" height="14" viewBox="0 0 12 16" fill="none">
                        <path d="M0 0L12 10H5L3 16L0 0Z" fill="#10B981" />
                      </svg>
                      <span className="text-[7px] font-bold text-white px-1.5 py-0.5 rounded-full ml-1.5 inline-flex items-center gap-1" style={{ backgroundColor: '#10B981' }}>
                        Sarah
                      </span>
                    </div>
                    <div className="absolute pointer-events-none z-40" style={{ left: '380px', top: '120px' }}>
                      <svg width="10" height="14" viewBox="0 0 12 16" fill="none">
                        <path d="M0 0L12 10H5L3 16L0 0Z" fill="#3B82F6" />
                      </svg>
                      <span className="text-[7px] font-bold text-white px-1.5 py-0.5 rounded-full ml-1.5 inline-flex items-center gap-1" style={{ backgroundColor: '#3B82F6' }}>
                        Alex
                      </span>
                    </div>
                    <div className="absolute pointer-events-none z-40" style={{ left: '300px', top: '220px' }}>
                      <svg width="10" height="14" viewBox="0 0 12 16" fill="none">
                        <path d="M0 0L12 10H5L3 16L0 0Z" fill="#F59E0B" />
                      </svg>
                      <span className="text-[7px] font-bold text-white px-1.5 py-0.5 rounded-full ml-1.5 inline-flex items-center gap-1" style={{ backgroundColor: '#F59E0B' }}>
                        <Image
                          alt="Michael"
                          width={10}
                          height={10}
                          className="w-2.5 h-2.5 rounded-full object-cover"
                          src={img('/new/illustrations/michael-scott.png')}
                        />
                        Michael
                      </span>
                    </div>

                    {/* Inner shadow vignette */}
                    <div className="absolute inset-0 pointer-events-none z-30" style={{ boxShadow: 'inset 0 0 25px 12px white' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative board icons */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
              {boardPositions.map((pos, i) => (
                <div
                  key={i}
                  className="absolute text-black"
                  style={{
                    top: pos.top,
                    left: pos.left,
                    right: pos.right,
                    transform: `rotate(${pos.rotate})`,
                  }}
                >
                  <Icon.Boards size={pos.size} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ "Talk with your courses." Section ═══ */}
        <div className="h-6 md:h-10" />
        <section className="px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden bg-white relative z-10">
            {/* Decorative chat bubble icons */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.04]">
              {chatPositions.map((pos, i) => (
                <div
                  key={i}
                  className="absolute text-black"
                  style={{
                    top: pos.top,
                    left: pos.left,
                    right: pos.right,
                    transform: pos.scaleX ? `scaleX(${pos.scaleX})` : undefined,
                  }}
                >
                  <Icon.ChatBubble size={pos.size} />
                </div>
              ))}
            </div>

            {/* Header */}
            <div className="pt-10 md:pt-14 px-8 md:px-12 text-center relative z-20">
              <div
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold mb-4 text-purple-300"
                style={{ background: aiGradient }}
              >
                <Icon.Sparkle size={14} />
                StudyVerse AI
              </div>
              <h3 className="text-black font-black text-[28px] md:text-[36px] leading-[1.1] tracking-tight">
                Talk with your courses.
              </h3>
              <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium max-w-2xl mx-auto">
                Ask questions about any lesson, get instant explanations, and dive deeper into topics — an AI assistant that actually knows your course material.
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
                      style={{ background: aiGradient }}
                    >
                      <Icon.ChatBubble size={14} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-black">Course Assistant</p>
                      <p className="text-[10px] text-black/30">World History · The Renaissance</p>
                    </div>
                  </div>

                  {/* Chat messages */}
                  <div className="p-4 space-y-3">
                    <div className="flex justify-end">
                      <div className="bg-black rounded-xl rounded-br-sm px-4 py-2.5 max-w-[75%]">
                        <p className="text-xs text-white leading-relaxed">Why did the Renaissance start in Italy?</p>
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-white border border-neutral-100 rounded-xl rounded-bl-sm px-4 py-2.5 max-w-[80%] shadow-sm">
                        <p className="text-xs text-black/70 leading-relaxed">
                          Italy was the center of trade and wealth in Europe. Cities like Florence and Venice had rich merchant families — like the Medici — who funded artists, scholars, and new ideas. Its connection to ancient Rome also gave Italians direct access to classical knowledge.
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-black rounded-xl rounded-br-sm px-4 py-2.5 max-w-[75%]">
                        <p className="text-xs text-white leading-relaxed">How did it spread to the rest of Europe?</p>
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

                  {/* Input bar */}
                  <div className="px-4 pb-4">
                    <div className="flex items-center gap-2 bg-neutral-100 rounded-lg px-3 py-2.5">
                      <p className="text-xs text-black/25 flex-1">Ask about this course...</p>
                      <Icon.Send size={14} className="text-black/15" />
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
            <Image
              alt="Start learning today"
              width={1400}
              height={600}
              className="w-full h-auto block"
              src={img('/new/illustrations/cta.png')}
            />
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-10 md:pt-16 px-6">
              <h2 className="text-white font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight text-center">
                Start learning today
              </h2>
              <p className="mt-4 text-white/70 text-base md:text-lg leading-relaxed font-medium max-w-2xl text-center">
                Get access to study guides, AI tools, playgrounds, and more with a Personal plan.
              </p>
              <div className="mt-8 flex flex-row justify-center gap-3">
                <Link
                  className="px-6 py-2.5 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors"
                  href="/pricing?plan=personal"
                >
                  See Personal Plans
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
                  <Link
                    key={card.href}
                    className="group flex flex-col items-center text-center gap-2 px-4 py-5 rounded-xl bg-white nice-shadow hover:scale-[1.03] transition-transform"
                    href={card.href}
                  >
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
        <div className="h-16" />
        <footer className="relative bg-white overflow-hidden">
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
                          {link.external ? (
                            <a
                              className="text-neutral-400 hover:text-neutral-600 text-sm transition-colors"
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {link.label}
                            </a>
                          ) : (
                            <Link
                              className="text-neutral-400 hover:text-neutral-600 text-sm transition-colors"
                              href={link.href}
                            >
                              {link.label}
                            </Link>
                          )}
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
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37,4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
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
      </div>
    </main>
  )
}
