export const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, hsl(220, 26%, 6%) 0%, hsl(262, 50%, 8%) 50%, hsl(220, 26%, 8%) 100%)',
        }}
      />
      
      {/* Animated orbs */}
      <div 
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-float opacity-30 blur-3xl"
        style={{
          background: 'radial-gradient(circle, hsl(262, 83%, 58%) 0%, transparent 70%)',
        }}
      />
      <div 
        className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full animate-float opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, hsl(198, 93%, 60%) 0%, transparent 70%)',
          animationDelay: '-3s',
        }}
      />
      <div 
        className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full animate-float opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, hsl(142, 76%, 36%) 0%, transparent 70%)',
          animationDelay: '-1.5s',
        }}
      />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(0, 0%, 100%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(0, 0%, 100%) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      
      {/* Radial glow at center */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20"
        style={{
          background: 'radial-gradient(circle, hsl(262, 83%, 58% / 0.3) 0%, transparent 50%)',
        }}
      />
    </div>
  );
};
