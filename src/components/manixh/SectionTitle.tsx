import type { ReactNode } from 'react';
import './SectionTitle.css';

export default function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="card-title">
      <span aria-hidden="true" className="corner top left"></span>
      <span aria-hidden="true" className="corner top right"></span>
      <span aria-hidden="true" className="corner bottom left"></span>
      <span aria-hidden="true" className="corner bottom right"></span>
      {children}
    </h2>
  );
}
