import Contact from '../components/Contact';
import StarsCanvas from '../components/StarsCanvas';

function ContactPage() {
  return (
    <div className="relative min-h-screen pt-20 bg-[#050816]">
      <StarsCanvas />
      <div className="relative z-10">
        <Contact />
      </div>
    </div>
  );
}

export default ContactPage;
