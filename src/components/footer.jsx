import { FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="mt-8 text-center">
      <a
        href="https://www.linkedin.com/in/farnaz-darvish/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition"
      >
        <FaLinkedin size={20} />
        <span>Coded by Farnaz Darvish</span>
      </a>
    </footer>
  );
}

export default Footer;