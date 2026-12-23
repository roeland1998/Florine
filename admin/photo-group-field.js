(() => {
    const { CMS, html } = window;
    const { Component } = CMS.React;

    function getPhotos(value) {
        return Array.isArray(value?.photos) ? value.photos : [];
    }

    function getPhotoUrl(path, getAsset) {
        return typeof getAsset === "function" ? getAsset(path)?.url : undefined;
    }

    class PhotoGroupControl extends Component {
        state = {
            isPicking: false,
            error: ""
        };

        async pickPhotos() {
            const photos = getPhotos(this.props.value);
            const remaining = 2 - photos.length;
            if (remaining < 1 || this.state.isPicking) {
                return;
            }

            this.setState({ isPicking: true, error: "" });
            try {
                const picked = await this.props.pickFile({
                    kind: "image",
                    multiple: remaining === 2,
                    allowURL: false
                });
                if (!picked) {
                    return;
                }

                const selection = Array.isArray(picked) ? picked : [picked];
                if (selection.length > remaining) {
                    throw new Error(`Selecteer maximaal ${remaining} foto${remaining === 1 ? "" : "’s"} voor deze groep.`);
                }
                if (selection.some((item) => typeof item?.value !== "string" || !item.value)) {
                    throw new Error("De selectie bevat geen geldige foto.");
                }

                this.props.onChange({
                    photos: [...photos, ...selection.map((item) => item.value)]
                });
            } catch (error) {
                const message = error instanceof Error ? error.message : "Onbekende fout.";
                this.setState({ error: `Foto’s konden niet worden toegevoegd: ${message}` });
            } finally {
                this.setState({ isPicking: false });
            }
        }

        removePhoto(index) {
            const photos = getPhotos(this.props.value);
            this.props.onChange({
                photos: photos.filter((_, photoIndex) => photoIndex !== index)
            });
        }

        isValid(value) {
            const photos = getPhotos(value);
            return photos.length >= 1
                && photos.length <= 2
                && photos.every((path) => typeof path === "string" && path)
                ? true
                : { error: { message: "Selecteer één of twee foto’s voor deze fotogroep." } };
        }

        renderPhoto(path, index) {
            const imageUrl = getPhotoUrl(path, this.props.getAsset);
            return html`
                <div
                    key=${`${path}-${index}`}
                    style="position: relative; width: 168px; padding: 8px; border: 1px solid #d6d9df; border-radius: 8px; background: #f7f7f8;"
                >
                    ${imageUrl
                        ? html`<img
                            src=${imageUrl}
                            alt=${`Foto ${index + 1}`}
                            style="display: block; width: 150px; height: 110px; object-fit: cover; border-radius: 5px;"
                        />`
                        : html`<div
                            role="img"
                            aria-label=${`Voorbeeld voor foto ${index + 1} niet beschikbaar`}
                            style="display: grid; width: 150px; height: 110px; place-items: center; border-radius: 5px; background: #eceef1; color: #707985; font-size: 12px;"
                        >Voorbeeld niet beschikbaar</div>`}
                    <button
                        type="button"
                        aria-label=${`Foto ${index + 1} verwijderen`}
                        disabled=${this.state.isPicking}
                        onClick=${() => this.removePhoto(index)}
                        style="position: absolute; top: 12px; right: 12px; width: 28px; height: 28px; border: 0; border-radius: 50%; background: #fff; color: #424a55; font-size: 18px; cursor: pointer;"
                    >×</button>
                </div>
            `;
        }

        render() {
            const photos = getPhotos(this.props.value);
            const { classNameWrapper, forID } = this.props;
            const { error, isPicking } = this.state;

            return html`
                <div id=${forID} class=${classNameWrapper}>
                    <div style="display: flex; flex-wrap: wrap; align-items: stretch; gap: 12px;">
                        ${photos.map((path, index) => this.renderPhoto(path, index))}
                        ${photos.length < 2
                            ? html`<button
                                type="button"
                                disabled=${isPicking}
                                onClick=${() => this.pickPhotos()}
                                style="display: flex; width: 168px; min-height: 128px; flex-direction: column; align-items: center; justify-content: center; gap: 7px; border: 1px dashed #bdb6f3; border-radius: 8px; background: #fbfaff; color: #5147c0; cursor: pointer;"
                            >
                                <span aria-hidden="true" style="display: grid; width: 34px; height: 34px; place-items: center; border-radius: 50%; background: #eeecff; font-size: 25px; line-height: 1;">+</span>
                                <span style="font-size: 13px; font-weight: 700;">${isPicking ? "Mediabibliotheek openen…" : photos.length ? "Foto toevoegen" : "Foto’s kiezen"}</span>
                                <span style="color: #858d98; font-size: 11px;">${photos.length ? "nog 1 foto mogelijk" : "selecteer 1 of 2 tegelijk"}</span>
                            </button>`
                            : null}
                    </div>
                    ${error
                        ? html`<p role="alert" style="margin: 10px 0 0; color: #b42318; font-size: 13px;">${error}</p>`
                        : null}
                </div>
            `;
        }
    }

    function PhotoGroupSummary({ value, getAsset }) {
        const photos = getPhotos(value);
        const countLabel = photos.length === 1 ? "1 foto" : `${photos.length} foto’s`;

        return html`
            <span style="display: inline-flex; align-items: center; gap: 8px; color: #4a535e;">
                ${photos.slice(0, 2).map((path, index) => {
                    const imageUrl = getPhotoUrl(path, getAsset);
                    return imageUrl
                        ? html`<img
                            key=${`${path}-${index}`}
                            src=${imageUrl}
                            alt=""
                            style="width: 34px; height: 42px; object-fit: cover; border-radius: 4px;"
                        />`
                        : html`<span
                            key=${`${path}-${index}`}
                            aria-label="Fotominiatuur niet beschikbaar"
                            style="display: inline-block; width: 34px; height: 42px; border-radius: 4px; background: #eceef1;"
                        ></span>`;
                })}
                <span>${photos.length ? countLabel : "Nog geen foto’s"}</span>
            </span>
        `;
    }

    CMS.registerFieldType({
        name: "photo_group",
        controlComponent: PhotoGroupControl,
        summaryComponent: PhotoGroupSummary,
        default: () => ({ photos: [] })
    });
})();
