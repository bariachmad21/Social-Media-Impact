import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface PlaceholderPageProps {
  title: string;
}

export default function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-light-beige flex flex-col">
      <Navigation />

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[100px] pt-32 lg:pt-[200px] pb-12">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-dark-green text-4xl lg:text-[52px] font-bold leading-tight tracking-[0.5px] mb-6">
            {title}
          </h1>
          <p className="text-dark-green text-lg lg:text-[22px] font-normal leading-relaxed tracking-[0.5px] mb-8">
            This page is coming soon. Continue prompting to fill in this content
            if you'd like!
          </p>
          <div className="inline-flex items-center gap-2 text-dark-green/60 text-base">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Placeholder page</span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
