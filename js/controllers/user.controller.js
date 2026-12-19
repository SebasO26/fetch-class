import { getAllUsers } from "./../services/user.service.js";

export async function loadUsers() {
    const tbody = document.getElementById('tbody');

    const users = await getAllUsers();
    users.forEach(user => {
        tbody.innerHTML += `
        <tr>
            <th>${user.id}</th>
            <th>${user.name}</th>
            <th>${user.email}</th>
            <th>${user.address.street} ${user.address.suite} ${user.address.city}</th>
            <th>
                <button class="btn btn-danger">Eliminar</button>
                <button class="btn btn-warning">Editar</button>
            </th>
        </tr>
        `
    });
}