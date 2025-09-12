import { useState } from "react";
import { GalleryVerticalEnd } from "lucide-react";
import { LoginFormValues, SignupFormValues } from "@/schemas";
import { LoginForm } from "@/components/login-form";
import { SignupForm } from "@/components/signup-from";
import { useAuthStore } from "@/store/useAuthStore";

const ProductDetails = {
  name: "Enthanu Sugalle?",
};

export default function LoginPage() {
  const [formType, setFormType] = useState<"login" | "signup">("login");
  const isLogin = formType === "login";

  const handleLogin = async (data: LoginFormValues) => {
    const login = useAuthStore.getState().login;
    await login(data);
  };

  const handleSignup = async (data: SignupFormValues) => {
    const signup = useAuthStore.getState().signup;
    await signup(data);
  };

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Left Panel */}
      <div className="flex flex-col gap-4 p-6 md:p-10">
        {/* Logo + Title */}
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GalleryVerticalEnd className="size-4" />
            </div>
            {ProductDetails.name}
          </a>
        </div>

        {/* Form */}
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            {isLogin ? (
              <LoginForm onSubmit={handleLogin} />
            ) : (
              <SignupForm onSubmit={handleSignup} />
            )}

            {/* Toggle Button */}
            <div className="text-center text-sm mt-4">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => setFormType(isLogin ? "signup" : "login")}
                className="underline underline-offset-4"
              >
                {isLogin ? "Sign up" : "Login"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="relative hidden bg-black lg:block">
        <img
          src="/placeholder.svg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
