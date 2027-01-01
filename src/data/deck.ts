import { getProject, type Screen } from './projects';

export type DeckCard = {
  slug: string;
  title: string;
  screen: Screen;
  /** the part of the picture to keep when it is cropped to the card */
  focus: string;
  /** the colour of the field behind the deck, and of the text on it */
  field: string;
  on: string;
};

const card = (slug: string, file: string, field: string, on: string, focus = 'top'): DeckCard => {
  const project = getProject(slug);
  const screen = project?.screens.find((s) => s.src === `/projects/${file}.webp`);
  if (!project || !screen) throw new Error(`No picture ${file} in project ${slug}`);
  return { slug, title: project.title, screen, focus, field, on };
};

/** The pile on the home page, from the top card down. */
export const deck: DeckCard[] = [
  card('eventradar-india', 'eventradar-phone-discover', '#2f5bff', '#ffffff'),
  card('wardrobe-mirror', 'wardrobe-mirror', '#ffcb57', '#111318'),
  card('ai-helpdesk', 'helpdesk-chat', '#c3bcff', '#111318', '67% 0'),
  card('movie-post-studio', 'movie-duotone', '#cf3a1f', '#ffffff'),
  card('namaste', 'namaste-chat', '#f4c9a3', '#111318'),
  card('frame-os', 'frame-growth', '#12594a', '#ffffff', '50% 62%'),
];
