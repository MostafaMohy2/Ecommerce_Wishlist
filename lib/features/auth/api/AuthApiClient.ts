import AuthResponse from "../models/AuthResponse.ts";
import RegisterRequest from "../models/RegisterRequest.ts";
import api from "../../../core/network/ApiClient.ts";
import LoginRequest from "../models/LoginRequest.ts";
import {saveItem} from "../../../core/local/LocalStorage.ts";


export async function registerUser(registerRequest:RegisterRequest):Promise<AuthResponse>{
    let response = await api.post<AuthResponse>('/api/v1/auth/signup' ,registerRequest)
    if(response.data.statusMsg !== 'fail'){
        await saveItem("token", response.data.token ?? "")
    }
    return response.data
}

export async function loginUser(loginRequest:LoginRequest):Promise<AuthResponse>{
    let response = await api.post<AuthResponse>('/api/v1/auth/signin' ,loginRequest)
    if(response.data.statusMsg !== 'fail'){
        await saveItem("token", response.data.token ?? "")
    }
    return response.data
}