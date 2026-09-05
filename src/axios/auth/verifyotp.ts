import axiosInstance from "../axios-instance";

export const verifyOTP = async (email: string, otp: string) => {
    const { data } = await axiosInstance.post("auth/verify-otp", {email, otp});
    return data;
}