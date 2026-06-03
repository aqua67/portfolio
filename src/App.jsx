import Navbar          from './components/layout/Navbar';
import Footer          from './components/layout/Footer';
import ScrollIndicators from './components/ui/ScrollIndicators';
import Background      from './components/ui/ParticleBackground';
import Hero            from './sections/Hero';
import About           from './sections/About';
import Education       from './sections/Education';
import Skills          from './sections/Skills';
import Projects        from './sections/Projects';
import Internship      from './sections/Internship';
import Achievements    from './sections/Achievements';
import Certifications  from './sections/Certifications';
import CodingProfiles  from './sections/CodingProfiles';
import Contact         from './sections/Contact';

const Div = () => <div className="s-divider" />;

export default function App() {
  return (
    <div style={{ background: 'var(--navy)', color: '#e2e8f0', minHeight: '100vh' }}>
      <Background />
      <ScrollIndicators />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Div /><About />
        <Div /><Education />
        <Div /><Skills />
        <Div /><Projects />
        <Div /><Internship />
        <Div /><Achievements />
        <Div /><Certifications />
        <Div /><CodingProfiles />
        <Div /><Contact />
      </main>
      <Footer />
    </div>
  );
}
