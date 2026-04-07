import { trainings } from "@/data/trainings"
import { apiFetch } from "."
import { type Training } from "@/types"

export const getTrainings = async () => {
    // return trainings
    return apiFetch<Training[]>('/Trainings/GetAll')
}


export const getFeaturedTrainings = async () => {
    return trainings.slice(0, 3)
    //* return apiFetch<Training[]>(`/Trainings/GetAll?limit=3`)  veya 
    return (await apiFetch<Training[]>(`/Trainings/GetAll`)).slice(0, 3)

}

export const getTrainingsById = async (id: number) => {
    // return trainings.find(t => t.id === id)
    return apiFetch<Training>(`/Trainings/GetById/${ id }`)
}