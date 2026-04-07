// import { students } from "@/data/students"
import { apiFetch } from "."
import { type Student } from "@/types"

export const getStudents = async () => {
        return apiFetch<Student[]>('/Students/GetAll')

}