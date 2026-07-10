'use client'

import { useState } from 'react'
import Image from 'next/image'

const BASE = 'https://www.learnhouse.app'

// Helper to build full image URLs
const img = (path: string) => `${BASE}${path}`

// Next.js image optimizer URL
const nextImg = (path: string, w = 3840, q = 75) =>
  `${BASE}/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=${q}`

// ─── Icons ───────────────────────────────────────────────────────────────────

const Icon = {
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
  Boards: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,56V168H160v32H32V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z" opacity="0.2" />
      <path d="M240,192h-8V168a8,8,0,0,0-8-8H160a8,8,0,0,0-8,8v24H40V56H216v80a8,8,0,0,0,16,0V56a16,16,0,0,0-16-16H40A16,16,0,0,0,24,56V192H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16Zm-72-16h48v16H168Z" />
    </svg>
  ),
  Cube: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M128,129.09V232a8,8,0,0,1-3.84-1l-88-48.16a8,8,0,0,1-4.16-7V80.2a8,8,0,0,1,.7-3.27Z" opacity="0.2" />
      <path d="M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" />
    </svg>
  ),
  AI: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M240,124a48,48,0,0,1-32,45.27h0V176a40,40,0,0,1-80,0,40,40,0,0,1-80,0v-6.73h0a48,48,0,0,1,0-90.54V72a40,40,0,0,1,80,0,40,40,0,0,1,80,0v6.73A48,48,0,0,1,240,124Z" opacity="0.2" />
      <path d="M248,124a56.11,56.11,0,0,0-32-50.61V72a48,48,0,0,0-88-26.49A48,48,0,0,0,40,72v1.39a56,56,0,0,0,0,101.2V176a48,48,0,0,0,88,26.49A48,48,0,0,0,216,176v-1.41A56.09,56.09,0,0,0,248,124ZM88,208a32,32,0,0,1-31.81-28.56A55.87,55.87,0,0,0,64,180h8a8,8,0,0,0,0-16H64A40,40,0,0,1,50.67,86.27,8,8,0,0,0,56,78.73V72a32,32,0,0,1,64,0v68.26A47.8,47.8,0,0,0,88,128a8,8,0,0,0,0,16,32,32,0,0,1,0,64Zm104-44h-8a8,8,0,0,0,0,16h8a55.87,55.87,0,0,0,7.81-.56A32,32,0,1,1,168,144a8,8,0,0,0,0-16,47.8,47.8,0,0,0-32,12.26V72a32,32,0,0,1,64,0v6.73a8,8,0,0,0,5.33,7.54A40,40,0,0,1,192,164Zm16-52a8,8,0,0,1-8,8h-4a36,36,0,0,1-36-36V80a8,8,0,0,1,16,0v4a20,20,0,0,0,20,20h4A8,8,0,0,1,208,112ZM60,120H56a8,8,0,0,1,0-16h4A20,20,0,0,0,80,84V80a8,8,0,0,1,16,0v4A36,36,0,0,1,60,120Z" />
    </svg>
  ),
  Chart: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M208,40V208H152V40Z" opacity="0.2" />
      <path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" />
    </svg>
  ),
  Card: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M232,96v96a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V96Z" opacity="0.2" />
      <path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,16V88H32V64Zm0,128H32V104H224v88Zm-16-24a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h32A8,8,0,0,1,208,168Zm-64,0a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h16A8,8,0,0,1,144,168Z" />
    </svg>
  ),
  Mic: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 20} height={p.size || 20} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M168,64v64a40,40,0,0,1-40,40h0a40,40,0,0,1-40-40V64a40,40,0,0,1,40-40h0A40,40,0,0,1,168,64Z" opacity="0.2" />
      <path d="M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" />
    </svg>
  ),
  Arrow: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
    </svg>
  ),
  Globe: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm78.36,64H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM216,128a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM128,43a115.27,115.27,0,0,1,26,45H102A115.11,115.11,0,0,1,128,43ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48Zm50.35,61.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z" />
    </svg>
  ),
  Plus: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 14} height={p.size || 14} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z" />
    </svg>
  ),
  GitHub: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 16} height={p.size || 16} fill="currentColor" viewBox="0 0 24 24" className={p.className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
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
  Building: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M136,32V216H40V85.35a8,8,0,0,1,3.56-6.66l80-53.33A8,8,0,0,1,136,32Z" opacity="0.2" />
      <path d="M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z" />
    </svg>
  ),
  Clock: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z" opacity="0.2" />
      <path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" />
    </svg>
  ),
  File: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M208,88H152V32Z" opacity="0.2" />
      <path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-42.34-61.66a8,8,0,0,1,0,11.32l-24,24a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L120,164.69V120a8,8,0,0,1,16,0v44.69l10.34-10.35A8,8,0,0,1,157.66,154.34Z" />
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
  Headset: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M80,144v40a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V128H64A16,16,0,0,1,80,144Zm112-16a16,16,0,0,0-16,16v40a16,16,0,0,0,16,16h32V128Z" opacity="0.2" />
      <path d="M201.89,54.66A104.08,104.08,0,0,0,24,128v56a24,24,0,0,0,24,24H64a24,24,0,0,0,24-24V144a24,24,0,0,0-24-24H40.36A88.12,88.12,0,0,1,190.54,65.93,87.39,87.39,0,0,1,215.65,120H192a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h24a24,24,0,0,1-24,24H136a8,8,0,0,0,0,16h56a40,40,0,0,0,40-40V128A103.41,103.41,0,0,0,201.89,54.66ZM64,136a8,8,0,0,1,8,8v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V136Zm128,56a8,8,0,0,1-8-8V144a8,8,0,0,1,8-8h24v56Z" />
    </svg>
  ),
  Sparkle: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,32c0,32.81-31.64,67.43-58.64,91.05A84.39,84.39,0,0,0,133,90.64C156.57,63.64,191.19,32,224,32Z" opacity="0.2" />
      <path d="M232,32a8,8,0,0,0-8-8c-44.08,0-89.31,49.71-114.43,82.63A60,60,0,0,0,32,164c0,30.88-19.54,44.73-20.47,45.37A8,8,0,0,0,16,224H92a60,60,0,0,0,57.37-77.57C182.3,121.31,232,76.08,232,32ZM92,208H34.63C41.38,198.73,48,183.92,48,164a44,44,0,1,1,44,44Zm32.42-94.45q5.14-6.66,10.09-12.55A76.23,76.23,0,0,1,155,121.49q-5.9,4.94-12.55,10.09A60.54,60.54,0,0,0,124.42,113.55Zm42.7-2.68a92.57,92.57,0,0,0-22-22c31.78-34.53,55.75-45,69.9-47.91C212.17,55.12,201.65,79.09,167.12,110.87Z" />
    </svg>
  ),
  Shield: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M216,56v56c0,96-88,120-88,120S40,208,40,112V56a8,8,0,0,1,8-8H208A8,8,0,0,1,216,56Z" opacity="0.2" />
      <path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" />
    </svg>
  ),
  Umbrella: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67Z" opacity="0.2" />
      <path d="M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z" />
    </svg>
  ),
  Palette: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M224,127.17a96.48,96.48,0,0,1-2.39,22.18A24,24,0,0,1,198.21,168H152a24,24,0,0,0-24,24,24,24,0,0,1-32,22.61C58.73,201.44,32,169.81,32,128a96,96,0,0,1,95-96C179.84,31.47,223.55,74.35,224,127.17Z" opacity="0.2" />
      <path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z" />
    </svg>
  ),
  Code: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 28} height={p.size || 28} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M240,128l-48,40H64L16,128,64,88H192Z" opacity="0.2" />
      <path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z" />
    </svg>
  ),
  Money: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M192,168a40,40,0,0,1-40,40H128V128h24A40,40,0,0,1,192,168ZM112,48a40,40,0,0,0,0,80h16V48Z" opacity="0.2" />
      <path d="M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z" />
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
  Scales: (p: { size?: number; className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size || 18} height={p.size || 18} fill="currentColor" viewBox="0 0 256 256" className={p.className}>
      <path d="M56,88l32,80c0,17.67-20,24-32,24s-32-6.33-32-24ZM200,56l-32,80c0,17.67,20,24,32,24s32-6.33,32-24Z" opacity="0.2" />
      <path d="M239.43,133l-32-80h0a8,8,0,0,0-9.16-4.84L136,62V40a8,8,0,0,0-16,0V65.58L54.26,80.19A8,8,0,0,0,48.57,85h0v.06L16.57,165a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133ZM56,184c-7.53,0-22.76-3.61-23.93-14.64L56,109.54l23.93,59.82C78.76,180.39,63.53,184,56,184Zm144-32c-7.53,0-22.76-3.61-23.93-14.64L200,77.54l23.93,59.82C222.76,148.39,207.53,152,200,152Z" />
    </svg>
  ),
}

// ─── Hero Feature Tabs ────────────────────────────────────────────────────────

const heroTabs = [
  { name: 'Dashboard', icon: Icon.Boards },
  { name: 'Analytics', icon: Icon.Chart },
  { name: 'Inventory', icon: Icon.Cube },
  { name: 'Finance', icon: Icon.Card },
  { name: 'AI Insights', icon: Icon.AI },
  { name: 'Reports', icon: Icon.File },
  { name: 'Predictions', icon: Icon.Sparkle },
  { name: 'Settings', icon: Icon.Key },
]

const heroPreviews = [
  '/new/previews/home-learnhouse-preview.png',
  '/new/previews/communities-learnhouse-preview.png',
  '/new/previews/boards-learnhouse-preview.png',
  '/new/previews/playgrounds-learnhouse-preview.png',
  '/new/previews/ai-learnhouse-preview.png',
  '/new/previews/analytics-learnhouse-preview.png',
  '/new/previews/payments-learnhouse-preview.png',
  '/new/previews/podcasts-learnhouse-preview.png',
]

// ─── Feature Showcase Tabs ────────────────────────────────────────────────────

const showcaseTabs = [
  { name: 'Analytics', icon: Icon.Chart, color: '#3E88FF' },
  { name: 'Inventory', icon: Icon.Cube, color: '#1248A6' },
  { name: 'Finance', icon: Icon.Card, color: '#313847' },
  { name: 'Predictions', icon: Icon.Sparkle, color: '#8AAAD9' },
  { name: 'Procurement', icon: Icon.Briefcase, color: '#131818' },
  { name: 'Reports', icon: Icon.File, color: '#E2E7EA' },
  { name: 'Compliance', icon: Icon.Shield, color: '#3E88FF' },
  { name: 'Integrations', icon: Icon.Plug, color: '#1248A6' },
]

const showcaseContent = [
  { heading: 'Real-Time Business Analytics', desc: 'AI-powered dashboards that monitor every metric — revenue, costs, inventory turnover, and spoilage rates. Spot trends before they become problems with intelligent anomaly detection.' },
  { heading: 'Smart Inventory Management', desc: 'Real-time stock tracking with automatic reorder points, batch tracking, and expiration monitoring. Never run out of critical materials or overstock again.' },
  { heading: 'Financial Intelligence Suite', desc: 'Automated cash flow forecasting, cost optimization analysis, and revenue projection models. Make data-driven financial decisions with AI-powered insights.' },
  { heading: 'Predictive Spoilage Detection', desc: 'ML models trained on chemical degradation patterns, temperature data, and time-series analysis to predict product spoilage with 95%+ accuracy — before it happens.' },
  { heading: 'Intelligent Procurement', desc: 'AI-optimized purchasing recommendations that consolidate orders, negotiate better terms, and time purchases for maximum cost efficiency.' },
  { heading: 'Advanced Reporting & Audits', desc: 'Customizable reports, automated compliance documentation, and drill-down analytics. Full audit trails for every transaction and decision.' },
  { heading: 'Compliance & Quality Control', desc: 'Built-in regulatory compliance for GMP, ISO, and industry standards. Automated quality checks and real-time deviation alerts.' },
  { heading: 'Seamless Integrations', desc: 'Connect EpiQ AI with your existing ERP, accounting platforms, IoT sensors, LIMS, and supply chain systems via open REST APIs and webhooks.' },
]

// ─── Integration Icons ────────────────────────────────────────────────────────

type Integration = {
  name: string
  color: string
  top: number
  left: number
  anim: string
  delay: string
  path: string
}

const integrations: Integration[] = [
  { name: '1С:Предприятие', color: '#E11A2B', top: 0, left: 68, anim: 'float-0', delay: '0s', path: 'M3.6 12.1c-.2 4.3-1.1 7.5-2.6 9.2h22c-.9-1.2-1.6-2.9-2-5.1-.2-1.3-.3-2.7-.3-4.1 0-2.3.3-4.3.9-5.9H6.2c-.8 1.8-1.6 3.8-2.1 5.9h14.3v2H3.6zm14.3-3.8v3.8H5.1c.5-1.4 1.1-2.7 1.8-3.8h11z' },
  { name: 'SAP', color: '#0FAAFF', top: 0, left: 17, anim: 'float-1', delay: '-2s', path: 'M0 6.064v11.872h12.13L24 6.064zm3.264 2.208h.005c.863.001 1.915.245 2.676.633l-.82 1.43c-.835-.404-1.255-.442-1.73-.467-.708-.038-1.064.215-1.069.488-.007.332.669.633 1.305.838.964.306 2.19.715 2.377 1.9L7.77 8.437h2.046l2.064 5.576-.007-5.575h2.37c2.257 0 3.318.764 3.318 2.519 0 1.575-1.09 2.514-2.936 2.514h-.763l-.01 2.094-3.588-.003-.25-.908c-.37.122-.787.189-1.23.189-.456 0-.885-.071-1.263-.2l-.358.919-2 .006.09-.462c-.029.025-.057.05-.087.074-.535.43-1.208.629-2.037.644l-.213.002a5.075 5.075 0 0 1-2.581-.675l.73-1.448c.79.467 1.286.572 1.956.558.347-.007.598-.07.761-.239a.557.557 0 0 0 .156-.369c.007-.376-.53-.553-1.185-.756-.531-.164-1.135-.389-1.606-.735-.559-.41-.825-.924-.812-1.65a1.99 1.99 0 0 1 .566-1.377c.519-.537 1.357-.863 2.363-.863zm10.597 1.67v1.904h.521c.694 0 1.247-.23 1.248-.964 0-.709-.554-.94-1.248-.94zm-5.087.767l-.748 2.362c.223.085.481.133.757.133.268 0 .52-.047.742-.126l-.736-2.37z' },
  { name: 'Oracle', color: '#C74634', top: 66, left: 34, anim: 'float-2', delay: '-4s', path: 'M16.412 4.412h-8.82a7.588 7.588 0 0 0-.008 15.176h8.828a7.588 7.588 0 0 0 0-15.176zm-.193 12.502H7.786a4.915 4.915 0 0 1 0-9.828h8.433a4.914 4.914 0 1 1 0 9.828z' },
  { name: 'Microsoft Dynamics', color: '#0B53CE', top: 66, left: 85, anim: 'float-3', delay: '-1s', path: 'M15.805 11.322v4.889a2.536 2.536 0 0 1-1.643 2.374l-1.732.652a.507.507 0 0 1-.686-.475v-5.956l-3.392 1.239a1.015 1.015 0 0 0-.664.953v7.986c0 .705.7 1.195 1.363.953l10.161-3.713a2.535 2.535 0 0 0 1.666-2.382V7.696a2.537 2.537 0 0 1-1.666 2.381l-3.407 1.245Zm0-.532V9.323a2.537 2.537 0 0 0-1.645-2.375l-1.728-.65a.508.508 0 0 0-.686.475v4.59c0 .701-.695 1.191-1.355.956L3.795 9.963a1.015 1.015 0 0 1-.674-.956V1.015c0-.701.695-1.191 1.356-.955l14.718 5.256A2.538 2.538 0 0 1 20.83 7.21c-.136.861-1.05 2.128-1.79 2.398l-3.235 1.182Z' },
  { name: 'Галактика', color: '#1A3A5C', top: 66, left: 0, anim: 'float-4', delay: '-3s', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm3.6-5c0 1.99-1.61 3.6-3.6 3.6S7.4 12.99 7.4 11s1.61-3.6 3.6-3.6 3.6 1.61 3.6 3.6zm-3.6-1.4c-.77 0-1.4.63-1.4 1.4s.63 1.4 1.4 1.4 1.4-.63 1.4-1.4-.63-1.4-1.4-1.4z' },
  { name: 'Kaspi.kz', color: '#F7941E', top: 132, left: 51, anim: 'float-5', delay: '-5s', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 13l-5-5 5-5-3-3-5 5-5-5-3 3 5 5-5 5 3 3 5-5 5 5 3-3z' },
  { name: 'Axapta', color: '#0078D4', top: 132, left: 17, anim: 'float-6', delay: '-0.5s', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.5 15h-3V7h3v10zm4.5-6h2v2h-2v-2zm-12 2h-2v-2h2v2z' },
  { name: '1С:Бухгалтерия', color: '#C62828', top: 198, left: 68, anim: 'float-7', delay: '-2.5s', path: 'M3.6 12.1c-.2 4.3-1.1 7.5-2.6 9.2h22c-.9-1.2-1.6-2.9-2-5.1-.2-1.3-.3-2.7-.3-4.1 0-2.3.3-4.3.9-5.9H6.2c-.8 1.8-1.6 3.8-2.1 5.9h14.3v2H3.6zm14.3-3.8v3.8H5.1c.5-1.4 1.1-2.7 1.8-3.8h11z' },
  { name: 'Teradata', color: '#F37421', top: 198, left: 0, anim: 'float-8', delay: '-4.5s', path: 'M12 0C5 0 0 5.65 0 12.08C0 18.83 5 24 12 24S24 18.83 24 12.08C24 5.65 19 0 12 0M8.47 3.44H11.97V6.7H15.55V9.56H11.97V14.78C11.97 16.36 12.74 17.05 13.9 17.05C14.32 17.05 14.88 16.93 15.41 16.73C15.79 17.73 16.46 18.63 17.18 19.35A7 7 0 0 1 13.66 20.32C10.54 20.32 8.47 18.67 8.47 15.04V3.45Z' },
  { name: 'IS-CRM', color: '#2E7D32', top: 198, left: 34, anim: 'float-9', delay: '-1.5s', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-4 5h2v10H8V7zm8 10h-2v-4h2v4zm0-6h-2V7h2v4z' },
  { name: '1С:Документооборот', color: '#D32F2F', top: 264, left: 85, anim: 'float-0', delay: '-3.5s', path: 'M3.6 12.1c-.2 4.3-1.1 7.5-2.6 9.2h22c-.9-1.2-1.6-2.9-2-5.1-.2-1.3-.3-2.7-.3-4.1 0-2.3.3-4.3.9-5.9H6.2c-.8 1.8-1.6 3.8-2.1 5.9h14.3v2H3.6zm14.3-3.8v3.8H5.1c.5-1.4 1.1-2.7 1.8-3.8h11z' },
  { name: 'Navision', color: '#0067B8', top: 264, left: 17, anim: 'float-1', delay: '-5.5s', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15H8V7h2v10zm3-8c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4z' },
  { name: 'SAP Business One', color: '#0FAAFF', top: 264, left: 51, anim: 'float-2', delay: '-0.8s', path: 'M0 6.064v11.872h12.13L24 6.064zM12 8.272h5.297l1.35 3.8-1.35 3.8H12V8.272z' },
  { name: 'Epicor', color: '#003163', top: 330, left: 0, anim: 'float-3', delay: '-2.8s', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 5h5v2h-5V7zm0 10V7h-2v12h7v-2h-5z' },
  { name: 'Infor', color: '#0096D6', top: 330, left: 68, anim: 'float-4', delay: '-4.2s', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15H8V7h2v10zm6 0h-2V7h2v10z' },
  { name: 'Odoo', color: '#7C3AED', top: 330, left: 34, anim: 'float-5', delay: '-1.2s', path: 'M21.1002 15.7957c-1.6015 0-2.8997-1.2983-2.8997-2.8998s1.2983-2.8997 2.8997-2.8997c1.6015 0 2.8998 1.2982 2.8998 2.8997 0 1.5999-1.2979 2.8998-2.8998 2.8998zm0-1.2c.9388.0006 1.7003-.7601 1.7008-1.6989.0004-.9388-.7602-1.7003-1.699-1.7007h-.0018c-.9388.0004-1.6994.7619-1.699 1.7007.0005.9381.761 1.6985 1.699 1.699zm-6.0655 1.2c-1.6014 0-2.8997-1.2983-2.8997-2.8998s1.2983-2.8997 2.8997-2.8997c1.6015 0 2.8998 1.2982 2.8998 2.8997 0 1.5999-1.2999 2.8998-2.8998 2.8998zm0-1.2c.9389.0006 1.7003-.7601 1.7008-1.6989.0005-.9388-.7602-1.7003-1.699-1.7007h-.0018c-.9388.0004-1.6994.7619-1.699 1.7007.0005.9381.761 1.6985 1.699 1.699zM11.865 12.858c0 1.6199-1.2979 2.9378-2.8977 2.9378s-2.8998-1.314-2.8998-2.9358 1.1799-2.8597 2.8998-2.8597c.6359 0 1.2239.134 1.6998.484v-1.68a.6.6 0 0 1 1.2 0v4.0537h-.002zm-2.8977 1.7399c.9388.0005 1.7002-.7602 1.7007-1.699.0005-.9388-.7602-1.7003-1.699-1.7007h-.0017c-.9389.0004-1.6995.7619-1.699 1.7007.0004.9381.7608 1.6985 1.699 1.699zm-6.0675 1.1979C1.2983 15.7957 0 14.4974 0 12.8959s1.2983-2.8997 2.8998-2.8997 2.8997 1.2982 2.8997 2.8997c0 1.5999-1.2999 2.8998-2.8997 2.8998zm0-1.2c.9388.0006 1.7002-.7601 1.7007-1.699.0005-.9387-.7602-1.7002-1.699-1.7006h-.0017c-.9388.0004-1.6995.7619-1.699 1.7007.0004.9381.7608 1.6985 1.699 1.699z' },
  { name: 'SAP S/4HANA', color: '#1B8BFF', top: 396, left: 85, anim: 'float-6', delay: '-3.2s', path: 'M0 6.064v11.872h12.13L24 6.064zM16 8.272v7.456H12V8.272h4z' },
  { name: 'Microsoft Dynamics GP', color: '#00A4EF', top: 396, left: 17, anim: 'float-7', delay: '-5.2s', path: 'M15.805 11.322v4.889a2.536 2.536 0 0 1-1.643 2.374l-1.732.652a.507.507 0 0 1-.686-.475v-5.956l-3.392 1.239a1.015 1.015 0 0 0-.664.953v7.986c0 .705.7 1.195 1.363.953l10.161-3.713a2.535 2.535 0 0 0 1.666-2.382V7.696a2.537 2.537 0 0 1-1.666 2.381l-3.407 1.245Zm0-.532V9.323a2.537 2.537 0 0 0-1.645-2.375l-1.728-.65a.508.508 0 0 0-.686.475v4.59c0 .701-.695 1.191-1.355.956L3.795 9.963a1.015 1.015 0 0 1-.674-.956V1.015c0-.701.695-1.191 1.356-.955l14.718 5.256A2.538 2.538 0 0 1 20.83 7.21c-.136.861-1.05 2.128-1.79 2.398l-3.235 1.182Z' },
  { name: 'КиберПлатеж (CyberPlat)', color: '#1565C0', top: 396, left: 51, anim: 'float-8', delay: '-0.3s', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15H8V7h2v10zm5-6h-3V7h-2v6h3v4h2v-4h3V7h-2v6h-1z' },
  { name: 'Parus (Парус)', color: '#00897B', top: 0, left: 51, anim: 'float-9', delay: '-2.3s', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15H8V7h2v10zm2-8c1.66 0 3 1.34 3 3s-1.34 3-3 3h-1V9h1z' },
]

// ─── Explore More Cards ───────────────────────────────────────────────────────

const exploreCards = [
  { href: '#features', label: 'Analytics', desc: 'AI-powered financial and operational analytics.', icon: Icon.Chart },
  { href: '#features', label: 'Predictions', desc: 'Spoilage prediction and trend forecasting.', icon: Icon.Sparkle },
  { href: '#features', label: 'Inventory', desc: 'Smart inventory with auto-reorder and tracking.', icon: Icon.Cube },
  { href: '#features', label: 'Procurement', desc: 'AI-optimized purchasing recommendations.', icon: Icon.Briefcase },
  { href: '#features', label: 'Finance', desc: 'Cash flow, cost analysis, and revenue insights.', icon: Icon.Card },
  { href: '#features', label: 'Reports', desc: 'Custom dashboards and compliance reporting.', icon: Icon.File },
  { href: '#use-cases', label: 'Manufacturing', desc: 'Production line optimization and quality control.', icon: Icon.Building },
  { href: '#use-cases', label: 'Chemical Labs', desc: 'Reagent tracking, spoilage prediction, compliance.', icon: Icon.Cube },
  { href: '#use-cases', label: 'Supply Chain', desc: 'End-to-end visibility and demand forecasting.', icon: Icon.Globe },
  { href: '#use-cases', label: 'Food & Bev', desc: 'Shelf-life prediction and waste reduction.', icon: Icon.Clock },
  { href: '#use-cases', label: 'Finance', desc: 'Risk analysis, fraud detection, and forecasting.', icon: Icon.Money },
  { href: '#pricing', label: 'Pricing', desc: 'Flexible plans for every scale. Start with a pilot.', icon: Icon.Money },
  { href: '#about', label: 'About Us', desc: 'Our mission to build the AI-native ERP.', icon: Icon.Users },
  { href: '#contact', label: 'Contact', desc: 'Get in touch for a demo or consultation.', icon: Icon.Headset },
  { href: '#', label: 'API Docs', desc: 'Full REST API documentation for developers.', icon: Icon.Code },
  { href: '#', label: 'Case Studies', desc: 'See how businesses transform with EpiQ AI.', icon: Icon.Book },
]

// ─── Footer Links ─────────────────────────────────────────────────────────────

const footerLinks = [
  {
    title: 'Platform',
    links: [
      { label: 'Analytics', href: '#features' },
      { label: 'Spoilage Prediction', href: '#features' },
      { label: 'Financial Intelligence', href: '#features' },
      { label: 'Smart Inventory', href: '#features' },
      { label: 'Procurement', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Manufacturing', href: '#use-cases' },
      { label: 'Chemical & Pharma', href: '#use-cases' },
      { label: 'Food & Beverage', href: '#use-cases' },
      { label: 'Supply Chain', href: '#use-cases' },
      { label: 'Financial Services', href: '#use-cases' },
      { label: 'Agriculture', href: '#use-cases' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'API Reference', href: '#' },
      { label: 'Case Studies', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Contact', href: '#contact' },
      { label: 'Careers', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  },
]

// ─── Inline Feature Badge ─────────────────────────────────────────────────────

function FeatureBadge({ href, color, children, icon }: { href: string; color: string; children: React.ReactNode; icon: React.ReactNode }) {
  return (
    <a
      className="inline-flex items-center align-middle rounded-xl px-2.5 py-1 gap-1.5 transition-opacity hover:opacity-80"
      style={{ backgroundColor: color }}
      href={href}
    >
      <span style={{ color: 'white' }}>{icon}</span>
      <span className="text-[0.75em] font-bold" style={{ color: 'white' }}>{children}</span>
    </a>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HomePage() {
  const [activeHeroTab, setActiveHeroTab] = useState(0)
  const [activeShowcase, setActiveShowcase] = useState(0)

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
      <section className="relative -mt-[52px]">
        {/* Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              alt="EpiQ AI platform interface"
              fill
              className="object-cover object-center"
              sizes="100vw"
              src={nextImg('/_next/static/media/learnhouse-background-hero.20s1qnl4h3-ap.png')}
            />
          </div>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #1248A6 0%, #3E88FF 50%, #8AAAD9 100%)', mixBlendMode: 'overlay', opacity: 0.85 }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #1248A6 0%, transparent 40%, #0d3575 100%)', opacity: 0.7 }} />
          <div className="absolute bottom-0 left-0 right-0 h-[500px] bg-gradient-to-t from-white via-white/70 to-transparent" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 pt-24 md:pt-32 px-6 md:px-12 lg:px-20">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-white font-black text-[36px] md:text-[60px] lg:text-[76px] leading-[1.05] tracking-tight max-w-4xl">
              AI-Powered ERP.<br />Predictive Analytics.<br />Zero Waste.
            </h1>
            <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-start gap-10 md:justify-end">
              <div className="flex-1 h-px bg-white/40 mt-3" />
              <div className="max-w-lg">
                <p className="text-white/80 text-base md:text-lg leading-relaxed font-medium">
                  An AI-native ERP system that predicts financial trends, prevents product spoilage, and optimizes operations — for labs, factories, and modern businesses.
                </p>
                <div className="flex flex-row space-x-3 mt-8">
                  <a className="px-4 py-1.5 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors" href="#contact">Request Demo</a>
                  <a href="https://demos.learnhouse.app" target="_blank" rel="noopener noreferrer" className="px-4 py-1.5 text-[15px] font-bold border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors">Try Sandbox</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero preview with tabs */}
        <div className="relative z-10 mt-10 md:mt-14 px-6 md:px-12 lg:px-20 pb-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
              {heroTabs.map((tab, i) => {
                const TabIcon = tab.icon
                return (
                  <button
                    key={tab.name}
                    onClick={() => setActiveHeroTab(i)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[15px] font-bold transition-colors text-white ${
                      activeHeroTab === i ? 'bg-white/15 backdrop-blur-sm border border-white/15' : 'border border-transparent hover:border-white/10'
                    }`}
                  >
                    <TabIcon size={20} />
                    {tab.name}
                  </button>
                )
              })}
            </div>
            <a href="#features">
              <div className="relative rounded-2xl aspect-[5/3] bg-white p-3 ring-1 ring-white/20 nice-shadow">
                <div className="relative rounded-lg overflow-hidden w-full h-full nice-shadow">
                  {heroPreviews.map((src, i) => (
                    <img
                      key={src}
                      src={"/preview.png"}
                      alt={`${heroTabs[i].name} Preview`}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                      style={{
                        opacity: activeHeroTab === i ? 1 : 0,
                        filter: 'blur(0px)',
                        transition: 'opacity 0.2s ease-out, filter 0.2s ease-out',
                      }}
                    />
                  ))}
                  <div className="absolute inset-0 rounded-xl pointer-events-none z-10 nice-shadow" />
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ═══ Intro Section ═══ */}
      <section className="px-6 md:px-12 lg:px-20 mt-4">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden bg-white py-16 md:py-24 px-10 md:px-20 relative">
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.20]"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.8) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
              maskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)',
            }}
          />
          <div className="max-w-3xl mx-auto relative z-10">
            <p className="text-black/30 text-2xl md:text-[32px] leading-[1.4] font-semibold">A new era for enterprise intelligence.</p>
            <p className="mt-6 text-black text-2xl md:text-[32px] leading-[1.4] font-semibold">
              EpiQ AI is the AI-native ERP platform that brings together{' '}
              <FeatureBadge href="#features" color="#3E88FF" icon={<Icon.Chart size={20} />}>Financial Analytics</FeatureBadge>{' '}
              predictive{' '}
              <FeatureBadge href="#features" color="#1248A6" icon={<Icon.Sparkle size={20} />}>Spoilage Detection</FeatureBadge>{' '}
              and intelligent{' '}
              <FeatureBadge href="#features" color="#8AAAD9" icon={<Icon.Cube size={20} />}>Inventory Management</FeatureBadge>{' '}
              with{' '}
              <FeatureBadge href="#features" color="#313847" icon={<Icon.AI size={20} />}>AI Automation</FeatureBadge>{' '}
              to transform how businesses operate.
            </p>
            <p className="mt-8 text-black text-2xl md:text-[32px] leading-[1.4] font-semibold whitespace-pre-line">
              Predict waste. Optimize costs. Automate decisions.<br />And scale without limits.
            </p>
            <p className="mt-8 text-black/30 text-2xl md:text-[32px] leading-[1.4] font-semibold">
              Built for businesses that refuse to run on legacy systems.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ Features Grid (4 cards) ═══ */}
      <section id="features" className="px-6 md:px-12 lg:px-20 mt-4">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-x divide-y md:divide-y-0 divide-neutral-100/50">
            {[
              { icon: <Icon.Shield size={28} className="text-black/70" />, title: 'AI Predictions', desc: 'Machine learning models forecast financial trends and product spoilage with 95%+ accuracy — before losses occur.', bg: 'linear-gradient(135deg, rgba(0,0,0,0.07) 2px, transparent 2px, transparent 4px, rgba(0,0,0,0.04) 4px, rgba(0,0,0,0.04) 5px, transparent 5px, transparent 10px, rgba(0,0,0,0.07) 10px, rgba(0,0,0,0.07) 12px, transparent 12px)', bgSize: '20px 20px' },
              { icon: <Icon.Chart size={28} className="text-black/70" />, title: 'Financial Intelligence', desc: 'Real-time cash flow analysis, cost optimization, and revenue forecasting — all powered by AI.', bg: 'repeating-linear-gradient(135deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 8px)', bgSize: '12px 12px' },
              { icon: <Icon.Cube size={28} className="text-black/70" />, title: 'Smart Operations', desc: 'Automate procurement, inventory tracking, and supply chain decisions with intelligent workflows.', bg: 'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)', bgSize: '24px 24px' },
              { icon: <Icon.Sparkle size={28} className="text-black/70" />, title: 'Zero Waste Vision', desc: 'Predict chemical degradation and product spoilage. Reduce waste, lower costs, and meet sustainability goals.', bg: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.07) 0px, rgba(0,0,0,0.07) 1px, transparent 1px, transparent 6px)', bgSize: '6px 6px' },
            ].map((card, i) => (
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
                  <h2 className="mt-5 text-lg font-bold text-black">{card.title}</h2>
                  <p className="mt-2 text-sm text-black/50 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Dashboard Section ═══ */}
      <div className="h-16 md:h-24" />
      <section className="px-6 md:px-12 lg:px-20 mt-6">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden pt-10 md:pt-14 px-10 md:px-16 relative bg-white">
          <div className="text-center max-w-2xl mx-auto relative z-10">
            <h2 className="text-black font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight">One dashboard, infinite insights.</h2>
            <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
              A unified AI-powered command center for your entire business. Financial analytics, inventory health, spoilage alerts, procurement recommendations — all in one intelligent interface.
            </p>
          </div>
          <div className="mt-10 h-[300px] md:h-[400px] rounded-t-xl bg-neutral-50 border border-b-0 border-neutral-200 overflow-hidden relative z-10">
            <Image
              alt="Dashboard Preview"
              fill
              className="object-cover object-top"
              sizes="100vw"
              src={nextImg('/new/previews/editor_preview.png')}
            />
          </div>
          <div
            className="absolute top-0 left-0 right-0 h-[60%] opacity-[0.10] pointer-events-none"
            style={{
              maskImage: 'linear-gradient(to bottom, black, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
              backgroundImage:
                'linear-gradient(rgba(0,0,0,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.4) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.2) 0.5px, transparent 0.5px), linear-gradient(90deg, rgba(0,0,0,0.2) 0.5px, transparent 0.5px)',
              backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
            }}
          />
        </div>
      </section>

      {/* ═══ Feature Showcase ═══ */}
      <div className="h-6 md:h-10" />
      <section id="use-cases" className="px-6 md:px-12 lg:px-20 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <div className="rounded-2xl nice-shadow overflow-hidden bg-white relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[420px]">
                {/* Left: Visual */}
                <div className="relative overflow-hidden bg-gradient-to-br from-light-grey/30 to-tailwind/10 p-6 md:p-10">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none transition-colors duration-500" style={{ backgroundColor: showcaseTabs[activeShowcase].color }} />
                  <div className="w-full h-full min-h-[280px] md:min-h-[340px]">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <div className="relative w-[280px] h-[200px]">
                        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-40 h-28 rounded-full blur-3xl opacity-15 pointer-events-none" style={{ backgroundColor: showcaseTabs[activeShowcase].color }} />
                        <div className="absolute top-6 left-8 w-[220px] h-[140px] rounded-xl bg-neutral-100/60 backdrop-blur-sm nice-shadow" style={{ transform: 'rotate(2deg)' }} />
                        <div className="absolute top-4 left-6 w-[228px] h-[148px] rounded-xl bg-neutral-50/80 backdrop-blur-sm nice-shadow" style={{ transform: 'rotate(-1deg)' }} />
                        <div className="absolute top-2 left-4 w-[236px] h-[156px] rounded-xl bg-white nice-shadow overflow-hidden">
                          <div className="h-16 relative overflow-hidden" style={{ backgroundColor: `${showcaseTabs[activeShowcase].color}12` }}>
                            <div className="absolute inset-0 flex items-center justify-center">
                              {(() => { const I = showcaseTabs[activeShowcase].icon; return <I size={24} className="" /> })()}
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-100">
                              <div className="h-full rounded-r-full" style={{ backgroundColor: showcaseTabs[activeShowcase].color, width: '30%' }} />
                            </div>
                          </div>
                          <div className="p-3 space-y-2">
                            <div className="w-28 h-2.5 rounded-full bg-neutral-200" />
                            <div className="w-20 h-2 rounded-full bg-neutral-100" />
                            <div className="flex items-center gap-2 pt-1">
                              <div className="flex -space-x-1.5">
                                <div className="w-4 h-4 rounded-full bg-rose-200" />
                                <div className="w-4 h-4 rounded-full bg-amber-200" />
                                <div className="w-4 h-4 rounded-full bg-blue-200" />
                              </div>
                              <div className="w-10 h-1.5 rounded-full bg-neutral-100" />
                            </div>
                          </div>
                        </div>
                        <div className="absolute -top-1 right-4 bg-white/80 backdrop-blur-md rounded-lg nice-shadow px-2.5 py-1.5 flex items-center gap-1.5">
                          <div className="w-3.5 h-3.5 rounded flex items-center justify-center" style={{ backgroundColor: `${showcaseTabs[activeShowcase].color}15` }}>
                            {(() => { const I = showcaseTabs[activeShowcase].icon; return <I size={8} /> })()}
                          </div>
                          <span className="text-[9px] font-bold text-neutral-500">12 modules</span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: `radial-gradient(${showcaseTabs[activeShowcase].color} 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
                  </div>
                </div>
                {/* Right: Content */}
                <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold mb-5" style={{ backgroundColor: `${showcaseTabs[activeShowcase].color}12`, color: showcaseTabs[activeShowcase].color }}>
                      {(() => { const I = showcaseTabs[activeShowcase].icon; return <I size={14} /> })()}
                      {showcaseTabs[activeShowcase].name}
                    </div>
                    <h3 className="text-black font-black text-[26px] md:text-[34px] leading-[1.1] tracking-tight">{showcaseContent[activeShowcase].heading}</h3>
                    <p className="mt-4 text-black/50 text-base md:text-[17px] leading-relaxed font-medium">
                      {showcaseContent[activeShowcase].desc}
                    </p>
                    <a className="inline-flex items-center gap-2 mt-7 px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 hover:opacity-80" style={{ color: showcaseTabs[activeShowcase].color, backgroundColor: `${showcaseTabs[activeShowcase].color}10` }} href="#features">
                      Learn more
                      <Icon.Arrow size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* Tab navigation */}
            <div className="flex justify-center -mt-5 relative z-20">
              <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/60 backdrop-blur-2xl nice-shadow overflow-x-auto no-scrollbar max-w-[calc(100vw-3rem)]">
                {showcaseTabs.map((tab, i) => {
                  const TabIcon = tab.icon
                  return (
                    <button
                      key={tab.name}
                      onClick={() => setActiveShowcase(i)}
                      className={`relative flex items-center gap-1.5 px-3 py-2 rounded-full text-[13px] font-bold transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                        activeShowcase === i ? 'text-white' : 'text-neutral-400 hover:text-neutral-600'
                      }`}
                      style={activeShowcase === i ? { backgroundColor: tab.color } : {}}
                    >
                      <TabIcon size={15} />
                      <span className={activeShowcase === i ? '' : 'hidden sm:inline'}>{tab.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Case Studies Section ═══ */}
      <div className="h-16 md:h-24" />
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 bg-horizon/10 text-horizon rounded-lg px-2.5 py-1 text-sm font-bold mb-4">
              <Icon.Book size={16} />
              Case Studies
            </span>
            <h2 className="text-black font-black text-[32px] md:text-[44px] leading-[1.08] tracking-tight">Real results across industries</h2>
            <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
              See how EpiQ AI transforms operations, reduces waste, and drives savings in different sectors.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: <Icon.Cube size={22} className="text-horizon" />,
                industry: 'Chemical Manufacturing',
                title: '95% spoilage prediction accuracy cuts waste by $2.4M',
                result: '42% reduction in material waste',
                tags: ['Spoilage Prediction', 'Inventory', 'Analytics'],
                quote: 'EpiQ AI predicted chemical degradation patterns we didn\'t even know existed. We went from reactive disposal to proactive lifecycle management.',
                author: 'CTO',
                company: 'Premium Chemical Solutions',
                gradient: 'from-horizon/5 to-oceanic/5',
              },
              {
                icon: <Icon.Card size={22} className="text-oceanic" />,
                industry: 'Financial Services',
                title: 'AI-driven forecasting improves cash flow accuracy by 87%',
                result: '$1.8M in optimized working capital',
                tags: ['Financial Analytics', 'Forecasting', 'Reports'],
                quote: 'Our finance team used to spend weeks on quarterly forecasts. Now EpiQ AI generates accurate projections in real-time, flagging risks before they materialize.',
                author: 'CFO',
                company: 'Atlas Financial Group',
                gradient: 'from-oceanic/5 to-tailwind/5',
              },
              {
                icon: <Icon.Briefcase size={22} className="text-stone" />,
                industry: 'Food & Beverage',
                title: 'Shelf-life prediction saves $1.2M in spoiled inventory',
                result: '68% fewer expired product write-offs',
                tags: ['Spoilage Prediction', 'Inventory', 'Procurement'],
                quote: 'We were writing off millions in expired goods every year. EpiQ AI\'s spoilage models now tell us exactly when to discount, donate, or redistribute stock.',
                author: 'VP Operations',
                company: 'Harvest Fresh Foods',
                gradient: 'from-stone/5 to-blackout/5',
              },
              {
                icon: <Icon.Building size={22} className="text-tailwind" />,
                industry: 'Pharmaceutical Logistics',
                title: 'Real-time cold chain monitoring cuts compliance incidents by 91%',
                result: 'Zero regulatory fines in 12 months',
                tags: ['Compliance', 'Predictions', 'Integrations'],
                quote: 'Temperature deviations in our cold chain used to mean lost shipments and compliance headaches. EpiQ AI\'s predictive alerts give us hours of warning, not minutes.',
                author: 'Quality Director',
                company: 'MediChain Logistics',
                gradient: 'from-tailwind/5 to-horizon/5',
              },
            ].map((cs, i) => (
              <div key={i} className={`rounded-2xl bg-gradient-to-br ${cs.gradient} p-8 relative overflow-hidden group nice-shadow`}>
                <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.06] pointer-events-none">
                  <div className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle, currentColor 0%, transparent 70%)' }} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center nice-shadow">
                      {cs.icon}
                    </div>
                    <span className="text-sm font-bold text-black/40 uppercase tracking-wider">{cs.industry}</span>
                  </div>
                  <h3 className="text-xl font-black text-black leading-snug">{cs.title}</h3>
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-bold bg-white text-black/60 nice-shadow">
                    <Icon.Sparkle size={14} className="text-emerald-500" />
                    {cs.result}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cs.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/70 text-black/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-black/5 pt-5">
                    <p className="text-black/60 text-sm leading-relaxed italic">&ldquo;{cs.quote}&rdquo;</p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-black/10 flex items-center justify-center text-xs font-bold text-black/40">
                        {cs.author.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-black/70">{cs.author}</p>
                        <p className="text-xs text-black/40">{cs.company}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Pricing Section ═══ */}
      <div className="h-16 md:h-24" />
      <section id="pricing" className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 bg-horizon/10 text-horizon rounded-lg px-2.5 py-1 text-sm font-bold mb-4">
            <Icon.Money size={16} />
            Pricing
          </div>
          <h2 className="text-black font-black text-[32px] md:text-[44px] leading-[1.08] tracking-tight">Flexible plans for every scale.</h2>
          <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium max-w-2xl mx-auto">
            Start with a pilot. Scale as you grow. No hidden fees.
          </p>
        </div>
        <div className="mt-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Starter',
              price: '$0',
              period: 'forever',
              desc: 'Get started with essential AI tools. Perfect for small teams exploring AI-native ERP.',
              features: ['Up to 10 users', 'Basic financial analytics', 'Inventory tracking', 'Standard reports', 'Community support'],
              cta: 'Start Free',
              ctaStyle: 'bg-white text-black border border-neutral-200 hover:bg-neutral-50',
              featured: false,
            },
            {
              name: 'Professional',
              price: '$499',
              period: '/month',
              desc: 'AI-powered insights for growing businesses. Unlock predictive analytics and automation.',
              features: ['Up to 50 users', 'Advanced AI predictions', 'Spoilage detection', 'Custom dashboards', 'Email & chat support', 'API access'],
              cta: 'Start Pilot',
              ctaStyle: 'bg-horizon text-white hover:bg-horizon/90',
              featured: true,
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              period: '',
              desc: 'Dedicated infrastructure, custom AI models, and enterprise-grade compliance.',
              features: ['Unlimited users', 'Custom ML models', 'Multi-tenant architecture', 'SSO / OIDC / RBAC', 'Audit trails & SOC 2', 'Dedicated support & SLA', 'On-premise option'],
              cta: 'Contact Us',
              ctaStyle: 'bg-white text-black border border-neutral-200 hover:bg-neutral-50',
              featured: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl nice-shadow bg-white overflow-hidden ${plan.featured ? 'ring-2 ring-horizon scale-[1.02] md:scale-105' : ''}`}
            >
              {plan.featured && (
                <div className="absolute top-0 left-0 right-0 bg-horizon text-white text-xs font-bold text-center py-1.5 tracking-wider uppercase">
                  Most Popular
                </div>
              )}
              <div className={`p-6 md:p-8 ${plan.featured ? 'pt-10' : ''}`}>
                <h3 className="text-black font-black text-xl">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-black font-black text-[40px] leading-none tracking-tight">{plan.price}</span>
                  {plan.period && <span className="text-black/40 text-sm font-medium">{plan.period}</span>}
                </div>
                <p className="mt-3 text-black/50 text-sm leading-relaxed">{plan.desc}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-black/60">
                      <svg className="flex-shrink-0 text-emerald-500" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M13.3 4.3L6 11.6l-3.3-3.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto p-6 md:p-8 pt-0">
                <a
                  href="#contact"
                  className={`block text-center w-full px-5 py-2.5 text-[15px] font-bold rounded-lg transition-colors ${plan.ctaStyle}`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ Integrations Section ═══ */}
      <div className="h-6 md:h-10" />
      <section id="about" className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl nice-shadow overflow-hidden bg-white relative">
          <div
            className="absolute inset-0 opacity-[0.4] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)',
              backgroundSize: '80px 80px',
            }}
          />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center min-h-[480px]">
            <div className="p-10 md:p-16 lg:w-[40%] flex-shrink-0">
              <h2 className="text-black font-black text-[32px] md:text-[44px] leading-[1.08] tracking-tight">Integrates with everything you use.</h2>
              <p className="mt-4 text-black/50 text-base md:text-lg leading-relaxed font-medium">
                Connect EpiQ AI with your existing ERP, accounting software, LIMS, IoT sensors, and supply chain platforms via open APIs.
              </p>
              <a className="inline-block mt-8 px-5 py-2 text-[15px] font-bold border border-neutral-200 text-black rounded-lg hover:bg-neutral-50 transition-colors" href="#contact">Explore integrations</a>
            </div>
            <div className="flex-1 w-full lg:w-auto p-6 md:p-10 lg:p-0 lg:pr-10 overflow-hidden">
              <div className="relative w-full" style={{ height: 480 }}>
                {integrations.map((int) => (
                  <div
                    key={int.name}
                    className="absolute group"
                    style={{ top: int.top, left: `${int.left}%`, animation: `${int.anim} 6s ease-in-out ${int.delay} infinite` }}
                  >
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-110"
                      style={{ backgroundColor: int.color }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 24 24">
                        <title>{int.name}</title>
                        <path d={int.path} />
                      </svg>
                    </div>
                    <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[11px] text-black/40 font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      {int.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ AI Platform Section ═══ */}
      <div className="h-16 md:h-24" />
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden bg-neutral-950 relative crt-box">
          <div className="crt-box-scanlines" />
          <div className="crt-box-beam" />
          <div className="absolute top-0 left-0 w-[400px] h-[400px] pointer-events-none z-[1]" style={{ background: 'radial-gradient(ellipse at top left, rgba(62,136,255,0.12) 0%, transparent 70%)' }} />
          <div className="relative z-10 p-10 md:p-16">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-20">
              <div className="lg:max-w-lg">
                <div className="mb-6">
                  <pre className="crt-logo-glow relative text-horizon text-[6px] md:text-[8px] leading-[1.15] select-none" style={{ fontFamily: "'Space Mono', monospace" }} aria-hidden="true">
{`          ████████████████████
         ██████████████████████
         ██████████████████████
       ████████████  ████████████
     ██████████████  ██████████████
██████████████████    ██████████████████
█████████████████      █████████████████
███████████████          ███████████████
█████████████              █████████████
███████████                  ███████████
████████                        ████████`}
                  </pre>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-horizon/60">AI-Native Architecture</span>
                <h2 className="mt-3 text-white font-black text-[32px] md:text-[44px] leading-[1.08] tracking-tight">Built for AI from the ground up.</h2>
                <p className="mt-4 text-white/45 text-base md:text-lg leading-relaxed font-medium">
                  EpiQ AI is architected natively for artificial intelligence. Every module — finance, inventory, procurement — has ML models embedded from day one, not bolted on later.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a className="inline-flex items-center gap-2 px-5 py-2 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors" href="#contact">
                    <Icon.Sparkle size={16} />
                    See AI in action
                  </a>
                  <a className="inline-flex items-center gap-2 px-5 py-2 text-[15px] font-bold border border-white/15 text-white rounded-lg hover:bg-white/5 transition-colors" href="#features">Explore features</a>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-5 lg:pt-2 lg:max-w-sm">
                {[
                  { icon: <Icon.Chart size={18} className="text-horizon/70" />, title: 'Financial AI', desc: 'Real-time anomaly detection, cash flow forecasting, and spend optimization models.' },
                  { icon: <Icon.Sparkle size={18} className="text-horizon/70" />, title: 'Spoilage Prediction', desc: 'ML models trained on chemical degradation patterns to predict shelf-life and waste.' },
                  { icon: <Icon.Cube size={18} className="text-horizon/70" />, title: 'Self-learning System', desc: 'Models improve over time with your data. The more you use it, the smarter it gets.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg bg-horizon/[0.08] flex items-center justify-center">{item.icon}</div>
                    <div>
                      <p className="text-white font-semibold text-[15px]">{item.title}</p>
                      <p className="text-white/35 text-sm leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Platform Section ═══ */}
      <div className="h-6 md:h-10" />
      <section className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden bg-neutral-950 relative">
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          <div className="relative z-10 p-10 md:p-16">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-20">
              <div className="lg:max-w-md">
                <span className="text-xs font-bold uppercase tracking-widest text-white/40">Platform Capabilities</span>
                <h2 className="mt-4 text-white font-black text-[32px] md:text-[44px] leading-[1.08] tracking-tight">Everything you need, nothing you don't.</h2>
                <p className="mt-4 text-white/50 text-base md:text-lg leading-relaxed font-medium">
                  A complete AI-native ERP stack with the flexibility to adapt to any industry — from chemical labs to financial services.
                </p>
                <a className="inline-block mt-8 px-5 py-2 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors" href="#contact">Talk to us</a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 lg:pt-2">
                {[
                  { icon: <Icon.Building size={18} className="text-white/70" />, title: 'Multi-tenant', desc: 'Isolated environments for each team or client' },
                  { icon: <Icon.Clock size={18} className="text-white/70" />, title: 'Audit Trails', desc: 'Full visibility into every action and change' },
                  { icon: <Icon.Plug size={18} className="text-white/70" />, title: 'Open API', desc: 'RESTful APIs to connect with any system' },
                  { icon: <Icon.Chart size={18} className="text-white/70" />, title: 'Custom Models', desc: 'Train AI on your specific data and patterns' },
                  { icon: <Icon.Users size={18} className="text-white/70" />, title: 'RBAC', desc: 'Fine-grained roles and permissions' },
                  { icon: <Icon.Key size={18} className="text-white/70" />, title: 'SSO / OIDC', desc: 'Single sign-on with your identity provider' },
                  { icon: <Icon.Headset size={18} className="text-white/70" />, title: 'SLA & Support', desc: 'Guaranteed uptime and priority assistance' },
                  { icon: <Icon.Shield size={18} className="text-white/70" />, title: 'GDPR / SOC 2', desc: 'Enterprise compliance and data protection' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">{item.icon}</div>
                    <div>
                      <p className="text-white font-semibold text-[15px]">{item.title}</p>
                      <p className="text-white/40 text-sm leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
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
                <a key={card.href} className="group flex flex-col items-center text-center gap-2 px-4 py-5 rounded-xl bg-white nice-shadow hover:scale-[1.03] transition-transform" href={card.href}>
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
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══ CTA Section ═══ */}
      <div className="h-16 md:h-24" />
      <section id="contact" className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden relative min-h-[340px] md:min-h-[420px]">
          <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(160deg, #1248A6 0%, #3E88FF 50%, #8AAAD9 100%)' }} />
          <img
            alt="Transform your business today"
            loading="lazy"
            className="w-full h-full object-cover block relative z-0 mix-blend-overlay opacity-30"
            src={nextImg('/new/illustrations/cta.png')}
          />
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pt-10 md:pt-16 px-6">
            <h2 className="text-white font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight text-center">Ready to transform your business?</h2>
            <p className="mt-4 text-white/70 text-base md:text-lg leading-relaxed font-medium max-w-2xl text-center">
              Start with a no-risk pilot and see measurable results within 90 days.
            </p>
            <div className="mt-8 flex flex-row justify-center gap-3">
              <a className="px-6 py-2.5 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors" href="#contact">Schedule Demo</a>
            </div>
            <p className="mt-4 text-white/40 text-xs font-medium">No commitment required</p>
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
              <a href="https://www.linkedin.com/company/epiqai/" target="_blank" rel="noopener noreferrer" className="text-neutral-300 hover:text-neutral-500 transition-colors" aria-label="Follow us on LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href="https://www.instagram.com/epiq.kz" target="_blank" rel="noopener noreferrer" className="text-neutral-300 hover:text-neutral-500 transition-colors" aria-label="Follow us on Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><title>Instagram</title><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
              <a href="mailto:info@epiq.top" target="_blank" rel="noopener noreferrer" className="text-neutral-300 hover:text-neutral-500 transition-colors" aria-label="Email us">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" className="h-5 w-5"><title>Email</title><path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-96,85.15L52.57,64H203.43ZM98.71,128,40,181.81V74.19Zm11.84,10.85,12,11.05a8,8,0,0,0,10.82,0l12-11.05,58,53.15H52.57ZM157.29,128,216,74.18V181.82Z" /></svg>
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              99.9% Uptime
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white nice-shadow">
                <Icon.Shield size={20} className="text-horizon" />
                <div>
                  <p className="text-[12px] font-bold leading-tight text-neutral-900">SOC 2 Compliant</p>
                  <p className="text-[10px] font-medium leading-snug mt-0.5 text-black/30">Enterprise security standards</p>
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
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white nice-shadow">
                <Icon.Headset size={20} className="text-[#6366f1]" />
                <div>
                  <p className="text-[12px] font-bold leading-tight text-neutral-900">24/7 Support</p>
                  <p className="text-[10px] font-medium leading-snug mt-0.5 text-black/30">Dedicated success team</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-black/40 font-medium">
              © 2026 EpiQ AI. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <div className="relative inline-block">
                <button className="flex items-center gap-1.5 text-sm text-black/40 hover:text-black/60 transition-colors font-medium">
                  <Icon.Globe size={14} />
                  <span>English</span>
                </button>
              </div>
              <p className="text-sm text-black/40 font-medium">AI-native ERP for the modern enterprise</p>
            </div>
          </div>
        </div>
        {/* Footer logo */}
        <div className="w-full flex justify-center items-center gap-4 pointer-events-none select-none mt-4 text-black/[0.08] relative z-10" style={{ marginBottom: '-3%' }}>
          <img src="/epiq_logo.svg" alt="EpiQ AI" className="h-[10vw] md:h-[8vw] w-auto brightness-0 opacity-30" />
        </div>
      </footer>
    </main>
  )
}
