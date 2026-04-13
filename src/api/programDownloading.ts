import type { ProgramDownloading } from "@/types"
import { apiPost } from "."

export const postProgramDownloading = async (data: ProgramDownloading) => {
    return apiPost<ProgramDownloading[]>('/ProgramDownloadings/Create', data)
}