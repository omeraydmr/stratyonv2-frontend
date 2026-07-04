"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { login } from "@/services/auth";

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type FormData = z.infer<typeof schema>;

export default function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    try {
      const user = await login({ email: data.email, password: data.password });
      if (typeof window !== "undefined") {
        localStorage.setItem("auth_token", user.token);
        localStorage.setItem("auth_user", JSON.stringify(user));
      }
      router.push("/dashboard");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Email</legend>
        <input
          {...register("email")}
          type="email"
          placeholder="you@company.com"
          className="input input-bordered w-full"
        />
        {errors.email && (
          <p className="text-error text-sm mt-1">{errors.email.message}</p>
        )}
      </fieldset>

      <fieldset className="fieldset">
        <legend className="fieldset-legend">Password</legend>
        <input
          {...register("password")}
          type="password"
          placeholder="••••••••"
          className="input input-bordered w-full"
        />
        {errors.password && (
          <p className="text-error text-sm mt-1">{errors.password.message}</p>
        )}
      </fieldset>

      {serverError && (
        <div className="alert alert-error text-sm">{serverError}</div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full"
      >
        {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : "Sign In"}
      </button>

      <p className="text-center text-sm text-base-content/60">
        Don&apos;t have an account?{" "}
        <a href="/register" className="link link-primary">
          Create one
        </a>
      </p>
    </form>
  );
}
