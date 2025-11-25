import api from "../services/api";
import type { paths } from "../types/api";

//Register User
export type CreateUserRequest =
    paths["/api/v1/usuario/"]["post"]["requestBody"]["content"]["application/json"];

export type CreateUserResponse =
    paths["/api/v1/usuario/"]["post"]["responses"]["201"]["content"]["application/json"];

export async function createUser(data: CreateUserRequest): Promise<CreateUserResponse> {
    const res = await api.post("/api/v1/usuario/", data, {
        withCredentials: true, // se o backend definir refresh_token via cookie
    });
    return res.data;
}

//Update User
export type UpdateUserRequest =
    paths["/api/v1/usuario/"]["put"]["requestBody"]["content"]["application/json"];

export type UpdateUserResponse =
    paths["/api/v1/usuario/"]["put"]["responses"]["200"]["content"]["application/json"];

export async function updateUser(data: UpdateUserRequest): Promise<UpdateUserResponse> {
    const res = await api.put("/api/v1/usuario/", data, {
        withCredentials: true,
    });
    return res.data;
}

//Update User (Parcial)
export type UpdateUserPartialRequest =
    paths["/api/v1/usuario/"]["patch"]["requestBody"]["content"]["application/json"];

export type UpdateUserPartialResponse =
    paths["/api/v1/usuario/"]["patch"]["responses"]["200"]["content"]["application/json"];

export async function updateUserPartial(
    data: UpdateUserPartialRequest
): Promise<UpdateUserPartialResponse> {
    const res = await api.patch("/api/v1/usuario/", data, {
        withCredentials: true,
    });
    return res.data;
}