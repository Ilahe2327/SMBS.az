import type { Contacts, Message } from "@/types"
import { apiFetch, apiPost } from "."


export const postContactMessage = async (body: Message) => {
    return apiPost<Message[]>('/Messages', body)
}

export const getContact = async () => {
    return apiFetch<Contacts[]>('/Contacts')
}