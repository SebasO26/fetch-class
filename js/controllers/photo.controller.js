import { getAllPhotos } from "../services/photo.service.js";

export async function loadPhotos() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('album');
    const photoList = document.getElementById('photo-list');
    const photoCount = document.getElementById('photo-count');

    const photos = await getAllPhotos();

    const photosById = photos.filter(p => p.albumId == id);

    photoCount.textContent = photosById.length
    for (const photo of photosById) {
        photoList.innerHTML += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="card photo-card shadow-sm h-100">

                <img src="${photo.thumbnailUrl}" class="photo-image"
                    alt="Vista de la ciudad" data-bs-toggle="modal" data-bs-target="#photoModal">

                <div class="card-body">
                    <h6 class="photo-title mb-2">
                        ${photo.title}
                    </h6>
                </div>

            </div>
        </div>
        `
    }
}