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
    const content = await loadContent("../content/projects.json");
    if (!Array.isArray(content.projects) || content.projects.length === 0) {
        throw new Error("Er zijn nog geen projecten gepubliceerd.");
    }

    const requestedProject = new URLSearchParams(window.location.search).get("project");
    const project = requestedProject
        ? content.projects.find((item) => item.id === requestedProject || slugify(item.title) === requestedProject)
        : content.projects[0];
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

    if (!Array.isArray(project.sections)) {
        throw new Error("De inhoud van dit project is ongeldig.");
    }

    const sections = project.sections.map((section) => {
        const block = document.createElement("section");
        block.className = "project-galerijblok";

        if (section.heading || section.paragraph) {
            const text = document.createElement("div");
            text.className = "project-galerijtekst regular";
            if (section.heading) {
                const heading = document.createElement("h2");
                heading.className = "bold";
                heading.textContent = section.heading;
                text.append(heading);
            }
            if (section.paragraph) {
                const paragraph = document.createElement("p");
                paragraph.className = "light";
                paragraph.textContent = section.paragraph;
                text.append(paragraph);
            }
            block.append(text);
        }

        block.append(createPhotoGroup(section.photos, project.title));
        return block;
    });
    gallery.replaceChildren(...sections);
    document.title = `${project.title} | Florine Helmus`;
} catch (error) {
    showError(header, error);
} finally {
    header.setAttribute("aria-busy", "false");
    gallery.setAttribute("aria-busy", "false");
}
