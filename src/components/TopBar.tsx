import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const TopBar = () => {
  return (
    <div className="text-white text-sm py-2 bg-gradient-to-r from-[#0e213a] via-[#163052] to-[#0a1628]">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4">

        <div>
          📞 +86 1765 8092784 | ✉️ contact@globixsourcing.com
        </div>

        <div className="flex gap-3">
          <a href="#" className="hover:text-blue-300 transition"><Facebook size={18} /></a>
          <a href="#" className="hover:text-pink-300 transition"><Instagram size={18} /></a>
          <a href="#" className="hover:text-sky-300 transition"><Twitter size={18} /></a>
          <a href="#" className="hover:text-blue-400 transition"><Linkedin size={18} /></a>
        </div>

      </div>
    </div>
  );
};

export default TopBar;
