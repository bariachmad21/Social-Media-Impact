import React, { useState, useEffect, useRef } from 'react';

// --- KOMPONEN FOOTER ---
function Footer() {
  const teamMembers = [
    { name: "Bari Hartanto Achmad", phone: "+62 0812-2345-5709" },
    { name: "Raynar Talib", phone: "+62 0822-9529-9881" },
    { name: "Septian Aldis Rizki Ramadan", phone: "+62 823-1055-3659" },
    { name: "Mutia Sabila Hasan", phone: "+62 887-2553-299" },
    { name: "Alika Sabrina Febriyanti", phone: "+62 896-6831-8834" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-white border-t border-gray-100 mt-20 scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[100px] py-16 lg:py-20">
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
// --- KOMPONEN NAVIGASI ---
function Navigation({ onNavigate, currentPage }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isArticleDropdownOpen, setIsArticleDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Menutup dropdown jika klik di luar
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsArticleDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  // Handler untuk link navigasi
  const handleNavClick = (page, isDropdown = false) => {
    onNavigate(page); // Memanggil fungsi navigasi dari parent
    setIsMobileMenuOpen(false); // Menutup menu mobile
    if (!isDropdown) {
      setIsArticleDropdownOpen(false); // Menutup dropdown artikel jika link biasa diklik
    }
    if (page.startsWith('#')) {
      // Jika ini adalah anchor link, biarkan browser menanganinya
      const targetElement = document.querySelector(page);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Handler untuk tombol dropdown artikel
  const toggleArticleDropdown = (e) => {
    e.stopPropagation(); // Mencegah event "mousedown" di document
    setIsArticleDropdownOpen(prev => !prev);
  };

  // Handler untuk link di dalam dropdown
  const handleDropdownLinkClick = (page) => {
    handleNavClick(page, true);
    setIsArticleDropdownOpen(false); // Selalu tutup dropdown setelah item diklik
  };

  // Helper untuk menentukan apakah link aktif
  const isLinkActive = (path) => {
    if (path.startsWith('#') && currentPage === 'home') {
      // Untuk anchor links di homepage, kita tidak bisa melacak scroll, jadi tidak di-highlight
      return false;
    }
    return currentPage === path;
  };

  const navLinks = [
    { name: "Main Issue", path: "#main-issue" },
    { name: "Positive Impacts", path: "#positive-impacts" },
    { name: "Negative Impacts", path: "#negative-impacts" },
  ];

  const articleDropdownLinks = [
    { name: "Positive Article", path: "positive-article" },
    { name: "Negative Article", path: "negative-article" },
  ];

  return (
    // --- PERUBAHAN ---
    // Menambahkan 'relative' untuk memastikan menu mobile (absolute)
    // tetap berada dalam stacking context 'z-50' milik navbar ini.
    <nav className="sticky top-0 z-50 bg-white shadow-md w-full relative">
      {/* Container utama navbar */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[100px] py-4 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-dark-green font-bold text-xl"
        >
          Social Media Impact
        </button>

        {/* Navigasi Desktop (hidden di mobile) */}
        <div className="hidden lg:flex items-center gap-10">
          {currentPage === 'home' && navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className={`text-dark-green hover:text-opacity-70 transition-colors ${isLinkActive(link.path) ? 'font-bold text-yellow-500' : ''
                }`}
              onClick={(e) => {
                // Mencegah default behavior hanya jika ini adalah anchor link
                if (link.path.startsWith('#')) {
                  e.preventDefault();
                  handleNavClick(link.path);
                }
              }}
            >
              {link.name}
            </a>
          ))}

          {/* Dropdown Artikel - Desktop */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={toggleArticleDropdown}
              className={`flex items-center gap-1.5 text-dark-green hover:text-opacity-70 transition-colors ${(isLinkActive('positive-article') || isLinkActive('negative-article')) ? 'font-bold text-yellow-500' : ''
                }`}
            >
              Article
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isArticleDropdownOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {/* Panel Dropdown - Desktop */}
            <div
              className={`absolute top-full right-0 mt-3 w-56 bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-200 ease-out ${isArticleDropdownOpen
                  ? 'opacity-100 translate-y-0 visible'
                  : 'opacity-0 -translate-y-2 invisible'
                }`}
            >
              <div className="py-2">
                {articleDropdownLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => handleDropdownLinkClick(link.path)}
                    className={`w-full text-left px-5 py-3 text-dark-green hover:bg-gray-100 transition-colors ${isLinkActive(link.path) ? 'font-bold bg-gray-100' : ''
                      }`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <a
            href="#footer"
            className="text-dark-green hover:text-opacity-70 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#footer');
            }}
          >
            Contact
          </a>
        </div>

        {/* Tombol Hamburger (visible di mobile) */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-dark-green focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-0.5 bg-dark-green rounded-full transition-all duration-300 ease-in-out" style={{ transform: isMobileMenuOpen ? 'rotate(45deg) translate(2px, 2px)' : 'none' }}></div>
            <div className="w-6 h-0.5 bg-dark-green rounded-full my-1.5 transition-all duration-300 ease-in-out" style={{ opacity: isMobileMenuOpen ? 0 : 1 }}></div>
            <div className="w-6 h-0.5 bg-dark-green rounded-full transition-all duration-300 ease-in-out" style={{ transform: isMobileMenuOpen ? 'rotate(-45deg) translate(2px, -2px)' : 'none' }}></div>
          </button>
        </div>
      </div>

      {/* Panel Menu Mobile */}
      <div
        className={`absolute top-full left-0 w-full bg-white shadow-lg lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="flex flex-col px-6 py-4">
          {currentPage === 'home' && navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className={`py-3 text-dark-green text-lg font-medium transition-colors ${isLinkActive(link.path) ? 'font-bold text-yellow-500' : ''
                }`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.path);
              }}
            >
              {link.name}
            </a>
          ))}

          {/* Dropdown Artikel - Mobile */}
          <div>
            <button
              onClick={toggleArticleDropdown}
              className={`py-3 w-full flex justify-between items-center text-dark-green text-lg font-medium transition-colors ${(isLinkActive('positive-article') || isLinkActive('negative-article')) ? 'font-bold text-yellow-500' : ''
                }`}
            >
              Article
              <svg
                className={`w-5 h-5 transition-transform duration-200 ${isArticleDropdownOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {/* Panel Dropdown - Mobile */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${isArticleDropdownOpen ? 'max-h-40' : 'max-h-0'
                }`}
            >
              <div className="flex flex-col pl-4 border-l-2 border-gray-200 ml-2">
                {articleDropdownLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => handleDropdownLinkClick(link.path)}
                    className={`py-2 text-left text-dark-green hover:bg-gray-100 transition-colors ${isLinkActive(link.path) ? 'font-bold' : ''
                      }`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <a
            href="#footer"
            className="py-3 text-dark-green text-lg font-medium transition-colors"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#footer');
            }}
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

// --- PENAMBAHAN: Komponen ResourceCard dari Positive.tsx ---
interface ResourceCardProps {
  title: string;
  description: string;
  buttonColor: 'yellow' | 'teal' | 'pink';
  onNavigate: () => void; // Ditambahkan untuk navigasi
}

function ResourceCard({ title, description, buttonColor, onNavigate }: ResourceCardProps) {
  // --- PERUBAHAN ---
  // Mengganti 'bg-yellow-accent' dengan 'bg-yellow-500' (dan variasinya)
  // Ini adalah warna standar Tailwind dan akan selalu berfungsi.
  // Saya juga menambahkan hover effect agar konsisten.
  const buttonColorClass = {
    yellow: 'bg-yellow-500 hover:bg-yellow-600',
    teal: 'bg-teal-500 hover:bg-teal-600',
    pink: 'bg-pink-400 hover:bg-pink-500', // Menggunakan pink-400 agar cocok dengan section Negative
  }[buttonColor];
  // --- END PERUBAHAN ---

  return (
    // --- PERUBAHAN ---
    // Menambahkan `hover:scale-105 transition-transform duration-300`
    <div className="bg-white rounded-[59px] p-10 flex flex-col items-center justify-center text-center h-full min-h-[404px] shadow-sm hover:shadow-md hover:scale-105 transition-transform duration-300">
      <h2 className="text-dark-green text-[30px] font-bold tracking-wide leading-tight mb-6 max-w-[247px]">
        {title}
      </h2>

      {/* --- PERUBAHAN ---
          2. Menghapus 'mb-auto' dan 'flex-grow' agar tidak mendorong tombol ke bawah
      */}
      <p className="text-dark-green text-lg leading-[26px] tracking-wide max-w-[307px]">
        {description}
      </p>

      <button
        onClick={onNavigate} // Menambahkan onClick handler
        // --- PERUBAHAN ---
        // Menghapus hover:opacity-90 dan menambahkan transition-colors
        className={`${buttonColorClass} text-white text-xl font-bold tracking-wide capitalize px-10 py-[15px] rounded-full transition-colors mt-8`}
        // --- END PERUBAHAN ---
      >
        Explore
      </button>
    </div>
  );
}
// --- END PENAMBAHAN ---


// --- KOMPONEN KONTEN HALAMAN UTAMA ---
// --- PERUBAHAN: Menambahkan prop { onNavigate }
function HomePageContent({ onNavigate }) {
  return (
    <main>
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-0 pt-16 sm:pt-24 lg:pt-[120px] pb-12 lg:pb-20">
        <div className="relative bg-beige rounded-[30px] lg:rounded-[70px] px-6 py-24 sm:px-12 sm:py-32 lg:px-[200px] lg:py-[130px] overflow-hidden text-center">
          {/* Left Illustration */}
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/e79c1ad76086394f7aa61602ea0df59527e067f8?width=761"
            alt=""
            className="absolute left-0 bottom-0 w-24 sm:w-36 lg:w-[240px] h-auto translate-x-0 translate-y-0 pointer-events-none"
          />

          {/* Right Illustration */}
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/8b8bcb41bdc5163f1d7d695e76a3707408fc6c8d?width=813"
            alt=""
            className="absolute right-0 bottom-0 w-24 sm:w-32 lg:w-[240px] h-auto translate-x-0 translate-y-0 pointer-events-none hidden sm:block"
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center max-w-[960px] mx-auto">
            <h1 className="text-dark-green text-3xl sm:text-4xl lg:text-[64px] font-bold leading-tight lg:leading-[67px] tracking-[0.5px] mb-5">
              The Impact Of Social Media On Mental Health
            </h1>

            <p className="text-dark-green text-base sm:text-lg lg:text-[20px] font-normal leading-normal tracking-[0.5px] max-w-[746px] mb-5">
              Social media is a huge part of modern life, it has two sides: it
              can be very good for our mental health, but it can also be very
              bad.
            </p>

            <a
              href="#main-issue"
              className="inline-flex items-center justify-center bg-dark-green text-white text-lg lg:text-[20px] font-semibold lg:font-bold leading-normal tracking-[0.5px] capitalize px-10 lg:px-[39px] py-4 lg:py-[15px] rounded-full hover:bg-opacity-90 transition-all"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#main-issue')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* Main Issue Section */}
      <section
        id="main-issue"
        className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[107px] py-12 lg:py-20 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[45px] lg:gap-12 items-start mb-12 lg:mb-20">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <h2 className="text-dark-green text-3xl sm:text-4xl lg:text-[52px] font-bold leading-tight tracking-[0.5px]">
              The Main Issue
            </h2>

            <p className="text-dark-green text-lg lg:text-[22px] font-normal leading-relaxed lg:leading-[34px] tracking-[0.5px]">
              Social media is a huge part of modern life. The main issue is that
              it has two sides: it can be very good for our mental health, but
              it can also be very bad. It connects us with people all over the
              world, but it can also make us feel lonely and sad. We need to
              understand both sides to use it in a healthy way.
            </p>

            <p className="text-dark-green text-lg lg:text-[22px] font-normal leading-relaxed lg:leading-[34px] tracking-[0.5px] mt-[60px]">
              The problem starts with what we see online. Social media is
              supposed to be about connection, but often we only see the best
              parts of other people's lives. This can make our own life seem
              boring or unhappy in comparison. We might feel more alone, even
              when we are looking at pictures of friends.
            </p>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[550px]">
              <div className="bg-dark-green rounded-[30px] lg:rounded-[60px] aspect-[550/564] flex items-center justify-center p-8 lg:p-12">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/ae3c55436f04fc1fe09b07cc8a8421bc04967729?width=832"
                  alt="Mental health illustration"
                  className="w-full h-auto max-w-[416px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Left Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[45px] lg:gap-12 items-start mb-12 lg:mb-20">
          <div className="flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="relative w-full max-w-[570px]">
              <div className="bg-beige rounded-[30px] lg:rounded-[60px] aspect-[570/385] absolute bottom-0 left-0 right-0"></div>
              <div className="relative flex justify-center">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/22d21fb120daf7065f3cca9d8e746e523b494322?width=754"
                  alt="Social connection illustration"
                  className="w-full h-auto max-w-[300px]"
                />
              </div>
            </div>
          </div>

          {/* Bottom Right Content */}
          <div className="space-y-6 lg:space-y-8 order-1 lg:order-2 text-center lg:text-left">
            <p className="text-dark-green text-lg lg:text-[22px] font-normal leading-relaxed lg:leading-[34px] tracking-[0.5px] pt-5">
              This is especially tough for young people. When you are young, you
              care a lot about what others think. Social media can make you feel
              like you need to get lots of likes and comments to be popular.
              This pressure can be very stressful and can hurt your confidence.
            </p>

            <p className="text-dark-green text-lg lg:text-[22px] font-normal leading-relaxed lg:leading-[34px] tracking-[0.5px]">
              This is a big problem because billions of people use social media
              every day. Studies show that using it too much is linked to higher
              rates of anxiety and depression. It's not just a personal problem
              anymore, it's something that affects our whole society.
            </p>
          </div>
        </div>

        {/* Bottom Full Width Content */}
        <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
          <p className="text-dark-green text-lg lg:text-[22px] font-normal leading-relaxed lg:leading-[34px] tracking-[0.5px]">
            To solve this, we need to learn how to use social media wisely. It's
            not about quitting it completely, but about learning how to enjoy
            its good parts without letting the bad parts affect our happiness
            and mental health.
          </p>
        </div>
      </section>

      {/* --- PERUBAHAN: Positive Impacts Section DIGANTI --- */}
      <section
        id="positive-impacts"
        className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[100px] py-16 lg:py-24 scroll-mt-24"
      >
        {/* Konten diambil dari Positive.tsx */}
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-6">
            <p className="text-dark-green text-sm font-medium tracking-wider uppercase">
              EXPLORE & LEARN
            </p>
            
            <h1 className="text-dark-green text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-wide leading-tight">
              Positive Impacts
            </h1>
            
            <p className="text-dark-green text-lg sm:text-xl lg:text-[22px] leading-[34px] max-w-4xl mx-auto tracking-wide font-normal">
              One of the best things about social media is finding your community. If you have a unique hobby or feel different from people around you, you can find friends online who understand you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-12">
            <ResourceCard
              title="Finding Community"
              description="Helps you find people with similar hobbies and interests, making you feel less lonely and more accepted."
              buttonColor="yellow"
              onNavigate={() => onNavigate('positive-article')}
            />
            
            <ResourceCard
              title="Getting Support"
              description="Offers online groups where you can get advice and comfort from others facing the same problems (like stress or anxiety)."
              buttonColor="teal"
              onNavigate={() => onNavigate('positive-article')}
            />
            
            <ResourceCard
              title="Reducing Stigma"
              description="Makes it easier to talk about mental health publicly, which reduces shame and encourages people to seek help."
              buttonColor="pink"
              onNavigate={() => onNavigate('positive-article')}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
            <ResourceCard
              title="Access to Information"
              description="Provides easy access to useful tips and resources from doctors, therapists, and health organizations."
              buttonColor="pink"
              onNavigate={() => onNavigate('positive-article')}
            />
            
            <ResourceCard
              title="Connecting with Loved Ones"
              description="Helps you stay in touch with friends and family who live far away, making you feel supported."
              buttonColor="yellow"
              onNavigate={() => onNavigate('positive-article')}
            />
          </div>
        </div>
      </section>
      {/* --- END PERUBAHAN --- */}


      {/* --- PERUBAHAN: Negative Impacts Section DIGANTI --- */}
      <section
        id="negative-impacts"
        className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[100px] py-16 lg:py-24 scroll-mt-24"
      >
        {/* Konten diambil dari negative.tsx */}
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-6">
            
            <h1 className="text-dark-green text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-wide leading-tight">
              Negative Impacts
            </h1>
            
            <p className="text-dark-green text-lg sm:text-xl lg:text-[22px] leading-[30px] max-w-[970px] mx-auto tracking-wide font-normal">
              A major negative impact is comparing ourselves to others. On social media, most people only post their best moments, like vacations and achievements. Seeing this all the time can make you feel like your own life isn't good enough, which can lower your self-esteem.
            </p>
          </div>

          {/* Grid 1 (3 items) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-12">
            <ResourceCard
              title="Harmful Comparisons"
              description={"Seeing everyone's \"perfect\" moments (vacations, achievements) can make you feel like your life isn't good enough and lower your self-esteem."}
              buttonColor="yellow"
              onNavigate={() => onNavigate('negative-article')}
            />
            
            <ResourceCard
              title="Addictive Design"
              description="Features like endless scrolling and constant notifications are designed to keep you checking your phone, which can lead to anxiety and FOMO (Fear of Missing Out)."
              buttonColor="teal"
              onNavigate={() => onNavigate('negative-article')}
            />
            
            <ResourceCard
              title="Cyberbullying"
              description="It is easier for people to be mean online. This bullying can feel impossible to escape and can lead to depression and isolation."
              buttonColor="pink"
              onNavigate={() => onNavigate('negative-article')}
            />
          </div>

          {/* Grid 2 (2 items) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
            <ResourceCard
              title="Poor Sleep"
              description="Using your phone at night, especially the blue light from the screen, tricks your brain into staying awake. Bad sleep is very harmful to your mental health."
              buttonColor="pink"
              onNavigate={() => onNavigate('negative-article')}
            />
            
            <ResourceCard
              title="Creating 'Bubbles'"
              description={"The apps often show you only content they think you'll agree with. This can trap you in a \"bubble\" and make people more divided and angry."}
              buttonColor="yellow"
              onNavigate={() => onNavigate('negative-article')}
            />
          </div>
        </div>
      </section>
      {/* --- END PERUBAHAN --- */}


      {/* --- Discover More Section (TELAH DIMODIFIKASI) --- */}
      <section
        className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[100px] py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto">
          <section className="w-full bg-white rounded-[40px] lg:rounded-[60px] overflow-hidden shadow-lg">
            {/* --- PERUBAHAN 1: Menambahkan 'relative' dan 'min-h-[455px]' --- */}
            <div className="relative flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-16 py-12 lg:py-16 gap-8 lg:gap-12 min-h-[455px]">
              
              {/* Konten Kiri (Text) - 'z-10' penting agar di atas gambar */}
              <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start z-10">
                <h1 className="font-bricolage text-3xl sm:text-4xl lg:text-[52px] font-bold text-dark-green leading-tight tracking-[0.5px] mb-6 lg:mb-8 text-center lg:text-left">
                  Discover More Positive & Negative Impacts
                </h1>

                <p className="font-bricolage text-base sm:text-lg lg:text-[22px] font-normal text-dark-green leading-[34px] tracking-[0.5px] mb-8 lg:mb-12 text-center lg:text-left">
                  Connect with others, share experiences, and find encouragement Connect with others, share experiences, and find encouragement
                </p>

                <button className="inline-flex items-center justify-center h-[54px] px-10 bg-dark-green text-white font-bricolage text-xl font-semibold rounded-full hover:bg-dark-green/90 transition-colors tracking-[0.5px] capitalize">
                  Explore More
                </button>
              </div>
              
              {/* --- PERUBAHAN 2: Wrapper <div> untuk gambar dihapus --- */}

              {/* --- PERUBAHAN 3: Kelas 'className' gambar diubah agar sama dengan referensi "Poor Sleep" --- */}
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/db5e518117cabbd3a4cd8ae1d91b12a178e5411e?width=1280"
                alt="Illustration showing positive and negative impacts"
                className="absolute right-0 bottom-0 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[510px] h-auto object-contain pointer-events-none"
              />
            </div>
          </section>
        </div>
      </section>
      {/* --- END PERUBAHAN --- */}

      {/* --- PENAMBAHAN: KONTEN DARI POSITIVE ARTICLE PAGE --- */}
      <section className="bg-light-bg py-14 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-28">
        <div className="max-w-[1220px] mx-auto">
          {/* --- PERUBAHAN: Menambahkan wrapper div dan paragraf deskripsi --- */}
          <div className="text-center mb-16 space-y-6">
            <h1 className="text-dark-green text-center font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-normal tracking-[0.5px]">
              <div></div>
              Articles
            </h1>
            <p className="text-dark-green text-lg sm:text-xl lg:text-[22px] leading-[34px] max-w-4xl mx-auto tracking-wide font-normal">
              Discover articles about The Impact Of Social Media On Mental Health
            </p>
          </div>
          {/* --- END PERUBAHAN --- */}

          <div className="space-y-12 md:space-y-16 lg:space-y-[78px]">

            {/* Card 1: Finding your community */}
            <div className="w-full lg:max-w-[863px]"> {/* Max width for left-aligned cards */}
              <div className="bg-beige rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[455px] flex flex-col">
                <div className="relative z-10">
                  <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                    Finding your community
                  </h2>
                  <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[509px]"> {/* Max width for text */}
                    You can connect with people who share your specific hobbies or life experiences, which helps you feel less alone. This is especially vital for those living outside Indonesia's major cities who may not have access to niche groups offline.
                  </p>
                </div>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/a257e598f179cbac8757159bb7bd49c15c66bd9a?width=648"
                  alt=""
                  className="absolute right-0 bottom-0 w-[200px] sm:w-[250px] md:w-[300px] lg:w-[324px] h-auto object-contain pointer-events-none" // Image positioning and sizing
                />
              </div>
            </div>

            {/* Card 2: Getting Real Support */}
            <div className="w-full lg:max-w-[840px] lg:ml-auto"> {/* Max width + margin left auto for right-aligned cards */}
              <div className="bg-white rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[477px] flex flex-col">
                <div className="relative z-10">
                  <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                    Reducing Stigma
                  </h2>
                  <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[436px]"> {/* Max width for text */}
                    When Indonesian public figures, celebrities, and influencers talk openly about their own mental health, it makes the topic less taboo. This encourages more people to seek help without feeling ashamed.
                  </p>
                </div>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/db5e518117cabbd3a4cd8ae1d91b12a178e5411e?width=1280"
                  alt="Illustration showing positive and negative impacts"
                  className="absolute right-0 bottom-0 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[510px] h-auto object-contain pointer-events-none" // Image positioning and sizing
                />
              </div>
            </div>

            {/* Card 3: Finding Useful Information */}
            <div className="w-full lg:max-w-[844px]"> {/* Max width for left-aligned cards */}
              <div className="bg-beige rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[460px] flex flex-col">
                <div className="relative z-10"> {/* Standard text wrapper */}
                  <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                    Unhealthy Comparisons
                  </h2>
                  <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[509px]"> {/* Max width for text (consistent with card 1) */}
                    Constantly seeing "perfect" and highly filtered photos of others can make you feel bad about your own life. Studies from Indonesian universities (like UGM) have directly linked Instagram use to higher rates of poor body image among students.
                  </p>
                </div>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/19a8d3460ae2635a8bccf453cb0897f351c0bcf2?width=918"
                  alt=""
                  className="absolute right-0 bottom-0 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[510px] h-auto object-contain pointer-events-none"
                />
              </div>
            </div>

            {/* Card 4: Reducing Stigma */}
            <div className="w-full lg:max-w-[842px] lg:ml-auto"> {/* Max width + margin left auto for right-aligned cards */}
              <div className="bg-white rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[455px] flex flex-col">
                <div className="relative z-10">
                  <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                    Addiction and FOMO
                  </h2>
                  <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[444px]"> {/* Adjusted leading */}
                    The endless scrolling and "like" system are designed to be addictive. With Indonesians averaging over 3 hours a day on social media, many report feeling anxious (FOMO, or "Fear of Missing Out") when they're offline.
                  </p>
                </div>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/37df3cc2c021beb8de57b5cfb650d2b7bd6402ee?width=524"
                  alt=""
                  className="absolute right-0 bottom-0 w-[160px] sm:w-[200px] md:w-[240px] lg:w-[262px] h-auto object-contain pointer-events-none" // Image positioning and sizing // Image positioning and sizing
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* --- Explore More About The Articles --- */}
      <section
        className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[100px] py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto">
          <section className="w-full bg-dark-green rounded-[40px] lg:rounded-[60px] overflow-hidden shadow-lg">
            {/* --- PERUBAHAN: Tinggi diubah menjadi min-h-[465px] --- */}
            <div className="relative flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-16 py-12 lg:py-16 gap-8 lg:gap-12 min-h-[465px]">
              
              {/* Konten Kiri (Text) - 'z-10' penting agar di atas gambar */}
              <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start z-10">
                {/* --- PERUBAHAN: Font diubah menjadi lg:text-[55px] --- */}
                <h1 className="font-bricolage text-3xl sm:text-4xl lg:text-[55px] font-bold text-white leading-tight tracking-[0.5px] mb-6 lg:mb-8 text-center lg:text-left">
                  Explore More About The Articles
                </h1>

                <p className="font-bricolage text-base sm:text-lg lg:text-[22px] font-normal text-white leading-[34px] tracking-[0.5px] mb-8 lg:mb-12 text-center lg:text-left">
                  Connect with others, share experiences, and find encouragement 
                </p>

                <button className="inline-flex items-center justify-center h-[54px] px-10 bg-white text-dark-green font-bricolage text-xl font-semibold rounded-full hover:bg-dark-green/90 transition-colors tracking-[0.5px] capitalize">
                  Explore More
                </button>
              </div>
              
              {/* --- PERUBAHAN 2: Wrapper <div> untuk gambar dihapus --- */}

              {/* --- PERUBAHAN 3: Kelas 'className' gambar diubah agar sama dengan referensi "Poor Sleep" --- */}
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/19a8d3460ae2635a8bccf453cb0897f351c0bcf2?width=918"
                  alt=""
                  className="absolute right-0 bottom-0 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[510px] h-auto object-contain pointer-events-none"
              />
            </div>
          </section>
        </div>
      </section>

    </main>
  );
}

// --- KOMPONEN POSITIVE ARTICLE PAGE --- (Tetap sama)
function PositiveArticlePage() {
  return (
    <div className="min-h-screen bg-light-bg py-14 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-28">
      <div className="max-w-[1220px] mx-auto">
        <h1 className="text-dark-green text-center font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-normal tracking-[0.5px] mb-12 md:mb-16 lg:mb-[179px]">
          Positive Impacts Articles
        </h1>

        <div className="space-y-12 md:space-y-16 lg:space-y-[78px]">

          {/* Card 1: Finding your community */}
          <div className="w-full lg:max-w-[863px]"> {/* Max width for left-aligned cards */}
            <div className="bg-beige rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[455px] flex flex-col">
              <div className="relative z-10">
                <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                  Finding your community
                </h2>
                <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[509px]"> {/* Max width for text */}
                  You can connect with people who share your specific hobbies or life experiences, which helps you feel less alone. This is especially vital for those living outside Indonesia's major cities who may not have access to niche groups offline.
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/a257e598f179cbac8757159bb7bd49c15c66bd9a?width=648"
                alt=""
                className="absolute right-0 bottom-0 w-[200px] sm:w-[250px] md:w-[300px] lg:w-[324px] h-auto object-contain pointer-events-none" // Image positioning and sizing
              />
            </div>
          </div>

          {/* Card 2: Getting Real Support */}
          <div className="w-full lg:max-w-[840px] lg:ml-auto"> {/* Max width + margin left auto for right-aligned cards */}
            <div className="bg-white rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[477px] flex flex-col">
              <div className="relative z-10">
                <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                  Getting Real Support
                </h2>
                <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[436px]"> {/* Max width for text */}
                  Online groups and Indonesian-made apps (like Riliv or organizations like KPSI) offer a safe space to discuss health problems, find support, and get counseling from people who understand the local culture.
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/19a8d3460ae2635a8bccf453cb0897f351c0bcf2?width=918"
                alt=""
                className="absolute right-0 bottom-0 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[510px] h-auto object-contain pointer-events-none" // Image positioning and sizing
              />
            </div>
          </div>

          {/* Card 3: Finding Useful Information */}
          <div className="w-full lg:max-w-[844px]"> {/* Max width for left-aligned cards */}
            <div className="bg-dark-green rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[460px] flex flex-col">
              <div className="relative z-10"> {/* Standard text wrapper */}
                <h2 className="text-white font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                  Finding Useful Information
                </h2>
                <p className="text-white text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[509px]"> {/* Max width for text (consistent with card 1) */}
                  You can get trustworthy health tips and information from official sources like Indonesia's Ministry of Health (Kemenkes) or from a growing number of trusted Indonesian doctor-influencers on platforms like Instagram and TikTok.
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/65f2c054761fe6253fac12b4aaa2e5e852e38970?width=578"
                alt=""
                className="absolute right-0 bottom-0 w-[120px] sm:w-[220px] md:w-[260px] lg:w-[289px] h-auto object-contain pointer-events-none" // Image positioning and sizing
              />
            </div>
          </div>

          {/* Card 4: Reducing Stigma */}
          <div className="w-full lg:max-w-[842px] lg:ml-auto"> {/* Max width + margin left auto for right-aligned cards */}
            <div className="bg-beige rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[455px] flex flex-col">
              <div className="relative z-10">
                <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                  Reducing Stigma
                </h2>
                <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[444px]"> {/* Adjusted leading */}
                  When Indonesian public figures, celebrities, and influencers talk openly about their own mental health, it makes the topic less taboo. This encourages more people to seek help without feeling ashamed.
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/7f2e8fd724d22c6b9e4b0fb850da6c4443e95f04?width=1020"
                alt=""
                className="absolute right-0 bottom-0 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[510px] h-auto object-contain pointer-events-none" // Image positioning and sizing
              />
            </div>
          </div>

          {/* Card 5: Staying Connected */}
          <div className="w-full lg:max-w-[842px]"> {/* Max width for left-aligned cards */}
            <div className="bg-white rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[455px] flex flex-col">
              <div className="relative z-10">
                <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.Gpx] mb-6 md:mb-8">
                  Staying Connected
                </h2>
                <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[444px]"> {/* Adjusted leading */}
                  This is the #1 reason Indonesians use social media. It helps maintain silaturahmi (social bonds), especially through the widespread use of WhatsApp "grup keluarga" (family groups) to stay in touch daily.
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/37df3cc2c021beb8de57b5cfb650d2b7bd6402ee?width=524"
                alt=""
                className="absolute right-0 bottom-0 w-[160px] sm:w-[200px] md:w-[240px] lg:w-[262px] h-auto object-contain pointer-events-none" // Image positioning and sizing
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- KOMPONEN UNTUK NEGATIVE ARTICLE PAGE --- (Tetap sama)
function NegativeArticlePage() {
  return (
    <div className="min-h-screen bg-light-bg py-14 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-28">
      <div className="max-w-[1220px] mx-auto">
        <h1 className="text-dark-green text-center font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-normal tracking-[0.5px] mb-12 md:mb-16 lg:mb-[179px]">
          Negative Impacts Articles
        </h1>

        <div className="space-y-12 md:space-y-16 lg:space-y-[78px]">

          {/* Card 1: Finding your community */}
          <div className="w-full lg:max-w-[863px]"> {/* Max width for left-aligned cards */}
            <div className="bg-dark-green rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[455px] flex flex-col">
              <div className="relative z-10">
                <h2 className="text-white font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                  <span style={{whiteSpaceCollapse: "preserve"}}>Unhealthy Comparison</span>
                </h2>
                <p className="text-white text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[509px]"> {/* Max width for text */}
                  <span style={{whiteSpaceCollapse: "preserve"}}>Constantly seeing "perfect" and highly filtered photos of others can make you feel bad about your own life. Studies from Indonesian universities (like UGM) have directly linked Instagram use to higher rates of poor body image among students.</span>
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/a257e598f179cbac8757159bb7bd49c15c66bd9a?width=648"
                alt=""
                className="absolute right-0 bottom-0 w-[200px] sm:w-[250px] md:w-[300px] lg:w-[324px] h-auto object-contain pointer-events-none" // Image positioning and sizing
              />
            </div>
          </div>

          {/* Card 2: Getting Real Support */}
          <div className="w-full lg:max-w-[840px] lg:ml-auto"> {/* Max width + margin left auto for right-aligned cards */}
            <div className="bg-white rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[455px] flex flex-col">
              <div className="relative z-10">
                <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.Gpx] mb-6 md:mb-8">
                  <span style={{whiteSpaceCollapse: "preserve"}}>Addiction and FOMO</span>
                </h2>
                <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[444px]"> {/* Adjusted leading */}
                  <span style={{whiteSpaceCollapse: "preserve"}}>The endless scrolling and "like" system are designed to be addictive. With Indonesians averaging over 3 hours a day on social media, many report feeling anxious (FOMO, or "Fear of Missing Out") when they're offline.</span>
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/37df3cc2c021beb8de57b5cfb650d2b7bd6402ee?width=524"
                alt=""
                className="absolute right-0 bottom-0 w-[160px] sm:w-[200px] md:w-[240px] lg:w-[262px] h-auto object-contain pointer-events-none" // Image positioning andsizing
              />
            </div>
          </div>

          {/* Card 3: Finding Useful Information */}
          <div className="w-full lg:max-w-[863px]"> {/* Max width for left-aligned cards */}
            <div className="bg-beige rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[477px] flex flex-col">
              <div className="relative z-10">
                <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                  <span style={{whiteSpaceCollapse: "preserve"}}>Cyberbullying</span>
                </h2>
                <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[436px]"> {/* Max width for text */}
                  <span style={{whiteSpaceCollapse: "preserve"}}>This is a massive problem. A UNICEF study found that 45% of young Indonesians (nearly 1 in 2) have been victims of cyberbullying, which can feel inescapable.</span>
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/19a8d3460ae2635a8bccf453cb0897f351c0bcf2?width=918"
                alt=""
                className="absolute right-0 bottom-0 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[510px] h-auto object-contain pointer-events-none" // Image positioning and sizing
              />
            </div>
          </div>

          {/* Card 4: Reducing Stigma */}
          <div className="w-full lg:max-w-[842px] lg:ml-auto"> {/* Max width + margin left auto for right-aligned cards */}
            <div className="bg-white rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[455px] flex flex-col">
              <div className="relative z-10">
                <h2 className="text-dark-green font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.5px] mb-6 md:mb-8">
                  <span style={{whiteSpaceCollapse: "preserve"}}>Poor Sleep</span>
                </h2>
                <p className="text-dark-green text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[444px]"> {/* Adjusted leading */}
                  <span style={{whiteWhiteCollapse: "preserve"}}>Using your phone late at night tricks your brain into staying awake. The blue light from the screen suppresses your body's sleep hormones, and with high evening usage, this is a major cause of poor sleep in Indonesia.</span>
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/7f2e8fd724d22c6b9e4b0fb850da6c4443e95f04?width=1020"
                alt=""
                className="absolute right-0 bottom-0 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[510px] h-auto object-contain pointer-events-none" // Image positioning and sizing
              />
            </div>
          </div>

          {/* Card 5: Staying Connected */}
          <div className="w-full lg:max-w-[842px]"> {/* Max width for left-aligned cards */}
            <div className="bg-dark-green rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden min-h-[400px] md:min-h-[455px] flex flex-col">
              <div className="relative z-10">
                <h2 className="text-white font-bold text-2xl sm:text-3xl md:text-[40px] leading-normal tracking-[0.Gpx] mb-6 md:mb-8">
                  <span style={{whiteSpaceCollapse: "preserve"}}>Causing Division</span>
                </h2>
                <p className="text-white text-base sm:text-lg md:text-xl leading-[1.3] tracking-[0.5px] max-w-[500px]"> {/* Adjusted leading */}
                  <span style={{whiteSpaceCollapse: "preserve"}}>Algorithms can trap you in a "filter bubble" where you only see one viewpoint. This makes it easy for "hoaks" (hoaxes) to spread, and a 2024 CSIS study found that 63% of Indonesians believe social media sharpens social and political divisions.</span>
                </p>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/37df3cc2c021beb8de57b5cfb650d2b7bd6402ee?width=524"
                alt=""
                className="absolute right-0 bottom-0 w-[160px] sm:w-[200px] md:w-[240px] lg:w-[262px] h-auto object-contain pointer-events-none" // Image positioning and sizing
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


// --- KOMPONEN UTAMA INDEX ---
export default function Index() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'positive-article', 'negative-article'

  // Fungsi untuk menangani navigasi
  const navigateTo = (page) => {
    // Jika ini adalah anchor link di halaman 'home', scroll ke sana
    if (page.startsWith('#') && currentPage === 'home') {
      const targetId = page.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (page.startsWith('#') && currentPage !== 'home') {
      // Jika di halaman lain dan klik anchor, pindah ke 'home' dulu
      setCurrentPage('home');
      // Butuh sedikit delay agar DOM 'home' ter-render sebelum scroll
      setTimeout(() => {
        const targetId = page.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Jika ini adalah navigasi halaman, ubah state
      setCurrentPage(page);
      // Scroll ke atas halaman baru
      window.scrollTo(0, 0);
    }
  };


  return (
    <div id="top" className="min-h-screen bg-light-beige flex flex-col">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@10..48,400;10..48,700&display=swap');
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <Navigation onNavigate={navigateTo} currentPage={currentPage} />

      {/* Konten Halaman Dinamis */}
      {(() => {
        switch (currentPage) {
          case 'home':
            // --- PERUBAHAN: Melewatkan 'navigateTo' ke HomePageContent ---
            return <HomePageContent onNavigate={navigateTo} />;
          case 'positive-article':
            return <PositiveArticlePage />;
          case 'negative-article':
            return <NegativeArticlePage />;
          default:
            // --- PERUBAHAN: Melewatkan 'navigateTo' ke HomePageContent ---
            return <HomePageContent onNavigate={navigateTo} />;
        }
      })()}

      <Footer />
    </div>
  );
}

