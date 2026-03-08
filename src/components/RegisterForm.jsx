import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { RegisterSchema } from "../Validations/RegisterSchema";
import "./RegisterForm.css";
export default function RegisterForm() {
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(RegisterSchema),
    mode: "onTouched",
  });

  function onSubmit(data) {
    console.log("Registration Data:", data);
    setSuccess(" Registration Successful! Welcome aboard.");
    reset();
    setTimeout(() => setSuccess(""), 5000);
  }

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="title">Create Account</h2>
        <p className="subtitle">Join us today! It takes less than a minute.</p>

        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              placeholder="e.g. John Doe"
              {...register("fullName")}
              className={errors.fullName ? "input-error" : ""}
            />
            {errors.fullName && (
              <span className="error-text">{errors.fullName.message}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && (
              <span className="error-text">{errors.email.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Min 8 chars + 1 number"
              {...register("password")}
              className={errors.password ? "input-error" : ""}
            />
            {errors.password && (
              <span className="error-text">{errors.password.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Re-enter password"
              {...register("confirmPassword")}
              className={errors.confirmPassword ? "input-error" : ""}
            />
            {errors.confirmPassword && (
              <span className="error-text">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                {...register("term")}
                className={errors.term ? "input-error" : ""}
              />
              <span>I agree to the Terms & Conditions</span>
            </label>
            {errors.term && (
              <span className="error-text">{errors.term.message}</span>
            )}
          </div>
          <button type="submit" disabled={!isValid || isSubmitting}>
            {isSubmitting ? "Creating Account..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
}
