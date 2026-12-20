import axios from "../lib/axios";

export type ResponseType = "enquiry" | "registration" | "general";

export type ResponsePayload = {
  name: string;
  email: string;
  phone: string;
  responseType: ResponseType;
  message?: string;
  course?: string;
  qualification?: string;
};

export const submitResponse = async (payload: ResponsePayload) => {
  const response = await axios.post("/response", payload);
  return response.data;
};

export const submitContactResponse = (payload: Omit<ResponsePayload, "responseType" | "course" | "qualification">) =>
  submitResponse({ ...payload, responseType: "general" });

export const submitAdmissionResponse = (
  payload: Omit<ResponsePayload, "responseType"> & { course: string; qualification: string },
) => submitResponse({ ...payload, responseType: "registration" });
