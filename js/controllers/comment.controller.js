import { getAllComments } from "../services/comment.service.js";
import { getPost } from "../services/post.service.js";

export async function loadComments() {
    const commentsContainer = document.getElementById('commentsContainer');

    const comments = await getAllComments();

    for (const comment of comments) {
        const post = await getPost(comment.postId);
        commentsContainer.innerHTML += `

        <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm">

                <div class="card-body">

                    <!-- Identificadores -->
                    <div class="d-flex justify-content-between mb-3">
                        <span class="badge bg-primary">
                            ${comment.id}
                        </span>

                        <span class="badge bg-secondary">
                            Publicación ${post.title}
                        </span>
                    </div>

                    <!-- Nombre -->
                    <h5 class="card-title fw-bold">
                        ${comment.name}
                    </h5>

                    <!-- Correo -->
                    <p class="text-muted small mb-3">
                        <i class="bi bi-envelope"></i>
                        ${comment.email}
                    </p>

                    <!-- Contenido -->
                    <p class="card-text">
                        ${comment.body}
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