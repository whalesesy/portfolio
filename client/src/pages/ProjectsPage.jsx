import Projects from '../components/Projects';
import StarsCanvas from '../components/StarsCanvas';

function ProjectsPage() {
  return (
    <div className="relative min-h-screen pt-20 bg-[#050816]">
      <StarsCanvas />
      <div className="relative z-10">
        <Projects />
      </div>
    </div>
  );
}

export default ProjectsPage;
