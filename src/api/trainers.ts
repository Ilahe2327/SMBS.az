import { trainers } from "@/data/trainers"

export const getTrainers = async () => {
    return trainers
}

export const getFeaturedTrainers = async () => {
    return trainers.slice(0, 4)
}

export const getTrainersByID = async (id: number) => {
    return trainers.find(t => t.id === id)
}