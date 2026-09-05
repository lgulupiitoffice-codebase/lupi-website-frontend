import axiosInstance from "../axios-instance";

export const getOTP = async ( email: string) => {
    const { data } = await axiosInstance.post("auth/get-otp", {email});
    return data;
}