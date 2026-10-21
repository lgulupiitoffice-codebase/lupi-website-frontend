import axiosInstance from "../axios-instance";

export interface IDownloadableForm {
  title: string;
  documentUrl: string | null;
  documentPublicId: string | null;
}

export interface Services {
  serviceName: string;
  office: string;
  classification: string;
  transaction: string;
  target: string;

  requirements: {
    requirement: string;
    whereToSecure?: string;
  }[];

  clientSteps: {
    step: string;
    agencyAction: string;
    fees?: number;
    processingTime: string;
    personResponsible: string;
  }[];

  downloadableForms: IDownloadableForm[];
}
export interface ServiceResponse {
  success: boolean;
  message?: string;
  data: Services;
}

export interface servicesResponse {
  success: boolean;
  message?: string;
  data: Services[];
}
/* =========================================================
   CREATE SERVICE API
========================================================= */
export const createService = async (
  formData: FormData,
): Promise<ServiceResponse> => {
  const response = await axiosInstance.post<ServiceResponse>(
    "/service",
    formData,
  );

  return response.data;
};