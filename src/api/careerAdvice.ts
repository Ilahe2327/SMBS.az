// import { careerAdviceData } from "@/data/careerAdvice"
import { apiFetch } from "."
import { type CareerAdvice } from "@/types"

export const getCareerAdvice = async () => {
    // api cagirisi
    // return careerAdviceData
    return apiFetch<CareerAdvice[]>('/Advice/GetAll')
}