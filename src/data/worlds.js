import { Calculator, Beaker, BookOpen, BrainCircuit, Lock } from 'lucide-react';

export const worlds = [
  {
    id: 'math',
    name: 'Number Peaks',
    type: 'math',
    status: 'unlocked',
    color: 'bg-sky-400',
    borderColor: 'border-sky-600',
    textColor: 'text-sky-900',
    shadowColor: 'shadow-[0_8px_0_#0284c7]', // sky-600
    icon: Calculator,
    emoji: '1️⃣',
    position: { top: '15%', left: '20%' },
    description: 'Fun with Numbers!',
    rotation: '-3deg',
    path: '/number-peaks'
  },
  {
    id: 'science',
    name: 'Bio Jungle',
    type: 'science',
    status: 'unlocked',
    color: 'bg-emerald-400',
    borderColor: 'border-emerald-600',
    textColor: 'text-emerald-900',
    shadowColor: 'shadow-[0_8px_0_#059669]', // emerald-600
    icon: Beaker,
    emoji: '🌿',
    position: { top: '50%', left: '50%' },
    description: 'Explore Nature!',
    rotation: '2deg',
    path: '/bio-jungle'
  },
  {
    id: 'english',
    name: 'Storybook Forest',
    type: 'english',
    status: 'unlocked',
    color: 'bg-amber-400',
    borderColor: 'border-amber-600',
    textColor: 'text-amber-900',
    shadowColor: 'shadow-[0_8px_0_#d97706]', // amber-600
    icon: BookOpen,
    emoji: '📚',
    position: { top: '20%', left: '75%' },
    description: 'Magic Stories!',
    rotation: '-2deg',
    path: '/storybook-forest'
  },
  {
    id: 'logic',
    name: 'Logic Island',
    type: 'logic',
    status: 'unlocked',
    color: 'bg-slate-300',
    borderColor: 'border-slate-500',
    textColor: 'text-slate-600',
    shadowColor: 'shadow-[0_8px_0_#64748b]', // slate-500
    icon: BrainCircuit, // Will show Lock if locked
    emoji: '🔒',
    position: { top: '70%', left: '25%' },
    description: 'Locked World',
    rotation: '4deg',
    path: '/logic-island'
  },
];
