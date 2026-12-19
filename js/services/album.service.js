import { API } from "../config/api.config.js";

export async function getAllAlbums() {
    try {
        const res = await fetch(`${API}/albums`);
        return res.json();
    } catch (error) {
        console.error(error);
    }
}