import type { Applyments } from "@/types"
import { apiPost } from "."


export const postApplymnets = async (data: Applyments) => {
    return apiPost<Applyments[]>('/Applyments', data)
}