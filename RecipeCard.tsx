"use client"

import { Flame, Wheat, ChefHat, Tag } from "lucide-react"

type RecipeCardProps = {
  title: string
  ingredients: string[]
  steps: string[]
  nutrition: { calories: number; protein: string }
  tags: string[]
}

const TAG_STYLES: Record<string, { bg: string; color: string; border: string }> = {
  Vegetarian: { bg: "#f0fdf4", color: "#15803d", border: "#bbf7d0" },
  Vegan:      { bg: "#ecfdf5", color: "#065f46", border: "#6ee7b7" },
  Spicy:      { bg: "#fff1f2", color: "#E63946", border: "#fecdd3" },
  "Non-Veg":  { bg: "#fff7ed", color: "#c2410c", border: "#fed7aa" },
  Quick:      { bg: "#eff6ff", color: "#1d4ed8", border: "#bfdbfe" },
}

const getTagStyle = (tag: string) =>
  TAG_STYLES[tag] ?? { bg: "#FFF8E1", color: "#1F2937", border: "#fde68a" }

const RecipeCard = ({ title, ingredients, steps, nutrition, tags }: RecipeCardProps) => {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "28px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(230,57,70,0.08)",
        width: "100%",
        maxWidth: "640px",
        margin: "0 auto",
        overflow: "hidden",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = "translateY(-4px) scale(1.01)"
        el.style.boxShadow = "0 28px 72px rgba(0,0,0,0.13), 0 6px 20px rgba(230,57,70,0.12)"
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = "translateY(0) scale(1)"
        el.style.boxShadow = "0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(230,57,70,0.08)"
      }}
    >
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #E63946 0%, #c1121f 100%)",
        padding: "24px 32px",
        display: "flex",
        alignItems: "center",
        gap: "14px",
      }}>
        <div style={{
          background: "rgba(255,255,255,0.2)",
          borderRadius: "14px",
          padding: "10px",
          display: "flex",
          backdropFilter: "blur(8px)",
        }}>
          <ChefHat color="white" size={22} />
        </div>
        <h2 style={{
          color: "white",
          fontSize: "22px",
          fontWeight: 800,
          letterSpacing: "-0.3px",
          margin: 0,
          textShadow: "0 1px 4px rgba(0,0,0,0.15)",
        }}>
          {title}
        </h2>
      </div>

      <div style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: "24px" }}>

        {/* Tags */}
        {tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <Tag size={14} color="#d1d5db" />
            {tags.map((tag, i) => {
              const s = getTagStyle(tag)
              return (
                <span key={i} style={{
                  background: s.bg,
                  color: s.color,
                  border: `1.5px solid ${s.border}`,
                  padding: "4px 12px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.3px",
                }}>
                  {tag}
                </span>
              )
            })}
          </div>
        )}

        {/* Nutrition */}
        <div style={{
          background: "linear-gradient(135deg, #FFF8E1 0%, #fff3cd 100%)",
          borderRadius: "20px",
          padding: "18px 24px",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          border: "1px solid #fde68a",
        }}>
          {[
            { icon: <Flame color="#E63946" size={20} />, label: "Calories", value: `${nutrition.calories} kcal` },
            { icon: <Wheat color="#E63946" size={20} />, label: "Protein", value: nutrition.protein },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{
                background: "rgba(230,57,70,0.10)",
                borderRadius: "12px",
                padding: "10px",
                display: "flex",
              }}>
                {item.icon}
              </div>
              <div>
                <p style={{ margin: 0, fontSize: "11px", color: "#9ca3af", fontWeight: 500 }}>{item.label}</p>
                <p style={{ margin: 0, fontSize: "16px", fontWeight: 800, color: "#1F2937" }}>{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Ingredients */}
        <div>
          <p style={{ margin: "0 0 12px 0", fontSize: "11px", fontWeight: 700, letterSpacing: "1.5px", color: "#9ca3af", textTransform: "uppercase" }}>
            Ingredients
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {ingredients.map((item, i) => (
              <span key={i} style={{
                background: "#FFF8E1",
                border: "1.5px solid #fde68a",
                color: "#1F2937",
                padding: "6px 14px",
                borderRadius: "12px",
                fontSize: "13px",
                fontWeight: 600,
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div>
          <p style={{ margin: "0 0 14px 0", fontSize: "11px", fontWeight: 700, letterSpacing: "1.5px", color: "#9ca3af", textTransform: "uppercase" }}>
            How to Make It
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {steps.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span style={{
                  minWidth: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #E63946, #c1121f)",
                  color: "white",
                  fontSize: "12px",
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 8px rgba(230,57,70,0.35)",
                  marginTop: "1px",
                  flexShrink: 0,
                }}>
                  {i + 1}
                </span>
                <p style={{ margin: 0, fontSize: "14px", color: "#1F2937", lineHeight: "1.6" }}>{step}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default RecipeCard