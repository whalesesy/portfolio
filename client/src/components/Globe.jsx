import { useRef, useEffect } from 'react';

function Globe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = 400);
    let height = (canvas.height = 400);

    const dots = [];
    const dotCount = 250;
    const radius = 140;

    // Generate points on a sphere using Fibonacci lattice
    for (let i = 0; i < dotCount; i++) {
      const phi = Math.acos(1 - (2 * i) / dotCount);
      const theta = Math.sqrt(dotCount * Math.PI) * phi;

      dots.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        baseColor: i % 15 === 0 ? 'rgba(168, 85, 247, 0.8)' : 'rgba(34, 211, 238, 0.8)' // Purple beacons & Cyan dots
      });
    }

    let angleX = 0.003;
    let angleY = 0.005;

    const rotateX = (point, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y = point.y * cos - point.z * sin;
      const z = point.y * sin + point.z * cos;
      return { ...point, y, z };
    };

    const rotateY = (point, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x = point.x * cos - point.z * sin;
      const z = point.x * sin + point.z * cos;
      return { ...point, x, z };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw cyber radar rings
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(width / 2, height / 2, radius + 20, 0, Math.PI * 2);
      ctx.stroke();

      const projected = dots.map((dot, idx) => {
        // Rotate points
        let rotated = rotateX(dot, angleX * idx * 0.01);
        rotated = rotateY(rotated, angleY);

        // Perspective projection
        const distance = 400;
        const scale = distance / (distance - rotated.z);
        const projX = rotated.x * scale + width / 2;
        const projY = rotated.y * scale + height / 2;

        return {
          x: projX,
          y: projY,
          z: rotated.z,
          color: dot.baseColor,
          size: Math.max(1, (rotated.z + radius) / (2 * radius) * 3 + 1)
        };
      });

      // Sort by depth (back to front) to get correct overlapping
      projected.sort((a, b) => a.z - b.z);

      projected.forEach((p) => {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Add cyber glow to the larger dots
        if (p.size > 3) {
          ctx.fillStyle = 'rgba(34, 211, 238, 0.2)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size + 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw attack vector simulation arcs
      if (Math.random() < 0.05 && projected.length > 5) {
        const start = projected[Math.floor(Math.random() * projected.length)];
        const end = projected[Math.floor(Math.random() * projected.length)];
        if (start.z > 0 && end.z > 0) {
          ctx.beginPath();
          ctx.moveTo(start.x, start.y);
          ctx.quadraticCurveTo(
            (start.x + end.x) / 2,
            (start.y + end.y) / 2 - 50,
            end.x,
            end.y
          );
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)'; // Red attack vectors
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      angleY += 0.005; // Continuously rotate
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative border border-cyan-500/20 bg-black/40 rounded-full p-2 backdrop-blur-md shadow-[0_0_30px_rgba(6,182,212,0.1)]">
        <canvas ref={canvasRef} className="w-[300px] h-[300px] md:w-[400px] md:h-[400px]" />
        <div className="absolute top-4 left-4 text-[10px] font-mono text-cyan-400">SYS_GLOBE: ACTIVE</div>
        <div className="absolute bottom-4 right-4 text-[10px] font-mono text-purple-400">LATENCY: 42MS</div>
      </div>
    </div>
  );
}

export default Globe;
