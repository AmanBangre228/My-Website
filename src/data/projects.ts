// ─────────────────────────────────────────────────────────────────────────────
// Project data — real projects with actual images
// ─────────────────────────────────────────────────────────────────────────────

import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'project-01',
    number: '01',
    title: 'Data Center Thermal Management',
    category: 'Thermal Management · CFD',
    year: '2026 • Completed',
    description:
      'Advanced thermal management simulation for next-generation data centers using ANSYS Fluent — optimizing airflow, velocity distribution, and server rack cooling efficiency.',
    theme: 'lime',
    tags: ['CFD', 'ANSYS Fluent', 'Thermal'],
    image: '/projects/datacenter.png',
    imageAlt: 'Server rack thermal simulation showing velocity distribution',
  },
  {
    id: 'project-02',
    number: '02',
    title: 'Formula Front Wing CFD',
    category: 'Aerodynamics · ANSYS Fluent',
    year: '2026 • Completed',
    description:
      'Computational fluid dynamics analysis of a Formula-style front wing — studying static pressure contours, pathlines, and downforce generation to push aerodynamic limits.',
    theme: 'pink',
    tags: ['Aerodynamics', 'CFD', 'Motorsport'],
    image: '/projects/fw-iso.png',
    imageAlt: 'Formula front wing CFD pressure contour isometric view',
  },
  {
    id: 'project-03',
    number: '03',
    title: 'Gesture Piloted Drone',
    category: 'Control Systems · Hardware',
    year: '2026 — Present • Ongoing',
    description:
      'Design and aerodynamic optimization of a drone controlled entirely by human hand gestures, integrating computer vision, sensor fusion, and real-time flight control systems.',
    theme: 'blue',
    tags: ['Hardware', 'Computer Vision', 'Control Systems'],
    image: '/projects/drone.jpg',
    imageAlt: 'Futuristic gesture-controlled drone with blue LED sensors',
  },
  {
    id: 'prism',
    number: '04',
    title: 'Project Prism',
    category: 'UAV Architecture',
    year: 'Expected 2027',
    description:
      'Currently in development. Next-generation Unmanned Aerial Vehicle (UAV) design focusing on aerodynamic efficiency, modular payload integration, and autonomous flight dynamics.',
    theme: 'purple',
    tags: ['UAV', 'Aerospace', 'Hardware Design'],
  },
  {
    id: 'signal',
    number: '05',
    title: 'Project Signal',
    category: 'Artificial Intelligence',
    year: 'Expected 2027',
    description:
      'Currently in development. A highly responsive AI assistant leveraging Large Language Models and custom neural networks to provide context-aware, multimodal user interactions.',
    theme: 'cyan',
    tags: ['AI', 'LLMs', 'System Architecture'],
  },
]

export const featuredProjects = projects.slice(0, 3)
