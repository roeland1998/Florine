import { createPhotoGroup, loadContent, showError } from "./content.js";

const header = document.querySelector("#project-header");
const gallery = document.querySelector("#project-gallery");

function slugify(value) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

try {
    const projects = await loadContent("../content/projects.json");
    if (!Array.isArray(projects) || projects.length === 0) {
        throw new Error("Er zijn nog geen projecten gepubliceerd.");
    }

    const requestedProject = new URLSearchParams(window.location.search).get("project");
    const project = requestedProject
        ? projects.find((item) => item.slug === requestedProject || item.id === requestedProject || slugify(item.title) === requestedProject)
        : projects[0];
    if (!project) {
        throw new Error("Dit project bestaat niet (meer).");
    }

    const title = document.createElement("h1");
    title.className = "regular bold";
    title.textContent = project.title;
    const description = document.createElement("p");
    description.className = "regular light";
    description.textContent = project.description;
    const titleGroup = document.createElement("div");
    titleGroup.className = "project-titels";
    titleGroup.append(title, description);
    header.replaceChildren(titleGroup);

    if (!Array.isArray(project.gallery)) {
        throw new Error("De inhoud van dit project is ongeldig.");
    }

    const photoGroups = project.gallery.map((group) => createPhotoGroup(group.photos, project.title));
    gallery.replaceChildren(...photoGroups);
    document.title = `${project.title} | Florine Helmus`;
} catch (error) {
    showError(header, error);
} finally {
    header.setAttribute("aria-busy", "false");
    gallery.setAttribute("aria-busy", "false");
}
