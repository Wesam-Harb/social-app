import { useState, useEffect, useCallback } from "react";
import { api } from "./apiClient";
import { useNavigate } from "react-router";
import { user, LoginData, RegisterData } from "./types/AuthTypes";

export const useAuth = () => {
  const [user, setUser] = useState<user | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    errorMessage: "",
    hasError: false,
  });

  const navigate = useNavigate();

  // 1. Initialize user from LocalStorage on mount
  useEffect(() => {
    const cachedUser = localStorage.getItem("user");
    if (cachedUser) {
      try {
        setUser(JSON.parse(cachedUser));
      } catch (e) {
        localStorage.removeItem("user");
      }
    }

    // Refresh user data from server to keep counts (posts/comments) accurate
    const refreshUser = async () => {
      const userId = localStorage.getItem("id");
      if (!userId) return;

      try {
        const result = await api.request(`/users/${userId}`);
        const data = await result.json();

        const userData: user = {
          id: data.data.id,
          name: data.data.name,
          image: data.data.profile_image,
          postsCount: data.data.posts_count,
          comments_count: data.data.comments_count,
        };
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
      } catch (err) {
        console.error("Failed to refresh user info", err);
      }
    };

    refreshUser();
  }, []);

  const logout = useCallback(() => {
    localStorage.clear();
    setUser(null);
    navigate("/AuthPanel"); // Redirect to login page after logout
  }, []);

  const handleLogin = async (loginData: LoginData) => {
    try {
      setLoading(true);
      var formdata = new FormData();
      formdata.append("username", loginData.username);
      formdata.append("password", loginData.password);

      const requestOptions: RequestInit = {
        method: "POST",
        body: formdata,
        // redirect: "follow",
      };
      const res = await api.request("/login", requestOptions);

      const data = await res.json();

      if (res.ok) {
        // Save the token to localStorage
        localStorage.setItem("token", data.token);
        localStorage.setItem("id", data.user.id);
        setError({
          errorMessage: "",
          hasError: false,
        });
        navigate("/home"); // Redirect to home page
      } else {
        for (const key in data.errors) {
          if (data.errors.hasOwnProperty(key)) {
            const errorMessages = data.errors[key];
            if (Array.isArray(errorMessages) && errorMessages.length > 0) {
              setError({
                errorMessage:
                  errorMessages[0] === "The provided credentials are incorrect."
                    ? "Username or password are incorrect"
                    : errorMessages[0], // Show the first error message
                hasError: true,
              });
              return; // Exit after setting the first error message
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (registerData: RegisterData) => {
    try {
      //Create FormData
      const formData = new FormData();
      formData.append("username", registerData.username);
      formData.append("password", registerData.password);
      formData.append("email", registerData.email);
      formData.append("name", registerData.username);

      //Append the image if it exists
      if (registerData.image) {
        formData.append("image", registerData.image);
      }

      setLoading(true);

      const requestOptions: RequestInit = {
        method: "POST",
        body: formData,
      };

      const res = await api.request("/register", requestOptions);

      const data = await res.json();
      if (res) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("id", data.user.id);
        setError({
          errorMessage: "",
          hasError: false,
        });
        navigate("/home"); // Redirect to home page
      } else {
        for (const key in data.errors) {
          if (data.errors.hasOwnProperty(key)) {
            const errorMessages = data.errors[key];
            if (Array.isArray(errorMessages) && errorMessages.length > 0) {
              setError({
                errorMessage:
                  errorMessages[0] === "The provided credentials are incorrect."
                    ? "Username or password are incorrect"
                    : errorMessages[0], // Show the first error message
                hasError: true,
              });
              return; // Exit after setting the first error message
            }
          }
        }
      }
    } catch (error) {
      console.error("Network or server error:", error);
    } finally {
      setLoading(false);
    }
  };

  return { user, logout, handleLogin, handleRegister, loading, error };
};
