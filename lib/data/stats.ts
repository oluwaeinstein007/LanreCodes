export type Stat = { value: number; suffix: string; label: string };

/** Headline numbers shown in the hero. */
export const stats: Stat[] = [
  { value: 6, suffix: '+', label: 'Years shipping' },
  { value: 40, suffix: 'K+', label: 'Users scaled' },
  { value: 15, suffix: '+', label: 'Products shipped' },
  { value: 5, suffix: '+', label: 'npm packages' },
];
