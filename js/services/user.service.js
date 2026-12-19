import { API } from "./../config/api.config.js";

export async function getAllUsers() {
    try {
        const res = await fetch(`${API}/users`);
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function getUser(id) {
    try {
        const res = await fetch(`${API}/users/${id}`);
        return res.json();
    } catch (error) {
        console.error(error)
    }
}

export async function createUser(user) {
    try {
        const res = await fetch(`${API}/users`, {
            method: "POST"
        })
    } catch (error) {
        console.error(error);
    }
}