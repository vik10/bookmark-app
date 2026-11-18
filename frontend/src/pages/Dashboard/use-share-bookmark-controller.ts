import { useState } from "react";
import { useShareBookmarkMutation } from "../../api/bookmark-api";

export const useShareBookmarkController = () => {
  const [bookmarkId, setBookmarkId] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [requestError, setRequestError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [shareBookmark, { isLoading }] = useShareBookmarkMutation();

  const open = (id: number) => {
    setBookmarkId(id);
    setEmail("");
    setEmailError("");
    setRequestError("");
    setSuccessMessage("");
  };

  const close = () => {
    if (isLoading) return;
    setBookmarkId(null);
    setEmail("");
    setEmailError("");
    setRequestError("");
    setSuccessMessage("");
  };

  const submit = async () => {
    const normalizedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setEmailError("Enter a valid email address.");
      return;
    }
    if (bookmarkId === null) return;

    setEmailError("");
    setRequestError("");
    setSuccessMessage("");
    try {
      const result = await shareBookmark({
        id: bookmarkId,
        email: normalizedEmail,
      }).unwrap();
      setSuccessMessage(result.message || "Bookmark shared successfully.");
    } catch (error) {
      const apiError = error as {
        data?: { message?: string };
        message?: string;
      };
      setRequestError(
        apiError.data?.message ||
          apiError.message ||
          "Unable to share bookmark.",
      );
    }
  };

  return {
    isOpen: bookmarkId !== null,
    email,
    emailError,
    requestError,
    successMessage,
    isLoading,
    setEmail,
    open,
    close,
    submit,
  };
};
