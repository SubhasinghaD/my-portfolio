import Link from "next/link"

import { FaGithub, FaLinkedinIn, FaYoutube, FaTwitter, FaFacebook } from "react-icons/fa";

const socials = [
    { icon: < FaGithub />, path: "https://github.com/SubhasinghaD" },
    { icon: < FaLinkedinIn />, path: "https://www.linkedin.com/in/subhasingha/" },
    { icon: < FaYoutube />, path: "https://www.youtube.com/@SubhasinghaD" },
    { icon: < FaFacebook/>, path: "https://www.facebook.com/dilanka.suresh.subhasingha" },
    { icon: < FaTwitter />, path: "https://x.com/SubhasinghaD" }


];

const Social = ({ containerStyles, iconStyles }) => {
    return (
        <div className={containerStyles}>
            {socials.map((item, index) => {
                return (

                    <Link key={index} href={item.path} className={iconStyles} target="_blank" rel="noopener noreferrer">
                        {item.icon}
                    </Link>
                );
            })}
        </div>
    );
};

export default Social
