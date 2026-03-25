import { create } from "zustand";
import { api } from "../api/axios";


export const useAuth = create((set) => ({
user: null,
loading: false,
token: localStorage.getItem("token"),
login: async (email, password) => {
set({ loading: true });
const { data } = await api.post("/auth/login", { email, password });
localStorage.setItem("token", data.token);
set({ user: data.user, token: data.token, loading: false });
},
signup: async (payload) => {
set({ loading: true });
const { data } = await api.post("/auth/signup", payload);
localStorage.setItem("token", data.token);
set({ user: data.user, token: data.token, loading: false });
},
fetchMe: async () => {
const { data } = await api.get("/users/me");
set((s) => ({ ...s, user: data }));
},
logout: () => {
localStorage.removeItem("token");
set({ user: null, token: null });
},
}));