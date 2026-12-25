import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider, useLanguage } from './LanguageContext';
import { DataProvider } from './data/DataContext';
import { RouterProvider, useRouter } from './RouterContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import PageHeader from './components/PageHeader';
import Hero from './components/Hero';
import AIBlueprint from './components/AIBlueprint';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ProjectEstimator from './components/ProjectEstimator';
import TechStack from './components/TechStack';
import Process from './components/Process';
import PricingPackages from './components/PricingPackages';
import StudioAbout from './components/StudioAbout';
import Testimonials from './components/Testimonials';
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
              eyebrow={ar ? 'الخدمات والقدرات الهندسية' : 'SERVICES & CAPABILITIES'}
              title={ar ? 'حلول برمجية متكاملة' : 'Full-Cycle Digital'}
              highlight={ar ? 'مصممة للنمو.' : 'Engineering.'}
              subtitle={
                ar
                  ? 'نجمع بين التصميم المستقبلي، التطوير فائق الأداء، والبنية السحابية الآمنة لإطلاق منتجاتك بأعلى جودة.'
                  : 'We unite futuristic product design, high-velocity engineering, and cloud architecture to launch winning software.'
              }
            />
            <Services />
            <TechStack />
            <Process />
            <FinalCTA />
          </>
        );
      case '/work':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'أعمالنا ودراسات الحالة' : 'PORTFOLIO & CASE STUDIES'}
              title={ar ? 'مشاريع حقيقية' : 'Products Built'}
              highlight={ar ? 'تصنع أثرًا ملموسًا.' : 'For Real Impact.'}
              subtitle={
                ar
                  ? 'استعرض نماذج من المنصات والمتاجر والتطبيقات التي هندسناها، واضغط على أي مشروع لرؤية تفاصيله.'
                  : 'Explore SaaS platforms, commerce experiences, and enterprise websites engineered by our team.'
              }
            />
            <Portfolio />
            <Testimonials />
            <FinalCTA />
          </>
        );
      case '/estimator':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'حاسبة المشروع والذكاء المعماري' : 'AI ESTIMATOR & ARCHITECT'}
              title={ar ? 'خطّط لمشروعك' : 'Scope Your Next Build'}
              highlight={ar ? 'بدقة وشفافية.' : 'With Precision.'}
              subtitle={
                ar
                  ? 'احصل على تقدير فوري للمدة والميزانية واستعرض المخطط الهندسي المقترح لمشروعك في خطوات بسيطة.'
                  : 'Generate an instant cost and timeline estimate alongside a live 4-layer engineering blueprint.'
              }
            />
            <ProjectEstimator />
            <AIBlueprint />
          </>
        );
      case '/pricing':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'الباقات ونماذج الاستثمار' : 'ENGAGEMENT & PRICING'}
              title={ar ? 'باقات واضحة' : 'Transparent Plans.'}
              highlight={ar ? 'بدون مفاجآت.' : 'Zero Surprises.'}
              subtitle={
                ar
                  ? 'اختر نموذج التعاون الأنسب لمرحلتك، مع ملكية 100% للكود المصدري والتصميم.'
                  : 'Choose the partnership tier that fits your roadmap — with full source-code ownership from day one.'
              }
            />
            <PricingPackages />
            <FAQ />
            <FinalCTA />
          </>
        );
      case '/about':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'عن IsWeb Studio' : 'ABOUT THE STUDIO'}
              title={ar ? 'فريق هندسي وتصميمي' : 'Engineers & Designers'}
              highlight={ar ? 'بشغف الابتكار.' : 'Obsessed With Craft.'}
              subtitle={
                ar
                  ? 'تعرّف على فلسفتنا في العمل، الأشخاص خلف الكود، والفرص المتاحة للانضمام إلينا.'
                  : 'Meet the mindset, the people behind the craft, and open roles to build what comes next with us.'
              }
            />
            <StudioAbout />
            <Team />
            <Testimonials />
            <Jobs />
            <FinalCTA />
          </>
        );
      case '/insights':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'المدونة والرؤى الهندسية' : 'ENGINEERING INSIGHTS'}
              title={ar ? 'مقالات وأفكار' : 'Notes On Craft,'}
              highlight={ar ? 'في التصميم والتقنية.' : 'Code & Growth.'}
              subtitle={
                ar
                  ? 'نشارك خبراتنا العملية في بناء منتجات أسرع وأكثر أمانًا وتجارب مستخدم تحقق أعلى تحويل.'
                  : 'Practical perspectives on web architecture, mobile UX, AI workflows, and scaling digital products.'
              }
            />
            <Blog />
            <FinalCTA />
          </>
        );
      case '/contact':
        return (
          <>
            <PageHeader
              eyebrow={ar ? 'ابدأ مشروعك معنا' : 'START A CONVERSATION'}
              title={ar ? 'لنحول فكرتك إلى' : 'Let’s Turn Your Vision'}
              highlight={ar ? 'منتج استثنائي.' : 'Into Reality.'}
              subtitle={
                ar
                  ? 'أرسل لنا تفاصيل مشروعك وسيتواصل معك فريقنا الهندسي خلال 24 ساعة بخطة وتكلفة واضحة.'
                  : 'Tell us what you are building and our leads will respond within 24 hours with a tailored roadmap.'
              }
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
            <AIBlueprint />
            <Services />
            <Portfolio />
            <Testimonials />
            <FinalCTA />
          </>
        );
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={path}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
      >
        {renderPage()}
      </motion.div>
    </AnimatePresence>
  );
}

function Site() {
  return (
    <RouterProvider>
      <div className="studio-site">
        <a className="skip-link" href="#main-content">
          Skip to content / تخطَّ إلى المحتوى
        </a>
        <Navbar />
        <main id="main-content">
          <PageView />
        </main>
        <Footer />
        <StudioAssistant />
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
