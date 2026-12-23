# Sveltia CMS gebruiken

De CMS-inlog staat op `https://roeland1998.github.io/Florine/admin/`.

## Inloggen

Sveltia CMS slaat wijzigingen op in de GitHub-repository `roeland1998/Florine`. Log in met GitHub en geef het CMS een GitHub-token met toegang tot deze repository. Voor een fine-grained token is minimaal **Contents: Read and write** nodig. De GitHub-gebruiker moet schrijfrechten hebben op de repository. Deel het token niet.

Voor toegang door meerdere redacteuren zonder eigen GitHub-token is aanvullende OAuth-configuratie nodig. Daarvoor moet een GitHub App en een OAuth-client worden geregistreerd en gehost; die gegevens zijn niet beschikbaar in de repository.

## Inhoud aanpassen

- **Homepage**: voeg in de fotogalerij een fotogroep toe. Selecteer één of twee foto’s tegelijk. Een groep met twee foto’s blijft samen en wordt naast elkaar getoond. Sleep groepen om de volgorde te wijzigen.
- **Projecten**: open Projecten om een bestaand project te kiezen en aan te passen, of maak daar een nieuw project aan om met een leeg formulier te beginnen. Vul titel, kaartparagraaf, unieke URL-slug en omslagfoto in. Voeg daarna fotogroepen toe aan de detailpagina. Elke groep bevat één of twee tegelijk geselecteerde foto’s; sleep de groepen om de volgorde te wijzigen. Er zijn geen tussenkoppen of tekstonderdelen tussen de foto’s.
- **Contact**: pas de huidige tekst en het citaat aan. Vul ook het e-mailadres in om de knop “Send an email” te laten werken.

Foto’s die via het CMS worden toegevoegd, worden opgeslagen in de map `Flow/`.

## Projectpagina’s en beperking

GitHub Pages serveert statische bestanden en maakt zelf geen nieuw HTML-bestand aan wanneer een project wordt toegevoegd. Elk project gebruikt daarom dezelfde pagina-template, met de gekozen slug in de URL, bijvoorbeeld `project-format.html?project=misschien-bij-jou-thuis`. Het CMS toont projecten afzonderlijk zodat je er één kunt kiezen of een nieuw, leeg project kunt aanmaken. Er wordt geen apart `project-format-*.html`-bestand gegenereerd; het toevoegen en tonen vereist geen buildstap.

De GitHub-repository is openbaar. De website en foto’s blijven dus publiek toegankelijk; toegang tot het CMS om wijzigingen op te slaan vereist daarnaast GitHub-schrijfrechten.
