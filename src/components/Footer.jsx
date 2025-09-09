import { FaFacebook, FaWhatsapp, FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import bgImage from "../assets/Footer/Auto Layout Horizontal.png"; 

export default function Footer() {
  return (
    <footer
      className="text-white py-12"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">
            Quick<span className="text-green-500">Funds</span>
          </h2>
          <p className="mt-4 text-gray-300">
            Our mission is to empower individuals and businesses by providing
            them with the financial resources they need to achieve their goals.
          </p>
          <div className="flex gap-4 mt-4 text-xl">
              <a href="https://www.facebook.com/login" className="text-gray-400 hover:text-[#2A6877] transition-colors">
                <FaFacebook className="cursor-pointer" />
              </a>
              <a href="https://web.whatsapp.com" className="text-gray-400 hover:text-[#2A6877] transition-colors">
                <FaWhatsapp className="cursor-pointer" />
              </a>
              <a href="https://www.linkedin.com/login" className="text-gray-400 hover:text-[#2A6877] transition-colors">
                <FaLinkedin className="cursor-pointer" />
              </a>
              <a href="https://www.instagram.com/accounts/login/" className="text-gray-400 hover:text-[#2A6877] transition-colors">
                <FaInstagram className="cursor-pointer" />
              </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold border-b border-gray-500 pb-2 mb-4">
            OUR SERVICES
          </h3>
          <ul className="space-y-2 text-gray-300 flex flex-col">
            <a href="/personal-loan" className="text-gray-400 hover:text-white transition-colors">Personal loan</a>
            <a href="/bussiness-loan" className="text-gray-400 hover:text-white transition-colors">Business loan</a>
            <a href="/education-loan" className="text-gray-400 hover:text-white transition-colors">Education loan</a>
            <a href="/auto-loan" className="text-gray-400 hover:text-white transition-colors">Auto loan</a>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold border-b border-gray-500 pb-2 mb-4">
            CONTACT US
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-2">
              <MdPhone /> +91 99999 99999
            </li>
            <li className="flex items-center gap-2">
              <MdEmail /> xyzfhs@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <MdLocationOn /> Address line-1, line-2, city, state-pin code
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
