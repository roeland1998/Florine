import { getImageUrl, loadContent, normalizeProjects, showError } from "./content.js";

const projectList = document.querySelector("#project-list");

try {
    const projects = normalizeProjects(await loadContent("../content/projects.json"));

    const slugs = new Set();
    const cards = projects.map((project) => {
        if (!project.slug || !project.title || !project.description || !project.cover) {
            throw new Error("Een project mist een URL-slug, titel, paragraaf of omslagfoto.");
        }
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) {
            throw new Error(`De URL-slug “${project.slug}” is ongeldig of dubbel gebruikt.`);
        }
        slugs.add(project.slug);

        const article = document.createElement("article");
        article.className = "projectkaart";

        const text = document.createElement("div");
        text.className = "kaart-titel";
        const textContent = document.createElement("div");
        const title = document.createElement("h2");
        title.className = "blok";
        title.textContent = project.title;
        const description = document.createElement("p");
        description.className = "regular light";
        description.textContent = project.description;
        textContent.append(title, description);

        const detailLink = document.createElement("a");
        detailLink.className = "blok-speciaal button-brown";
        detailLink.textContent = "See More";
        detailLink.href = window.location.hostname.endsWith("github.io")
            ? `/Florine/project-format.html?project=${encodeURIComponent(project.slug)}`
            : `/projecten/${encodeURIComponent(project.slug)}`;
        text.append(textContent, detailLink);

        const cover = document.createElement("div");
        cover.className = "kaart-foto";
        const image = document.createElement("img");
        image.src = getImageUrl(project.cover);
        image.alt = `${project.title} — omslagfoto`;
        image.loading = "lazy";
        cover.append(image);

        article.append(text, cover);
        return article;
    });

    projectList.replaceChildren(...cards);
} catch (error) {
    showError(projectList, error);
} finally {
    projectList.setAttribute("aria-busy", "false");
}
