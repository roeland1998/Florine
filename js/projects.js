import { loadContent, showError } from "./content.js";

const projectList = document.querySelector("#project-list");

try {
    const content = await loadContent("../content/projects.json");
    if (!Array.isArray(content.projects)) {
        throw new Error("De projectenlijst is ongeldig.");
    }

    const cards = content.projects.map((project) => {
        if (!project.id || !project.title || !project.description || !project.cover) {
            throw new Error("Een project mist een id, titel, paragraaf of omslagfoto.");
        }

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
        const detailUrl = new URL("../project-format.html", import.meta.url);
        detailUrl.searchParams.set("project", project.id);
        detailLink.href = detailUrl.href;
        text.append(textContent, detailLink);

        const cover = document.createElement("div");
        cover.className = "kaart-foto";
        const image = document.createElement("img");
        image.src = project.cover;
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
