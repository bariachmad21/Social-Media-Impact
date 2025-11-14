export default function Footer() {
  const teamMembers = [
    { name: "Bari Hartanto Achmad", phone: "+62 0812-2345-5709" },
    { name: "Raynar Talib", phone: "+1 (555) 123-4002" },
    { name: "Septian Aldis Rizki Ramadan", phone: "+1 (555) 123-4003" },
    { name: "Mutia Sabila Hasan", phone: "+1 (555) 123-4004" },
    { name: "Alika Sabrina Febriyanti", phone: "+1 (555) 123-4005" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[100px] py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12 lg:mb-16">
          {/* Left Section - Project Info */}
          <div>
            <h3 className="text-dark-green text-xl lg:text-2xl font-bold tracking-[0.5px] mb-4">
              The Impact Of Social Media On Mental Health
            </h3>
            <p className="text-dark-green/70 text-sm lg:text-base leading-relaxed tracking-[0.5px] mb-6">
              A comprehensive research and awareness project exploring the complex relationship
              between social media usage and mental health in modern society.
            </p>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-dark-green/70 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <p className="text-dark-green/70 text-sm lg:text-base font-medium tracking-[0.5px]">
                  Location
                </p>
                <p className="text-dark-green text-sm lg:text-base tracking-[0.5px]">
                  Jl. Magnolia VI No.6, Jelupang, Kec. Serpong Utara, Kota Tangerang Selatan, Banten 15323
                </p>
              </div>
            </div>
          </div>

          {/* Right Section - Team */}
          <div>
            <h4 className="text-dark-green text-lg lg:text-xl font-bold tracking-[0.5px] mb-6">
              Team Members
            </h4>
            <div className="space-y-4">
              {teamMembers.map((member, index) => (
                <div key={index} className="flex flex-col gap-1">
                  <p className="text-dark-green font-medium text-sm lg:text-base tracking-[0.5px]">
                    {member.name}
                  </p>
                  <p className="text-dark-green/60 text-sm tracking-[0.5px] flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    {member.phone}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 pt-8 lg:pt-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-dark-green/60 text-xs lg:text-sm tracking-[0.5px]">
              © {currentYear} The Impact Of Social Media Project. All rights reserved.
            </p>
            <div className="flex items-center gap-4 lg:gap-6">
              <a
                href="#"
                className="text-dark-green/60 hover:text-dark-green text-xs lg:text-sm tracking-[0.5px] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-dark-green/60 hover:text-dark-green text-xs lg:text-sm tracking-[0.5px] transition-colors"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-dark-green/60 hover:text-dark-green text-xs lg:text-sm tracking-[0.5px] transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
