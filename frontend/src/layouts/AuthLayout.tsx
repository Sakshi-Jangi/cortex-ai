interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0F172A",
      }}
    >
      <div
        style={{
          width: "420px",
          background: "#1E293B",
          padding: "40px",
          borderRadius: "16px",
          color: "white",
        }}
      >
        <h1>{title}</h1>

        <p
          style={{
            color: "#94A3B8",
            marginBottom: "30px",
          }}
        >
          {subtitle}
        </p>

        {children}
      </div>
    </div>
  );
}

export default AuthLayout;