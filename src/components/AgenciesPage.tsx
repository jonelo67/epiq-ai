'use client'

import Image from 'next/image'
import Link from 'next/link'

const BASE = 'https://www.learnhouse.app'

const img = (path: string) => `${BASE}${path}`

const nextImg = (path: string, w = 3840, q = 75) =>
  `${BASE}/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=${q}`

// ─── Icons ───────────────────────────────────────────────────────────────────

const Icon = {
  Building: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M136,32V216H40V85.35a8,8,0,0,1,3.56-6.66l80-53.33A8,8,0,0,1,136,32Z" opacity="0.2" />
      <path d="M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z" />
    </svg>
  ),
  Shield: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,56v56c0,96-88,120-88,120S40,208,40,112V56a8,8,0,0,1,8-8H208A8,8,0,0,1,216,56Z" opacity="0.2" />
      <path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" />
    </svg>
  ),
  Chart: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M208,40V208H152V40Z" opacity="0.2" />
      <path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" />
    </svg>
  ),
  Sparkle: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,32c0,32.81-31.64,67.43-58.64,91.05A84.39,84.39,0,0,0,133,90.64C156.57,63.64,191.19,32,224,32Z" opacity="0.2" />
      <path d="M232,32a8,8,0,0,0-8-8c-44.08,0-89.31,49.71-114.43,82.63A60,60,0,0,0,32,164c0,30.88-19.54,44.73-20.47,45.37A8,8,0,0,0,16,224H92a60,60,0,0,0,57.37-77.57C182.3,121.31,232,76.08,232,32ZM92,208H34.63C41.38,198.41,48,183.92,48,164a44,44,0,1,1,44,44Zm32.42-94.45q5.14-6.66,10.09-12.55A76.23,76.23,0,0,1,155,121.49q-5.9,4.94-12.55,10.09A60.54,60.54,0,0,0,124.42,113.55Zm42.7-2.68a92.57,92.57,0,0,0-22-22c31.78-34.53,55.75-45,69.9-47.91C212.17,55.12,201.65,79.09,167.12,110.87Z" />
    </svg>
  ),
  Globe: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2" />
      <path d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z" />
    </svg>
  ),
  Users: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M112,168a32,32,0,1,1-32-32A32,32,0,0,1,112,168ZM80,32a32,32,0,1,0,32,32A32,32,0,0,0,80,32Zm96,104a32,32,0,1,0,32,32A32,32,0,0,0,176,136Zm0-40a32,32,0,1,0-32-32A32,32,0,0,0,176,96Z" opacity="0.2" />
      <path d="M27.2,126.4a8,8,0,0,0,11.2-1.6,52,52,0,0,1,83.2,0,8,8,0,0,0,11.2,1.59,7.73,7.73,0,0,0,1.59-1.59h0a52,52,0,0,1,83.2,0,8,8,0,0,0,12.8-9.61A67.85,67.85,0,0,0,203,93.51a40,40,0,1,0-53.94,0,67.27,67.27,0,0,0-21,14.31,67.27,67.27,0,0,0-21-14.31,40,40,0,1,0-53.94,0A67.88,67.88,0,0,0,25.6,115.2,8,8,0,0,0,27.2,126.4ZM176,40a24,24,0,1,1-24,24A24,24,0,0,1,176,40ZM80,40A24,24,0,1,1,56,64,24,24,0,0,1,80,40ZM203,197.51a40,40,0,1,0-53.94,0,67.27,67.27,0,0,0-21,14.31,67.27,67.27,0,0,0-21-14.31,40,40,0,1,0-53.94,0A67.88,67.88,0,0,0,25.6,219.2a8,8,0,1,0,12.8,9.6,52,52,0,0,1,83.2,0,8,8,0,0,0,11.2,1.59,7.73,7.73,0,0,0,1.59-1.59h0a52,52,0,0,1,83.2,0,8,8,0,0,0,12.8-9.61A67.85,67.85,0,0,0,203,197.51ZM80,144a24,24,0,1,1-24,24A24,24,0,0,1,80,144Zm96,0a24,24,0,1,1-24,24A24,24,0,0,1,176,144Z" />
    </svg>
  ),
  Key: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M232,98.36C230.73,136.92,198.67,168,160.09,168a71.68,71.68,0,0,1-26.92-5.17h0L120,176H96v24H72v24H40a8,8,0,0,1-8-8V187.31a8,8,0,0,1,2.34-5.65l58.83-58.83h0A71.68,71.68,0,0,1,88,95.91c0-38.58,31.08-70.64,69.64-71.87A72,72,0,0,1,232,98.36Z" opacity="0.2" />
      <path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a16,16,0,0,0,16-16V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" />
    </svg>
  ),
  File: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M208,88H152V32Z" opacity="0.2" />
      <path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-42.34-61.66a8,8,0,0,1,0,11.32l-24,24a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L120,164.69V120a8,8,0,0,1,16,0v44.69l10.34-10.35A8,8,0,0,1,157.66,154.34Z" />
    </svg>
  ),
  Headset: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M80,144v40a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V128H64A16,16,0,0,1,80,144Zm112-16a16,16,0,0,0-16,16v40a16,16,0,0,0,16,16h32V128Z" opacity="0.2" />
      <path d="M201.89,54.66A104.08,104.08,0,0,0,24,128v56a24,24,0,0,0,24,24H64a24,24,0,0,0,24-24V144a24,24,0,0,0-24-24H40.36A88.12,88.12,0,0,1,190.54,65.93,87.39,87.39,0,0,1,215.65,120H192a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h24a24,24,0,0,1-24,24H136a8,8,0,0,0,0,16h56a40,40,0,0,0,40-40V128A103.41,103.41,0,0,0,201.89,54.66ZM64,136a8,8,0,0,1,8,8v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V136Zm128,56a8,8,0,0,1-8-8V144a8,8,0,0,1,8-8h24v56Z" />
    </svg>
  ),
  Money: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M192,168a40,40,0,0,1-40,40H128V128h24A40,40,0,0,1,192,168ZM112,48a40,40,0,0,0,0,80h16V48Z" opacity="0.2" />
      <path d="M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z" />
    </svg>
  ),
  Book: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z" opacity="0.2" />
      <path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z" />
    </svg>
  ),
  Chat: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M231.66,213.73a8,8,0,0,1-9.93,9.93L194,215.5A72.05,72.05,0,0,1,92.06,175.89h0c1.31.07,2.62.11,3.94.11a72,72,0,0,0,67.93-95.88h0A72,72,0,0,1,223.5,186Z" opacity="0.2" />
      <path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z" />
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
  Code: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M240,128l-48,40H64L16,128,64,88H192Z" opacity="0.2" />
      <path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z" />
    </svg>
  ),
  AI: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M240,124a48,48,0,0,1-32,45.27h0V176a40,40,0,0,1-80,0,40,40,0,0,1-80,0v-6.73h0a48,48,0,0,1,0-90.54V72a40,40,0,0,1,80,0,40,40,0,0,1,80,0v6.73A48,48,0,0,1,240,124Z" opacity="0.2" />
      <path d="M248,124a56.11,56.11,0,0,0-32-50.61V72a48,48,0,0,0-88-26.49A48,48,0,0,0,40,72v1.39a56,56,0,0,0,0,101.2V176a48,48,0,0,0,88,26.49A48,48,0,0,0,216,176v-1.41A56.09,56.09,0,0,0,248,124ZM88,208a32,32,0,0,1-31.81-28.56A55.87,55.87,0,0,0,64,180h8a8,8,0,0,0,0-16H64A40,40,0,0,1,50.67,86.27,8,8,0,0,0,56,78.73V72a32,32,0,0,1,64,0v68.26A47.8,47.8,0,0,0,88,128a8,8,0,0,0,0,16,32,32,0,0,1,0,64Zm104-44h-8a8,8,0,0,0,0,16h8a55.87,55.87,0,0,0,7.81-.56A32,32,0,1,1,168,144a8,8,0,0,0,0-16,47.8,47.8,0,0,0-32,12.26V72a32,32,0,0,1,64,0v6.73a8,8,0,0,0,5.33,7.54A40,40,0,0,1,192,164Zm16-52a8,8,0,0,1-8,8h-4a36,36,0,0,1-36-36V80a8,8,0,0,1,16,0v4a20,20,0,0,0,20,20h4A8,8,0,0,1,208,112ZM60,120H56a8,8,0,0,1,0-16h4A20,20,0,0,0,80,84V80a8,8,0,0,1,16,0v4A36,36,0,0,1,60,120Z" />
    </svg>
  ),
  Palette: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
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
  User: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,128a95.76,95.76,0,0,1-31.8,71.37A72,72,0,0,0,128,160a40,40,0,1,0-40-40,40,40,0,0,0,40,40,72,72,0,0,0-64.2,39.37h0A96,96,0,1,1,224,128Z" opacity="0.2" />
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" />
    </svg>
  ),
  Plug: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M76,124l56,56-29,29a24,24,0,0,1-33.94,0L47,186.91A24,24,0,0,1,47,153ZM209,69.09,186.91,47A24,24,0,0,0,153,47L124,76l56,56,29-29A24,24,0,0,0,209,69.09Z" opacity="0.2" />
      <path d="M149.66,138.34a8,8,0,0,0-11.32,0L120,156.69,99.31,136l18.35-18.34a8,8,0,0,0-11.32-11.32L88,124.69,69.66,106.34a8,8,0,0,0-11.32,11.32L64.69,124,41.37,147.31a32,32,0,0,0,0,45.26l5.38,5.37-28.41,28.4a8,8,0,0,0,11.32,11.32l28.4-28.41,5.37,5.38a32,32,0,0,0,45.26,0L132,191.31l6.34,6.35a8,8,0,0,0,11.32-11.32L131.31,168l18.35-18.34A8,8,0,0,0,149.66,138.34Zm-52.29,65a16,16,0,0,1-22.62,0L52.69,181.25a16,16,0,0,1,0-22.62L76,135.31,120.69,180Zm140.29-185a8,8,0,0,0-11.32,0l-28.4,28.41-5.37-5.38a32.05,32.05,0,0,0-45.26,0L124,64.69l-6.34-6.35a8,8,0,0,0-11.32,11.32L191.31,132l80,80a8,8,0,0,0,11.32-11.32L191.31,132l23.32-23.31a32,32,0,0,0,0-45.26l-5.38-5.37,28.41-28.4A8,8,0,0,0,237.66,18.34Zm-34.35,79L180,120.69,135.31,76l23.32-23.31a16,16,0,0,1,22.62,0l22.06,22A16,16,0,0,1,203.31,97.37Z" />
    </svg>
  ),
  Scales: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M56,88l32,80c0,17.67-20,24-32,24s-32-6.33-32-24ZM200,56l-32,80c0,17.67,20,24,32,24s32-6.33,32-24Z" opacity="0.2" />
      <path d="M239.43,133l-32-80h0a8,8,0,0,0-9.16-4.84L136,62V40a8,8,0,0,0-16,0V65.58L54.26,80.19A8,8,0,0,0,48.57,85h0v.06L16.57,165a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133ZM56,184c-7.53,0-22.76-3.61-23.93-14.64L56,109.54l23.93,59.82C78.76,180.39,63.53,184,56,184Zm144-32c-7.53,0-22.76-3.61-23.93-14.64L200,77.54l23.93,59.82C222.76,148.39,207.53,152,200,152Z" />
    </svg>
  ),
  Card: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,152v48a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V152a8,8,0,0,1,8-8H208A8,8,0,0,1,216,152ZM208,48H48a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V56A8,8,0,0,0,208,48Z" opacity="0.2" />
      <path d="M176,128a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h48A8,8,0,0,1,176,128Zm-48,24H120a8,8,0,0,0,0,16h8a8,8,0,0,0,0-16ZM232,72V184a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V72A24,24,0,0,1,48,48H208A24,24,0,0,1,232,72ZM216,72H40v40H216ZM40,184a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V128H40Z" />
    </svg>
  ),
  Star: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M229.06,108.79l-48.7,42,14.88,62.79a8.4,8.4,0,0,1-12.52,9.17L128,189.09,73.28,222.74a8.4,8.4,0,0,1-12.52-9.17l14.88-62.79-48.7-42A8.46,8.46,0,0,1,31.73,94L95.64,88.8l24.62-59.6a8.36,8.36,0,0,1,15.48,0l24.62,59.6L224.27,94A8.46,8.46,0,0,1,229.06,108.79Z" opacity="0.2" />
      <path d="M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" />
    </svg>
  ),
  Sparkle2: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z" opacity="0.2" />
      <path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z" />
    </svg>
  ),
  Phone: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M192,56V200H64V56Z" opacity="0.2" />
      <path d="M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" />
    </svg>
  ),
  Arrow: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
    </svg>
  ),
  GitHub: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 24 24" className={p.className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
}

// ─── Hero Feature Cards ──────────────────────────────────────────────────────

const heroCards = [
  { title: 'White-label Branding', desc: 'Custom logos, colors, and domains. Every client gets a fully branded academy that looks built just for them.', icon: Icon.Sparkle },
  { title: 'Multi-tenant Architecture', desc: 'Isolated environments for every client on a single deployment. One platform to manage all your accounts.', icon: Icon.Building },
  { title: 'Enterprise Features Included', desc: 'SSO, RBAC, audit logs, SCORM, and API access — every enterprise feature comes standard with every agency plan.', icon: Icon.Shield },
  { title: 'Volume Pricing', desc: 'Discounts that grow with your portfolio. The more clients you bring, the better the rates.', icon: Icon.Chart },
]

// ─── Deployment Cards ─────────────────────────────────────────────────────────

const selfHostedFeatures = [
  { text: 'Multi-tenant with isolated environments', icon: Icon.Building },
  { text: 'All enterprise features included', icon: Icon.Shield },
  { text: 'Volume discounts as you scale', icon: Icon.Chart },
  { text: 'Full data ownership', icon: Icon.Card },
]

const managedCloudFeatures = [
  { text: 'Fully managed hosting and updates', icon: Icon.Globe },
  { text: '99.9% uptime SLA', icon: Icon.Star },
  { text: 'Scale tenants on demand', icon: Icon.Sparkle2 },
  { text: 'Optional priority support with Slack', icon: Icon.Headset },
]

// ─── Feature Showcase Sections ────────────────────────────────────────────────

type FeatureItem = { title: string; desc: string; icon: (p: { size?: number; className?: string }) => JSX.Element }
type FeatureSection = {
  badge: string
  badgeBg: string
  badgeIcon: (p: { size?: number; className?: string }) => JSX.Element
  title: string
  desc: string
  items: FeatureItem[]
  itemBg: string
  itemIconClass: string
  gridCols: string
}

const featureSections: FeatureSection[] = [
  {
    badge: 'Multi-tenancy',
    badgeBg: 'bg-blue-500/10 text-blue-600',
    badgeIcon: Icon.Building,
    title: 'One platform, built for every client.',
    desc: 'Each client gets their own fully isolated environment — custom branding, domain, and user base — all managed from a single dashboard. Adding a new tenant takes minutes.',
    itemBg: 'bg-blue-500/[0.08]',
    itemIconClass: 'text-blue-600/70',
    gridCols: 'sm:grid-cols-2',
    items: [
      { title: 'Isolated environments', desc: 'Separate data, content, and users per client.', icon: Icon.Building },
      { title: 'Custom domains', desc: 'Each tenant runs on its own branded domain.', icon: Icon.Globe },
      { title: 'Per-tenant user management', desc: 'Roles and permissions scoped per client.', icon: Icon.Users },
      { title: 'Portfolio analytics', desc: 'Overview and per-tenant reporting in one place.', icon: Icon.Chart },
    ],
  },
  {
    badge: 'White-label',
    badgeBg: 'bg-teal-500/10 text-teal-600',
    badgeIcon: Icon.Sparkle,
    title: "Your clients' brand on every screen.",
    desc: "Full branding control for every tenant. Logos, colors, and custom domains — your clients' learners experience a platform that feels entirely their own.",
    itemBg: 'bg-teal-500/[0.08]',
    itemIconClass: 'text-teal-600/70',
    gridCols: 'sm:grid-cols-2',
    items: [
      { title: 'Custom branding', desc: 'Logos, colors, and fonts matched to each client.', icon: Icon.Sparkle },
      { title: 'Custom domains', desc: 'Each platform lives on a fully branded domain.', icon: Icon.Globe },
      { title: 'No co-branding', desc: "Learners see only your client's identity.", icon: Icon.Key },
      { title: 'Per-tenant config', desc: 'Separate settings and content for every client.', icon: Icon.Building },
    ],
  },
  {
    badge: 'Modern Platform',
    badgeBg: 'bg-amber-500/10 text-amber-600',
    badgeIcon: Icon.Book,
    title: 'A complete learning experience, out of the box.',
    desc: 'Rich course editor, mobile apps, built-in payments, communities, podcasts, and code playgrounds — a full-featured platform your clients can start using on day one.',
    itemBg: 'bg-amber-500/[0.08]',
    itemIconClass: 'text-amber-600/70',
    gridCols: 'sm:grid-cols-3',
    items: [
      { title: 'Rich course editor', desc: 'Block-based with video, docs, quizzes, and more.', icon: Icon.Book },
      { title: 'Mobile apps', desc: 'Learners access content from any device.', icon: Icon.Phone },
      { title: 'Stripe payments', desc: 'Clients can sell courses in 40+ countries with 0% fees.', icon: Icon.Money },
      { title: 'Communities', desc: 'Community forums with threading and moderation.', icon: Icon.Chat },
      { title: 'Podcasts', desc: 'Host and distribute audio content with RSS.', icon: Icon.Mic },
      { title: 'Code playgrounds', desc: 'Real code execution directly inside courses.', icon: Icon.Code },
    ],
  },
  {
    badge: 'Enterprise Security',
    badgeBg: 'bg-violet-500/10 text-violet-600',
    badgeIcon: Icon.Shield,
    title: 'Enterprise compliance, ready from day one.',
    desc: 'SSO/OIDC, RBAC, SCORM, and audit logs are included with every agency plan. Your clients get the compliance tools they need, without the enterprise price tag.',
    itemBg: 'bg-violet-500/[0.08]',
    itemIconClass: 'text-violet-600/70',
    gridCols: 'sm:grid-cols-2',
    items: [
      { title: 'SSO / OIDC', desc: 'Enterprise authentication for every tenant.', icon: Icon.Shield },
      { title: 'RBAC', desc: 'Role-based permissions scoped per client.', icon: Icon.Users },
      { title: 'SCORM', desc: 'Standards-based course interoperability.', icon: Icon.File },
      { title: 'Audit Logs', desc: 'Full compliance trail for every action.', icon: Icon.File },
    ],
  },
  {
    badge: 'StudyVerse AI',
    badgeBg: 'bg-purple-500/10 text-purple-600',
    badgeIcon: Icon.Sparkle2,
    title: 'AI-powered learning, built in.',
    desc: 'StudyVerse includes a built-in AI study assistant, AI course planner, and content generation tools — giving your clients a learning experience that feels genuinely modern.',
    itemBg: 'bg-purple-500/[0.08]',
    itemIconClass: 'text-purple-600/70',
    gridCols: 'sm:grid-cols-2',
    items: [
      { title: 'AI Study Assistant', desc: 'Contextual answers grounded in course content.', icon: Icon.Sparkle2 },
      { title: 'AI Course Planner', desc: 'Generate structured courses from any document.', icon: Icon.Star },
      { title: 'Learning Analytics', desc: 'Insights on learner engagement and progress.', icon: Icon.Chart },
      { title: 'Always-on support', desc: 'AI handles routine learner questions 24/7.', icon: Icon.Headset },
    ],
  },
]

// ─── Everything Included ──────────────────────────────────────────────────────

const everythingIncluded = [
  { title: 'White-label', desc: 'Custom branding, logos, colors, and domains for each client.', icon: Icon.Sparkle },
  { title: 'Custom Domains', desc: 'Each client gets their own domain — fully branded, no StudyVerse in sight.', icon: Icon.Globe },
  { title: 'SSO / OIDC', desc: 'Enterprise-grade single sign-on for seamless client authentication.', icon: Icon.Key },
  { title: 'RBAC', desc: 'Role-based access control to manage permissions per tenant.', icon: Icon.Users },
  { title: 'Audit Logs', desc: 'Full audit trail and compliance logs for every client environment.', icon: Icon.File },
  { title: 'SCORM', desc: 'Standards-based course interoperability for enterprise clients.', icon: Icon.File },
  { title: 'Priority Support', desc: 'Dedicated support with SLA guarantees for your entire portfolio.', icon: Icon.Headset },
  { title: 'Volume Discounts', desc: 'Better rates as your client portfolio grows.', icon: Icon.Money },
]

// ─── Explore More Cards ───────────────────────────────────────────────────────

const exploreCards = [
  { href: '/features/courses', label: 'Courses', desc: 'Block-based editor with video, docs, and code blocks.', icon: Icon.Book },
  { href: '/features/payments', label: 'Payments', desc: 'Accept payments in 40+ countries with 0% platform fees.', icon: Icon.Money },
  { href: '/features/ai', label: 'AI Tools', desc: 'AI study assistant, playgrounds, and content generation.', icon: Icon.AI },
  { href: '/features/communities', label: 'Communities', desc: 'Threaded forums with upvotes and moderation.', icon: Icon.Chat },
  { href: '/features/podcasts', label: 'Podcasts', desc: 'Host and distribute to Apple Podcasts, Spotify, and more.', icon: Icon.Mic },
  { href: '/code', label: 'Code', desc: 'Real code playgrounds with execution and auto-grading.', icon: Icon.Terminal },
  { href: '/creators', label: 'For Creators', desc: 'Build and monetize your online academy.', icon: Icon.Palette },
  { href: '/academia', label: 'For Academia', desc: 'Modern LMS for universities and schools.', icon: Icon.Graduation },
  { href: '/business', label: 'For Business', desc: 'Internal training, onboarding, and compliance.', icon: Icon.Briefcase },
  { href: '/personal', label: 'For Personal Use', desc: 'AI study tools, flashcards, and progress tracking.', icon: Icon.User },
  { href: '/developers', label: 'For Developers', desc: 'REST API, CLI, self-hosting, and open-source.', icon: Icon.Terminal },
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

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AgenciesPage() {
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
              src={nextImg('/new/illustrations/business.png')}
            />
          </div>
          <div className="absolute inset-0 bg-black/55" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 pt-32 md:pt-44 pb-32 md:pb-44 px-6 md:px-12 lg:px-20">
          <div className="max-w-5xl mx-auto">
            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-md border bg-gradient-to-br from-teal-100/20 to-teal-200/10 text-teal-300 border-teal-500/30 mb-6">
              Agencies
            </span>
            <h1 className="text-white font-black text-[36px] md:text-[60px] lg:text-[76px] leading-[1.05] tracking-tight max-w-4xl">
              White-label learning<br />for every client.
            </h1>
            <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-start gap-10 md:justify-end">
              <div className="flex-1 h-px bg-white/40 mt-3" />
              <div className="max-w-lg">
                <p className="text-white/80 text-base md:text-lg leading-relaxed font-medium">
                  Deploy dedicated, fully branded learning academies for each of your clients. Multi-tenant by design, with every enterprise feature included.
                </p>
                <div className="flex flex-row space-x-3 mt-8">
                  <Link
                    className="px-5 py-2 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors"
                    href="/contact?subject=business"
                  >
                    Talk to us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Hero Feature Cards ═══ */}
      <div className="px-6 md:px-12 lg:px-20 -mt-10 relative z-20">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-neutral-100">
            {heroCards.map((card) => {
  const CardIcon = card.icon
  return (
    <div key={card.title} className="p-8 bg-white relative overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-[50%] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(135deg, rgba(0,0,0,0.07) 2px, transparent 2px, transparent 4px, rgba(0,0,0,0.04) 4px, rgba(0,0,0,0.04) 5px, transparent 5px, transparent 10px, rgba(0,0,0,0.07) 10px, rgba(0,0,0,0.07) 12px, transparent 12px)',
          backgroundSize: '20px 20px',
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

      <div className="h-6 md:h-10" />

      {/* ═══ Deployment Section ═══ */}
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex w-fit px-2 py-1 text-xs font-semibold rounded-md border bg-gradient-to-br from-teal-100 to-teal-200 text-teal-800 border-teal-200 shadow-sm shadow-teal-200/50">
              Deployment
            </span>
            <h2 className="mt-4 text-black font-black text-[28px] md:text-[48px] leading-[1.08] tracking-tight">
              Choose your deployment.
            </h2>
            <p className="mt-3 text-black/45 text-base md:text-lg leading-relaxed font-medium max-w-2xl mx-auto">
              Whether you prefer full infrastructure control or a hands-off managed experience, we have you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Self-hosted card */}
            <div className="rounded-2xl nice-shadow bg-white p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-[200px] h-[200px] pointer-events-none" style={{ background: 'radial-gradient(ellipse at top left, rgba(20,184,166,0.05) 0%, transparent 70%)' }} />
              <div
                className="absolute top-0 left-0 bottom-0 w-[140px] pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, rgba(20,184,166,0.06) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                  maskImage: 'linear-gradient(to right, black, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, black, transparent)',
                }}
              />
              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-widest text-teal-600">Self-hosted</p>
                <h3 className="mt-3 text-black font-black text-[22px] leading-tight">Your infrastructure, full control.</h3>
                <p className="mt-2 text-sm text-black/45 font-medium leading-relaxed">
                  Run StudyVerse on your own servers. Ideal for agencies with strict data residency requirements or existing infrastructure.
                </p>
                <ul className="mt-6 space-y-3">
                  {selfHostedFeatures.map((feat) => {
  const FeatIcon = feat.icon
  return (
                    <li key={feat.text} className="flex items-start gap-2.5">
                      <FeatIcon size={15} className="mt-0.5 flex-shrink-0 text-teal-600 opacity-60" />
                      <span className="text-[13.5px] font-medium text-black/60">{feat.text}</span>
                    </li>
                  )
})}
                </ul>
                <div className="mt-8">
                  <Link
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-bold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors"
                    href="/contact?subject=business"
                  >
                    Talk to us
                    <Icon.Arrow size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Managed Cloud card */}
            <div className="rounded-2xl nice-shadow bg-white p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-[200px] h-[200px] pointer-events-none" style={{ background: 'radial-gradient(ellipse at top left, rgba(59,130,246,0.05) 0%, transparent 70%)' }} />
              <div
                className="absolute top-0 left-0 bottom-0 w-[140px] pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, rgba(59,130,246,0.06) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                  maskImage: 'linear-gradient(to right, black, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, black, transparent)',
                }}
              />
              <span className="absolute top-4 right-4 text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-600 text-white">
                Most popular
              </span>
              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Managed Cloud</p>
                <h3 className="mt-3 text-black font-black text-[22px] leading-tight">We handle the servers, you handle the clients.</h3>
                <p className="mt-2 text-sm text-black/45 font-medium leading-relaxed">
                  Fully managed hosting with 99.9% uptime SLA. Focus on delivering value to your clients, not managing infrastructure.
                </p>
                <ul className="mt-6 space-y-3">
                  {managedCloudFeatures.map((feat) => {
  const FeatIcon = feat.icon
  return (
                    <li key={feat.text} className="flex items-start gap-2.5">
                      <FeatIcon size={15} className="mt-0.5 flex-shrink-0 text-blue-600 opacity-60" />
                      <span className="text-[13.5px] font-medium text-black/60">{feat.text}</span>
                    </li>
                  )
})}
                </ul>
                <div className="mt-8">
                  <Link
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    href="/contact?subject=business"
                  >
                    Talk to us
                    <Icon.Arrow size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-[12px] text-black/30 font-medium">
            Custom pricing based on your needs. Volume discounts available.
          </p>
        </div>
      </section>

      <div className="h-6 md:h-10" />

      {/* ═══ Feature Showcase Sections ═══ */}
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col gap-5">
          {featureSections.map((section) => {
  const BadgeIcon = section.badgeIcon
  return (
            <div key={section.badge} className="rounded-2xl nice-shadow overflow-hidden bg-white relative">
              <div
                className="absolute top-0 left-0 right-0 h-[50%] opacity-[0.07] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(0,0,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                  maskImage: 'linear-gradient(to bottom, black, transparent)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
                }}
              />
              <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center">
                <div className="p-10 md:p-14 lg:w-[45%] flex-shrink-0">
                  <div className={`inline-flex items-center gap-1.5 ${section.badgeBg} rounded-lg px-2.5 py-1`}>
                    <BadgeIcon size={14} />
                    {section.badge}
                  </div>
                  <h2 className="text-black font-black text-[32px] md:text-[44px] leading-[1.08] tracking-tight">
                    {section.title}
                  </h2>
                  <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
                    {section.desc}
                  </p>
                </div>
                <div className="flex-1 p-8 md:p-12 lg:p-10 lg:pr-14 border-t lg:border-t-0 lg:border-l border-neutral-100/80">
                  <div className={`grid grid-cols-1 ${section.gridCols} gap-5`}>
                    {section.items.map((item) => {
  const ItemIcon = item.icon
  return (
                      <div key={item.title} className="flex items-start gap-3">
                        <div className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg ${section.itemBg} flex items-center justify-center`}>
                          <ItemIcon size={17} className={section.itemIconClass} />
                        </div>
                        <div>
                          <p className="text-black font-semibold text-[15px]">{item.title}</p>
                          <p className="text-black/40 text-sm leading-snug">{item.desc}</p>
                        </div>
                      </div>
                    )
})}
                  </div>
                </div>
              </div>
            </div>
          )
})}
        </div>
      </section>

      <div className="h-6 md:h-10" />

      {/* ═══ Everything Included Section ═══ */}
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden bg-white p-10 md:p-16 relative">
          <div
            className="absolute top-0 left-0 right-0 h-[50%] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(45deg, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(-45deg, rgba(0,0,0,0.03) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
              maskImage: 'linear-gradient(to bottom, black, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
            }}
          />
          <div className="relative z-10">
            <div className="text-center mb-10">
              <h2 className="text-black font-black text-[28px] md:text-[40px] leading-[1.08] tracking-tight">
                Everything included for your clients.
              </h2>
              <p className="mt-3 text-black/45 text-base leading-relaxed font-medium max-w-xl mx-auto">
                Every agency plan comes with the full suite of enterprise features. No add-ons, no hidden costs.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {everythingIncluded.map((item) => {
  const ItemIcon = item.icon
  return (
                <div key={item.title} className="p-5 rounded-xl border border-neutral-100 bg-neutral-50/50 hover:bg-white hover:shadow-md transition-all">
                  <div className="w-9 h-9 rounded-lg bg-white border border-neutral-100 flex items-center justify-center">
                    <ItemIcon size={18} className="text-black/60" />
                  </div>
                  <h3 className="mt-3 text-[14px] font-bold text-black">{item.title}</h3>
                  <p className="mt-1.5 text-[12.5px] text-black/45 font-medium leading-relaxed">{item.desc}</p>
                </div>
              )
})}
            </div>
          </div>
        </div>
      </section>

      <div className="h-10 md:h-16" />

      {/* ═══ CTA Section ═══ */}
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden relative">
          <img
            alt="Ready to grow your agency?"
            loading="lazy"
            className="w-full h-auto block"
            src={nextImg('/new/illustrations/cta.png')}
          />
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-10 md:pt-16 px-6">
            <h2 className="text-white font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight text-center">
              Ready to grow your agency?
            </h2>
            <p className="mt-4 text-white/70 text-base md:text-lg leading-relaxed font-medium max-w-2xl text-center">
              Deploy white-label learning platforms for all your clients. Custom pricing, volume discounts, and dedicated support.
            </p>
            <div className="mt-8 flex flex-row justify-center gap-3">
              <Link
                className="px-6 py-2.5 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors"
                href="/contact?subject=business"
              >
                Talk to us
              </Link>
            </div>
            <p className="mt-4 text-white/40 text-xs font-medium">
              Custom pricing based on your needs. Volume discounts available.
            </p>
          </div>
        </div>
      </section>

      <div className="h-16 md:h-24" />

      {/* ═══ Explore More Section ═══ */}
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

      <div className="h-16" />

      {/* ═══ Footer ═══ */}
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
