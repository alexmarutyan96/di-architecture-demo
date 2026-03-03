import { useState, useEffect } from "react";
import { useUserProfileInterface } from "./types";

export const useUserProfileFeature: useUserProfileInterface = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setUser({
        name: "John Doe",
        email: "john.doe@example.com",
        role: "Developer",
      });
      setIsLoading(false);
    }, 1000);
  }, []);

  return {
    user,
    isLoading,
  };
};
