export function BrandIcon({ size }: { size: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "24%",
        backgroundColor: "#172b24",
        color: "#f7f7f2",
        fontFamily: "Arial, sans-serif",
        fontWeight: 800,
        letterSpacing: -size * 0.1,
      }}
    >
      <span style={{ fontSize: size * 0.62 }}>l</span>
      <span
        style={{
          fontSize: size * 0.72,
          color: "#b6f09c",
          marginLeft: -size * 0.09,
          marginTop: size * 0.22,
        }}
      >
        .
      </span>
    </div>
  );
}

export function SocialCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        padding: 76,
        background: "linear-gradient(135deg, #172b24 0%, #203a30 100%)",
        color: "#f7f7f2",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 490,
          height: 490,
          borderRadius: 245,
          border: "1px solid rgba(182,240,156,.2)",
          right: -80,
          top: 60,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 350,
          height: 350,
          borderRadius: 175,
          border: "1px dashed rgba(182,240,156,.18)",
          right: -10,
          top: 130,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          <span>
            l<span style={{ color: "#b6f09c" }}>.</span>
          </span>
          <span style={{ fontSize: 16, color: "#c0cbbf", letterSpacing: 2 }}>
            ENGINEERING PRACTICALS, ON CALL
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 66,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.05,
            }}
          >
            <span>Engineering labs,</span>
            <span>made clear.</span>
          </div>
          <div style={{ width: 82, height: 5, borderRadius: 3, background: "#b6f09c" }} />
          <div style={{ fontSize: 25, color: "#c0c9c2" }}>
            Worked programs, clear explanations, and viva preparation.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#aab6aa",
            fontSize: 16,
            letterSpacing: 1,
          }}
        >
          <span>LABLO.VERCEL.APP</span>
          <span>CODE · PRACTICE · VIVA</span>
        </div>
      </div>
    </div>
  );
}
