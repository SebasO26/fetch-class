import { API } from "../config/api.config.js";

export async function getAllComments() {
    try {
        const res = await fetch(`${API}/comments`)
        return res.json();
    } catch (error) {
        console.error(error)
    }
}