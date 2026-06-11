import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";

// components
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";

const Page = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="h-full flex items-center">
        <div className="container mx-auto h-full">
          <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24 gap-12">

            {/* Text Section */}
            <div className="text-center xl:text-left order-2 xl:order-none">
              <span className="text-xl text-[#00ff99]/90">Building Data-Driven Solutions with Creativity and Code</span>
              <h1 className="h1 mb-6">
                Hello I'm<br />
                <span className="text-[#00ff99]">Dilanka Subhasingha</span>
              </h1>
              <p className="max-w-[500px] mb-9 text-white/80 mx-auto xl:mx-0">
                I’m a Computer Engineering student at the University of Ruhuna, passionate about data science, software development, and creative design. I love building innovative solutions that combine technology and creativity.
              </p>

              {/* Buttons & Socials */}
              <div className="flex flex-col xl:flex-row items-center gap-8">
                <a href="/assets/Subhasingha's_CV.pdf" download target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    size="lg"
                    className="uppercase flex items-center gap-2 border border-[#00ff99] bg-transparent text-[#00ff99] hover:bg-[#00ff99] hover:text-black transition-colors duration-300"
                  >
                    <span>Download CV</span>
                    <FiDownload className="text-xl" />
                  </Button>
                </a>
                <div className="mb-8 xl:mb-0 flex-row items-center">
                  <Social
                    containerStyles="flex gap-6"
                    iconStyles="w-9 h-9 border border-[#00ff99] rounded-full flex justify-center items-center text-[#00ff99] text-base hover:bg-[#00ff99] hover:text-[#1c1c22] transition-all duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Photo Section */}
            <div className="order-1 xl:order-none mb-8 xl:mb-0">
              <Photo />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="mt-16">
        <Stats />
      </div>
    </>
  );
};

export default Page;
