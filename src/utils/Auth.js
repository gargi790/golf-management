import { supabase } from "./supabase";

/* -------------------------
   SIGNUP (USERS TABLE)
--------------------------*/
export const signup = async (user) => {
  const { data, error } = await supabase.from("users").insert([
    {
      name: user.name,
      email: user.email,
      password: user.password,
      role: "user",
      subscription: "inactive",
    },
  ]);

  if (error) {
    return { success: false, message: error.message };
  }

  return { success: true, data };
};

/* -------------------------
   LOGIN (USERS TABLE)
--------------------------*/
export const login = async (email, password) => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .eq("password", password)
    .maybeSingle();

  if (error || !data) {
    return { success: false, message: "Invalid credentials" };
  }

  localStorage.setItem("currentUser", JSON.stringify(data));

  return {
    success: true,
    user: data,
  };
};

/* -------------------------
   LOGOUT
--------------------------*/
export const logout = () => {
  localStorage.removeItem("currentUser");
};

/* -------------------------
   GET CURRENT USER
--------------------------*/
export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("currentUser"));
};