export interface Blogs {
    id: number
    image: string
    title: string
    description: string
    modules?: Module[]    // sonra doldurursan
    videoUrl?: string
}
export interface Module {
    id: number
    title: string
    description: string
}

export const blogs: Blogs[] = [
    {
        id: 1,
        image: '/src/assets/blogs/blog1.png',
        title: 'Yeni başlayan mühasiblər üçün karyera məsləhətləri',
        description: 'Mühasibatlıq sadəcə rəqəmlərlə işləmək deyil-bu, biznesin "daxili dili"dir. Yaxşı mühasib olmaq müəssisənin maliyyə sağlamlığına nəzarət etmək, qanunvericiliyə uyğun fəaliyyət göstərmək və strateji qərarların qəbuluna dəstək olmaq deməkdir. Yeni başlayan bir mühasib kimi doğru addımlar sizi sürətlə inkişaf etdirə bilər.',
    },
    {
        id: 2,
        image: '/src/assets/blogs/blog2.png',
        title: 'Yeni başlayan HR (kadr kargüzarı) mütəxəssisləri üçün karyera məsləhətləri',
        description: 'Kadr kargüzarı və əmək haqqının hesablanması hər bir təşkilatın arxa planda dayanan, lakin çox vacib olan sahələridir. Bu sahələrdə çalışan mütəxəssislər əməkdaşların sənədləşməsi, maaşların düzgün hesablanması və əmək qanunvericiliyinə uyğunluq kimi kritik funksiyaları yerinə yetirirlər. Aşağıdakı məsləhətlər sizə özünüzü inkişaf etdirmək və peşəkar karyera qurmaqda yardımçı olacaq.'
    }
]