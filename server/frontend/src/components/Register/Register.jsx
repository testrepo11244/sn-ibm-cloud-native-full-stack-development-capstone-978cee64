import React, { useRef, useState } from "react";

function getCookie(name) {
  const cookie = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : "";
}

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const pending = useRef(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending.current) return;
    setError("");

    const payload = {
      username: form.username.trim(),
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      email: form.email.trim(),
      password: form.password,
    };

    if (Object.values(payload).some((value) => !value.trim())) {
      setError("Please complete all five fields.");
      return;
    }

    const csrfToken = getCookie("csrftoken");
    if (!csrfToken) {
      setError("Your security token is missing. Reload this page and try again.");
      return;
    }

    pending.current = true;
    setSubmitting(true);

    try {
      const response = await fetch("/djangoapp/register", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-CSRFToken": csrfToken,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || data?.status !== "Authenticated") {
        const message = data?.error || data?.message;
        throw new Error(
          typeof message === "string"
            ? message
            : "Registration failed. Check your details and try again."
        );
      }

      // The authenticated identity is maintained by Django's session cookie.
      // Reload the landing page so its navigation reads the new session.
      window.location.assign("/");
    } catch (failure) {
      setError(
        failure instanceof TypeError
          ? "Unable to reach the server. Check your connection and try again."
          : failure.message || "Unable to register. Please try again."
      );
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  return (
    <main className="register-page">
      <nav aria-label="Main navigation">
        <a href="/">AutoVista</a>{" "}
        <a href="/static/About.html">About Us</a>{" "}
        <a href="/static/Contact.html">Contact Us</a>{" "}
        <a href="/login">Login</a>{" "}
        <a href="/register" aria-current="page">Sign-up</a>
      </nav>

      <section className="register-card" aria-labelledby="register-title">
        <h1 id="register-title">Sign-up</h1>
        <p>Create your AutoVista account to review car dealerships.</p>
        <p>All fields are required.</p>

        {error && <p className="register-error" role="alert">{error}</p>}

        <form onSubmit={handleSubmit} aria-busy={submitting}>
          <fieldset disabled={submitting}>
            <legend>Account details</legend>

            <div className="form-field">
              <label htmlFor="register-username">Username</label>
              <input
                id="register-username"
                name="username"
                type="text"
                autoComplete="username"
                maxLength={150}
                value={form.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="register-first-name">First Name</label>
              <input
                id="register-first-name"
                name="first_name"
                type="text"
                autoComplete="given-name"
                maxLength={150}
                value={form.first_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="register-last-name">Last Name</label>
              <input
                id="register-last-name"
                name="last_name"
                type="text"
                autoComplete="family-name"
                maxLength={150}
                value={form.last_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="register-email">Email</label>
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                aria-describedby="password-help"
                value={form.password}
                onChange={handleChange}
                required
              />
              <p id="password-help">
                Use at least 8 characters. Avoid common passwords, entirely
                numeric passwords, and passwords similar to your personal details.
              </p>
            </div>

            <button type="submit" disabled={submitting}>
              {submitting ? "Registering…" : "Register"}
            </button>
          </fieldset>
        </form>

        <p>Already have an account? <a href="/login">Log in</a>.</p>
      </section>
    </main>
  );
}