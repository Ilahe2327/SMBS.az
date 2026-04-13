// import { trainers } from "@/data/trainers"
import { apiFetch } from "."
import type { Trainers, TrainingPrograms } from "@/types"

export const getTrainers = async () => {
    // return trainers
    return apiFetch<Trainers[]>('/Trainers/GetAll')
}

export const getFeaturedTrainers = async () => {
    // return trainers.slice(0, 4)
    return (await apiFetch<Trainers[]>('/Trainers/GetAll')).slice(0, 4)
}
export const getTrainersByID = async (id: number) => {
    // return trainers.find(t => t.id === id)
    return apiFetch<Trainers>(`/Trainers/GetById/${id}`)
}

export const getTrainingProgram = async () => {
    return apiFetch<TrainingPrograms[]>('/TrainingPrograms/GetAll')
}