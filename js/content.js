export async function loadContent(path) {
    const url = new URL(path, import.meta.url);
    url.searchParams.set("v", Date.now().toString());
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
        throw new Error(`Content ophalen mislukt (${response.status}): ${path}`);
    }
    return response.json();
}

function slugify(value) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

export function normalizeProjects(content) {
    const entries = Array.isArray(content) ? content : content?.projects;
    if (!Array.isArray(entries)) {
        throw new Error("De projectenlijst is ongeldig.");
    }

    return entries.map((project) => {
        if (!project || typeof project.title !== "string") {
            throw new Error("Een project mist een geldige titel.");
        }

        const gallery = project.gallery ?? project.sections?.map(({ photos }) => ({ photos }));
        return {
            ...project,
            slug: project.slug || slugify(project.title),
            gallery
        };
    });
}

export function showError(container, error) {
    const message = document.createElement("p");
    message.className = "content-status error";
    message.setAttribute("role", "alert");
    message.textContent = `De inhoud kon niet worden geladen. Probeer de pagina later opnieuw. (${error.message})`;
    container.prepend(message);
}

export function getImageUrl(path) {
    const repositoryPath = "/Florine/";
    const sitePath = window.location.hostname.endsWith("github.io") ? repositoryPath : "/";
    return `${sitePath}${path.replace(/^\/?Florine\/|^\//, "")}`;
}

export function createPhotoGroup(paths, alt) {
    if (!Array.isArray(paths) || paths.length < 1 || paths.length > 2 || paths.some((path) => typeof path !== "string" || !path)) {
        throw new Error("Een fotogroep moet één of twee geldige foto’s bevatten.");
    }

    const group = document.createElement("div");
    group.className = paths.length === 2 ? "twee" : "foto een";

    for (const [index, path] of paths.entries()) {
        const frame = paths.length === 2 ? document.createElement("div") : group;
        if (paths.length === 2) {
            frame.className = "foto";
        }

        const image = document.createElement("img");
        image.className = "crop-foto";
        image.src = getImageUrl(path);
        image.alt = paths.length === 2 ? `${alt}, foto ${index + 1} van 2` : alt;
        image.loading = "lazy";
        frame.append(image);
        if (paths.length === 2) {
            group.append(frame);
        }
    }

    return group;
}
