import { conceptbot } from './conceptbot';
import { graphrag } from './graphrag';

export interface Publication {
  title: string;
  authors: string[];
  status: string;
  citationLabel: string;
  paper?: string;
  project: string;
  image: string;
  pdf?: string;
  code?: string;
}

// List only publications with verified titles and metadata.
export const selectedPublications: Publication[] = [
  {
    title: `${conceptbot.title}: ${conceptbot.subtitle}`,
    authors: conceptbot.authors,
    status: conceptbot.publicationStatus,
    citationLabel: `DOI ${conceptbot.doi}`,
    image: conceptbot.media.architecture,
    pdf: conceptbot.preprint.replace('/abs/', '/pdf/'),
    paper: conceptbot.paper,
    project: '/projects/conceptbot/',
    code: conceptbot.code,
  },
  {
    title: graphrag.paperTitle,
    authors: graphrag.authors,
    status: graphrag.publicationStatus,
    citationLabel: 'Paper ID 25 · Proceedings forthcoming',
    image: graphrag.architecture,
    paper: graphrag.paper,
    project: '/projects/graphrag/',
    code: graphrag.code,
  },
];
