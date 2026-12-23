export async function loadContent(path) {
    const response = await fetch(new URL(path, import.meta.url), { cache: "no-store" });
    if (!response.ok) {
        throw new Error(`Content ophalen mislukt (${response.status}): ${path}`);
    }
    return response.json();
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
    if (path.startsWith(repositoryPath) && !window.location.pathname.startsWith(repositoryPath)) {
        return path.slice(repositoryPath.length);
    }
    return path;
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
