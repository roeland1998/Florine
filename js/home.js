import { createPhotoGroup, loadContent, showError } from "./content.js";

const gallery = document.querySelector("#home-gallery");

try {
    const content = await loadContent("../content/home.json");
    if (!Array.isArray(content.gallery)) {
        throw new Error("De homepage-galerij is ongeldig.");
    }

    const items = content.gallery.map((item) => createPhotoGroup(item.photos, "Portfoliofoto"));
    gallery.replaceChildren(...items);
} catch (error) {
    showError(gallery, error);
} finally {
    gallery.setAttribute("aria-busy", "false");
}
