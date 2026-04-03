// import type { Blogs } from "@/types";
export interface Blogs {
    id: number
    image: string
    title: string
    description: string
    modules?: Module[]
    result?: string
}
interface Module {
    id: number
    title: string
    content: string
    items: string[]
    note?: string
}
export const blogs: Blogs[] = [
    {
        id: 1,
        image: '/src/assets/blogs/blog1.png',
        title: 'Yeni başlayan mühasiblər üçün karyera məsləhətləri',
        description: 'Mühasibatlıq sadəcə rəqəmlərlə işləmək deyil-bu, biznesin "daxili dili"dir. Yaxşı mühasib olmaq müəssisənin maliyyə sağlamlığına nəzarət etmək, qanunvericiliyə uyğun fəaliyyət göstərmək və strateji qərarların qəbuluna dəstək olmaq deməkdir. Yeni başlayan bir mühasib kimi doğru addımlar sizi sürətlə inkişaf etdirə bilər.',
        modules: [
            {
                id: 1,
                title: '1. Mühasibatlığın əsas nəzəri məsələlərini öyrənin',
                content: 'Yeni başlayan mühasiblər üçün aşağıdakı nəzəri biliklər vacibdir:',
                items: [
                    'Maliyyə bərabərliyi prinsipi',
                    'İkili yazılış prinsipi (debet/kredit)',
                    'Hesab planı və hesabların təsnifatı',
                    'Mühasibat uçotu və vergi uçotu arasındakı fərqlər',
                    'Maliyyə hesabatlarının hazırlanması: balans, mənfəət və zərər, pul vəsaitlərinin hərəkəti, şəxsi kapital və dəyişikliklər',
                ],
                note:'bos',
            },
            {
                id: 2,
                title: '2. Mühasibatlıqla bağlı proqram təminatlarını öyrənin',
                content: 'Azərbaycan reallığında bir çox müəssisədə 1C proqramı istifadə olunur. Bu səbəbdən:',
                items: [
                    'Ən azı 1C 8.3 versiyası üzrə biliklərə yiyələnin',
                    'Satış, alış, bank, kassa, əsas vəsaitlər modullarını praktiki öyrənin',
                    'Dövriyyə balans cədvəlini hazırlamağı və təqdim etməyi bacarın',
                    'Demo versiyalar üzərində məşq edin və ya təlimlərə qatılın',
                ],
                note: 'Logo, SAP və ya Excel əsasında aparılan mühasibatlıq proseslərinə də bələd olmaq sizi rəqabətli edər.',
            },
            {
                id: 3,
                title: '3. Vergi və sosial sığorta qanunvericiliyi ilə tanış olun',
                content: 'Yeni başlayan mühasibin ən çox çətinlik çəkdiyi sahələrdən biri də vergi uçotu və bəyannamələridir. Öyrənilməli əsas məqamlar:',
                items: [
                    'Vergi Məcəlləsinin Ümumi Hissəsi: vergi ödəyicisinin, vergi orqanının hüquq və vəzifələri, vergi nəzarət tədbirlərinin mahiyyəti',
                    'Vergi Məcəlləsinin Xüsusi Hissəsi: ƏDV, sadələşdirilmiş vergi, mənfəət və gəlir vergisi bəyannamələri üzrə qanunvericilik',
                    'Sosial Sığorta qanunvericiliyi: Sosial Sığorta haqqında Qanun və İcbari Tibbi Sığorta haqqında Qanun',
                ],
                note:'bos',

            },
            {
                id: 4,
                title: '4. Maliyyə təhlili bacarığınızı inkişaf etdirin',
                content: 'Mühasib sadəcə rəqəmləri qeyd edən deyil, onları analiz edib təqdim edə bilən şəxs olmalıdır. Müasir mühasibin bacarmalı olduğu əsas maliyyə bilik və bacarıqları:',
                items: [
                    'Rentabellik göstəriciləri (ROA, ROE və s.)',
                    'Nağd pul axınlarının təhlili',
                    'Büdcə ilə faktiki xərclərin müqayisəsi',
                    'Maliyyə əmsalları (likvidlik, mənfəət, fəaliyyət və digər maliyyə əmsalları)',
                    'Maliyyə cədvəllərinin analizi (horizontal, vertikal və trend metodlar)',
                ],
                note: 'Excel və ya Power BI kimi vasitələrdən istifadə edərək bu analizləri vizuallaşdırmağı öyrənin.',
            },
            {
                id: 5,
                title: '5. Sənədləşmə və arxivləşdirmə mədəniyyətinizi inkişaf etdirin',
                content: 'Mühasibin işi yalnız rəqəmlərlə yox, sənədlərlə də sıx əlaqəlidir. İstənilən əməliyyatın arxasında rəsmi sənəd durmalıdır. Öyrənməli olduğunuz sənədlər:',
                items: [
                    'Qaimələr, hesab-fakturalar',
                    'Bank çıxarışları',
                    'Əmək haqqı cədvəlləri',
                    'Əsas vəsait aktları və digər daxili sənədlər',
                ],
                note: 'Fayl strukturu qurun, sənədləri düzgün adlandırın və saxlayın – bu sizin etibarlılığınızı artırar.',
            },
            {
                id: 6,
                title: '6. Etika və peşəkar davranış prinsiplərinə əməl edin',
                content: 'Mühasibin etik baxımdan aşağıdakı dəyərlərə malik olmalı, özündə inkişaf etdirməlidir:',
                items: [
                    'Dəqiqlik – Səhvsiz qeydiyyat və hesabat',
                    'Məsuliyyət – Vaxtında və düzgün sənədləşmə',
                    'İnkişaf – Daim yenilənən bilik və bacarıq',
                    'Məlumatların məxfiliyinə əməl edin',
                    'Korrupsiya, "ikili uçot" kimi hallardan uzaq olun',
                    'Rəhbərliyə və müfəttişlərə dəqiq və şəffaf məlumat təqdim edin',
                    'Səhvinizi gizlətməyin — onu vaxtında düzəltmək daha doğrudur',
                ],
                note:'bos',

            },
            {
                id: 7,
                title: '7. Davamlılıq və özünüinkişaf yolunu seçin',
                content: 'Peşəkar mühasib olmaq üçün daim öyrənmək şərtdir. Özünüzə illik inkişaf planı qurun:',
                items: [
                    'Hər ay bir yeni mövzu öyrənin (amortizasiya, vergi güzəştləri, inventarizasiya və s.)',
                    'Vebinar və seminarları izləyin',
                    'Peşəkar forumlara qoşulun',
                    'PMS, ACCA, CIMA, CPA kimi beynəlxalq sertifikatlara baxın',
                ],
                note:'bos',

            },
        ],
    },
    {
        id: 2,
        image: '/src/assets/blogs/blog2.png',
        title: 'Yeni başlayan HR (kadr kargüzarı) mütəxəssisləri üçün karyera məsləhətləri',
        description: 'Kadr kargüzarı və əmək haqqının hesablanması hər bir təşkilatın arxa planda dayanan, lakin çox vacib olan sahələridir. Bu sahələrdə çalışan mütəxəssislər əməkdaşların sənədləşməsi, maaşların düzgün hesablanması və əmək qanunvericiliyinə uyğunluq kimi kritik funksiyaları yerinə yetirirlər. Aşağıdakı məsləhətlər sizə özünüzü inkişaf etdirmək və peşəkar karyera qurmaqda yardımçı olacaq.',
        modules: [
            {
                id: 1,
                title: '1. Əmək qanunvericiliyinin əsaslarını mütləq öyrənin',
                content: 'Kadr işinin əsasını Əmək Məcəlləsi təşkil edir. Ona görə də ilk növbədə aşağıdakı sahələri yaxşı öyrənməlisiniz:',
                items: [
                    'Əmək müqaviləsinin bağlanması, dəyişdirilməsi (ƏM: 9-12, 42-44, 45, 47, 46, 48, 49, 51, 52, 53, 57, 95-99)',
                    'Məzuniyyət (ƏM: 110-113, 114-116, 131-138, 139-142, 122-124, 125-128)',
                    'Əmək qabiliyyətinin itirilməsi (ƏM: 225, "Sığortaolunanlar üçün xəstəlik vərəqələrinin elektron sənəd formasında tərtib edilməsi qaydası haqqında təlimat"ın təsdiq edilməsi barədə AR NK Qərarı, 8 Yanvar 1993-cü il, N9)',
                    'Ezamiyyə (İşçilərin Ezamiyyə Qaydaları"nın təsdiq edilməsi haqqında Mal. Naz.-nin Kollegiya Qərarı, N Q-01, 18 yanvar 2012-ci il, Ezamiyyə xərclərinin normaları haqqında AR NK-nin Qərarı, N14, 25 Yanvar 2008-ci il)',
                    'Artıq işləmə (ƏM: 99-102, 164, 165)',
                    'İş şəraitində dəyişikliklər (ƏM: 56-62)',
                    'Əmək müqaviləsinin xitamı (ƏM: 68-72, 73-76, 78-80, 143-146)',
                    'Əmək haqqı (ƏM: 154-155, 156-158, 169, 171, 172-176, 177-179,VM: 98, 102, 150, SSHQ. 14, 14-1, 15, İTSHQ: 9, 15-10, 15-11, Orta əmək haqqı hesablanarkən nəzərə alınan və alınmayan ödənclərin müəyyən edilməsi barədə Nazirlər Kabinetinin 2000-ci il 15 iyul tarixli, 126 nömrəli qərarı)',
                    'İntizam tədbirləri və əsaslandırılmış xəbərdarlıqlar'
                ],
                note: 'Əmək Məcəlləsinin son versiyasını çap edib istifadəçi qeydləri ilə oxuyun. Hər maddənin yanında praktiki nümunələr yazın.'
            },
            {
                id: 2,
                title: '2. Əmək müqaviləsi bildirişi və ƏMAS sistemi ilə iş bacarığı',
                content: 'Yeni başlayan kadr kargüzarlarının bilməli olduğu əsas praktiki bacarıqlardan biri də ƏMAS sistemi üzərindən əmək müqavilələrinin göndərilməsi və izlənməsidir. Öyrənməli olduğunuz sistemlər:',
                items: [
                    'www.e-gov.az, e-social.gov.az- Əmək müqaviləsi bildirişi sistemi',
                    'ASAN Login / E-imza ilə daxil olma qaydası',
                    'Yeni müqavilə qeydiyyatı, dəyişiklik və xitam vermə funksiyaları',
                    'Əmək kitabçası əvəzi olan məlumatların idarə olunması'
                ],
                note: 'Real və ya demo mühitdə müqavilə bildirişi yaratmaq məşqləri edin.'
            },
            {
                id: 3,
                title: '3. Əmək haqqının hesablanması qaydalarını praktiki öyrənin',
                content: 'Əmək haqqı sahəsi yalnız "maaşın hesabatı" deyil. Bu, əmək, vergi və sosial qanunvericiliyin kəsişdiyi mürəkkəb bir sahədir. Öyrənilməli əsas mövzular:',
                items: [
                    'Tarif maaş, saatlıq və aylıq əməkhaqqı sistemləri',
                    'Gecikmələr, artıq iş saatları, gecə növbəsi əlavələri',
                    'Vergi və sosial tutulmalar (DSMF, İşsizlik, Tibbi sığorta, Gəlir vergisi və s.)',
                    'Əmək haqqı cədvəlləri, tabel və məzuniyyət haqqı hesablanması',
                    'Ezamiyyə, mükafat və kompensasiyalar'
                ],
                note: 'Excel proqramında əmək haqqı hesablama cədvəli yaratmaqla təcrübə toplayın.'
            },
            {
                id: 4,
                title: '4. Kadr sənədlərinin idarə olunmasını və arxivləşməni öyrənin',
                content: 'Kadr işi-sənədləşmə işidir. Sizin yaratdığınız hər sənəd potensial hüquqi sənəd sayılır. Odur ki, əsas sənədlər:',
                items: [
                    'Əmək müqavilələri və əlavələri',
                    'Əmr formaları(işə qəbul, məzuniyyət, ezamiyyət, intizam tənbehi və s.)',
                    'Tabel(iş vaxtının uçotu)',
                    'Şəxsi işlər və şəxsi anketlər',
                    'İşçi heyəti üzrə əmrlərin jurnalı'
                ],
                note: 'Sənədləri fiziki və elektron formada arxivləmək üçün sistemli metodlar qurun.'
            },
            {
                id: 5,
                title: '5. Əməkdaşlarla etik baxımından düzgün münasibət qurun',
                content: 'İnsan resursları mütəxəssisi- həm əməkdaşların, həm də rəhbərliyin etibar etdiyi bir fiqurdur. Buna görə sizdən:',
                items: [
                    'Sakit və peşəkar ünsiyyət',
                    'Hüquqi məsələlərdə obyektiv yanaşma',
                    'Məlumatların gizliliyinə ciddi riayət',
                    'Konfliktlərin idarə olunmasında balanslı mövqe',
                ],
                note: 'HR olaraq sizin sözünüz təkcə kadr əmrinə yox, insan psixologiyasına da təsir edir. Bu məsuliyyəti anlayın.'
            }, {
                id: 6,
                title: '6. Təlimlərdə və sertifikat proqramlarında iştirak edin',
                content: 'Yeni başlayan biri üçün həm nəzəri, həm də praktiki bilikləri birləşdirmək vacibdir. Aşağıdakı mövzularda təlimlərdə iştirak etməyiniz tövsiyə olunur:',
                items: [
                    'Əmək qanunvericiliyi və sənədləşmə',
                    'E-gov portalının istifadə qaydaları',
                    'Əmək haqqı uçotu və DSMF hesabatları',
                    'İnsan resurslarının idarə edilməsi (HR menecment)',
                ],
                note: 'Peşəkar olmaq istəyirsinizsə, HR üzrə beynəlxalq sertifikatlara da (SHRM, CIPD və s.) maraq göstərə bilərsiniz.'
            },
            {
                id: 7,
                title: '7. Əməkdaşların məlumat bazasını idarə etməyi öyrənin',
                content: 'Yaxşı HR mütəxəssisi əməkdaşlarla bağlı tam, dəqiq və yenilənmiş informasiya bazasına sahib olmalıdır:',
                items: [
                    'İşə qəbul tarixləri',
                    'Əmək haqqı dəyişiklikləri',
                    'Təlim və inkişaf planları',
                    'Məzuniyyət günləri və balansları',
                ],
                note: 'Bunları ya Excel ilə, ya da HRM proqramları ilə idarə etmək üçün struktur qurmağı öyrənin.'
            }
        ],
        result: 'Qısası əmək haqqı və kadr sahəsi hüquqi, texniki və insani biliklərin bir araya gəldiyi unikal bir sahədir. Əgər: Əmək qanunvericiliyini bilirsinizsə, Prosesləri sənədləşdirə bilirsinizsə, İnsanlarla düzgün ünsiyyət qura bilirsinizsə, onda bu sahədə uzaqgörən bir HR mütəxəssisi kimi inkişaf edə bilərsiniz.'
    }
]