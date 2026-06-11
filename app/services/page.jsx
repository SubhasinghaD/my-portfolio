"use client";

import { BsArrowDownRight } from "react-icons/bs";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Data Science & Analytics",
    description:
      "I use data to discover insights, build predictive models, and support smart, data-driven business decisions.",
    href: "",
  },
  {
    num: "02",
    title: "Web Development",
    description:
      "I build responsive, fast, and user-friendly websites using modern frameworks like React, Next.js, and Tailwind CSS — designed for performance and style.",
    href: "",
  },
  {
    num: "03",
    title: "Software Development",
    description:
      "I develop efficient, scalable, and customized software solutions that meet client needs and enhance productivity.",
    href: "",
  },
  {
    num: "04",
    title: "Digital Business Marketing",
    description:
      "I design and manage digital marketing strategies to grow brands online — using SEO, social media, and targeted advertising to reach the right audience.",
    href: "",
  },
  {
    num: "05",
    title: "Business & Branding Consultation",
    description:
      "I help individuals and startups build a strong digital identity and grow their online presence effectively.",
    href: "",
  },
  {
    num: "06",
    title: "Photography & Videography",
    description:
      "I capture moments and visuals that tell stories, evoke emotion, and reflect authenticity.",
    href: "",
  },
  {
    num: "07",
    title: "Video Editing",
    description:
      "I edit professional videos with smooth transitions, effects, and storytelling to create engaging visual content.",
    href: "",
  },
  {
    num: "08",
    title: "Graphic Design",
    description:
      "I create clean and creative designs — from logos to full branding systems — that help businesses stand out.",
    href: "",
  } 
  
];

const Page = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0 }}
          animate={{
            opacity: 1, transition: { delay: 1, duration: 0.4, ease: "easeIn" }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-[60px]"
        >
          {services.map((service, index) => {
            return (
              <div key={index} className="flex-1 flex flex-col justify-center gap-6 group">
                <div className="w-full flex justify-between items-center">
                  <div className="text-5xl font-extrabold text-outline text-transparent transition-all duration-500">{service.num}</div>
                  <Link href={service.href}
                    className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-[#00ff99] transition-all duration-500 flex justify-center items-center hover:-rotate-45">
                    <BsArrowDownRight className="text-[#1c1c22] text-3xl" />
                  </Link>
                </div>
                <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-[#00ff99] transition-all duration-500" >{service.title}</h2>
                <p className="text-white/60">{service.description}</p>
                <div className="border-b border-white/20 w-full"></div>
              </div>)
          }
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Page;
