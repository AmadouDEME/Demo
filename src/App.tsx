function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', position: 'relative', overflow: 'hidden' }}>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glow {
          0%, 100% { textShadow: 0 0 20px rgba(255,255,255,0.5); }
          50% { textShadow: 0 0 40px rgba(255,255,255,0.8), 0 0 60px rgba(255,255,255,0.6); }
        }
        @keyframes gradient {
          0% { backgroundPosition: 0% 50%; }
          50% { backgroundPosition: 100% 50%; }
          100% { backgroundPosition: 0% 50%; }
        }
        .animated-title {
          animation: float 3s ease-in-out infinite, glow 2s ease-in-out infinite;
        }
        .animated-subtitle {
          animation: slideIn 1s ease-out, pulse 2s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        .animated-container {
          animation: slideIn 1s ease-out;
        }
        .gradient-bg {
          background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
          background-size: 400% 400%;
          animation: gradient 15s ease infinite;
        }
      `}</style>

      {/* Floating particles */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', overflow: 'hidden' }}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() * 10 + 5 + 'px',
              height: Math.random() * 10 + 5 + 'px',
              background: 'rgba(255, 255, 255, 0.3)',
              borderRadius: '50%',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 2 + 's',
            }}
          />
        ))}
      </div>

      <div className="animated-container" style={{ textAlign: 'center', zIndex: 1, padding: '2rem' }}>
        <h1
          className="animated-title"
          style={{
            fontSize: 'clamp(2rem, 6vw, 5rem)',
            fontWeight: '800',
            color: 'white',
            marginBottom: '1rem',
            transition: 'all 0.3s ease',
            cursor: 'default',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.textShadow = '0 0 60px rgba(255,255,255,1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Notre projet en cours
        </h1>

        <p
          className="animated-subtitle"
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.5rem)',
            color: 'rgba(255, 255, 255, 0.9)',
            fontWeight: '300',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          En développement
        </p>

        {/* Progress bar */}
        <div style={{ maxWidth: '400px', margin: '2rem auto', opacity: 0, animation: 'slideIn 1s ease-out 1s forwards' }}>
          <div style={{ height: '4px', background: 'rgba(255,255,255,0.3)', borderRadius: '2px', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: '0%',
                background: 'linear-gradient(90deg, #fff, #f0f0f0)',
                borderRadius: '2px',
                transition: 'width 2s ease-out',
              }}
              onLoad={(e) => {
                setTimeout(() => {
                  e.currentTarget.style.width = '75%';
                }, 100);
              }}
            />
          </div>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Progression
          </p>
        </div>

        {/* Decorative elements */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
          <div
            style={{
              width: '12px',
              height: '12px',
              background: 'white',
              borderRadius: '50%',
              animation: 'pulse 1.5s ease-in-out infinite',
            }}
          />
          <div
            style={{
              width: '12px',
              height: '12px',
              background: 'white',
              borderRadius: '50%',
              animation: 'pulse 1.5s ease-in-out infinite 0.3s',
            }}
          />
          <div
            style={{
              width: '12px',
              height: '12px',
              background: 'white',
              borderRadius: '50%',
              animation: 'pulse 1.5s ease-in-out infinite 0.6s',
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default App
