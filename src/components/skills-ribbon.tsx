'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import SectionTitle from './manixh/SectionTitle';
import './manixh/SkillSection.css';

const rows = [
  [['Python','Python'], ['C++','Cpp'], ['Google ADK','GoogleADK'], ['C','C'], ['Supabase','Supabase']],
  [['Git','Git'], ['Linux','Linux'], ['Docker','Docker'], ['GitHub','GitHub'], ['Vercel','Vercel']],
];

export default function SkillsRibbon() {
  const [paused, setPaused] = useState(false);
  return <section className="skill-section">
    <div className="skill-heading"><SectionTitle>My Skills</SectionTitle>
      <button className="motion-control" aria-label={paused ? 'Resume moving skills' : 'Pause moving skills'} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={13} /> : <Pause size={13} />}
      </button>
    </div>
    {rows.map((row, i) => <div className="marquee-container" key={i}>
      <div className={'marquee' + (i ? ' reverse' : '')} style={paused ? {animationPlayState: 'paused'} : undefined}>
        {[0,1,2].map(copy => <div className="skill-group" key={copy} aria-hidden={copy !== 0}>
          {row.map(([name, file]) => <span className="skill-pill" key={name}>
            <span className="skill-icon"><Image src={'/logos/' + file + '.png'} alt="" width={21} height={21} /></span>{name}
          </span>)}
        </div>)}
      </div>
    </div>)}
  </section>;
}
