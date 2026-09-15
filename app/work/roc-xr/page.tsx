import type { Metadata } from 'next';
import BreadcrumbsPage from '@/components/BreadcrumbsPage';

export const metadata: Metadata = {
  title: 'ROC XR',
  description: 'Mixed reality for offshore wind Rehearsal of Concept drills. A co-located AR layer over the physical planning room, demonstrated on Meta Quest 3.',
  openGraph: {
    title: 'ROC XR | Urban Tech Creative',
    description: 'Mixed reality for offshore wind Rehearsal of Concept drills. A co-located AR layer over the physical planning room, demonstrated on Meta Quest 3.',
    url: '/work/roc-xr',
    images: [{ url: '/images/work/roc-xr-01.webp', width: 1200, height: 630 }],
  },
  alternates: { canonical: '/work/roc-xr' },
};
import Content from '@/content/work/roc-xr.mdx';

export default function RocXrPage() {
  return (
      <BreadcrumbsPage
        items={[
          { label: 'Cube', path: '/' },
          { label: 'Work', path: '/work' },
          { label: 'ROC XR', current: true },
        ]}
      >
      <Content />
    </BreadcrumbsPage>
  );
}
