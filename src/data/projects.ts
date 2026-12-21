import { conceptbot } from './conceptbot';
import { graphrag } from './graphrag';
import { compliance } from './compliance';
import { exoskeleton } from './exoskeleton';

export interface Project {
  title: string;
  href: string;
  status: string;
  description: string;
  image: string;
  imageAlt: string;
  result: string;
  code?: string;
  paper?: string;
  preview?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: conceptbot.title, href: '/projects/conceptbot/', status: 'Published',
    description: 'A robot uses commonsense knowledge to decide what to pick up and where to put it when instructions leave details implicit.',
    image: conceptbot.media.qualitative, imageAlt: 'ConceptBot and SayCan planning examples',
    result: '87% correct plans on implicit tasks, compared with 31% for SayCan.',
    code: conceptbot.code, paper: conceptbot.paper,
    preview: '/projects/conceptbot/preview.webm', demo: '/projects/conceptbot/#demo',
  },
  {
    title: exoskeleton.title, href: exoskeleton.path, status: 'Preprint',
    description: 'Gaze tracking identifies the object a person is about to lift so the exoskeleton can prepare assistance before the grasp.',
    image: exoskeleton.media.setup, imageAlt: 'Wearable sensors and lifting experiment',
    result: 'Assistance began 0.066 s after grasp with gaze tracking, versus 1.892 s without it.',
    code: exoskeleton.code, paper: exoskeleton.preprint,
    preview: '/projects/exoskeleton/preview.webm', demo: '/projects/exoskeleton/preview.webm',
  },
  {
    title: graphrag.title, href: '/projects/graphrag/', status: 'Accepted',
    description: 'A local planner retrieves facts about objects and keeps track of the evidence behind each fact.',
    image: graphrag.architecture, imageAlt: 'Graph construction, retrieval and planning pipeline',
    result: '96% correct plans on toxicity tasks, compared with 86% for ConceptBot.',
    code: graphrag.code, paper: graphrag.paper,
  },
  {
    title: compliance.title, href: compliance.path, status: 'Work in progress',
    description: 'A robot learns when to resist contact and when to yield from demonstrations of motion and force.',
    image: compliance.tasks, imageAlt: 'Door opening, sliding contact and insertion on a robot arm',
    result: 'Trials in progress on door opening, sliding contact and insertion.',
    demo: compliance.path + '#trials',
  },
];
