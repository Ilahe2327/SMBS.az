export type CareerTip = {
    id: number;
    order: number;
    title: string;
    content: string;
    items: string[];
    values?: object[];
    note?: string
    // lastContent?:string;
};

export type CareerAdvice = {
    id: number;
    slug: string;
    category: string;
    title: string;
    content: string;
    description: string;
    tips: CareerTip[];
    lastContent?: string;
    lastitems?: string[];
    // note?: string
    // lastnote?:string
};

export const careerAdviceData: CareerAdvice[] = [
    {
        id: 1,
        slug: "muhasib-karyera-meslehetleri",
        category: "Mühasibatlıq",
        title: "Yeni başlayan mühasiblər üçün karyera məsləhətləri",
        description:
            "Mühasibatlıq sadəcə rəqəmlərlə işləmək deyil — bu, biznesin \"daxili dili\"dir. Biznesdə baş verən maliyyə əhəmiyyətli əməliyyatların icrası, faktlaşdırılması, təsnifləşdirilməsi və qərarvermə üçün istifadə olunmasıdır. Yaxşı mühasib olmaq müəssisənin maliyyə sağlamlığına nəzarət etmək, qanunvericiliyin tələblərinə uyğun fəaliyyət göstərmək və strateji qərarların qəbuluna dəstək olmaq deməkdir. Yeni başlayan bir mühasib kimi sizdən gözləntilər çox ola bilər, amma doğru addımlar sizi sürətlə inkişaf etdirə bilər.",
        content: 'Aşağıda bu yolda sizə kömək edəcək əsas karyera məsləhətləri yer alır:',
        tips: [
            {
                id: 101,
                order: 1,
                title: "Mühasibatlığın əsas nəzəri məsələlərini öyrənin",
                content:
                    "Yeni başlayan mühasiblər üçün aşağıdakı nəzəri biliklər vacibdir:",
                items: [
                    "Maliyyə bərabərliyi prinsipi",
                    "İkili yazılış prinsipi (debet/kredit)",
                    "Hesab planı və hesabların təsnifatı",
                    "Mühasibat uçotu və vergi uçotu arasındakı fərqlər",
                    "Maliyyə hesabatlarının hazırlanması: balans, mənfəət və zərər, pul vəsaitlərinin hərəkəti, şəxsi kapital və dəyişikliklər",
                ],
            },
            {
                id: 102,
                order: 2,
                title: "Mühasibatlıqla bağlı proqram təminatlarını öyrənin",
                content:
                    "Azərbaycan reallığında bir çox müəssisədə 1C proqramı istifadə olunur. Bu səbəbdən:",
                items: [
                    "Ən azı 1C 8.3 versiyası üzrə biliklərə yiyələnin",
                    "Satış, alış, bank, kassa, əsas vəsaitlər modullarını praktiki öyrənin",
                    "Dövriyyə balans cədvəlini hazırlamağı və təqdim etməyi bacarın",
                    "Demo versiyalar üzərində məşq edin və ya təlimlərə qatılın"
                ],
                note: "Logo, SAP və ya Excel əsasında aparılan mühasibatlıq proseslərinə də bələd olmaq sizi rəqabətli edər"
            },
            {
                id: 103,
                order: 3,
                title: "Vergi və sosial sığorta qanunvericiliyi ilə tanış olun",
                content:
                    "Yeni başlayan mühasibin ən çox çətinlik çəkdiyi sahələrdən biri də vergi uçotu və bəyannamələridir. Öyrənilməli əsas məqamlar:",
                items: [
                    "Vergi Məcəlləsinin Ümumi Hissəsi: Bu hissədə vergi ödəyicisinin, vergi orqanının hüquq və vəzifələrini, həmçinin vergi nəzarət tədbirlərinin mahiyyətini başa düşəcəksiniz.",
                    "Vergi Məcəlləsinin Xüsusi Hissəsi: Bu hissədə ƏDV, sadələşdirilmiş vergi, mənfəət və gəlir vergisi bəyannamələri üzrə qanunvericiliyi öyrənəcəksiniz. Həmçinin, Dövlət Vergi Xidmətinin səhifəsindən hər bir bəyannamə üzrə təlimatlarla tanış olmaq Sizin praktiki təcrübənizin inkişafına da kömək olacaqdır.",
                    "Sosial Sığorta qanunvericiliyi: Bu çərçivədə Sosial Sığorta haqqqında Qanun və İcbari Tibbi Sığorta haqqında Qanunları öyrənmək faydalıdır.",
                ],
            },
            {
                id: 104,
                order: 4,
                title: "Maliyyə təhlili bacarığınızı inkişaf etdirin",
                content:
                    "Mühasib sadəcə rəqəmləri qeyd edən deyil, onları analiz edib təqdim edə bilən şəxs olmalıdır. Müasir mühasibin bacarmalı olduğu əsas maliyyə bilik və bacarılları:",
                items: [
                    "Rentabellik göstəriciləri (ROA, ROE və s.)",
                    "Nağd pul axınlarının təhlili",
                    "Büdcə ilə faktiki xərclərin müqayisəsi",
                    "Maliyyə əmsalları (likvidlik, mənfəət, fəaliyyət və digər maliyyə əmsalları)",
                    "Maliyyə cədvəllərinin analizi (horizontal, vertikal və trend metodlar)",
                ],
                note: "Excel və ya Power BI kimi vasitələrdən istifadə edərək vizuallaşdırma",
            },
            {
                id: 105,
                order: 5,
                title: "Sənədləşmə və arxivləşdirmə mədəniyyətinizi inkişaf etdirin",
                content:
                    "Mühasibin işi yalnız rəqəmlərlə yox, sənədlərlə də sıx əlaqəlidir. İstənilən əməliyyatın arxasında rəsmi sənəd durmalıdır. Öyrənməli olduğunuz sənədlər:",
                items: [
                    "Qaimələr, hesab-fakturalar",
                    "Bank çıxarışları",
                    "Əmək haqqı cədvəlləri",
                    "Əsas vəsait aktları və digər daxili sənədlər",
                ],
                note: "Fayl strukturu qurun, sənədləri düzgün adlandırın və saxlayın - bu sizin etibarlılığınızı artırar. Elə edin ki, sənədlər sizinlə danışsın.",
            },
            {
                id: 106,
                order: 6,
                title: "Etika və peşəkar davranış prinsiplərinə əməl edin",
                content:
                    "Mühasibin etik baxımdan aşağıdakı dəyərlərə malik olmalı, özündə inkişaf etdirməlidir:",
                values: [
                    { label: "Dəqiqlik", desc: "Səhvsiz qeydiyyat və hesabat" },
                    { label: "Məsuliyyət", desc: "Vaxtında və düzgün sənədləşmə" },
                    { label: "İnkişaf", desc: "Daim yenilənən bilik və bacarıq" },
                ],
                items: [
                    "Məlumatların məxfiliyinə əməl edin",
                    "Korrupsiya, \"ikili uçot\" kimi hallardan uzaq olun",
                    "Rəhbərliyə və müfəttişlərə dəqiq və şəffaf məlumat təqdim edin",
                    "Səhvinizi gizlətməyin — onu vaxtında düzəltmək daha doğrudur",
                ],
            },
            {
                id: 107,
                order: 7,
                title: "Davamlılıq və özünüinkişaf yolunu seçin",
                content:
                    "Peşəkar mühasib olmaq üçün daim öyrənmək şərtdir. Özünüzə illik inkişaf planı qurun:",
                items: [
                    "Hər ay bir yeni mövzu öyrənin (amortizasiya, vergi güzəştləri, inventarizasiya və s.)",
                    "Vebinar və seminarları izləyin",
                    "Peşəkar forumlara qoşulun",
                    "Əgər perspektiv düşünürsünüzsə: PMS, ACCA, CIMA, CPA kimi beynəlxalq sertifikatlara baxın"
                ]
            },
        ],
    },
    {
        id: 2,
        slug: "hr-kadr-karyera-meslehetleri",
        category: "HR / Kadr",
        title: "Yeni başlayan HR (kadr kargüzarı) mütəxəssisləri üçün karyera məsləhətləri",
        description:
            "Kadr kargüzarı və əmək haqqının hesablanması — hər bir təşkilatın arxa planda dayanan, lakin çox vacib olan sahələridir. Bu sahələrdə çalışan mütəxəssislər əməkdaşların sənədləşməsi, maaşların düzgün hesablanması və əmək qanunvericiliyinə uyğunluq kimi kritik funksiyaları yerinə yetirirlər.",
        content: 'Əgər siz bu sahədə yenisinizsə, aşağıdakı məsləhətlər sizə özünüzü inkişaf etdirmək və peşəkar karyera qurmaqda yardımçı olacaq.',
        tips: [
            {
                id: 201,
                order: 1,
                title: "Əmək qanunvericiliyinin əsaslarını mütləq öyrənin",
                content:
                    "Kadr işinin əsasını Əmək Məcəlləsi təşkil edir. İlk növbədə aşağıdakı sahələri yaxşı öyrənməlisiniz:",
                items: [
                    "Əmək müqaviləsinin bağlanması, dəyişdirilməsi (ƏM: 9-12, 42-49, 51-53, 57, 95-99)",
                    "Məzuniyyət (ƏM: 110-116, 122-128, 131-142)",
                    "Əmək qabiliyyətinin itirilməsi (ƏM: 225, xəstəlik vərəqəsi qaydaları)",
                    "Ezamiyyə (Maliyyə Nazirliyinin Kollegiya Qərarı N Q-01, 18 yanvar 2012)",
                    "Artıq işləmə (ƏM: 99-102, 164, 165)",
                    "İş şəraitində dəyişikliklər (ƏM: 56-62)",
                    "Əmək müqaviləsinin xitamı (ƏM: 68-80, 143-146)",
                    "Əmək haqqı (ƏM: 154-179, NK Qərarı №126, 15 iyul 2000)",
                    "İntizam tədbirləri və əsaslandırılmış xəbərdarlıqlar",
                ],
                note: "Əmək Məcəlləsinin son versiyasını çap edib istifadəçi qeydləri ilə oxuyun. Hər maddənin yanında praktiki nümunələr yazın.",
            },
            {
                id: 202,
                order: 2,
                title: "Əmək müqaviləsi bildirişi və ƏMAS sistemi ilə iş bacarığı",
                content:
                    "Yeni başlayan kadr kargüzarlarının bilməli olduğu əsas praktiki bacarıqlardan biri ƏMAS sistemi üzərindən əmək müqavilələrinin göndərilməsidir. Öyrənməli olduğunuz sistemlər:",
                items: [
                    "www.e-gov.az, e-social.gov.az — Əmək müqaviləsi bildirişi sistemi",
                    "ASAN Login / E-imza ilə daxil olma qaydası",
                    "Yeni müqavilə qeydiyyatı, dəyişiklik və xitam vermə funksiyaları",
                    "Əmək kitabçası əvəzi olan məlumatların idarə olunması",
                ],
                note: "Real və ya demo mühitdə müqavilə bildirişi yaratmaq məşqləri edin.",
            },
            {
                id: 203,
                order: 3,
                title: "Əmək haqqının hesablanması qaydalarını praktiki öyrənin",
                content:
                    "Əmək haqqı sahəsi yalnız \"maaşın hesabatı\" deyil — əmək, vergi və sosial qanunvericiliyin kəsişdiyi mürəkkəb bir sahədir. Öyrənilməli əsas mövzular:",
                items: [
                    "Tarif maaş, saatlıq və aylıq əməkhaqqı sistemləri",
                    "Gecikmələr, artıq iş saatları, gecə növbəsi əlavələri",
                    "Vergi və sosial tutulmalar (DSMF, İşsizlik, Tibbi sığorta, Gəlir vergisi və s.)",
                    "Əmək haqqı cədvəlləri, tabel və məzuniyyət haqqı hesablanması",
                    "Ezamiyyə, mükafat və kompensasiyalar",
                ],
                note: "Excel proqramında əmək haqqı hesablama cədvəli yaratmaqla təcrübə toplayın.",
            },
            {
                id: 204,
                order: 4,
                title: "Kadr sənədlərinin idarə olunmasını və arxivləşməni öyrənin",
                content:
                    "Kadr işi — sənədləşmə işidir. Sizin yaratdığınız hər sənəd potensial hüquqi sənəd sayılır. Əsas sənədlər:",
                items: [
                    "Əmək müqavilələri və əlavələri",
                    "Əmr formaları (işə qəbul, məzuniyyət, ezamiyyət, intizam tənbehi və s.)",
                    "Tabel (iş vaxtının uçotu)",
                    "Şəxsi işlər və şəxsi anketlər",
                    "İşçi heyəti üzrə əmrlərin jurnalı",
                ],
                note: "Sənədləri fiziki və elektron formada arxivləmək üçün sistemli metodlar qurun.",
            },
            {
                id: 205,
                order: 5,
                title: "Əməkdaşlarla etik baxımından düzgün münasibət qurun",
                content:
                    "İnsan resursları mütəxəssisi — həm əməkdaşların, həm də rəhbərliyin etibar etdiyi bir fiqurdur. Sizdən tələb olunanlar:",
                items: [
                    "Sakit və peşəkar ünsiyyət",
                    "Hüquqi məsələlərdə obyektiv yanaşma",
                    "Məlumatların gizliliyinə ciddi riayət",
                    "Konfliktlərin idarə olunmasında balanslı mövqe",
                ],
                note: "HR olaraq sizin sözünüz təkcə kadr əmrinə yox, insan psixologiyasına da təsir edir. Bu məsuliyyəti anlayın.",
            },
            {
                id: 206,
                order: 6,
                title: "Təlimlərdə və sertifikat proqramlarında iştirak edin",
                content:
                    "Yeni başlayan biri üçün həm nəzəri, həm də praktiki bilikləri birləşdirmək vacibdir. Tövsiyə olunan təlim mövzuları:",
                items: [
                    "Əmək qanunvericiliyi və sənədləşmə",
                    "E-gov portalının istifadə qaydaları",
                    "Əmək haqqı uçotu və DSMF hesabatları",
                    "İnsan resurslarının idarə edilməsi (HR menecment)",
                ],
                note:
                    "Peşəkar olmaq istəyirsinizsə, HR üzrə beynəlxalq sertifikatlara da (SHRM, CIPD və s.) maraq göstərə bilərsiniz.",
            },
            {
                id: 207,
                order: 7,
                title: "Əməkdaşların məlumat bazasını idarə etməyi öyrənin",
                content:
                    "Yaxşı HR mütəxəssisi əməkdaşlarla bağlı tam, dəqiq və yenilənmiş informasiya bazasına sahib olmalıdır:",
                items: [
                    "İşə qəbul tarixləri",
                    "Əmək haqqı dəyişiklikləri",
                    "Təlim və inkişaf planları",
                    "Məzuniyyət günləri və balansları",
                ],
                note: "Bunları ya Excel ilə, ya da HRM proqramları ilə idarə etmək üçün struktur qurmağı öyrənin."
            },
        ],
        lastContent: "Qısası əmək haqqı və kadr sahəsi hüquqi, texniki və insani biliklərin bir araya gəldiyi unikal bir sahədir. Əgər:",
        lastitems: [
            "Əmək qanunvericiliyini bilirsinizsə",
            "Prosesləri sənədləşdirə bilirsinizsə",
            "İnsanlarla düzgün ünsiyyət qura bilirsinizsə",
        ],
        note: "Bu sahədə uzaqgörən bir HR mütəxəssisi kimi inkişaf edə bilərsiniz.",
    }
];