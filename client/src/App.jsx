import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider, useLanguage } from './LanguageContext';
import { DataProvider } from './data/DataContext';
import { RouterProvider, forceScrollTop, useRouter } from './RouterContext';
import ScrollToTop from './components/ScrollToTop';
import StudioEffects from './components/StudioEffects';
import CommandPalette from './components/CommandPalette';
import Navbar from './components/Navbar';
import PageHeader from './components/PageHeader';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import AIBlueprint from './components/AIBlueprint';
import LiveSandbox from './components/LiveSandbox';
import ROICalculator from './components/ROICalculator';
import IndustriesBento from './components/IndustriesBento';
import InteractiveTerminal from './components/InteractiveTerminal';
import TransformationShowcase from './components/TransformationShowcase';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ProjectEstimator from './components/ProjectEstimator';
import TechStack from './components/TechStack';
import Process from './components/Process';
import PricingPackages from './components/PricingPackages';
import StudioAbout from './components/StudioAbout';
import Team from './components/Team';
import FinalCTA from './components/FinalCTA';
import Blog from './components/Blog';
import Jobs from './components/Jobs';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LegalPage from './components/LegalPages';
import StudioAssistant from './components/StudioAssistant';
import Dashboard from './components/Dashboard';
import SeoHead from './components/SeoHead';
import './studio.css';

function PageView() {
  const { path, navigate } = useRouter();
  const { lang } = useLanguage();
  const ar = lang === 'ar';

  const renderPage = () => {
    switch (path) {
      case '/services':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'الخدمات' : 'SERVICES'}
              title={ar ? 'حلول برمجية' : 'Full-Cycle'}
              highlight={ar ? 'مصممة للنمو.' : 'Engineering.'}
            />
            <Services hideHeading />
            <IndustriesBento />
            <TransformationShowcase />
            <TechStack />
            <Process />
            <FinalCTA />
          </>
        );
      case '/work':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'أعمالنا' : 'WORK'}
              title={ar ? 'مشاريع حقيقية' : 'Products Built'}
              highlight={ar ? 'تصنع الفارق.' : 'For Impact.'}
            />
            <Portfolio hideHeading />
            <LiveSandbox />
            <FinalCTA />
          </>
        );
      case '/estimator':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'حاسبة المشروع' : 'ESTIMATOR'}
              title={ar ? 'احسب تكلفة مشروعك' : 'Scope Your Build'}
              highlight={ar ? 'في ثوانٍ.' : 'In Seconds.'}
            />
            <ProjectEstimator hideHeading />
            <ROICalculator />
            <AIBlueprint />
          </>
        );
      case '/pricing':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'الباقات' : 'PRICING'}
              title={ar ? 'باقات واضحة' : 'Transparent'}
              highlight={ar ? 'بدون مفاجآت.' : 'Pricing.'}
            />
            <PricingPackages hideHeading />
            <ROICalculator />
            <FAQ />
            <FinalCTA />
          </>
        );
      case '/about':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'الاستوديو' : 'STUDIO'}
              title={ar ? 'فريق هندسي' : 'Engineers'}
              highlight={ar ? 'بشغف الابتكار.' : 'Of Craft.'}
            />
            <StudioAbout />
            <Team />
            <InteractiveTerminal />
            <Jobs />
            <FinalCTA />
          </>
        );
      case '/insights':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'المقالات' : 'INSIGHTS'}
              title={ar ? 'أفكار ورؤى' : 'Engineering'}
              highlight={ar ? 'هندسية.' : 'Insights.'}
            />
            <Blog hideHeading />
            <FinalCTA />
          </>
        );
      case '/contact':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'تواصل معنا' : 'CONTACT'}
              title={ar ? 'لنبدأ' : 'Let’s Build'}
              highlight={ar ? 'مشروعك القادم.' : 'Together.'}
            />
            <Contact />
            <FAQ />
          </>
        );
      case '/privacy':
        return <LegalPage pageKey="privacy" onBack={() => navigate('/')} />;
      case '/terms':
        return <LegalPage pageKey="terms" onBack={() => navigate('/')} />;
      case '/security':
        return <LegalPage pageKey="security" onBack={() => navigate('/')} />;
      default:
        return (
          <>
            <Hero />
            <TechMarquee />
            <LiveSandbox />
            <AIBlueprint />
            <Services />
            <IndustriesBento />
            <TransformationShowcase />
            <Portfolio />
            <InteractiveTerminal />
            <FinalCTA />
          </>
        );
    }
  };

  return (
    <AnimatePresence mode="wait" onExitComplete={forceScrollTop}>
      <motion.div
        key={path}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {renderPage()}
      </motion.div>
    </AnimatePresence>
  );
}

function Site() {
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <RouterProvider>
      <div className="studio-site">
        <StudioEffects />
        <a className="skip-link" href="#main-content">
          Skip to content / تخطَّ إلى المحتوى
        </a>
        <Navbar onOpenCommand={() => setCmdOpen(true)} />
        <main id="main-content">
          <PageView />
        </main>
        <Footer />
        <StudioAssistant />
        <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      </div>
    </RouterProvider>
  );
}

function App() {
  const isAdmin = window.location.pathname.startsWith('/admin');

  return (
    <LanguageProvider>
      <DataProvider>
        <SeoHead />
        <ScrollToTop />
        {isAdmin ? <Dashboard /> : <Site />}
      </DataProvider>
    </LanguageProvider>
  );
}

export default App;
