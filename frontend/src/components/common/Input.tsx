interface InputProps {
  label: string;
  type?: string;
  placeholder?: string;
}

function Input({
  label,
  type = "text",
  placeholder = "",
}: InputProps) {
  return (
    <div
      style={{
        marginBottom: "20px",
      }}
    >
      <label
        style={{
          display: "block",
          color: "#CBD5E1",
          marginBottom: "8px",
          fontSize: "14px",
        }}
      >
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #334155",
          background: "#0F172A",
          color: "white",
          fontSize: "15px",
          outline: "none",
        }}
      />
    </div>
  );
}

export default Input;