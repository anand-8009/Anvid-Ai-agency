import { useCallback, useState } from 'react';
import { ConversionAndInquiry } from './components/ConversionAndInquiry';
import { EngagementModelsSection } from './components/EngagementModelsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LeadershipAndFaqSection } from './components/LeadershipAndFaqSection';
import { Navbar } from './components/Navbar';
import { PortfolioAndTestimonials } from './components/PortfolioAndTestimonials';
import { ProblemsSection } from './components/ProblemsSection';
import { ServicesSection } from './components/ServicesSection';
import { SolutionsSection } from './components/SolutionsSection';
import { TransformationCalculator } from './components/TransformationCalculator';
import { WhyAndProcessSection } from './components/WhyAndProcessSection';
import { SERVICE_OPTIONS } from './data/agencyContent';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICE_OPTIONS[0]
  );
  const [prefilledGoal, setPrefilledGoal] = useState<string>('');

  const scrollToInquiryForm = useCallback(() => {
    const target = document.getElementById('project-inquiry-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectTransformation = useCallback(
    (serviceFormValue: string, goalSummary?: string) => {
      setSelectedService(serviceFormValue);
      if (goalSummary) {
        setPrefilledGoal(goalSummary);
      }
      scrollToInquiryForm();
    },
    [scrollToInquiryForm]
  );

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111318]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#111318] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      <Navbar onNavigateContact={scrollToInquiryForm} />

      <main id="main-content">
        <Hero
          onBookConsultation={scrollToInquiryForm}
          onSelectGoal={handleSelectTransformation}
        />

        <ServicesSection onSelectService={handleSelectTransformation} />

        <ProblemsSection onStartConsultation={scrollToInquiryForm} />

        <TransformationCalculator
          onApplyEstimate={handleSelectTransformation}
        />

        <EngagementModelsSection
          onSelectEngagement={handleSelectTransformation}
        />

        <SolutionsSection onSelectService={handleSelectTransformation} />

        <WhyAndProcessSection />

        <PortfolioAndTestimonials onStartProject={scrollToInquiryForm} />

        <LeadershipAndFaqSection onAskQuestion={scrollToInquiryForm} />

        <ConversionAndInquiry
          preselectedService={selectedService}
          prefilledGoal={prefilledGoal}
        />
      </main>

      <Footer onSelectService={handleSelectTransformation} />
    </div>
  );
}
