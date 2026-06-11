"use client"

import Image from "next/image"
import { FaHtml5, FaCss3, FaJs, FaReact, FaFigma, FaNodeJs } from "react-icons/fa"
import { SiTailwindcss, SiNextdotjs } from "react-icons/si"
import {
  SiAdobeaftereffects, SiAdobephotoshop, SiAdobepremierepro, SiAdobeillustrator, SiAdobelightroom, SiAnaconda,
  SiArduino, SiBlender, SiDocker, SiFlutter, SiPython, SiCplusplus,
} from "react-icons/si";

const about = {
  icon: '/assets/resume/about1.svg',
  title: "About Me",
  description:"I’m a Computer Engineering student at the University of Ruhuna with a passion for technology, creativity, and innovation. My skills span data science, software and web development, graphic design, photography, video editing, and digital marketing. I love turning ideas into meaningful digital solutions that make an impact.",
  info: [
    { fieldName: "Name", fieldValue: "Dilanka Subhasingha" },
    { fieldName: "Phone", fieldValue: "(+94) 70 104 0021" },
    { fieldName: "Experience", fieldValue: "1+ Years" },
    { fieldName: "Skype", fieldValue: "Dilanka Subhasingha" },
    { fieldName: "Nationality", fieldValue: "Sri Lankan" },
    { fieldName: "Email", fieldValue: "dilankasuresh06@gmail.com" },
    { fieldName: "Freelance", fieldValue: "Available" },
    { fieldName: "Language", fieldValue: "English, Sinhala" },
  ],
};

const experience = {
  icon: '/assets/resume/badge1.svg',
  title: "My Experience",
  description: "I have experience working on diverse projects including data analysis, web development, and creative design. I focus on building practical, visually appealing, and data-driven digital solutions.",
  items: [
    { company: "Sunimal Studio", position: "Studio CEO", duration: "2024 3 months" },
    { company: "DX Studio", position: "Multimedia Specialist", duration: "2022 -2023" },
    { company: "Cargills Dairy Factory", position: "Production Supervisor", duration: "2022 3 months" },
    { company: "Sri Lanka Expressways(RDA)", position: "Maintenance Supervisor", duration: "2020 - 2021" },
    { company: "Malindu Dairy Pvt Ltd", position: "Production Worker", duration: "2017 - 2018" },
  ]
};

const education = {
  icon: '/assets/resume/cap.svg',
  title: "My Education",
  description: "I am currently pursuing a Bachelor’s degree in Computer Engineering at the University of Ruhuna, where I am developing strong skills in programming, data analysis, and system design.",
  items: [
    { institution: "University of Ruhuna", degree: "Associate Degree in Computer Engineering", duration: "2023 - 2027" },
    { institution: "Online Course", degree: "Data Science & Artificial Intelligence", duration: "2025" },
    { institution: "Online Course", degree: "Mathematics for Machine Learning", duration: "2025" },
    { institution: "Online Course", degree: "Databases and SQL for Data Science", duration: "2025" },    
    { institution: "Online Course", degree: "Meta Social Media Marketing", duration: "2025" },
    { institution: "Youtube Course", degree: "Front-End Engineer", duration: "2024" },
    { institution: "Online Course", degree: "Programming Course", duration: "2023 - 2024" },
    { institution: "English Language Centre", degree: "Diploma in English", duration: "2022" },
    
  ]
};

const skills = {
  icon: '/assets/resume/skills1.svg',
  title: "My Skills",
  description: "I have a diverse skill set that bridges technology and creativity — from coding and data analysis to web development, graphic design, photography, video editing, and digital marketing that helps brands grow.",
  skillList: [
    // 🧠 Programming & Development
    { icon: <SiPython />, name: "Python", level: "Expert" },
    { icon: <SiCplusplus />, name: "C++", level: "Advanced" },
    { icon: <FaJs />, name: "JavaScript", level: "Expert" },
    { icon: <FaNodeJs />, name: "Node.js", level: "Expert" },
    { icon: <SiNextdotjs />, name: "Next.js", level: "Expert" },
    { icon: <FaReact />, name: "React", level: "Expert" },
    { icon: <SiFlutter />, name: "Flutter", level: "Intermediate" },
    { icon: <SiArduino />, name: "Arduino", level: "Intermediate" },

    // 🎨 Frontend & Design
    { icon: <FaHtml5 />, name: "HTML5", level: "Expert" },
    { icon: <FaCss3 />, name: "CSS3", level: "Expert" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS", level: "Expert" },
    { icon: <FaFigma />, name: "Figma", level: "Expert" },

    // 🧩 Data Science & Tools
    { icon: <SiAnaconda />, name: "Anaconda", level: "Advanced" },
    { icon: <SiDocker />, name: "Docker", level: "Intermediate" },

    // 🎬 Creative & Media Tools
    { icon: <SiAdobephotoshop />, name: "Photoshop", level: "Expert" },
    { icon: <SiAdobeillustrator />, name: "Illustrator", level: "Advanced" },
    { icon: <SiAdobepremierepro />, name: "Premiere Pro", level: "Expert" },
    { icon: <SiAdobeaftereffects />, name: "After Effects", level: "Expert" },
    { icon: <SiAdobelightroom />, name: "Lightroom", level: "Intermediate" },
    { icon: <SiBlender />, name: "Blender", level: "Advanced" },


  ],
};

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ScrollArea } from "@/components/ui/scroll-area"
import { motion } from "framer-motion"

const Resume = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 1.5, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0"
    >
      <div className="container mx-auto">
        <Tabs defaultValue="experience"
          className="flex flex-col xl:flex-row gap-[60px]">

          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-4">
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="about">About me</TabsTrigger>
          </TabsList>

          <div className="min-h-[70vh] w-full">
            <TabsContent value="experience" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <div className="mx-auto h-16 w-16 text-center xl:mx-0">
                  <Image src={experience.icon} alt="Experience badge icon" width={64} height={64} className="h-16 w-16" />
                </div>
                <h3 className="text-4xl font-bold">{experience.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{experience.description}</p>
                <ScrollArea className="h-[500px] w-full">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {experience.items.map((item, index) => (
                      <li
                        key={index}
                        className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-2"
                      >
                        <span className="text-sm text-[#00ff99] rounded-b-full">{item.duration}</span>
                        <h3 className="text-xl font-semibold text-center lg:text-left">{item.position}</h3>
                        <div className="flex items-center gap-3">
                          <span className="w-2 h-2 bg-[#00ff99] rounded-full"></span>
                          <p className="text-white/60">{item.company}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>



            <TabsContent value="education" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <div className="mx-auto h-16 w-16 text-center xl:mx-0">
                  <Image src={education.icon} alt="Graduation cap icon" width={64} height={64} className="h-16 w-16" />
                </div>
                <h3 className="text-4xl font-bold">{education.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{education.description}</p>
                <ScrollArea className="h-[500px] w-full">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {education.items.map((item, index) => (
                      <li
                        key={index}
                        className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-2"
                      >
                        <span className="text-sm text-[#00ff99] rounded-b-full">{item.duration}</span>
                        <h3 className="text-xl font-semibold text-center lg:text-left">{item.degree}</h3>
                        <div className="flex items-center gap-3">
                          <span className="w-2 h-2 bg-[#00ff99] rounded-full"></span>
                          <p className="text-white/60">{item.institution}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>

            <TabsContent value="skills" className="w-full h-full">
              <div className="flex flex-col gap-[30px]">
                <div className="mx-auto h-16 w-16 text-center xl:mx-0">
                  <Image src={skills.icon} alt="Skills section icon" width={64} height={64} className="h-16 w-16" />
                </div>
                {/* Title and description */}
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-4xl font-bold">{skills.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                    {skills.description}
                  </p>
                </div>

                {/* Scrollable skill list */}
                <ScrollArea className="h-[500px] w-full">
                  <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
                    {skills.skillList.map((skill, index) => (
                      <li key={index}>
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group">
                              <div className="text-6xl group-hover:text-[#00ff99] transition-all duration-300">
                                {skill.icon}
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="capitalize">{skill.name}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>


            <TabsContent value="about" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <div className="mx-auto h-16 w-16 text-center xl:mx-0">
                  <Image src={about.icon} alt="About section icon" width={64} height={64} className="h-16 w-16" />
                </div>
                <h3 className="text-4xl font-bold">{about.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{about.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 xl:gap-6 max-w-[720px] mx-auto xl:mx-0">
                  {about.info.map((item, index) => (
                    <li
                      key={index}
                      className="bg-[#232329] border border-white/5 rounded-xl px-6 py-5 flex flex-col gap-2 text-left  transition-transform duration-300 "
                    >
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                        {item.fieldName}
                      </span>
                      <span className="text-lg font-semibold text-white">
                        {item.fieldValue}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>


          </div>
        </Tabs>
      </div>
    </motion.div>
  )
}

export default Resume
