import { Marquee } from "@/components/ui/marquee"
import { Bot } from "lucide-react"
import Image from "next/image"

const skills = [
  { name: "Python", image: "/logos/Python.png" },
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

export function MarqueeDemo() {
  return (
    <Marquee speed={30} pauseOnHover>
      {skills.map((skill, index) => (
        <div
          key={index}
          className="relative h-full w-fit mx-8 flex items-center justify-start gap-4 font-semibold text-xl text-neutral-200"
        >
          {skill.image ? (
            <div className="relative w-10 h-10 flex-shrink-0">
              <Image 
                src={skill.image} 
                alt={skill.name} 
                fill 
                className="object-contain drop-shadow-md"
              />
            </div>
          ) : skill.icon ? (
            <skill.icon className="w-10 h-10 text-sky-400 drop-shadow-md" />
          ) : null}
          <span>{skill.name}</span>
        </div>
      ))}
    </Marquee>
  )
}
