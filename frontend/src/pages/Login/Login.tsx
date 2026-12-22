import { zodResolver } from "@hookform/resolvers/zod";
import { Button, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import bookmarkJson from "../../../../bookmark.json";
import "./Login.scss";
import { loginSchema, type LoginData } from "../../../../shared";
import { useLoginUserMutation } from "../../api/auth-api";

const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });
  const [loginUser, { isLoading }] = useLoginUserMutation();

  const onSubmit = async (data: LoginData) => {
    try {
      await loginUser(data);
      navigate("/dashboard");
    } catch (error) {
      setError("root", {
        message:
          error instanceof Error
            ? error.message
            : bookmarkJson.auth_login_error,
      });
    }
  };

  return (
    <main className="login-container">
      <Typography className="login-welcome" variant="h1">
        {bookmarkJson.login_welcome_message}
      </Typography>
      <form
        className="login-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <Typography variant="h2">{bookmarkJson.login_page_title}</Typography>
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
        {errors.root?.message && (
          <Typography color="error">{errors.root.message}</Typography>
        )}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          loading={isLoading}
          disabled={isSubmitting}
        >
          {isSubmitting
            ? bookmarkJson.auth_login_loading
            : bookmarkJson.auth_login_button}
        </Button>
        <Typography variant="body1">
          {bookmarkJson.auth_signup_cta}{" "}
          <a href="/signup">{bookmarkJson.auth_signup_link}</a>
        </Typography>
      </form>
    </main>
  );
};

export default Login;
