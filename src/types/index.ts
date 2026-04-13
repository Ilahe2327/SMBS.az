export interface About {
    title: string,
    content: string
}
export interface MissionAndVisions {
    missionAndVisionTitle: string,
    missionAndVisionContent: string,
    missionAndVisionIcon: string
}
export interface Policies {
    policyTitle: string,
    policyContent: string,
    policyIcon: string
}

export interface Blogs {
    blogId: number
    blogTitle: string
    blogDescription: string
    result: string
    blogImage: string
    blogModules: string
}
export interface BlogModules {
    blogModuleBlogId: number
    blogModuleContent: string
}
// interface Module {
//     id: number
//     title: string
//     content: string
//     items: string[]
//     note?: string
// }

//*----------------------------

// export type CareerTip = {
//     id: number;
//     order: number;
//     title: string;
//     content: string;
//     items: string[];
//     values?: object[];
//     note?: string
//     // lastContent?:string;
// };

// export type CareerAdvice = {
//     id: number;
//     slug: string;
//     category: string;
//     title: string;
//     content: string;
//     description: string;
//     tips: CareerTip[];
//     lastContent?: string;
//     lastitems?: string[];
//     note?: string
//     // lastnote?:string
// };

export interface CareerAdvice {
    id: number
    title: string
    description: string
    content: string
    created: string
    duration: string
}
//*----------------------------
export interface Student {
    studentNameAndSurname: string,
    studentCertificateNumber: string,
    studentCertificateType: string,
    studentCertificateTraining: string,
    studentTrainingTime: string,
    studentCertificateGivingTime: string
}

//*----------------------------

// export interface Trainers {
//     id: number
//     image: string
//     name: string
//     position: string      // "Təlimçi" yazısı
//     description: string
//     modules?: Module[]    // sonra doldurursan
//     videoUrl?: string
// }
export interface Trainers {
    trainerId: number
    trainerNameAndSurname: string
    trainerDescription: string
    trainerImgUrl: string
    trainerTrainingVideoUrl: string
    trainerTrainingPrograms: string
}
// interface Module {
//     id: number
//     title: string
//     content: string
//     items: string[]
//     note?: string
// }

//*----------------------------

// export interface Training {
//     id: number
//     image?: string
//     title: string
//     description: string
//     duration: string
//     groupSize: string
//     language: string
//     address: string
//     jobOpportunity?: string
//     sertifikat?: string
//     schedule: string
//     topics: string
//     category: string
//     format: string
//     teacher?: string
//     nameTitle?: string
//     tecrube?: string
//     price: number
// }

export interface Training {
    trainingId: number
    trainingTitle: string,
    trainingDescription: string,
    trainingDuration: string,
    trainingGroupSize: string,
    trainingLanguage: string,
    trainingImage: boolean | string,
    trainingAbout: string,
    trainingCoveredTopics: string,
    trainingSchedule: string,
    trainingAddress: string,
    trainingWorkOpportunity: string,
    trainingFormat: string,
    trainingPrice: number,
    trainingTeacher: string,
    trainingTeacherCertificate: string
}

export interface TrainingPrograms {
    trainingProgramId: number,
    trainingProgramTitle: string,
    trainingProgramDescription: string,
    trainingProgramTrainerId: number
}

export interface ProgramDownloading {
    programDownloadingName: string,
    programDownloadingSurname: string,
    programDownloadingEmail: string,
    programDownloadingBrochureTitle: string,
    programDownloadingPhoneNumber: string
}

export interface Applyments {
    nameAndSurname: string,
    phoneNumber: string,
    email: string,
    trainingName: string,
    type: number
}

export interface Contacts {
    contactPhoneNumber: string,
    contactEmail: string,
    contactLocation: string
}

export interface Message {
    messageNameAndSurname: string,
    messageEmail: string,
    messagePhoneNumber: string,
    messageSubject: string,
    messageContent: string
}