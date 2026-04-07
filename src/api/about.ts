import { type MissionAndVisions, type About,type Policies } from "@/types"
import { apiFetch } from "."

export const getAboutData = async () => {
    return apiFetch<About[]>('/AboutUs/GetAll')
}

export const getMissionAndVisions = async () => {
    return apiFetch<MissionAndVisions[]>('/MissionAndVisions/GetAll')
}

export const getOurPolicies = async ()=> {
    return apiFetch<Policies[]>('/Policies/GetAll')
}

