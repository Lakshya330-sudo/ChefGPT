"use client"

import { useState, useRef, useCallback } from "react"
import { Camera, X, ImageIcon, Sparkles } from "lucide-react"

type UploadZoneProps = {
  onImageSelected: (base64: string, file: File) => void
  isLoading?: boolean
}

const UploadZone = ({ onImageSelected, isLoading = false }: UploadZoneProps) => {
  const [preview, setPreview] = useState<string | null>(null)
  const [fileName, setFileName] = useState("")
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) return
    setFileName(file.name)
    const reader = new FileReader()
    reader.onloadend = () => {
      const result = reader.result as string
      setPreview(result)
      onImageSelected(result.split(",")[1], file)
    }
    reader.readAsDataURL(file)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) processFile(file)
  }, [])

  const clearImage = () => {
    setPreview(null)
    setFileName("")
    if (inputRef.current) inputRef.current.value = ""
  }

  if (!preview) {
    return (
      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        style={{
          border: `2px dashed ${dragging ? "#E63946" : "#fbbf24"}`,
          borderRadius: "24px",
          background: dragging ? "#fff1f2" : "#FFF8E1",
          padding: "56px 32px",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          transition: "all 0.2s ease",
          transform: dragging ? "scale(1.02)" : "scale(1)",
          userSelect: "none",
          maxWidth: "640px",
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box",
          fontFamily: "'Segoe UI', system-ui, sans-serif",
        }}
      >
        {/* Icon */}
        <div style={{ position: "relative" }}>
          <div style={{
            background: "rgba(230,57,70,0.10)",
            borderRadius: "20px",
            padding: "18px",
            display: "flex",
          }}>
            <Camera color="#E63946" size={36} />
          </div>
          <span style={{
            position: "absolute",
            top: "-4px",
            right: "-4px",
            background: "#E63946",
            color: "white",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            fontSize: "14px",
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(230,57,70,0.4)",
          }}>+</span>
        </div>

        {/* Text */}
        <div style={{ textAlign: "center" }}>
          <p style={{ margin: "0 0 6px 0", fontSize: "20px", fontWeight: 800, color: "#1F2937" }}>
            {dragging ? "Drop it! 🔥" : "Snap your fridge"}
          </p>
          <p style={{ margin: 0, fontSize: "14px", color: "#9ca3af" }}>
            Drag & drop or{" "}
            <span style={{ color: "#E63946", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }}>
              tap to browse
            </span>
          </p>
          <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "#d1d5db" }}>PNG, JPG, WEBP</p>
        </div>

        {/* Hint pill */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          background: "white",
          border: "1.5px solid #fde68a",
          padding: "8px 16px",
          borderRadius: "999px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}>
          <Sparkles size={13} color="#E63946" />
          <span style={{ fontSize: "12px", color: "#6b7280", fontWeight: 500 }}>
            AI detects ingredients automatically
          </span>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          capture="environment"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </div>
    )
  }

  // Preview state
  return (
    <div style={{
      position: "relative",
      borderRadius: "24px",
      overflow: "hidden",
      maxWidth: "640px",
      margin: "0 auto",
      width: "100%",
      boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
    }}>
      <img src={preview} alt="Uploaded" style={{ width: "100%", height: "280px", objectFit: "cover", display: "block" }} />

      {/* Gradient overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)",
      }} />

      {/* Bottom bar */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: "10px", padding: "8px", display: "flex", backdropFilter: "blur(8px)" }}>
            <ImageIcon color="white" size={16} />
          </div>
          <div>
            <p style={{ margin: 0, color: "white", fontSize: "14px", fontWeight: 700 }}>Ready to analyse</p>
            <p style={{ margin: 0, color: "rgba(255,255,255,0.6)", fontSize: "12px", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{fileName}</p>
          </div>
        </div>
        {!isLoading && (
          <button
            onClick={clearImage}
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "none",
              borderRadius: "50%",
              padding: "8px",
              cursor: "pointer",
              display: "flex",
              backdropFilter: "blur(8px)",
              transition: "background 0.2s",
            }}
          >
            <X color="white" size={16} />
          </button>
        )}
      </div>

      {/* Loading overlay */}
      {isLoading && (
        <div style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
          backdropFilter: "blur(4px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
        }}>
          <div style={{
            width: "44px",
            height: "44px",
            border: "4px solid rgba(255,255,255,0.25)",
            borderTop: "4px solid white",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }} />
          <p style={{ color: "white", fontSize: "14px", fontWeight: 600, margin: 0 }}>Cooking up your recipe...</p>
        </div>
      )}
    </div>
  )
}

export default UploadZone