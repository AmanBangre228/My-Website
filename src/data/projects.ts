// ─────────────────────────────────────────────────────────────────────────────
// Project data — believable creative-studio placeholder content.
// Replace with real projects when ready.
// ─────────────────────────────────────────────────────────────────────────────

import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'project-01',
    number: '01',
    title: 'Data Center Thermal Management',
    category: 'Thermal Management',
    year: '2026 • Completed',
    description:
      'Advanced thermal management simulation and modeling for next-generation data centers, optimizing airflow and cooling efficiency.',
    theme: 'lime',
    tags: ['Engineering', 'CFD', 'Thermal'],
  },
  {
    id: 'project-02',
    number: '02',
    title: 'Formula Front Wing CFD',
    category: 'CFD · ANSYS Fluent',
    year: '2026 • Completed',
    description:
      'Computational fluid dynamics analysis of a Formula-style front wing, focusing on downforce generation and drag reduction.',
    theme: 'pink',
    tags: ['Aerodynamics', 'Simulation', 'Motorsport'],
  },
  {
    id: 'project-03',
    number: '03',
    title: 'Gesture Piloted Drone',
    category: 'Aerodynamics · CFD',
    year: '2026 — Present • Ongoing',
    description:
      'Design and aerodynamic optimization of a drone controlled entirely by human hand gestures, integrating sensors and flight control systems.',
    theme: 'blue',
    tags: ['Hardware', 'Aerodynamics', 'Control Systems'],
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
