import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaPinterestP } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">FurniShop</h3>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white"><FaFacebook /></a>
              <a href="#" className="text-gray-400 hover:text-white"><FaTwitter /></a>
              <a href="#" className="text-gray-400 hover:text-white"><FaInstagram /></a>
              <a href="#" className="text-gray-400 hover:text-white"><FaPinterestP /></a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                title: "Our Products",
                links: ["The Support Suite", "Sales Suite", "Guide"],
              },
              {
                title: "Resources",
                links: ["Community", "Help Desk", "Library"],
              },
              {
                title: "Company",
                links: ["About Us", "Careers", "Contact"],
              },
              {
                title: "For Enterprise",
                links: ["Startups", "Benchwork", "SMBs"],
              },
            ].map((section, idx) => (
              <div key={idx}>
                <h4 className="font-semibold text-white mb-3">{section.title}</h4>
                <ul className="space-y-2 text-sm">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="hover:text-white">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
