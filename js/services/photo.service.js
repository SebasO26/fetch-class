import { API } from './../config/api.config.js';

export async function getAllPhotos() {
    try {
        const res = await fetch(`${API}/photos`);
        return res.json();
    } catch (error) {
        console.error(error);
    }
}