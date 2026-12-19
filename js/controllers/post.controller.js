import { getAllPost } from "../services/post.service.js";
import { getUser } from "../services/user.service.js";

export async function loadPosts() {
    const postList = document.getElementById('post-list');

    const posts = await getAllPost()

    for (const post of posts) {
        const user = await getUser(post.userId);
        postList.innerHTML += `

        <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm">

                <div class="card-body">

                    <!-- Identificadores -->
                    <div class="d-flex justify-content-between mb-3">
                        <span class="badge bg-primary">
                            ${post.id}
                        </span>

                        <span class="text-muted small">
                            ${user.name}
                        </span>
                    </div>

                    <!-- Título -->
                    <h5 class="card-title fw-bold">
                        ${post.title}
                    </h5>

                    <!-- Contenido -->
                    <p class="card-text text-muted">
                        ${post.body}
                    </p>

                </div>

                <!-- Acciones -->
                <div class="card-footer bg-white border-0">
                    <div class="d-flex justify-content-end gap-2">

                        <button class="btn btn-outline-primary btn-sm">
                            Ver más
                        </button>

                        <button class="btn btn-outline-danger btn-sm">
                            Eliminar
                        </button>

                    </div>
                </div>

            </div>
        </div>

        `
    }
}