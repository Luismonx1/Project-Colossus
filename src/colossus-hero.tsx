import { createRoot } from 'react-dom/client';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import '../Styles/immersive.css';

const target = document.querySelector<HTMLElement>('.colossus-immersive');
const upperFocusColossi = new Set(['Valus', 'Gaius', 'Barba', 'Argus', 'Malus']);

function mountHero() {
  if (!target || target.dataset.mounted || document.body.classList.contains('spoiler-locked')) return;
  const { image, title, date, caption } = target.dataset;

  if (image && title) {
    target.dataset.mounted = 'true';
    createRoot(target).render(<ScrollExpandMedia
      mediaSrc={image}
      bgImageSrc={image}
      title={title}
      date={date}
      caption={caption}
      imagePosition={upperFocusColossi.has(title) ? 'center top' : 'center center'}
      scrollToExpand="Role para despertar o gigante"
    />);
  }
}

// Wait for the spoiler gate before requesting the large panoramic artwork.
document.addEventListener('colossus:ready', () => {
  mountHero();
  if (!target || target.dataset.mounted) return;
  const observer = new MutationObserver(() => {
    mountHero();
    if (target.dataset.mounted) observer.disconnect();
  });
  observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
}, { once: true });
