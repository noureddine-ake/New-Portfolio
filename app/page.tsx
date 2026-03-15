'use client';
import InfiniteMenu from './components/InfiniteMenu';

const items = [
  {
    image: 'https://picsum.photos/seed/about/900/900',
    link: '#about',
    title: 'About me',
    description: 'Who I am & what I do',
  },
  {
    image: 'https://picsum.photos/seed/crafty/900/900',
    link: '#crafty',
    title: 'Crafty',
    description: 'Open source contributions',
  },
  {
    image: 'https://picsum.photos/seed/oss/900/900',
    link: '#opensource',
    title: 'Open Source',
    description: 'Frontend components',
  },
];

export default function Home() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000', overflow: 'hidden' }}>
      <InfiniteMenu items={items} scale={1.0} />
    </div>
  );
}
