export type SkillCategory = {
  id: string
  title: string
  description: string
  project: [string, string]
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'engineering-design',
    title: 'Engineering & Design',
    project: ['robot-teaching-fixture', 'Teaching fixture'],
    description:
      'CAD, analysis, and drafting tools used for mechanical and plant design work.',
    skills: [
      'AutoCAD',
      'SolidWorks',
      'Autodesk Inventor',
      'ABAQUS',
      'GD&T',
      'Revit',
    ],
  },
  {
    id: 'controls-automation',
    title: 'Controls & Automation',
    project: ['blank-line-stencil-vision-system', 'Stencil inspection'],
    description:
      'Industrial controls platforms and logic programming for automated systems.',
    skills: [
      'TOYOPUC PLC',
      'Allen-Bradley PLC',
      'Ladder Logic',
      'Structured Text (IEC 61131-3)',
      'Arduino',
    ],
  },
  {
    id: 'machine-vision',
    title: 'Machine Vision & Industrial Systems',
    project: ['split-detection-camera', 'Split detection'],
    description:
      'Vision systems, edge learning, and plant-floor information systems.',
    skills: [
      'Cognex',
      'Machine Vision',
      'Edge-Learning AI',
      'Electronic Data Collection',
      'Andon Systems',
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics',
    description: 'Programming and testing robot motion in the lab.',
    project: ['robotic-systems', 'Robotic systems'],
    skills: ['Baxter', 'FANUC', 'KUKA', 'Motion planning', 'Distance sensing'],
  },
  {
    id: 'programming-software',
    project: ['automated-wheelchair', 'Competition robot'],
    title: 'Programming & Software',
    description:
      'Software tools used for analysis, scripting, and technical documentation.',
    skills: [
      'Python',
      'MATLAB',
      'C',
      'JavaScript',
      'Linux',
      'Microsoft Office',
    ],
  },
]
