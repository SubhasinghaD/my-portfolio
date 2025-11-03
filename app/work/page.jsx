"use client"

import { motion } from "framer-motion";
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { BsArrowUpRight } from "react-icons/bs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@radix-ui/react-tooltip";

import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    num: "01",
    category: "frontend",
    title: "Project 01",
    description: "This is a description for Project 01.",
    stack: [{ name: "Html 5" }, { name: "Css 3" }, { name: "JavaScript" }],
    image: "/assets/work/thumb1.png",
    link: "https://example.com/project-01",
    github: "https://github.com/project-01",
    live: "https://example.com/project-01"
  },
  {
    num: "02",
    category: "fullstack",
    title: "Project 02",
    description: "This is a description for Project 02.",
    stack: [{ name: "Next.js" }, { name: "Tailwind.css" }, { name: "Node.js" }],
    image: "/assets/work/thumb2.png",
    link: "https://example.com/project-02",
    github: "https://github.com/project-02",
    live: "https://example.com/project-02"
  },
  {
    num: "03",
    category: "frontend",
    title: "Project 03",
    description: "This is a description for Project 03.",
    stack: [{ name: "Html 5" }, { name: "Css 3" }, { name: "JavaScript" }],
    image: "/assets/work/thumb3.png",
    link: "https://example.com/project-03",
    github: "https://github.com/project-03",
    live: "https://example.com/project-03"
  },
];

const Work = () => {
  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0">
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row xl:gap-[30px]">
          <div className="w-full xl:w-[460px] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
            <div>
              {/* Project Number */}
              <div className="text-8xl leading-none font-extrabold text-transparent text-outline">{projects[0]?.num}</div>
              {/* Project category */}
              <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-[#00ff99] transition-all duration-500 capitalize ">{projects.category} project</h2>
              {/* Project discription */}
              <p className="text-white/60">{projects.description}</p>
              {/* Project stack */}
              <ul className="flex gap-4">
                {projects.stack.map((item, index)=>{
                  return <li key={index} className="text-xl text-[#00ff99]">{item.name}
                  {index !== projects.stack.length - 1 && ","}</li>
                })}
              </ul>
              <div className="border boder-white/20"></div>
              <div></div>
            </div>
          </div>
          <div className="w-full xl:w-[50px]">slider</div>
        </div>
      </div>
    </motion.section>
  )
}

export default Work
