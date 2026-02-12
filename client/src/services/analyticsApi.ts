import {api} from "./api";

export const fetchSummary = () => api.get("/analytics/summary");
