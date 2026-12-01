import axios from "axios";
import { grantsData } from "../data/grants";
import { loansData } from "../data/loans";
import { partnersData } from "../data/partners";
import { restaurantBenefitsInfo } from "../data/restaurants";
import { allServices } from "../data/services";

// Configured Axios instance ready for future Spring Boot REST API integration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
  },
  timeout: 10000
});

// Cooperative API Service Layer
export const CooperativeService = {
  // Get all 8 core services
  async getServices() {
    try {
      // Future Spring Boot endpoint: GET /api/v1/services
      // const response = await apiClient.get("/services");
      // return response.data;
      return Promise.resolve(allServices);
    } catch (error) {
      console.warn("API Service fallback to local data:", error);
      return allServices;
    }
  },

  // Get financial grants
  async getGrants() {
    try {
      // Future Spring Boot endpoint: GET /api/v1/grants
      return Promise.resolve(grantsData);
    } catch (error) {
      return grantsData;
    }
  },

  // Get loans
  async getLoanInfo() {
    try {
      // Future Spring Boot endpoint: GET /api/v1/loans
      return Promise.resolve(loansData);
    } catch (error) {
      return loansData;
    }
  },

  // Get partnerships & insurance offers
  async getPartnerships() {
    try {
      // Future Spring Boot endpoint: GET /api/v1/partnerships
      return Promise.resolve(partnersData);
    } catch (error) {
      return partnersData;
    }
  },

  // Get restaurant offers
  async getRestaurantOffers() {
    try {
      // Future Spring Boot endpoint: GET /api/v1/restaurants
      return Promise.resolve(restaurantBenefitsInfo);
    } catch (error) {
      return restaurantBenefitsInfo;
    }
  },

  // Submit contact message (mock submission for frontend, ready for Spring Boot POST)
  async submitContactMessage(contactData) {
    try {
      // Future Spring Boot endpoint: POST /api/v1/contact
      // const response = await apiClient.post("/contact", contactData);
      // return response.data;
      
      // Simulate network request delay for realistic UI feedback
      await new Promise(resolve => setTimeout(resolve, 800));
      return {
        success: true,
        message: "تم استلام رسالتكم بنجاح في الواجهة الأمامية. سيتم ربط الخادم الخلفي (Spring Boot) قريباً.",
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        message: "حدث خطأ أثناء الاتصال بالخادم."
      };
    }
  }
};
