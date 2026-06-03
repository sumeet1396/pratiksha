/**
 * Photo gallery configuration.
 * layout: 'tall' | 'wide' | 'square' — controls masonry span on desktop
 * featured: shows in spotlight when viewing All / category
 */

const base = '/photos';

export const PHOTO_CATEGORIES = [
  { id: 'all', label: 'All Memories', icon: '✨' },
  { id: 'childhood', label: 'Childhood', icon: '🌸' },
  { id: 'memories', label: 'Our Moments', icon: '💕' },
  { id: 'winnie', label: 'With Winnie', icon: '🐾' },
];

export const PHOTOS = [
  {
    id: 'main-1',
    src: `${base}/main-1.jpg`,
    category: 'memories',
    caption: 'My favorite person in the whole world',
    alt: 'Pratiksha — main portrait',
    layout: 'tall',
    featured: true,
  },
  {
    id: 'child-1',
    src: `${base}/childhood/child-1.jpg`,
    category: 'childhood',
    caption: 'Little you — already stealing hearts',
    alt: 'Pratiksha childhood photo 1',
    layout: 'square',
  },
  {
    id: 'child-2',
    src: `${base}/childhood/child-2.jpg`,
    category: 'childhood',
    caption: 'The cutest child in the universe',
    alt: 'Pratiksha childhood photo 2',
    layout: 'tall',
  },
  {
    id: 'img-1',
    src: `${base}/memories/img-1.jpg`,
    category: 'memories',
    caption: 'A moment I never want to forget',
    alt: 'Memory photo 1',
    layout: 'wide',
  },
  {
    id: 'img-2',
    src: `${base}/memories/img-2.jpg`,
    category: 'memories',
    caption: 'Us, being perfectly us',
    alt: 'Memory photo 2',
    layout: 'square',
  },
  {
    id: 'img-3',
    src: `${base}/memories/img-3.jpg`,
    category: 'memories',
    caption: 'Smiles that light up my world',
    alt: 'Memory photo 3',
    layout: 'tall',
  },
  {
    id: 'img-4',
    src: `${base}/memories/img-4.jpg`,
    category: 'memories',
    caption: 'Every day with you feels like a gift',
    alt: 'Memory photo 4',
    layout: 'square',
  },
  {
    id: 'img-5',
    src: `${base}/memories/img-5.jpg`,
    category: 'memories',
    caption: 'My heart, captured in a frame',
    alt: 'Memory photo 5',
    layout: 'wide',
  },
  {
    id: 'img-6',
    src: `${base}/memories/img-6.jpg`,
    category: 'memories',
    caption: 'Beautiful inside and out',
    alt: 'Memory photo 6',
    layout: 'tall',
  },
  {
    id: 'img-7',
    src: `${base}/memories/img-7.jpg`,
    category: 'memories',
    caption: 'Another chapter of our story',
    alt: 'Memory photo 7',
    layout: 'square',
  },
  {
    id: 'img-8',
    src: `${base}/memories/img-8.jpg`,
    category: 'memories',
    caption: 'Love looks good on you',
    alt: 'Memory photo 8',
    layout: 'tall',
  },
  {
    id: 'img-9',
    src: `${base}/memories/img-9.jpg`,
    category: 'memories',
    caption: 'Forever grateful for you',
    alt: 'Memory photo 9',
    layout: 'wide',
  },
  {
    id: 'img-10',
    src: `${base}/memories/img-10.jpg`,
    category: 'memories',
    caption: 'A precious memory together',
    alt: 'Memory photo 10',
    layout: 'square',
  },
  {
    id: 'winnie-1',
    src: `${base}/winnie/winnie-1.jpg`,
    category: 'winnie',
    caption: 'My two loves in one frame',
    alt: 'Pratiksha with Winnie 1',
    layout: 'wide',
  },
  {
    id: 'winnie-2',
    src: `${base}/winnie/winnie-2.jpg`,
    category: 'winnie',
    caption: 'Winnie knows how lucky she is',
    alt: 'Pratiksha with Winnie 2',
    layout: 'square',
  },
  {
    id: 'winnie-3',
    src: `${base}/winnie/winnie-3.jpg`,
    category: 'winnie',
    caption: 'Pure joy with her best friend',
    alt: 'Pratiksha with Winnie 3',
    layout: 'tall',
  },
  {
    id: 'winnie-4',
    src: `${base}/winnie/winnie-4.jpg`,
    category: 'winnie',
    caption: 'The sweetest duo',
    alt: 'Pratiksha with Winnie 4',
    layout: 'square',
  },
  {
    id: 'winnie-5',
    src: `${base}/winnie/winnie-5.jpg`,
    category: 'winnie',
    caption: 'Love multiplied by paws',
    alt: 'Pratiksha with Winnie 5',
    layout: 'tall',
    featured: true,
  },
];

export function getCategoryMeta(id) {
  return PHOTO_CATEGORIES.find((c) => c.id === id);
}
