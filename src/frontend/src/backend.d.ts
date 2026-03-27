import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Inquiry {
    destination: string;
    fullName: string;
    numberOfTravelers: bigint;
    message: string;
    emailAddress: string;
    phoneNumber: string;
    preferredMonth: string;
}
export interface backendInterface {
    getAllInquiries(): Promise<Array<Inquiry>>;
    submitInquiry(fullName: string, emailAddress: string, phoneNumber: string, destination: string, numberOfTravelers: bigint, preferredMonth: string, message: string): Promise<void>;
}
