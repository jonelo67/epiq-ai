import Link from 'next/link'
import Image from 'next/image'

const BASE = 'https://www.learnhouse.app'

const nextImg = (path: string, w = 3840, q = 75) =>
  `${BASE}/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=${q}`

// ─── Industry Card Data ──────────────────────────────────────────────────────

interface IndustryCard {
  href: string
  title: string
  color: string
  bg: string
  grad: string
  paths: { d: string; opacity?: string }[]
}

const industrySections: { title: string; cards: IndustryCard[] }[] = [
  {
    title: 'Tech & Digital',
    cards: [
      {
        href: '/for/coding-bootcamps',
        title: 'Coding Bootcamps',
        color: '#8b5cf6',
        bg: '#8b5cf612',
        grad: '#8b5cf610',
        paths: [
          { d: 'M240,128l-48,40H64L16,128,64,88H192Z', opacity: '0.2' },
          { d: 'M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z' },
        ],
      },
      {
        href: '/for/software-companies',
        title: 'Software Companies',
        color: '#3b82f6',
        bg: '#3b82f612',
        grad: '#3b82f610',
        paths: [
          { d: 'M224,56V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z', opacity: '0.2' },
          { d: 'M128,128a8,8,0,0,1-3,6.25l-40,32a8,8,0,1,1-10-12.5L107.19,128,75,102.25a8,8,0,1,1,10-12.5l40,32A8,8,0,0,1,128,128Zm48,24H136a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm56-96V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Z' },
        ],
      },
      {
        href: '/for/cybersecurity',
        title: 'Cybersecurity Training',
        color: '#ef4444',
        bg: '#ef444412',
        grad: '#ef444410',
        paths: [
          { d: 'M216,56v56c0,96-88,120-88,120S40,208,40,112V56a8,8,0,0,1,8-8H208A8,8,0,0,1,216,56Z', opacity: '0.2' },
          { d: 'M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z' },
        ],
      },
      {
        href: '/for/data-science',
        title: 'Data Science & AI',
        color: '#06b6d4',
        bg: '#06b6d412',
        grad: '#06b6d410',
        paths: [
          { d: 'M208,40V208H152V40Z', opacity: '0.2' },
          { d: 'M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z' },
        ],
      },
      {
        href: '/for/game-development',
        title: 'Game Development',
        color: '#f97316',
        bg: '#f9731612',
        grad: '#f9731610',
        paths: [
          { d: 'M216.86,207.57a28,28,0,0,1-24.66-7.77L150.09,152H172a51.94,51.94,0,0,0,51.2-61h0l16.36,84.17A28,28,0,0,1,216.86,207.57Z', opacity: '0.2' },
          { d: 'M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z' },
        ],
      },
    ],
  },
  {
    title: 'Health & Wellness',
    cards: [
      {
        href: '/for/yoga-fitness',
        title: 'Yoga & Fitness',
        color: '#10b981',
        bg: '#10b98112',
        grad: '#10b98110',
        paths: [
          { d: 'M96,64V192a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H88A8,8,0,0,1,96,64Zm96-8H168a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8h24a8,8,0,0,0,8-8V64A8,8,0,0,0,192,56Z', opacity: '0.2' },
          { d: 'M248,120h-8V88a16,16,0,0,0-16-16H208V64a16,16,0,0,0-16-16H168a16,16,0,0,0-16,16v56H104V64A16,16,0,0,0,88,48H64A16,16,0,0,0,48,64v8H32A16,16,0,0,0,16,88v32H8a8,8,0,0,0,0,16h8v32a16,16,0,0,0,16,16H48v8a16,16,0,0,0,16,16H88a16,16,0,0,0,16-16V136h48v56a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16v-8h16a16,16,0,0,0,16-16V136h8a8,8,0,0,0,0-16ZM32,168V88H48v80Zm56,24H64V64H88V192Zm104,0H168V64h24V175.83c0,.06,0,.11,0,.17s0,.12,0,.17V192Zm32-24H208V88h16Z' },
        ],
      },
      {
        href: '/for/healthcare',
        title: 'Healthcare & Medical',
        color: '#ef4444',
        bg: '#ef444412',
        grad: '#ef444410',
        paths: [
          { d: 'M224,72V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V72a8,8,0,0,1,8-8H216A8,8,0,0,1,224,72Z', opacity: '0.2' },
          { d: 'M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z' },
        ],
      },
      {
        href: '/for/mental-health',
        title: 'Mental Health',
        color: '#8b5cf6',
        bg: '#8b5cf612',
        grad: '#8b5cf610',
        paths: [
          { d: 'M240,124a48,48,0,0,1-32,45.27h0V176a40,40,0,0,1-80,0,40,40,0,0,1-80,0v-6.73h0a48,48,0,0,1,0-90.54V72a40,40,0,0,1,80,0,40,40,0,0,1,80,0v6.73A48,48,0,0,1,240,124Z', opacity: '0.2' },
          { d: 'M248,124a56.11,56.11,0,0,0-32-50.61V72a48,48,0,0,0-88-26.49A48,48,0,0,0,40,72v1.39a56,56,0,0,0,0,101.2V176a48,48,0,0,0,88,26.49A48,48,0,0,0,216,176v-1.41A56.09,56.09,0,0,0,248,124ZM88,208a32,32,0,0,1-31.81-28.56A55.87,55.87,0,0,0,64,180h8a8,8,0,0,0,0-16H64A40,40,0,0,1,50.67,86.27,8,8,0,0,0,56,78.73V72a32,32,0,0,1,64,0v68.26A47.8,47.8,0,0,0,88,128a8,8,0,0,0,0,16,32,32,0,0,1,0,64Zm104-44h-8a8,8,0,0,0,0,16h8a55.87,55.87,0,0,0,7.81-.56A32,32,0,1,1,168,144a8,8,0,0,0,0-16,47.8,47.8,0,0,0-32,12.26V72a32,32,0,0,1,64,0v6.73a8,8,0,0,0,5.33,7.54A40,40,0,0,1,192,164Zm16-52a8,8,0,0,1-8,8h-4a36,36,0,0,1-36-36V80a8,8,0,0,1,16,0v4a20,20,0,0,0,20,20h4A8,8,0,0,1,208,112ZM60,120H56a8,8,0,0,1,0-16h4A20,20,0,0,0,80,84V80a8,8,0,0,1,16,0v4A36,36,0,0,1,60,120Z' },
        ],
      },
      {
        href: '/for/nutrition',
        title: 'Nutrition & Dietetics',
        color: '#22c55e',
        bg: '#22c55e12',
        grad: '#22c55e10',
        paths: [
          { d: 'M63.81,192.19c-47.89-79.81,16-159.62,151.64-151.64C223.43,176.23,143.62,240.08,63.81,192.19Z', opacity: '0.2' },
          { d: 'M223.45,40.07a8,8,0,0,0-7.52-7.52C139.8,28.08,78.82,51,52.82,94a87.09,87.09,0,0,0-12.76,49c.57,15.92,5.21,32,13.79,47.85l-19.51,19.5a8,8,0,0,0,11.32,11.32l19.5-19.51C81,210.73,97.09,215.37,113,215.94q1.67.06,3.33.06A86.93,86.93,0,0,0,162,203.18C205,177.18,227.93,116.21,223.45,40.07ZM153.75,189.5c-22.75,13.78-49.68,14-76.71.77l88.63-88.62a8,8,0,0,0-11.32-11.32L65.73,179c-13.19-27-13-54,.77-76.71,22.09-36.47,74.6-56.44,141.31-54.06C210.2,114.89,190.22,167.41,153.75,189.5Z' },
        ],
      },
      {
        href: '/for/life-coaching',
        title: 'Life Coaching',
        color: '#f59e0b',
        bg: '#f59e0b12',
        grad: '#f59e0b10',
        paths: [
          { d: 'M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z', opacity: '0.2' },
          { d: 'M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z' },
        ],
      },
    ],
  },
  {
    title: 'Education & Academia',
    cards: [
      {
        href: '/for/universities',
        title: 'Universities & Colleges',
        color: '#3b82f6',
        bg: '#3b82f612',
        grad: '#3b82f610',
        paths: [
          { d: 'M216,113.07v53.22a8,8,0,0,1-2,5.31c-11.3,12.59-38.9,36.4-86,36.4s-74.68-23.81-86-36.4a8,8,0,0,1-2-5.31V113.07L128,160Z', opacity: '0.2' },
          { d: 'M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z' },
        ],
      },
      {
        href: '/for/k12-schools',
        title: 'K-12 Schools',
        color: '#10b981',
        bg: '#10b98112',
        grad: '#10b98110',
        paths: [
          { d: 'M224,64,128,96,32,64l96-32Z', opacity: '0.2' },
          { d: 'M226.53,56.41l-96-32a8,8,0,0,0-5.06,0l-96,32a8,8,0,0,0-5.4,6.75A5,5,0,0,0,24,64v80a8,8,0,0,0,16,0V75.1L73.59,86.29a64,64,0,0,0,20.65,88.05c-18,7.06-33.56,19.83-44.94,37.29a8,8,0,1,0,13.4,8.74C77.77,197.25,101.57,184,128,184s50.23,13.25,65.3,36.37a8,8,0,0,0,13.4-8.74c-11.38-17.46-27-30.23-44.94-37.29a64,64,0,0,0,20.65-88l44.12-14.7a8,8,0,0,0,0-15.18ZM176,120A48,48,0,1,1,89.35,91.55l36.12,12a8,8,0,0,0,5.06,0l36.12-12A47.89,47.89,0,0,1,176,120ZM128,87.57,57.3,64,128,40.43,198.7,64Z' },
        ],
      },
      {
        href: '/for/language-schools',
        title: 'Language Schools',
        color: '#ec4899',
        bg: '#ec489912',
        grad: '#ec489910',
        paths: [
          { d: 'M224,184H144l40-80ZM96,127.56h0A95.78,95.78,0,0,0,128,56H64A95.78,95.78,0,0,0,96,127.56Z', opacity: '0.2' },
          { d: 'M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.7,87.7,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z' },
        ],
      },
      {
        href: '/for/test-prep',
        title: 'Test Prep & Tutoring',
        color: '#f59e0b',
        bg: '#f59e0b12',
        grad: '#f59e0b10',
        paths: [
          { d: 'M224,56V216l-32-16-32,16-32-16L96,216,64,200,32,216V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z', opacity: '0.2' },
          { d: 'M216,40H40A16,16,0,0,0,24,56V216a8,8,0,0,0,11.58,7.16L64,208.94l28.42,14.22a8,8,0,0,0,7.16,0L128,208.94l28.42,14.22a8,8,0,0,0,7.16,0L192,208.94l28.42,14.22A8,8,0,0,0,232,216V56A16,16,0,0,0,216,40Zm0,163.06-20.42-10.22a8,8,0,0,0-7.16,0L160,207.06l-28.42-14.22a8,8,0,0,0-7.16,0L96,207.06,67.58,192.84a8,8,0,0,0-7.16,0L40,203.06V56H216ZM60.42,167.16a8,8,0,0,0,10.74-3.58L76.94,152h38.12l5.78,11.58a8,8,0,1,0,14.32-7.16l-32-64a8,8,0,0,0-14.32,0l-32,64A8,8,0,0,0,60.42,167.16ZM96,113.89,107.06,136H84.94ZM136,128a8,8,0,0,1,8-8h16V104a8,8,0,0,1,16,0v16h16a8,8,0,0,1,0,16H176v16a8,8,0,0,1-16,0V136H144A8,8,0,0,1,136,128Z' },
        ],
      },
      {
        href: '/for/homeschooling',
        title: 'Homeschooling',
        color: '#6366f1',
        bg: '#6366f112',
        grad: '#6366f110',
        paths: [
          { d: 'M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z', opacity: '0.2' },
          { d: 'M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z' },
        ],
      },
    ],
  },
  {
    title: 'Creative & Arts',
    cards: [
      {
        href: '/for/music-teachers',
        title: 'Music Teachers',
        color: '#ec4899',
        bg: '#ec489912',
        grad: '#ec489910',
        paths: [
          { d: 'M128,184a40,40,0,1,1-40-40A40,40,0,0,1,128,184Z', opacity: '0.2' },
          { d: 'M210.3,56.34l-80-24A8,8,0,0,0,120,40V148.26A48,48,0,1,0,136,184V98.75l69.7,20.91A8,8,0,0,0,216,112V64A8,8,0,0,0,210.3,56.34ZM88,216a32,32,0,1,1,32-32A32,32,0,0,1,88,216ZM200,101.25l-64-19.2V50.75L200,70Z' },
        ],
      },
      {
        href: '/for/photography',
        title: 'Photography & Video',
        color: '#f97316',
        bg: '#f9731612',
        grad: '#f9731610',
        paths: [
          { d: 'M208,64H176L160,40H96L80,64H48A16,16,0,0,0,32,80V192a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V80A16,16,0,0,0,208,64ZM128,168a36,36,0,1,1,36-36A36,36,0,0,1,128,168Z', opacity: '0.2' },
          { d: 'M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z' },
        ],
      },
      {
        href: '/for/design',
        title: 'Design & Creative Arts',
        color: '#8b5cf6',
        bg: '#8b5cf612',
        grad: '#8b5cf610',
        paths: [
          { d: 'M224,32c0,32.81-31.64,67.43-58.64,91.05A84.39,84.39,0,0,0,133,90.64C156.57,63.64,191.19,32,224,32Z', opacity: '0.2' },
          { d: 'M232,32a8,8,0,0,0-8-8c-44.08,0-89.31,49.71-114.43,82.63A60,60,0,0,0,32,164c0,30.88-19.54,44.73-20.47,45.37A8,8,0,0,0,16,224H92a60,60,0,0,0,57.37-77.57C182.3,121.31,232,76.08,232,32ZM92,208H34.63C41.38,198.41,48,183.92,48,164a44,44,0,1,1,44,44Zm32.42-94.45q5.14-6.66,10.09-12.55A76.23,76.23,0,0,1,155,121.49q-5.9,4.94-12.55,10.09A60.54,60.54,0,0,0,124.42,113.55Zm42.7-2.68a92.57,92.57,0,0,0-22-22c31.78-34.53,55.75-45,69.9-47.91C212.17,55.12,201.65,79.09,167.12,110.87Z' },
        ],
      },
      {
        href: '/for/writing',
        title: 'Writing & Publishing',
        color: '#3b82f6',
        bg: '#3b82f612',
        grad: '#3b82f610',
        paths: [
          { d: 'M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z', opacity: '0.2' },
          { d: 'M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H216a8,8,0,0,0,0-16H115.32l112-112A16,16,0,0,0,227.32,73.37ZM79.32,188,164,103.31,180.69,120,96,204.69ZM68,176.69,51.31,160,136,75.31,152.69,92Zm-20,2.62L76.69,208H48Zm144-70.62L147.32,64l24-24L216,84.69Z' },
        ],
      },
      {
        href: '/for/cooking',
        title: 'Cooking & Culinary',
        color: '#ef4444',
        bg: '#ef444412',
        grad: '#ef444410',
        paths: [
          { d: 'M216,80V184a24,24,0,0,1-24,24H64a24,24,0,0,1-24-24V80Z', opacity: '0.2' },
          { d: 'M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z' },
        ],
      },
    ],
  },
  {
    title: 'Business & Professional',
    cards: [
      {
        href: '/for/corporate-training',
        title: 'Corporate Training',
        color: '#3b82f6',
        bg: '#3b82f612',
        grad: '#3b82f610',
        paths: [
          { d: 'M136,32V216H40V85.35a8,8,0,0,1,3.56-6.66l80-53.33A8,8,0,0,1,136,32Z', opacity: '0.2' },
          { d: 'M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z' },
        ],
      },
      {
        href: '/for/real-estate',
        title: 'Real Estate Training',
        color: '#f59e0b',
        bg: '#f59e0b12',
        grad: '#f59e0b10',
        paths: [
          { d: 'M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z', opacity: '0.2' },
          { d: 'M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z' },
        ],
      },
      {
        href: '/for/finance',
        title: 'Finance & Accounting',
        color: '#10b981',
        bg: '#10b98112',
        grad: '#10b98110',
        paths: [
          { d: 'M192,168a40,40,0,0,1-40,40H128V128h24A40,40,0,0,1,192,168ZM112,48a40,40,0,0,0,0,80h16V48Z', opacity: '0.2' },
          { d: 'M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z' },
        ],
      },
      {
        href: '/for/sales-training',
        title: 'Sales Training',
        color: '#ef4444',
        bg: '#ef444412',
        grad: '#ef444410',
        paths: [
          { d: 'M240,120a40,40,0,0,1-40,40H160V80h40A40,40,0,0,1,240,120Z', opacity: '0.2' },
          { d: 'M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z' },
        ],
      },
      {
        href: '/for/hr-training',
        title: 'HR & Compliance',
        color: '#8b5cf6',
        bg: '#8b5cf612',
        grad: '#8b5cf610',
        paths: [
          { d: 'M168,144a40,40,0,1,1-40-40A40,40,0,0,1,168,144ZM64,56A32,32,0,1,0,96,88,32,32,0,0,0,64,56Zm128,0a32,32,0,1,0,32,32A32,32,0,0,0,192,56Z', opacity: '0.2' },
          { d: 'M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1,0-16,24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.85,8,57,57,0,0,0-98.15,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z' },
        ],
      },
    ],
  },
  {
    title: 'Specialized',
    cards: [
      {
        href: '/for/nonprofits',
        title: 'Nonprofits & NGOs',
        color: '#10b981',
        bg: '#10b98112',
        grad: '#10b98110',
        paths: [
          { d: 'M16,152H48v56H16a8,8,0,0,1-8-8V160A8,8,0,0,1,16,152ZM192.54,40A39.12,39.12,0,0,0,156,64a39.12,39.12,0,0,0-36.54-24C97.67,40,80,58.31,80,80c0,14.56,7,27.71,16.73,40H140a20,20,0,0,1,0,40h4l37.78-8.68C203.82,135.07,232,109.23,232,80,232,58.31,214.33,40,192.54,40Z', opacity: '0.2' },
          { d: 'M230.33,141.06a24.34,24.34,0,0,0-18.61-4.77C230.5,117.33,240,98.48,240,80c0-26.47-21.29-48-47.46-48A47.58,47.58,0,0,0,156,48.75,47.58,47.58,0,0,0,119.46,32C93.29,32,72,53.53,72,80c0,11,3.24,21.69,10.06,33a31.87,31.87,0,0,0-14.75,8.4L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM119.46,48A31.15,31.15,0,0,1,148.6,67a8,8,0,0,0,14.8,0,31.15,31.15,0,0,1,29.14-19C209.59,48,224,62.65,224,80c0,19.51-15.79,41.58-45.66,63.9l-11.09,2.55A28,28,0,0,0,140,112H100.68C92.05,100.36,88,90.12,88,80,88,62.65,102.41,48,119.46,48ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9Z' },
        ],
      },
      {
        href: '/for/marketing-agencies',
        title: 'Marketing Agencies',
        color: '#6366f1',
        bg: '#6366f112',
        grad: '#6366f110',
        paths: [
          { d: 'M240,120a40,40,0,0,1-40,40H160V80h40A40,40,0,0,1,240,120Z', opacity: '0.2' },
          { d: 'M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z' },
        ],
      },
      {
        href: '/for/government',
        title: 'Government & Public Sector',
        color: '#3b82f6',
        bg: '#3b82f612',
        grad: '#3b82f610',
        paths: [
          { d: 'M232,96H24L128,32Z', opacity: '0.2' },
          { d: 'M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z' },
        ],
      },
      {
        href: '/for/trades',
        title: 'Skilled Trades & Vocational',
        color: '#f97316',
        bg: '#f9731612',
        grad: '#f9731610',
        paths: [
          { d: 'M224,96a64,64,0,0,1-94.94,56L73,217A24,24,0,0,1,39,183L104,126.94a64,64,0,0,1,80-90.29L144,80l5.66,26.34L176,112l43.35-40A63.8,63.8,0,0,1,224,96Z', opacity: '0.2' },
          { d: 'M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z' },
        ],
      },
      {
        href: '/for/ecommerce',
        title: 'E-commerce & Dropshipping',
        color: '#ec4899',
        bg: '#ec489912',
        grad: '#ec489910',
        paths: [
          { d: 'M224,64l-12.16,66.86A16,16,0,0,1,196.1,144H70.55L56,64Z', opacity: '0.2' },
          { d: 'M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Zm4-74.57A8,8,0,0,1,196.1,136H77.22L65.59,72H214.41Z' },
        ],
      },
    ],
  },
]

// ─── Footer Links Data ───────────────────────────────────────────────────────

const footerLinks: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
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

// ─── Industry Card Component ─────────────────────────────────────────────────

function IndustryCardLink({ card }: { card: IndustryCard }) {
  return (
    <Link
      className="group rounded-2xl nice-shadow bg-white p-5 hover:scale-[1.02] hover:shadow-lg transition-all duration-200 relative overflow-hidden"
      href={card.href}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[50%] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${card.grad} 1px, transparent 1px)`,
          backgroundSize: '14px 14px',
          maskImage: 'linear-gradient(to bottom, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
        }}
      />
      <div className="relative z-10">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
          style={{ backgroundColor: card.bg }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            fill="currentColor"
            viewBox="0 0 256 256"
            style={{ color: card.color }}
          >
            {card.paths.map((p, i) => (
              <path key={`path-${card.href}-${i}`} d={p.d} {...(p.opacity ? { opacity: p.opacity } : {})} />
            ))}
          </svg>
        </div>
        <h3 className="text-[14px] font-bold text-black/80 group-hover:text-black transition-colors">
          {card.title}
        </h3>
      </div>
    </Link>
  )
}

// ─── Footer Logo SVG ─────────────────────────────────────────────────────────

function FooterLogo() {
  return (
    <div className="w-full flex justify-center items-center gap-4 pointer-events-none select-none">
      <img src="/studyverse_logo.svg" alt="StudyVerse" className="h-[12vw] md:h-[10vw] w-auto brightness-0 opacity-30" />
      <span className="text-[10vw] md:text-[8vw] font-black tracking-tight leading-none text-black/30">StudyVerse</span>
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function ForSection2() {
  return (
    <>
      {/* ═══ Hero ═══ */}
      <section className="px-6 md:px-12 lg:px-20 pt-10 md:pt-16 pb-10 md:pb-14">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-500/10 text-violet-600 text-sm font-bold mb-6">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
              <path d="M232,208h-8V136c0-.05,0-.09,0-.14s0-.29,0-.43,0-.28,0-.41a.76.76,0,0,0,0-.15l-15-105.13A16.08,16.08,0,0,0,193.06,16H174.94A16.08,16.08,0,0,0,159.1,29.74l-11.56,80.91L108.8,81.6A8,8,0,0,0,96,88v32L44.8,81.6A8,8,0,0,0,32,88V208H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16ZM108,184H80a8,8,0,0,1,0-16h28a8,8,0,0,1,0,16Zm68,0H148a8,8,0,0,1,0-16h28a8,8,0,0,1,0,16Zm-5.33-56-8.53-6.4L174.94,32h18.12l13.72,96Z" />
            </svg>
            Industries
          </div>
          <h1 className="text-black font-black text-[36px] md:text-[56px] lg:text-[68px] leading-[1.05] tracking-tight max-w-4xl">
            Built for every industry
          </h1>
          <p className="mt-6 text-black/50 text-base md:text-lg leading-relaxed font-medium max-w-xl">
            StudyVerse adapts to any industry. Find yours and see how the platform fits your specific needs.
          </p>
        </div>
      </section>

      {/* ═══ Industries Grid ═══ */}
      <div className="px-6 md:px-12 lg:px-20 pb-10">
        <div className="max-w-7xl mx-auto space-y-12">
          {industrySections.map((section) => (
            <div key={section.title}>
              <h2 className="text-black font-black text-[20px] md:text-[24px] leading-[1.1] tracking-tight mb-5">
                {section.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {section.cards.map((card) => (
                  <IndustryCardLink key={card.href} card={card} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ CTA Section ═══ */}
      <div className="h-16 md:h-24" />
      <div className="px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden relative">
          <Image
            alt="Don't see your industry?"
            src={nextImg('/new/illustrations/cta.png')}
            width={1400}
            height={600}
            className="w-full h-auto block"
            unoptimized
          />
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-10 md:pt-16 px-6">
            <h2 className="text-white font-black text-[32px] md:text-[48px] leading-[1.08] tracking-tight text-center">
              Don&apos;t see your industry?
            </h2>
            <p className="mt-4 text-white/70 text-base md:text-lg leading-relaxed font-medium max-w-2xl text-center">
              StudyVerse works for any industry. Start for free and build the training platform you need.
            </p>
            <div className="mt-8 flex flex-row justify-center gap-3">
              <Link
                className="px-6 py-2.5 text-[15px] font-bold bg-white text-black rounded-lg hover:bg-white/90 transition-colors"
                href="/signup"
              >
                Get Started for Free
              </Link>
            </div>
            <p className="mt-4 text-white/40 text-xs font-medium">Free forever on Free plan</p>
          </div>
        </div>
      </div>

      {/* ═══ Footer ═══ */}
      <div className="h-16 md:h-24" />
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
                  <h3 className="font-medium text-neutral-900 text-xs uppercase tracking-wider">
                    {col.title}
                  </h3>
                  <ul className="space-y-2">
                    {col.links.map((link) => (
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
              <a
                href="https://twitter.com/learnhouseapp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 hover:text-neutral-500 transition-colors"
                aria-label="Follow us on X"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                >
                  <title>X</title>
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                </svg>
              </a>
              <a
                href="https://github.com/learnhouse/learnhouse"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 hover:text-neutral-500 transition-colors"
                aria-label="Visit our GitHub"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                >
                  <title>GitHub</title>
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/learnhouseapp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 hover:text-neutral-500 transition-colors"
                aria-label="Follow us on LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                >
                  <title>LinkedIn</title>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="http://learnhouse.to/discord"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 hover:text-neutral-500 transition-colors"
                aria-label="Join our Discord"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                >
                  <title>Discord</title>
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Badges row */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-2">
            <iframe
              src="https://learnhouse.betteruptime.com/badge?theme=light"
              width="200"
              height="30"
              frameBorder="0"
              scrolling="no"
              title="Service status"
              style={{ colorScheme: 'normal', display: 'block' }}
            />
            <div className="flex flex-wrap items-center gap-2">
              {/* Open Source badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white nice-shadow">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 flex-shrink-0 text-[#3DA639]"
                >
                  <title>Open Source Initiative</title>
                  <path d="M11.959.447A11.938 11.938 0 000 12.407c0 5.576 3.874 10.097 7.783 11.114.193.05.392-.05.467-.234l2.771-6.822a.396.396 0 00-.246-.528C9.365 15.47 8.53 14.32 8.48 12.4c-.024-1.828 1.5-3.45 3.561-3.447 1.931.003 3.479 1.632 3.479 3.453 0 .966-.203 1.687-.575 2.238-.371.552-.922.951-1.695 1.239a.396.396 0 00-.23.515l2.685 6.903a.396.396 0 00.465.24C20.163 22.534 24 18.062 24 12.406 24 5.804 18.603.447 11.959.447zm0 .791c6.22 0 11.25 4.997 11.25 11.168 0 5.138-3.423 9.208-6.895 10.272L13.9 16.47c.703-.308 1.302-.79 1.702-1.384.477-.708.709-1.602.709-2.68 0-2.266-1.898-4.24-4.27-4.244-2.48-.004-4.382 1.976-4.352 4.25.023 1.995.934 3.492 2.451 4.13L7.648 22.66C4.251 21.592.791 17.458.791 12.406A11.13 11.13 0 0111.959 1.238zm10.617 20.149a1.03 1.03 0 000 2.058 1.03 1.03 0 000-2.058zm0 .162c.48 0 .865.388.865.867a.856.856 0 01-.271.623l-.172-.342a.847.847 0 00-.111-.178.263.263 0 00-.114-.084.301.301 0 00.17-.117.356.356 0 00.061-.21c0-.13-.038-.227-.113-.292-.076-.064-.192-.095-.346-.095h-.41v1.343h.181v-.568h.2c.072 0 .128.015.17.045a.48.48 0 01.129.18l.171.343.157.001a.878.878 0 01-.567.216.865.865 0 010-1.732zm-.26.322h.229c.088 0 .155.018.2.059.044.04.066.099.066.177 0 .079-.022.14-.067.18-.044.04-.111.06-.2.06h-.228z" />
                </svg>
                <div>
                  <p className="text-[12px] font-bold leading-tight text-neutral-900">Open Source</p>
                  <p className="text-[10px] font-medium leading-snug mt-0.5 text-black/30">
                    AGPLv3 licensed, self-hostable
                  </p>
                </div>
              </div>

              {/* GDPR badge */}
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
                  <p className="text-[10px] font-medium leading-snug mt-0.5 text-black/30">
                    EU data protection compliant
                  </p>
                </div>
              </div>

              {/* G2 badge */}
              <a
                href="https://www.g2.com/products/learnhouse"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-opacity hover:opacity-80 bg-white nice-shadow"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 flex-shrink-0 text-[#FF492C]"
                >
                  <title>G2</title>
                  <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm.122 5.143c.45 0 .9.044 1.342.132l-1.342 2.806C9.962 8.08 8.203 9.84 8.203 12s1.76 3.92 3.92 3.92c.937 0 1.844-.338 2.553-.951l1.483 2.572A6.856 6.856 0 0 1 5.266 12a6.856 6.856 0 0 1 6.856-6.856Zm3.498.49a1.262 1.262 0 0 1 .026 0c.427 0 .792.113 1.101.34.31.229.466.546.466.946 0 .639-.36 1.03-1.035 1.376l-.377.191c-.403.204-.602.385-.657.706h2.05v.85h-3.101v-.144c0-.526.103-.96.314-1.306.211-.345.576-.65 1.102-.917l.242-.117c.427-.216.538-.401.538-.625 0-.266-.228-.458-.6-.458-.44 0-.773.228-1.004.694l-.592-.595c.13-.279.338-.502.619-.675a1.7 1.7 0 0 1 .908-.266Zm-2.094 5.388h3.394l1.697 2.937-1.697 2.94-1.697-2.94H11.83l1.696-2.937Z" />
                </svg>
                <div>
                  <p className="text-[12px] font-bold leading-tight text-neutral-900">G2</p>
                  <p className="text-[10px] font-medium leading-snug mt-0.5 text-black/30">
                    Review us on G2
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Bottom row */}
          <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-black/40 font-medium">
              &copy; 2026 StudyVerse, Inc. Designed by{' '}
              <a
                href="https://sweave.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold tracking-tight text-black/60 hover:text-black transition-colors"
                style={{ fontFamily: "'Zilla Slab', serif" }}
              >
                sweave
              </a>
            </p>
            <div className="flex items-center gap-4">
              <div className="relative inline-block">
                <button type="button" className="flex items-center gap-1.5 text-sm text-black/40 hover:text-black/60 transition-colors font-medium">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,187a113.4,113.4,0,0,1-20.39-35h40.82a116.94,116.94,0,0,1-10,20.77A108.61,108.61,0,0,1,128,207Zm-26.49-59a135.42,135.42,0,0,1,0-40h53a135.42,135.42,0,0,1,0,40ZM44,128a83.49,83.49,0,0,1,2.43-20H77.25a160.63,160.63,0,0,0,0,40H46.43A83.49,83.49,0,0,1,44,128Zm84-79a113.4,113.4,0,0,1,20.39,35H107.59a116.94,116.94,0,0,1,10-20.77A108.61,108.61,0,0,1,128,49Zm50.73,59h30.82a83.52,83.52,0,0,1,0,40H178.75a160.63,160.63,0,0,0,0-40Zm20.77-24H173.71a140.82,140.82,0,0,0-15.5-34.36A84.51,84.51,0,0,1,199.52,84ZM97.79,49.64A140.82,140.82,0,0,0,82.29,84H56.48A84.51,84.51,0,0,1,97.79,49.64ZM56.48,172H82.29a140.82,140.82,0,0,0,15.5,34.36A84.51,84.51,0,0,1,56.48,172Zm101.73,34.36A140.82,140.82,0,0,0,173.71,172h25.81A84.51,84.51,0,0,1,158.21,206.36Z" />
                  </svg>
                  <span>English</span>
                </button>
              </div>
              <p className="text-sm text-black/40 font-medium">
                The next gen modern open source learning platform
              </p>
            </div>
          </div>
        </div>

        {/* Footer logo */}
        <div
          className="w-full flex justify-center pointer-events-none select-none mt-4 text-black/[0.08] relative z-10"
          style={{ marginBottom: '-3%' }}
        >
          <FooterLogo />
        </div>
      </footer>
    </>
  )
}
