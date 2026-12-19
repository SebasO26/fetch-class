import { API } from "../config/api.config.js";

export async function getAllPost() {
    try {
        const res = await fetch(`${API}/posts`);
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function getPost(id) {
    try {
        const res = await fetch(`${API}/posts/${id}`);
        return res.json();
    } catch (error) {
        console.error(error);
    }
}