import { zodResolver } from "@hookform/resolvers/zod";
import { Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import bookmarkJson from "../../../../bookmark.json";
import { useSignupUserMutation } from "../../api/auth-api";
import { AppSnackbar } from "../../components";
import { signupSchema, type SignupData } from "../../../../shared";
import "./SignUp.scss";

const SignUp = () => {
  const navigate = useNavigate();
  const [toastOpen, setToastOpen] = useState(false);
  const [signupUser] = useSignupUserMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupData) => {
    try {
      await signupUser({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
      });

      setToastOpen(true);
      navigate("/login");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : bookmarkJson.signup_failed;

      console.error("Signup failed:", error);
      alert(message);
    }
  };

  return (
    <form
      className="signup-container"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <Typography variant="h2">{bookmarkJson.auth_signup_title}</Typography>

      <TextField
        label={bookmarkJson.signup_first_name_label}
        variant="outlined"
        fullWidth
        margin="normal"
        {...register("firstName")}
        error={!!errors.firstName}
        helperText={errors.firstName?.message}
      />

      <TextField
        label={bookmarkJson.signup_last_name_label}
        variant="outlined"
        fullWidth
        margin="normal"
        {...register("lastName")}
        error={!!errors.lastName}
        helperText={errors.lastName?.message}
      />

      <TextField
        label={bookmarkJson.auth_email_label}
        variant="outlined"
        fullWidth
        margin="normal"
        {...register("email")}
        error={!!errors.email}
        helperText={errors.email?.message}
      />

      <TextField
        label={bookmarkJson.auth_password_label}
        variant="outlined"
        fullWidth
        margin="normal"
        type="password"
        {...register("password")}
        error={!!errors.password}
        helperText={errors.password?.message}
      />

      <Button type="submit" variant="contained" color="primary">
        {bookmarkJson.auth_signup_button}
      </Button>

      <Typography variant="body1">
        {bookmarkJson.login_account_prompt}{" "}
        <a href="/login">{bookmarkJson.auth_login_button}</a>
      </Typography>

      <AppSnackbar
        open={toastOpen}
        onClose={() => setToastOpen(false)}
        message={bookmarkJson.signup_success_message}
        severity="success"
      />
    </form>
  );
};

export default SignUp;
