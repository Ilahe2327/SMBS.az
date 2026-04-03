import type { About } from "@/types"
import { apiFetch } from "."

export const getAboutData = async () => {
    return apiFetch<About[]>('/AboutUs/GetAll')
}