"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useEffect } from "react";
import { Spinner } from "@/components/ui/spinner";

type FormData = {
  email: string;
  password: string;
};

const schema = yup.object({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required")
    .test("check-email", "Email is incorrect", function (value) {
      return value === "demo@taskflow.com";
    }),

  password: yup
    .string()
    .min(6, "Minimum 6 characters")
    .required("Password is required")
    .test("check-password", "Password is incorrect", function (value) {
      return value === "123456";
    }),
});

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  useEffect(() => {
    if (!hasHydrated) return;

    if (isAuthenticated) {
      router.replace("/");
    }
  }, [hasHydrated, isAuthenticated, router]);

  if (!hasHydrated)
    return (
      <div className="flex-1 flex items-center justify-center">
        <Spinner />
      </div>
    );

  const onSubmit = (data: FormData) => {
    login(data);

    router.replace("/");
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <form onSubmit={handleSubmit(onSubmit)} className="w-[300px] space-y-4">
        <h1 className="text-3xl font-bold">
          Task<span className="text-orange-400">Flow</span>{" "}
        </h1>

        {/* EMAIL */}
        <div>
          <Input placeholder="Email" {...register("email")} />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* PASSWORD */}
        <div>
          <Input
            placeholder="Password"
            type="password"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* LOGIN */}
        <Button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="w-full disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>

        {/* DEMO */}
        <Button
          type="button"
          onClick={() => {
            setValue("email", "demo@taskflow.com", { shouldValidate: true });
            setValue("password", "123456", { shouldValidate: true });
          }}
          className="w-full cursor-pointer"
          variant="outline"
        >
          Use Demo Account
        </Button>
      </form>
    </div>
  );
}
