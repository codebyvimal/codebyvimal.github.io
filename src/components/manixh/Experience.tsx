'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import ExperienceCard from './ExperienceCard';

export default function Experience() {
  const [open, setOpen] = useState(false);
  return <div className="exp-timeline-container">
    <div className="exp-timeline-line" />
    <ExperienceCard company="Track My Academy" role="Blog writing intern" dates="Jan – Apr 2026"
      status="past" logoUrl="/logos/TMA.png" links={[{ url: 'https://trackmyacademy.com', icon: <ExternalLink size={12} /> }]}
      description={['Writing for Track My Academy gave me my first look at how a startup works from the inside.']}
      isExpanded={open} onToggle={() => setOpen(!open)} />
  </div>;
}
