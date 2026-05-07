"use client"
import { useState } from "react"
import RecipeCard from "@/components/RecipeCard"
import UploadZone from "@/components/UploadZone"
import FilterBar from "@/components/FilterBar"
import LoadingSkeleton from "@/components/LoadingSkeleton"

export default function Home() {
  const [loading, setLoading] = useState(false)

  return (
    <div style={{
      minHeight: "100vh",
      background: "#FFF8E1",
      padding: "0 0 48px 0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "32px",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
    }}>

      {/* Navbar */}
      <div style={{
        width: "100%",
        background: "white",
        boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
        padding: "14px 32px",
        display: "flex",
        alignItems: "center",
        position: "relative",
        boxSizing: "border-box",
      }}>
        {/* Logo — left */}
        <img
          src="/logo7.jpg"
          alt="ChefGPT Logo"
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "50%",
            objectFit: "cover",
            boxShadow: "0 4px 12px rgba(230,57,70,0.25)",
            position: "absolute",
            left: "32px",
          }}
        />

        {/* Title — centre */}
        <h1 style={{
          margin: "0 auto",
          fontSize: "26px",
          fontWeight: 900,
          color: "#E63946",
          letterSpacing: "-0.5px",
        }}>
          ChefGPT
        </h1>
      </div>

      {/* Subtitle */}
      <p style={{
        margin: "-12px 0 0 0",
        fontSize: "15px",
        color: "#9ca3af",
        fontWeight: 500,
        textAlign: "center",
      }}>
        Snap your fridge. Get an Indian recipe instantly.
      </p>

      {/* Components */}
      <div style={{ width: "100%", maxWidth: "700px", padding: "0 24px", display: "flex", flexDirection: "column", gap: "32px", boxSizing: "border-box" }}>

        <UploadZone onImageSelected={(base64, file) => {
          console.log("Image received!", file.name)
        }} />

        <FilterBar onChange={(filters) => {
          console.log("Filters changed:", filters)
        }} />

        {loading ? <LoadingSkeleton /> : (
          <RecipeCard
            title="Masala Maggi"
            ingredients={["Maggi", "Onion", "Tomato", "Masala"]}
            steps={["Boil water", "Add noodles", "Add masala", "Cook 2 mins"]}
            nutrition={{ calories: 320, protein: "8g" }}
            tags={["Vegetarian", "Spicy"]}
          />
        )}

        <button
          onClick={() => setLoading(!loading)}
          style={{
            background: "linear-gradient(135deg, #E63946, #c1121f)",
            color: "white",
            border: "none",
            padding: "14px 32px",
            borderRadius: "16px",
            fontWeight: 700,
            fontSize: "15px",
            cursor: "pointer",
            boxShadow: "0 4px 16px rgba(230,57,70,0.35)",
            alignSelf: "center",
          }}
        >
          Toggle Skeleton
        </button>

      </div>
    </div>
  )
}