

export interface Course {
    courseId: number;
    courseName: string;
    courseDuration: string;
    courseDescription: string;
    subjects: Subject[];
}

export interface Subject {
    subjectId: number;
    subjectName: string;
    subjectDescription: string;
    modules: Module[];
}

export interface Module {
    moduleId: number;
    moduleName: string;
    moduleDescription?: string;
    topics: string[];
    materialsLinks: string[];
    youtubeLinks: string[];
}

export enum UserType {
    Admin = "Admin",
    Student = "Student",
    Guest = "Guest",
    HR = "HR",
    Manager = "Manager",
    Developer = "Developer",
    Tester = "Tester",
    Designer = "Designer",
    Analyst = "Analyst",
}

export interface User {
    id:number;
    name:string;
    age:number;
}