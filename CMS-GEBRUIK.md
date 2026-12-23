# Sveltia CMS gebruiken

De huidige CMS-inlog staat op `https://roeland1998.github.io/Florine/admin/`. Na de migratie naar Vercel is het CMS bereikbaar op `/admin/` van het Vercel-domein.

## Inloggen

Sveltia CMS slaat wijzigingen op in de GitHub-repository `roeland1998/Florine`. Log in met GitHub en geef het CMS een GitHub-token met toegang tot deze repository. Voor een fine-grained token is minimaal **Contents: Read and write** nodig. De GitHub-gebruiker moet schrijfrechten hebben op de repository. Deel het token niet.

Voor toegang door meerdere redacteuren zonder eigen GitHub-token is aanvullende OAuth-configuratie nodig. Daarvoor moet een GitHub App en een OAuth-client worden geregistreerd en gehost; die gegevens zijn niet beschikbaar in de repository.

## Inhoud aanpassen

- **Homepage**: fotogroepen staan compact en ingeklapt met miniaturen. Open een groep om foto’s te wijzigen; de plusknop opent de Sveltia-mediabibliotheek. Bij een nieuwe groep kun je één of twee foto’s tegelijk selecteren. Een tweetal blijft samen en wordt naast elkaar getoond. Sleep groepen om de volgorde te wijzigen.
- **Projecten**: open Projecten om een bestaand project te kiezen en aan te passen, of maak daar een nieuw project aan om met een leeg formulier te beginnen. Vul titel, kaartparagraaf, unieke URL-slug en omslagfoto in. Voeg daarna fotogroepen toe aan de detailpagina. Elke groep bevat één of twee tegelijk geselecteerde foto’s; de groepen zijn inklapbaar, tonen miniaturen en kunnen worden versleept om de volgorde te wijzigen. Er zijn geen tussenkoppen of tekstonderdelen tussen de foto’s.
- **Contact**: pas de huidige tekst en het citaat aan. Vul ook het e-mailadres in om de knop “Send an email” te laten werken.

Foto’s die via het CMS worden toegevoegd, worden opgeslagen in de map `Flow/`.

## Projectpagina’s en URL’s

De website gebruikt op Vercel nette URL’s zonder `.html`. Een project staat op `/projecten/{slug}`, bijvoorbeeld `/projecten/misschien-bij-jou-thuis`. Vercel leidt die URL intern naar de gedeelde projecttemplate. Een nieuw project hoeft dus geen eigen HTML-bestand te krijgen; de slug wordt door het CMS opgeslagen en door de site gebruikt.

De URL-rewrites en sitemap worden door `vercel.json` en `scripts/generate_sitemap.py` ingesteld. Vercel bouwt de sitemap opnieuw op bij iedere deployment. Zet in de Vercel-projectinstellingen **Enable access to System Environment Variables** aan, zodat de sitemap het productiehostdomein gebruikt. De preview-deployments krijgen een `robots.txt` die indexering blokkeert.

GitHub Pages ondersteunt deze Vercel-rewrites niet. De nette project-URL’s werken daarom pas wanneer de site via Vercel wordt gepubliceerd.

De GitHub-repository is openbaar. De website en foto’s blijven dus publiek toegankelijk; toegang tot het CMS om wijzigingen op te slaan vereist daarnaast GitHub-schrijfrechten.
