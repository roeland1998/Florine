import { loadContent, showError } from "./content.js";

const contact = document.querySelector("#contact-content");

try {
    const content = await loadContent("../content/contact.json");
    const title = document.createElement("h1");
    title.className = "regular bold";
    title.textContent = content.title;

    const introduction = document.createElement("p");
    introduction.className = "regular light";
    introduction.textContent = content.introduction;

    const quote = document.createElement("blockquote");
    quote.className = "light-sier";
    quote.textContent = content.quote;

    const attribution = document.createElement("p");
    attribution.className = "regular light";
    attribution.textContent = `— ${content.quote_author}`;

    const heading = document.createElement("h2");
    heading.className = "regular bold";
    heading.textContent = content.contact_heading;

    const action = content.email
        ? document.createElement("a")
        : document.createElement("span");
    action.className = "blok-speciaal button-brown contact";
    action.textContent = content.email_label;
    if (content.email) {
        action.href = `mailto:${content.email}`;
    } else {
        action.setAttribute("aria-disabled", "true");
    }

    contact.replaceChildren(title, introduction, quote, attribution, heading, action);
    document.title = `${content.title} | Florine Helmus`;
} catch (error) {
    showError(contact, error);
} finally {
    contact.setAttribute("aria-busy", "false");
}
