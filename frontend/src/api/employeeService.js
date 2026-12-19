
import axiosInstance from "./axiosConfig";

// Get the logged-in employee's profile
const getMyProfile = async () => {
  const response = await axiosInstance.get("/employees/me");
  return response.data;
};

// Get all employees
const getAll = async (search = "") => {
  return axiosInstance.get("/employees", {
    params: search ? { search } : {}
  });
};

// Get dashboard statistics
const getStats = async () => {
  return axiosInstance.get("/employees/stats");
};

const employeeService = {
  getMyProfile,
  getAll,
  getStats
};

export default employeeService;
