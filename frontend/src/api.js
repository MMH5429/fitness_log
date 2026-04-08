import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const addWorkout = (data) => axios.post(`${API_URL}/workouts`, data);
export const getWorkouts = (type) => {
    const url = type ? `${API_URL}/workouts?type=${type}` : `${API_URL}/workouts`;
    return axios.get(url);
};
export const getPRs = () => axios.get(`${API_URL}/workouts/prs`);
export const getSummary = () => axios.get(`${API_URL}/workouts/summary`);