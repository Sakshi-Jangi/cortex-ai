import React from "react";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

function Button({
  text,
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        padding: "12px",
        borderRadius: "10px",
        border: "none",
        background: "#3B82F6",
        color: "white",
        fontWeight: 600,
        fontSize: "16px",
        cursor: "pointer",
      }}
    >
      {text}
    </button>
  );
}

export default Button;