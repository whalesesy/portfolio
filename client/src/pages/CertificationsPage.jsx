import Certifications from '../components/Certifications';
import StarsCanvas from '../components/StarsCanvas';

function CertificationsPage() {
  return (
    <div className="relative min-h-screen pt-20 bg-[#050816]">
      <StarsCanvas />
      <div className="relative z-10">
        <Certifications />
      </div>
    </div>
  );
}

export default CertificationsPage;
