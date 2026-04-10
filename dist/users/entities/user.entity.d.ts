export declare enum UserRole {
    ADMIN = "admin",
    AGENT = "agent"
}
export declare class User {
    id: string;
    username: string;
    password?: string;
    fullName: string;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
}
