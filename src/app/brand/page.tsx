import type { Metadata } from 'next';
import BrandGuide from '../../BrandGuide';

export const metadata: Metadata = {
  title: { absolute: 'INDE DIGITAL | Brand System' },
};

export default function BrandPage() {
  return <BrandGuide />;
}
