import type { Metadata } from 'next';
import BreadcrumbsPage from '@/components/BreadcrumbsPage';
import Content from '@/content/cookies.mdx';

export const metadata: Metadata = {
  title: 'Cookie policy',
  description: 'Which cookies urbantechcreative.com uses and how to control them.',
  alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
  return (
    <BreadcrumbsPage
      items={[
        { label: 'Cube', path: '/' },
        { label: 'Cookies', current: true },
      ]}
    >
      <Content />
    </BreadcrumbsPage>
  );
}
