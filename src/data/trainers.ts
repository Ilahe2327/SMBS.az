export interface Trainers {
    id: number
    image: string
    name: string
    position: string      // "Təlimçi" yazısı
    description: string
    modules?: Module[]    // sonra doldurursan
    videoUrl?: string
}

export interface Module {
    id: number
    title: string
    description: string
}


export const trainers: Trainers[] = [
    {
        id: 1,
        image: '/src/assets/telimciler/Emin_Settarov.jpg',
        name: 'Emin Səttarov',
        position: 'Təlimçi',
        description: "15 ildən artıq peşəkar təcrübəyə malik olan Emin Səttarov vergi, mühasibatlıq və insan resursları sahəsində ölkənin aparıcı mütəxəssislərindən biridir. O, 2014-cü ildən etibarən 'SM Consulting' MMC-nin rəhbəri olaraq 500-dən çox şirkətə vergi uçotu, maliyyə və HR xidmətləri göstərmişdir. Əməkdaşlıq etdiyi qurumlar sırasında Dövlət Vergi Xidməti də yer alır və o, vergi qanunvericiliyinin hazırlanmasında ekspert kimi çıxış edir. Eyni zamanda, 'SENSİBLE' adlı rəqəmsal proqramın müəllifi kimi yerli bazarda innovativ texnoloji həllər təqdim etmişdir.",
        modules: [],
        videoUrl: ''

    },
    {
        id: 2,
        image: '/src/assets/telimciler/Cavid_Nəzərli.jpg',
        name: 'Cavid Nəzərli',
        position: 'Təlimçi',
        description: "İqtisadiyyat və maliyyə üzrə magistr təhsilli Cavid Nəzərli hal-hazırda 'SM Consulting' MMC-də vergi məsələləri üzrə komandaya rəhbərlik edir. O, vergi hesabatlarının təşkili, vergi risklərinin qiymətləndirilməsi və müştərilərlə effektiv əməkdaşlığın qurulmasına rəhbərlik edir.",
        modules: [],
        videoUrl: ''
    },
    {
        id: 3,
        image: '/src/assets/telimciler/Azer_Yusifli.png',
        name: 'Azər Yusifli',
        position: 'Təlimçi',
        description: "Azər Yusifov 5 ildən artıq rəhbərlik təcrübəsi ilə 50-dən çox şirkətə vergi hesabatlarının hazırlanması və vergi risklərinin qiymətləndirilməsi üzrə xidmət göstərmişdir.Hazırda 'SM Consulting' MMC-də komanda rəhbəri kimi ƏDV, Gəlir, Mənfəət və digər vergi növləri üzrə hesabatlara, eləcə də 1C 8.3 və BTP proqramlarında işə nəzarət edir.Bank və gömrük əməliyyatlarında da geniş təcrübəyə malikdir.",
        modules: [],
        videoUrl: ''
    },
    {
        id: 4,
        image: '/src/assets/telimciler/Firəngiz_Əliyeva.jpg',
        name: 'Firəngiz Əliyeva',
        position: 'Təlimçi',
        description: "Firəngiz Əliyeva insan resursları və əmək haqqı sahəsində 60-dan çox şirkətə işə qəbul, əməkhaqqı, sosial sığorta və statistika hesabatları üzrə HR xidmətləri təqdim etmiş təcrübəli mütəxəssisdir.ƏMAS, İSB, e-gov.az və digər sistemlərdə sərbəst işləyir, 'Sensible' HR proqram təminatının hazırlanmasında iştirak etmişdir.Məsuliyyətli və həllyönümlü yanaşması ilə fərqlənir.",
        modules: [],
        videoUrl: ''
    },
    {
        id: 5,
        image: '/src/assets/telimciler/Nazrin_Mahmudova.png',
        name: 'Nəzrin Mahmudova',
        position: 'Təlimçi',
        description: "Firəngiz Əliyeva insan resursları və əmək haqqı sahəsində 60-dan çox şirkətə işə qəbul, əməkhaqqı, sosial sığorta və statistika hesabatları üzrə HR xidmətləri təqdim etmiş təcrübəli mütəxəssisdir.ƏMAS, İSB, e-gov.az və digər sistemlərdə sərbəst işləyir, 'Sensible' HR proqram təminatının hazırlanmasında iştirak etmişdir.Məsuliyyətli və həllyönümlü yanaşması ilə fərqlənir.",
        modules: [],
        videoUrl: ''
    },
    {
        id: 6,
        image: '/src/assets/telimciler/Sara_Aslanova.png',
        name: 'Sara Aslanova',
        position: 'Təlimçi',
        description: "Firəngiz Əliyeva insan resursları və əmək haqqı sahəsində 60-dan çox şirkətə işə qəbul, əməkhaqqı, sosial sığorta və statistika hesabatları üzrə HR xidmətləri təqdim etmiş təcrübəli mütəxəssisdir.ƏMAS, İSB, e-gov.az və digər sistemlərdə sərbəst işləyir, 'Sensible' HR proqram təminatının hazırlanmasında iştirak etmişdir.Məsuliyyətli və həllyönümlü yanaşması ilə fərqlənir.",
        modules: [],
        videoUrl: ''
    },
    {
        id: 7,
        image: '/src/assets/telimciler/Terlan_Dadaszade.png',
        name: 'Tərlan Dadaşzadə',
        position: 'Təlimçi',
        description: "Firəngiz Əliyeva insan resursları və əmək haqqı sahəsində 60-dan çox şirkətə işə qəbul, əməkhaqqı, sosial sığorta və statistika hesabatları üzrə HR xidmətləri təqdim etmiş təcrübəli mütəxəssisdir.ƏMAS, İSB, e-gov.az və digər sistemlərdə sərbəst işləyir, 'Sensible' HR proqram təminatının hazırlanmasında iştirak etmişdir.Məsuliyyətli və həllyönümlü yanaşması ilə fərqlənir.",
        modules: [],
        videoUrl: ''
    },
]