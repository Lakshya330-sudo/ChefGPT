// LoadingSkeleton.tsx — mirrors RecipeCard layout exactly

const Shimmer = ({ w, h, radius = "12px", style = {} }: {
  w: string | number
  h: string | number
  radius?: string
  style?: React.CSSProperties
}) => (
  <div style={{
    width: w,
    height: h,
    borderRadius: radius,
    background: "linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)",
    backgroundSize: "200% 100%",
    animation: "shimmer 1.4s ease-in-out infinite",
    flexShrink: 0,
    ...style,
  }} />
)

const LoadingSkeleton = () => {
  return (
    <>
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div style={{
        background: "white",
        borderRadius: "28px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.10)",
        maxWidth: "640px",
        margin: "0 auto",
        width: "100%",
        overflow: "hidden",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}>

        {/* Header band */}
        <div style={{
          background: "rgba(230,57,70,0.12)",
          padding: "24px 32px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
        }}>
          <Shimmer w={44} h={44} radius="14px" style={{ background: "rgba(230,57,70,0.15)" }} />
          <Shimmer w={200} h={26} radius="8px" style={{ background: "rgba(230,57,70,0.15)" }} />
        </div>

        <div style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: "24px" }}>

          {/* Tags */}
          <div style={{ display: "flex", gap: "8px" }}>
            {[88, 64, 96].map((w, i) => <Shimmer key={i} w={w} h={24} radius="999px" />)}
          </div>

          {/* Nutrition */}
          <div style={{
            background: "#FFF8E1",
            borderRadius: "20px",
            padding: "18px 24px",
            display: "flex",
            justifyContent: "space-around",
            border: "1px solid #fde68a",
          }}>
            {[0, 1].map(i => (
              <div key={i} style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <Shimmer w={42} h={42} radius="12px" />
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <Shimmer w={56} h={12} radius="6px" />
                  <Shimmer w={80} h={18} radius="6px" />
                </div>
              </div>
            ))}
          </div>

          {/* Ingredients */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Shimmer w={96} h={12} radius="6px" />
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {[72, 56, 88, 64, 80, 48].map((w, i) => <Shimmer key={i} w={w} h={32} radius="12px" />)}
            </div>
          </div>

          {/* Steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Shimmer w={128} h={12} radius="6px" />
            {[1, 0.85, 0.95, 0.75].map((pct, i) => (
              <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <Shimmer w={28} h={28} radius="50%" />
                <Shimmer w={`${pct * 100}%`} h={16} radius="8px" />
              </div>
            ))}
          </div>

          {/* Bottom spinner hint */}
          <div style={{
            background: "#FFF8E1",
            borderRadius: "16px",
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            border: "1px solid #fde68a",
          }}>
            <div style={{
              width: "16px",
              height: "16px",
              border: "2.5px solid rgba(230,57,70,0.25)",
              borderTop: "2.5px solid #E63946",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
            }} />
            <p style={{ margin: 0, fontSize: "13px", color: "#9ca3af", fontWeight: 600 }}>
              Gemini is cooking your recipe...
            </p>
          </div>

        </div>
      </div>
    </>
  )
}

export default LoadingSkeleton