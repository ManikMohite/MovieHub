import { MdEmail, MdPhone } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6 text-white">
      <h1 className="text-3xl font-bold mb-10 text-gray-100">📬 Contact Me</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl w-full">
        {/* Email */}
        <div className="flex items-center p-4 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition">
          <MdEmail className="w-6 h-6 text-blue-400 mr-3" />
          <a
            href="mailto:Manikmohite564@gmail.com"
            className="text-gray-300 font-medium hover:text-blue-400 no-underline"
          >
            Manikmohite564@gmail.com
          </a>
        </div>

        {/* Phone */}
        <div className="flex items-center p-4 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition">
          <MdPhone className="w-6 h-6 text-green-400 mr-3" />
          <a
            href="tel:+919945936957"
            className="text-gray-300 font-medium hover:text-green-400 no-underline"
          >
            +91 9945936957
          </a>
        </div>

        {/* GitHub */}
        <div className="flex items-center p-4 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition">
          <FaGithub className="w-6 h-6 text-gray-200 mr-3" />
          <a
            href="https://github.com/ManikMohite"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 font-medium hover:text-white no-underline"
          >
            github.com/ManikMohite
          </a>
        </div>

        {/* LinkedIn */}
        <div className="flex items-center p-4 bg-gray-800 rounded-lg shadow hover:bg-gray-700 transition">
          <FaLinkedin className="w-6 h-6 text-blue-500 mr-3" />
          <a
            href="https://linkedin.com/in/manik-mohite-7a9ba3259"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 font-medium hover:text-blue-400 no-underline"
          >
            linkedin.com/in/manik-mohite-7a9ba3259
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
