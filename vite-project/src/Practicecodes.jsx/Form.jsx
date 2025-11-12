import React, { useRef } from "react";

function LoginForm() {
  // Step 1: Create references for input fields
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);
 
  // Step 2: Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault(); // prevent page reload

    // Access the input values
    const formData = {
      email: emailInputRef.current.value,
      password: passwordInputRef.current.value,
    };

    console.log("Form Data Submitted:", formData);

    // Clear inputs
    emailInputRef.current.value = "";
    passwordInputRef.current.value = "";

    // Focus back to email input
    emailInputRef.current.focus();
  };

  return (
    <div className="form-container">
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            ref={emailInputRef}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            ref={passwordInputRef}
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginForm;
