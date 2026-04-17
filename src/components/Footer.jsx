import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import twitter from "../assets/twitter.png";

const Footer = () => {
  const socials = [
    { img: instagram, label: "Instagram", link: "https://instagram.com" },
    { img: facebook, label: "Facebook", link: "https://facebook.com" },
    { img: twitter, label: "Twitter", link: "https://twitter.com" },
  ];

  return (
    <footer className="bg-[#1f5b49] text-white mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14">
        
        {/* TOP SECTION */}
        <div className="text-center">
          <h2 className="text-5xl font-bold mb-4">KeenKeeper</h2>

          <p className="text-sm text-gray-100 max-w-2xl mx-auto">
            Your personal shelf of meaningful connections. Browse, tend, and
            nurture the relationships that matter most.
          </p>

          <h3 className="mt-8 font-semibold text-lg">Social Links</h3>

          {/* ICONS */}
          <div className="flex justify-center gap-4 mt-4">
            {socials.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white p-2 hover:scale-110 transition"
              >
                <img
                  src={social.img}
                  alt={social.label}
                  className="w-full h-full object-contain"
                />
              </a>
            ))}
          </div>
        </div>

        {/* LINE */}
        <div className="border-t border-white/10 my-10"></div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-100">
          <p>© 2026 KeenKeeper. All rights reserved.</p>

          <nav className="flex gap-6">
            <a href="/privacy" className="hover:text-white">
              Privacy Policy
            </a>

            <a href="/terms" className="hover:text-white">
              Terms of Service
            </a>

            <a href="/cookies" className="hover:text-white">
              Cookies
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;