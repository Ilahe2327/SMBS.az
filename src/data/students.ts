export interface Student {
  id: number
  name: string
  certificateNumber: string
  certificateType: string
  training: string
  trainingPeriod: string
  issueDate: string
}

export const students: Student[] = [
  {
    id: 1,
    name: "Aytakin Allahverdiyeva",
    certificateNumber: "SMBSK0003",
    certificateType: "Nailiyyət sertifikatı",
    training: "Kadr kargüzarlığı və əmək haqqının hesablanması",
    trainingPeriod: "20.06.2025 - 18.08.2025",
    issueDate: "02.09.2025"
  },
  {
    id: 2,
    name: "Günay Fətəliyeva Mahammadova",
    certificateNumber: "SMBSK0001",
    certificateType: "Mükəmməllik sertifikatı",
    training: "Kadr kargüzarlığı və əmək haqqının hesablanması",
    trainingPeriod: "20.06.2025 - 18.08.2025",
    issueDate: "02.09.2025"
  },
  {
    id: 3,
    name: "Qurban Abdulbağıyev",
    certificateNumber: "SMBSK0002",
    certificateType: "Nailiyyət sertifikatı",
    training: "Kadr kargüzarlığı və əmək haqqının hesablanması",
    trainingPeriod: "20.06.2025 - 18.08.2025",
    issueDate: "02.09.2025"
  },
  {
    id: 4,
    name: "Fidan Rzayeva",
    certificateNumber: "SMBSM0001",
    certificateType: "Nailiyyət sertifikatı",
    training: "Əməliyyatçı-mühasib",
    trainingPeriod: "17.06.2025 - 15.08.2025",
    issueDate: "02.09.2025"
  },
  {
    id: 5,
    name: "Tabrizə Əkbərova",
    certificateNumber: "SMBSM0002",
    certificateType: "Nailiyyət sertifikatı",
    training: "Əməliyyatçı-mühasib",
    trainingPeriod: "17.06.2025 - 15.08.2025",
    issueDate: "02.09.2025"
  },
  {
    id: 6,
    name: "Fidan Şahıyeva",
    certificateNumber: "SMBSM0003",
    certificateType: "İştirak sertifikatı",
    training: "Əməliyyatçı-mühasib",
    trainingPeriod: "17.06.2025 - 15.08.2025",
    issueDate: "02.09.2025"
  }
]