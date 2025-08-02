import React from "react";

const GridBackgroundTop = () => {
  return <div style={gridStyles} className="grid-background-top" />;
};

const gridStyles: React.CSSProperties = {
  position: "absolute",
  height: "100vh",
  insetInline: "0",
  top: 0,
  pointerEvents: "none",
  zIndex: 1,
  backgroundSize: "12px 12px",
  backgroundImage: `
    linear-gradient(to right, hsl(var(--foreground) / 4%) 1px, transparent 1px),
    linear-gradient(hsl(var(--foreground) / 4%) 1px, transparent 1px)
  `,
  maskImage: `
    radial-gradient(ellipse 100% 100% at 50% 0%, #000 30%, transparent 100%)
  `,
};

export default GridBackgroundTop;
