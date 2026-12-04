"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

const skills = [
  ["Python", "Python"], ["Linux", "Linux"], ["Git", "Git"], ["C++", "Cpp"],
  ["Google ADK", "GoogleADK"], ["Docker", "Docker"], ["Supabase", "Supabase"],
  ["C", "C"], ["GitHub", "GitHub"], ["Vercel", "Vercel"],
];

export default function SkillsRibbon() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="skills" aria-labelledby="skills-title">
      <div className="section-head">
        <h2 id="skills-title">My toolkit</h2>
        <button className="motion-control" aria-label={paused ? "Resume moving skills" : "Pause moving skills"}
          onClick={() => setPaused(!paused)}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
      </div>
      <div className="ribbon"><div className={'track' + (paused ? ' paused' : '')}>
        {[0, 1].map(copy => (
          <ul key={copy} aria-hidden={copy === 1}>
            {skills.map(([name, file]) => <li key={name}><Image src={'/logos/' + file + '.png'} width={22} height={22} alt="" />{name}</li>)}
          </ul>
        ))}
      </div></div>
    </section>
  );
}
