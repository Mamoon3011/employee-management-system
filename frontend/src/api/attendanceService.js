
import axiosInstance from "./axiosConfig";

const checkIn = async () => {
    const response = await axiosInstance.post("/attendance/check-in");
    return response.data;
};

const checkOut = async () => {
    const response = await axiosInstance.post("/attendance/check-out");
    return response.data;
};

const getMyAttendance = async () => {
    const response = await axiosInstance.get("/attendance/my");
    return response.data;
};

const attendanceService = {
    checkIn,
    checkOut,
    getMyAttendance
};

export default attendanceService;
