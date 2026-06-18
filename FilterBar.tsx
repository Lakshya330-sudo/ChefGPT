"use client"

import { useState } from "react"
import { Leaf, Zap, Flame, Microwave, Soup, Wind } from "lucide-react"

type FilterState = {
  vegetarian: boolean
  vegan: boolean
  spicy: boolean
  appliance: "none" | "kettle" | "microwave" | "gas"
}

type FilterBarProps = {
  onChange: (filters: FilterState) => void
}

const APPLIANCES = [
  { value: "none",      label: "Any",        Icon: null },
  { value: "kettle",    label: "Kettle",      Icon: Wind },
  { value: "microwave", label: "Microwave",   Icon: Microwave },
  { value: "gas",       label: "Gas Stove",   Icon: Soup },
] as const

const FilterBar = ({ onChange }: FilterBarProps) => {
  const [filters, setFilters] = useState<FilterState>({
    vegetarian: false,
    vegan: false,
    spicy: false,
    appliance: "none",
  })

  const update = (patch: Partial<FilterState>) => {
    const next = { ...filters, ...patch }
    if (patch.vegan === true) next.vegetarian = true
    if (patch.vegetarian === false) next.vegan = false
    setFilters(next)
    onChange(next)
  }

  const activeToggleStyle = (color: string, border: string, bg: string) => ({
    background: bg,
    color: color,
    border: `2px solid ${border}`,
    padding: "8px 16px",
    borderRadius: "14px",
    fontSize: "13px",
    fontWeight: 700,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    transition: "all 0.15s ease",
    transform: "scale(1.05)",
    boxShadow: `0 4px 12px ${border}66`,
  })

  const inactiveToggleStyle = {
    background: "white",
    color: "#374151",
    border: "2px solid #fde68a",
    padding: "8px 16px",
    borderRadius: "14px",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    transition: "all 0.15s ease",
    transform: "scale(1)",
    boxShadow: "none",
  }

  const activeFilters = [
    filters.vegan && "Vegan",
    !filters.vegan && filters.vegetarian && "Vegetarian",
    filters.spicy && "Spicy 🌶️",
    filters.appliance !== "none" && APPLIANCES.find(a => a.value === filters.appliance)?.label,
  ].filter(Boolean) as string[]

  return (
    <div style={{
      background: "white",
      borderRadius: "28px",
      boxShadow: "0 20px 60px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
      padding: "24px 28px",
      maxWidth: "640px",
      margin: "0 auto",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      boxSizing: "border-box",
    }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Zap size={15} color="#E63946" />
        <p style={{ margin: 0, fontSize: "11px", fontWeight: 700, letterSpacing: "1.5px", color: "#6b7280", textTransform: "uppercase" }}>
          Preferences
        </p>
      </div>

      {/* Diet toggles */}
      <div>
        <p style={{ margin: "0 0 10px 0", fontSize: "12px", color: "#6b7280", fontWeight: 700 }}>Diet</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <button
            onClick={() => update({ vegetarian: !filters.vegetarian })}
            style={filters.vegetarian ? activeToggleStyle("#15803d", "#bbf7d0", "#f0fdf4") : inactiveToggleStyle}
          >
            <Leaf size={14} /> Vegetarian
          </button>
          <button
            onClick={() => update({ vegan: !filters.vegan })}
            style={filters.vegan ? activeToggleStyle("#065f46", "#6ee7b7", "#ecfdf5") : inactiveToggleStyle}
          >
            <Leaf size={14} /> Vegan
          </button>
          <button
            onClick={() => update({ spicy: !filters.spicy })}
            style={filters.spicy ? activeToggleStyle("#E63946", "#fecdd3", "#fff1f2") : inactiveToggleStyle}
          >
            <Flame size={14} /> Spicy 🌶️
          </button>
        </div>
      </div>

      {/* Divider */}
      <div style={{ borderTop: "1px solid #fef3c7" }} />

      {/* Appliance */}
      <div>
        <p style={{ margin: "0 0 10px 0", fontSize: "12px", color: "#9ca3af", fontWeight: 600 }}>Appliance I have</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {APPLIANCES.map(({ value, label, Icon }) => {
            const isActive = filters.appliance === value
            return (
              <button
                key={value}
                onClick={() => update({ appliance: value as FilterState["appliance"] })}
                style={isActive
                  ? {
                      background: "linear-gradient(135deg, #E63946, #c1121f)",
                      color: "white",
                      border: "2px solid transparent",
                      padding: "8px 16px",
                      borderRadius: "14px",
                      fontSize: "13px",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      transform: "scale(1.05)",
                      boxShadow: "0 4px 14px rgba(230,57,70,0.35)",
                      transition: "all 0.15s ease",
                    }
                  : inactiveToggleStyle
                }
              >
                {Icon && <Icon size={14} />} {label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Active summary */}
      {activeFilters.length > 0 && (
        <div style={{
          background: "linear-gradient(135deg, #FFF8E1, #fff3cd)",
          borderRadius: "16px",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          border: "1px solid #fde68a",
        }}>
          <p style={{ margin: 0, fontSize: "13px", color: "#92400e", fontWeight: 600 }}>
            {activeFilters.join(" · ")}
          </p>
          <button
            onClick={() => {
              const reset: FilterState = { vegetarian: false, vegan: false, spicy: false, appliance: "none" }
              setFilters(reset)
              onChange(reset)
            }}
            style={{
              background: "none",
              border: "none",
              color: "#E63946",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
              textDecoration: "underline",
              textUnderlineOffset: "2px",
              padding: 0,
            }}
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  )
}

export default FilterBar