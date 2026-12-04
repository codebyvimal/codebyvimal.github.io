import Image from 'next/image';
import SectionTitle from './manixh/SectionTitle';
import './manixh/SkillSection.css';

const rows = [
  [['Python','Python'], ['C++','Cpp'], ['Google ADK','GoogleADK'], ['C','C'], ['Supabase','Supabase']],
  [['Git','Git'], ['Linux','Linux'], ['Docker','Docker'], ['GitHub','GitHub'], ['Vercel','Vercel']],
];

export default function SkillsRibbon() {
  return <section className="skill-section">
    <SectionTitle>My Skills</SectionTitle>
    {rows.map((row, i) => <div className="marquee-container" key={i}>
      <div className={'marquee' + (i ? ' reverse' : '')}>
        {[0,1,2].map(copy => <div className="skill-group" key={copy} aria-hidden={copy !== 0}>
          {row.map(([name, file]) => <span className="skill-pill" key={name}>
            <span className="skill-icon"><Image src={'/logos/' + file + '.png'} alt="" width={21} height={21} /></span>{name}
          </span>)}
        </div>)}
      </div>
    </div>)}
  </section>;
}
