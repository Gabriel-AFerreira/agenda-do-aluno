import api from "../services/api";
import type { paths } from "../types/api";

//Login
export type LoginRequest =
    paths["/api/v1/usuario/login"]["post"]["requestBody"]["content"]["application/json"];

export type LoginResponse =
    paths["/api/v1/usuario/login"]["post"]["responses"]["200"]["content"]["application/json"];

export async function loginUser(data: LoginRequest): Promise<LoginResponse> {
    const res = await api.post("/api/v1/usuario/login", data, {
        withCredentials: true,
    });
    return res.data;
}

//Refresh token
export type RefreshRequest =
    paths["/api/v1/usuario/refresh"]["post"]["requestBody"]["content"]["application/json"];

export type RefreshResponse =
    paths["/api/v1/usuario/refresh"]["post"]["responses"]["200"]["content"]["application/json"];

export async function refreshToken(data: RefreshRequest): Promise<RefreshResponse> {
    const res = await api.post("/api/v1/usuario/refresh", data, {
        withCredentials: true,
    });
    return res.data;
}

// Get User
export type UserMeResponse =
    paths["/api/v1/usuario/me"]["get"]["responses"]["200"]["content"]["application/json"];

export async function getMe(): Promise<UserMeResponse> {
    const res = await api.get("/api/v1/usuario/me", {
        withCredentials: true,
    });
    return res.data;
}