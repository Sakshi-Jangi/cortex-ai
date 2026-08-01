import AuthLayout from "../layouts/AuthLayout";
import Button from "../components/common/Button";
import Input from "../components/common/Input";

function LoginPage() {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to CortexAI"
    >
      <Input
        label="Email"
        placeholder="Enter your email"
      />

      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
      />

      <Button text="Login" />
    </AuthLayout>
  );
}

export default LoginPage;