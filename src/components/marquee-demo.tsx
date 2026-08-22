import { Marquee } from "@/components/ui/marquee"
import { Bot } from "lucide-react"
import Image from "next/image"

const skills = [
  { name: "Python", image: "/logos/Python.png" },
  { name: "C", image: "/logos/C.png" },
  { name: "C++", image: "/logos/Cpp.png" },
  { name: "Git", image: "/logos/Git.png" },
  { name: "GitHub", image: "/logos/GitHub.png" },
  { name: "Docker", image: "/logos/Docker.png" },
  { name: "Google ADK", image: "/logos/GoogleADK.png" },
  { name: "Supabase", image: "/logos/Supabase.png" },
  { name: "Vercel", image: "/logos/Vercel.png" },
  { name: "Antigravity", image: "/logos/google-antigravity-512x512.png" },
  { name: "Linux", image: "/logos/Linux.png" },
  { name: "Agentic Engineering", icon: Bot },
]

// Split skills for the double-layer mobile view
const half = Math.ceil(skills.length / 2);
const skillsRow1 = skills.slice(0, half);
const skillsRow2 = skills.slice(half);

const SkillCard = ({ skill }: { skill: any }) => (
  <div className="relative h-full w-fit mx-6 flex items-center justify-start gap-4 font-semibold text-xl text-neutral-200">
    {skill.image ? (
      <div className="relative w-10 h-10 flex-shrink-0">
        <Image 
          src={skill.image} 
          alt={skill.name} 
          fill 
          className="object-contain"
        />
      </div>
    ) : skill.icon ? (
      <skill.icon className="w-10 h-10 text-blue-500" />
    ) : null}
    <span className="whitespace-nowrap">{skill.name}</span>
  </div>
);

export function MarqueeDemo() {
  return (
    <div className="w-full flex flex-col gap-8">
      {/* Desktop View (Single Layer) */}
      <div className="hidden md:block">
        <Marquee speed={30} pauseOnHover>
          {skills.map((skill, index) => (
            <SkillCard key={`desktop-${index}`} skill={skill} />
          ))}
        </Marquee>
      </div>

      {/* Mobile View (Double Layer) */}
      <div className="flex flex-col gap-6 md:hidden">
        <Marquee speed={25} pauseOnHover>
          {skillsRow1.map((skill, index) => (
            <SkillCard key={`mobile1-${index}`} skill={skill} />
          ))}
        </Marquee>
        <Marquee speed={25} pauseOnHover direction="right">
          {skillsRow2.map((skill, index) => (
            <SkillCard key={`mobile2-${index}`} skill={skill} />
          ))}
        </Marquee>
      </div>
    </div>
  )
}
