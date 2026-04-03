export interface About {
    title: "string",
    content: "string"
}
export interface MissionAndVisions {
    missionAndVisionTitle: "string",
    missionAndVisionContent: "string",
    missionAndVisionIcon: "string"
}
export interface Policies {
    policyTitle: "string",
    policyContent: "string",
    policyIcon: "string"
}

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

//*----------------------------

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
    note?: string
    // lastnote?:string
};

//*----------------------------
export interface Student {
    id: number
    name: string
    certificateNumber: string
    certificateType: string
    training: string
    trainingPeriod: string
    issueDate: string
}

//*----------------------------


export interface Trainers {
    id: number
    image: string
    name: string
    position: string      // "Təlimçi" yazısı
    description: string
    modules?: Module[]    // sonra doldurursan
    videoUrl?: string
}

interface Module {
    id: number
    title: string
    content: string
    items: string[]
    note?: string
}

//*----------------------------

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
    tecrube?: string
    price: number
}
