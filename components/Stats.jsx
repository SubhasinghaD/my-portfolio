"use client";

import { Item } from "@radix-ui/react-select";
import CountUp from "react-countup";

const stats = [
  { num: 1, title: "Years of Experience" },
  { num: 12, title: "Projects Completed" },
  { num: 7, title: "Technologies mastered" },
  { num: 100, title: "Code Commits" },
];

const Stats = () => {
  return (
    <section className="pt-4 pb-12 xl:pt-0 xl:pb-0">
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-6 max-w-[80vw] mx-auto xl:max-w-none">
          {stats.map((stat, index) => (
            <div className="flex-1 flex gap-4 items-center justify-center xl:justify-start" key={index}>
              <CountUp
                end={stat.num}
                duration={5}
                delay={2}
                className="text-4xl xl:text-6xl font-extrabold"
              />
              <p
                className={`${stat.title.length < 15 ? "text-accent text-lg mt-2" : ""} w-40 whitespace-pre-line 
                leading-snug text-white/80`}
              >
                {stat.title.includes(" ") ? stat.title.replace(" ", "\n") : stat.title}
              </p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
