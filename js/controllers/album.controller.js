import { getAllAlbums } from "../services/album.service.js";
import { getUser } from "../services/user.service.js";

export async function loadAlbums() {
    const albumList = document.getElementById('album-list');
    const albumCount = document.getElementById('album-count');
    const albums = await getAllAlbums();

    albumCount.textContent = `${albums.length} Álbumes`

    for (const album of albums) {
        const user = await getUser(album.userId);
        albumList.innerHTML += `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card border-0 shadow-sm h-100">
                    <div class="card-body p-4">

                        <div class="d-flex justify-content-between mb-3">
                            <div class="bg-primary bg-opacity-10 rounded-3 p-3">
                                <span class="fs-2">📷</span>
                            </div>
                            <span class="badge bg-light text-secondary align-self-start">
                                ${album.id}
                            </span>
                        </div>

                        <h5 class="fw-bold mb-3">
                            ${album.title}
                        </h5>

                        <p class="text-muted mb-0">
                            <small>Usuario: ${user.name} </small>
                        </p>

                    </div>
                    <div class="card-footer bg-white border-0 px-4 pb-4">
                        <a class="btn btn-outline-primary w-100" href="photo.html?album=${album.id}">
                            Ver álbum
                        </a>
                    </div>
                </div>
            </div>
        `
    }
}