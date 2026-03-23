export interface Training {
    id: number
    image?: string
    title: string
    description: string
    duration: string
    groupSize: string
    language: string
    address: string
    jobOpportunity: string
    schedule: string
    topics: string
    category: string
    format: string
    price: number
}


export const trainings: Training[] = [
    {
        id: 1,
        image: '/src/assets/telimler/emekhaqqi.png',
        title: "Əmək haqqı (Payroll) təlimi",
        description: "Əmək haqqı üzrə ixtisaslaşmaq istəyənlər üçün",
        duration: "1 ay",
        groupSize: "3-8 nəfər",
        language: "Azərbaycan",
        address: "Aynalı Plaza",
        jobOpportunity: "80+ bal – iş imkanı",
        schedule: "Əyani, həftədə 2 dəfə, 19:00-21:00",
        topics: "Əmək haqqı tənzimləmələri, gəlir vergisi, sosial sığorta, icbari tibbi sığorta",
        category: "Əməkhaqqı təlimləri",
        format: "Əyani",
        price: 200
    },
    {
        id: 2,
        image: '/src/assets/telimler/vergi.png',
        title: "Vergi uçotu (Vergi Məcəlləsi)",
        description: "Vergi uçotu üzrə ixtisaslaşmaq istəyənlər üçün",
        duration: "2 ay",
        groupSize: "3-8 nəfər",
        language: "Azərbaycan",
        address: "Aynalı Plaza",
        jobOpportunity: "80+ bal – iş imkanı",
        schedule: "Əyani, həftədə 2 dəfə, 19:00-21:00",
        topics: "Vergi növləri, bəyannamələr, uçot qaydaları",
        category: "Vergi",
        format: "Əyani",
        price: 350
    },
    {
        id: 3,
        image: '/src/assets/telimler/muhasib.png',
        title: "Mühasib-əməliyyatçı təlimi",
        description: "HR sahəsində karyera qurmaq istəyənlər üçün",
        duration: "3 ay",
        groupSize: "3-8 nəfər",
        language: "Azərbaycan",
        address: "Aynalı Plaza",
        jobOpportunity: "80+ bal – iş imkanı",
        schedule: "Onlayn, həftədə 2 dəfə, 19:00-21:00",
        topics: "İşə qəbul, əmək müqaviləsi, əmək haqqı hesablanması",
        category: "HR",
        format: "Onlayn",
        price: 450
    },
    {
        id: 4,
        image: '/src/assets/telimler/emekhaqqi.png',
        title: "Əmək haqqı (Payroll) təlimi",
        description: "Əmək haqqı üzrə ixtisaslaşmaq istəyənlər üçün",
        duration: "1 ay",
        groupSize: "3-8 nəfər",
        language: "Azərbaycan",
        address: "Aynalı Plaza",
        jobOpportunity: "80+ bal – iş imkanı",
        schedule: "Əyani, həftədə 2 dəfə, 19:00-21:00",
        topics: "Əmək haqqı tənzimləmələri, gəlir vergisi, sosial sığorta, icbari tibbi sığorta",
        category: "Əməkhaqqı təlimləri",
        format: "Əyani",
        price: 200
    },
    {
        id: 5,
        image: '/src/assets/telimler/vergi.png',
        title: "Vergi uçotu (Vergi Məcəlləsi)",
        description: "Vergi uçotu üzrə ixtisaslaşmaq istəyənlər üçün",
        duration: "2 ay",
        groupSize: "3-8 nəfər",
        language: "Azərbaycan",
        address: "Aynalı Plaza",
        jobOpportunity: "80+ bal – iş imkanı",
        schedule: "Əyani, həftədə 2 dəfə, 19:00-21:00",
        topics: "Vergi növləri, bəyannamələr, uçot qaydaları",
        category: "Vergi",
        format: "Əyani",
        price: 350
    },
    {
        id: 6,
        image: '/src/assets/telimler/muhasib.png',
        title: "İnsan Resursları (HR) və əməkhaqqı",
        description: "HR sahəsində karyera qurmaq istəyənlər üçün",
        duration: "3 ay",
        groupSize: "3-8 nəfər",
        language: "Azərbaycan",
        address: "Aynalı Plaza",
        jobOpportunity: "80+ bal – iş imkanı",
        schedule: "Onlayn, həftədə 2 dəfə, 19:00-21:00",
        topics: "İşə qəbul, əmək müqaviləsi, əmək haqqı hesablanması",
        category: "HR",
        format: "Onlayn",
        price: 450
    }
]