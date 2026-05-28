import { useEffect, useState } from "react";

function Navbar() {
  const [active, setActive] = useState("about");

  const links = ["about", "projects", "skills", "contact","interviewReady"];

  useEffect(() => {
    const handleScroll = () => {
      let current = "";

      links.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();

          if (rect.top <= 120 && rect.bottom >= 120) {
            current = id;
          }
        }
      });

      if (current) setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#fff4cf] backdrop-blur-md border-b border-[#530000]/15 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
        
        <h1 className="text-xl font-heading font-bold text-[#530000]">YUVAPRIYA D</h1>

        <div className="flex font-sans gap-4">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${
  active === item
    ? "text-[#530000] font-semibold border-b-2 border-[#530000]"
    : "text-[#530000]/70 hover:text-[#530000]"
}`}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;