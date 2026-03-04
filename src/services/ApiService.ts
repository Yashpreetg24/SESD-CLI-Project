import axios from 'axios';

export class ApiService {
    /**
     * Make a GET request to a given URL
     * @param url The URL to fetch
     * @returns The data from the response
     */
    static async get<T>(url: string): Promise<T> {
        try {
            const response = await axios.get<T>(url);
            return response.data;
        } catch (error: any) {
            if (axios.isAxiosError(error)) {
                throw new Error(`API Error: ${error.message} (Status: ${error.response?.status})`);
            }
            throw new Error(`An unexpected error occurred: ${error.message}`);
        }
    }
}
