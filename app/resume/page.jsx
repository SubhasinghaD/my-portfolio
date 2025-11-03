"use client"

import { FaHtml5, FaCss3, FaJs, FaReact, FaFigma, FaNodeJs } from "react-icons/fa"
import { SiTailwindcss, SiNextdotjs } from "react-icons/si"

const about = {
  title: "About Me",
  description:
    "I am a passionate web developer with experience in building dynamic and responsive websites. I love working with modern technologies and continuously improving my skills.",
  info: [
    { fieldName: "Name", fieldValue: "Dilanka Subhasingha" },
    { fieldName: "Phone", fieldValue: "(+94) 70 104 0021" },
    { fieldName: "Experience", fieldValue: "5+ Years" },
    { fieldName: "Skype", fieldValue: "Dilanka Subhasingha" },
    { fieldName: "Nationality", fieldValue: "Sri Lankan" },
    { fieldName: "Email", fieldValue: "dilankasuresh06@gmail.com" },
    { fieldName: "Freelance", fieldValue: "Available" },
    { fieldName: "Language", fieldValue: "English, Sinhala" },
  ],
};

const experience = {
  icon: '/assets/resume/badge.svg',
  title: "My Experience",
  description: "I have worked on various projects ranging from small business websites to large-scale web applications. My expertise lies in front-end development, but I also have experience with back-end technologies.",
  items: [
    { company: "Tech Solutions", position: "Data Scientist", duration: "Jan 2020 - Present" },
    { company: "Web Disign Studio", position: "Front-End Developer", duration: "Summer 2018 - Dec 2019" },
    { company: "E-commerce Startup", position: "Freelance Web Developer", duration: "2020 -2021" },
    { company: "Tech Academy", position: "Teaching Assistant", duration: "2019 -2020" },
    { company: "Digital Agency", position: "UI/UX Designer", duration: "2018 -2019" },
    { company: "Software Development Firm", position: "Junior Developer", duration: "2017 -2018" },
  ]
};

const education = {
  icon: '/assets/resume/cap.svg',
  title: "My Education",
  description: " have worked on various projects ranging from small business websites to large-scale web applications. My expertise lies in front-end development, but I also have experience with back-end technologies.",
  items: [
    { institution: "Online Course - Web Development", degree: "Full Stack Web Development", duration: "2023" },
    { institution: "Codecademy", degree: "Front-End Engineer", duration: "2022" },
    { institution: "Online Course", degree: "Programming Course", duration: "2020 - 2021" },
    { institution: "Tech Institute", degree: "Certificate in Web Design", duration: "2019" },
    { institution: "Design School", degree: "Diploma in Graphic Design", duration: "2016 - 2018" },
    { institution: "Community College", degree: "Associate Degree in Computer Engineering", duration: "2014 - 2016" },
  ]
};

const skills = {
  title: "My Skills",
  description: "I possess a diverse set of skills that enable me to create efficient and user-friendly web applications. Here are some of my key skills:",
  skillList: [
    { icon: <FaHtml5 />, name: "HTML5", level: "Expert" },
    { icon: <FaCss3 />, name: "CSS3", level: "Expert" },
    { icon: <FaJs />, name: "JavaScript", level: "Expert" },
    { icon: <SiNextdotjs />, name: "Next.js", level: "Expert" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS", level: "Expert" },
    { icon: <FaNodeJs />, name: "Node.js", level: "Expert" },
    { icon: <FaFigma />, name: "Figma", level: "Expert" },
    { icon: <FaReact />, name: "React", level: "Expert" },
    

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

            <TabsContent value="skills" className="w-full h-full ">
              <div className="flex flex-col gap-[30px] ">
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-4xl font-bold">{skills.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{skills.description}</p>
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px] ">
                  {skills.skillList.map((skill, index) => {
                    return <li key={index}>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group">
                            <div className="text-6xl group-hover:text-[#00ff99] transition-all duration-300">{skill.icon}</div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="capitalize">{skill.name}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </li>;
                  })}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="about" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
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
