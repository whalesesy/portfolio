import Blog from '../components/Blog';
import StarsCanvas from '../components/StarsCanvas';

function BlogPage() {
  return (
    <div className="relative min-h-screen pt-20 bg-[#050816]">
      <StarsCanvas />
      <div className="relative z-10">
        <Blog />
      </div>
    </div>
  );
}

export default BlogPage;
