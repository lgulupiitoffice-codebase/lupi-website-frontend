import axiosInstance from "../axios-instance"

export const resetPassword = async(email: string, password: string)=>{
    const { data } = await axiosInstance.patch("auth/reset-password", {email, password});
    return data;
}