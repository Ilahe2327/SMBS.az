export interface Training {
    id: number
    image?: string
    title: string
    description: string
    duration: string
    groupSize: string
    language: string
    address: string
    jobOpportunity?: string
    sertifikat?: string
    schedule: string
    topics: string
    category: string
    format: string
    teacher?: string
    nameTitle?: string
    tecrube?:string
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
        category: "Qısa müddət",
        format: "Əyani",
        price: 200
    },
    {
        id: 2,
        image: '/src/assets/telimler/vergi.png',
        title: "Vergi bəyannamələri təlimi",
        description: "Vergi uçotu üzrə ixtisaslaşmaq istəyənlər üçün",
        duration: "2 ay",
        groupSize: "3-8 nəfər",
        language: "Azərbaycan",
        address: "Aynalı Plaza",
        sertifikat: "69 bal – iştirak, 70–89 bal – nailiyyət, 90+ – mükəmməlik",
        schedule: "Əyani, həftədə 2 dəfə, 19:00-21:00",
        topics: "Vergi növləri, bəyannamələr, uçot qaydaları",
        category: "Vergi təlimi",
        format: "Əyani",
        teacher: 'Emin Səttarov',
        nameTitle: 'ES',
        tecrube:'15+ il təcrübə',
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
        category: "Ən məşhur",
        format: "Onlayn",
        price: 450
    },
    {
        id: 4,
        image: '/src/assets/telimler/kadrkarguzar.png',
        title: "Kadr kargüzarı və əmək haqqı təlimi",
        description: "İnsan resursları və əmək haqqı sahəsində inkişaf üçün",
        duration: "2 ay",
        groupSize: "3-8 nəfər",
        language: "Azərbaycan",
        address: "Aynalı Plaza",
        sertifikat: "90 bal yığanlar iş intervyusuna dəvət",
        schedule: "Əyani, həftədə 2 dəfə, 19:00-21:00",
        topics: "Əmək haqqı tənzimləmələri, gəlir vergisi, sosial sığorta, icbari tibbi sığorta",
        category: "HR Təlimi",
        format: "Əyani",
        teacher: 'Emin Səttarov',
        nameTitle: 'ES',
        tecrube:'15+ il təcrübə',
        price: 200
    },
    {
        id: 5,
        image: '/src/assets/telimler/vergiucot.png',
        title: "Vergi uçotu (Vergi Məcəlləsi)",
        description: "Vergi uçotu üzrə ixtisaslaşmaq istəyənlər üçün",
        duration: "2 ay",
        groupSize: "3-8 nəfər",
        language: "Azərbaycan",
        address: "Aynalı Plaza",
        jobOpportunity: "80+ bal – iş imkanı",
        schedule: "Əyani, həftədə 2 dəfə, 19:00-21:00",
        topics: "Vergi növləri, bəyannamələr, uçot qaydaları",
        category: "Ekspert səviyyə",
        format: "Əyani",
        price: 350
    },
]