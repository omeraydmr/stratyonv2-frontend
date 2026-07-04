"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { register as registerUser } from "@/services/auth";

const schema = z
  .object({
    companyName: z.string().min(2, "Company name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

export default function RegisterForm() {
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
      const user = await registerUser({
        email: data.email,
        password: data.password,
        companyName: data.companyName,
      });
      if (typeof window !== "undefined") {
        localStorage.setItem("auth_token", user.token);
        localStorage.setItem("auth_user", JSON.stringify(user));
      }
      router.push("/survey");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Company Name</legend>
        <input
          {...register("companyName")}
          type="text"
          placeholder="Acme Technologies"
          className="input input-bordered w-full"
        />
        {errors.companyName && (
          <p className="text-error text-sm mt-1">{errors.companyName.message}</p>
        )}
      </fieldset>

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

      <fieldset className="fieldset">
        <legend className="fieldset-legend">Confirm Password</legend>
        <input
          {...register("confirmPassword")}
          type="password"
          placeholder="••••••••"
          className="input input-bordered w-full"
        />
        {errors.confirmPassword && (
          <p className="text-error text-sm mt-1">{errors.confirmPassword.message}</p>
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
        {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : "Create Account"}
      </button>

      <p className="text-center text-sm text-base-content/60">
        Already have an account?{" "}
        <a href="/login" className="link link-primary">
          Sign in
        </a>
      </p>
    </form>
  );
}
