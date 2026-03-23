import { trainings } from "@/data/trainings"

export const getTrainings = async () => {
    // real api hazir olana kimi mock data qaytaririk 
    // const res = await fetch('https....')
    // return res.json()
    return trainings
}


export const getFeaturedTrainings = async () => {
    // const res = await fetch('https://api.smbs.az/trainings?limit=3')
    // return res.json()
    return trainings.slice(0, 3)
}

export const getTrainingsById = async (id: number) => {
    return trainings.find(t => t.id === id)
}