
/* ==========================================
   CSSM - BHYCERO GROUP
   Minecraft Server Status Checker
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const editionButtons = document.querySelectorAll(".edition-option");

    const editionInput = document.getElementById("edition");
    const ipInput = document.getElementById("ip-input");

    const portInput = document.getElementById("port-input");
    const portWrapper = document.getElementById("port-wrapper");
    const defaultPort = document.getElementById("default-port");

    const serverForm = document.getElementById("server-form");
    const checkButton = document.getElementById("check-button");

    const serverStatus = document.getElementById("server-status");

    const modalElement = document.getElementById("ModalHasil");
    const resultModal = new bootstrap.Modal(modalElement);

    const currentYear = document.getElementById("current-year");

    const API_BASE = "https://api.mcsrvstat.us";

    currentYear.textContent = new Date().getFullYear();

    /* ======================================
       EDITION SWITCHER
    ====================================== */

    function setEdition(edition) {

        editionInput.value = edition;

        editionButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.edition === edition
            );

        });

        if (edition === "java") {

            portWrapper.hidden = true;
            portInput.disabled = true;

            ipInput.placeholder = "play.example.com";

        } else {

            portWrapper.hidden = false;
            portInput.disabled = defaultPort.checked;

            ipInput.placeholder = "play.example.com";

        }

    }

    editionButtons.forEach(button => {

        button.addEventListener("click", () => {

            setEdition(button.dataset.edition);

        });

    });

    /* ======================================
       DEFAULT PORT
    ====================================== */

    defaultPort.addEventListener("change", () => {

        portInput.disabled = defaultPort.checked;

        if (defaultPort.checked) {

            portInput.value = "19132";

        } else {

            portInput.value = "";

            portInput.focus();

        }

    });

    /* ======================================
       HTML ESCAPE
    ====================================== */

    function escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[character]
        );

    }

    /* ======================================
       MOTD FORMAT
    ====================================== */

    function getMotd(data) {

        const motd = data.motd;

        if (!motd) return "Tidak tersedia";

        if (Array.isArray(motd.clean)) {
            return motd.clean.join("\n");
        }

        if (typeof motd.clean === "string") {
            return motd.clean;
        }

        if (Array.isArray(motd.raw)) {
            return motd.raw.join("\n");
        }

        return "Tidak tersedia";

    }

    /* ======================================
       RESULT ITEM
    ====================================== */

    function resultItem(label, value) {

        return `
            <div class="result-item">
                <small>${escapeHTML(label)}</small>
                <strong>${escapeHTML(value)}</strong>
            </div>
        `;

    }

    /* ======================================
       LOADING
    ====================================== */

    function showLoading() {

        serverStatus.innerHTML = `
            <div class="loading-state">
                <div class="spinner-border" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p>Memeriksa server Minecraft...</p>
            </div>
        `;

    }

    /* ======================================
       ERROR
    ====================================== */

    function showError(message) {

        serverStatus.innerHTML = `
            <div class="result-error">
                <i class="fa-solid fa-circle-exclamation"></i>

                <strong>Terjadi Kesalahan</strong>

                <p class="mt-2 mb-0">
                    ${escapeHTML(message)}
                </p>
            </div>
        `;

    }

    /* ======================================
       DISPLAY RESULT
    ====================================== */

    function displayResult(data, edition) {

        if (!data.online) {

            serverStatus.innerHTML = `
                <div class="result-status status-offline">

                    <div class="status-icon">
                        <i class="fa-solid fa-circle-xmark"></i>
                    </div>

                    <div>
                        <strong>Server Offline</strong>
                        <small>Server tidak dapat dijangkau.</small>
                    </div>

                </div>

                <div class="result-grid">

                    ${resultItem("Edition", edition.toUpperCase())}

                    ${resultItem("IP Address", data.ip || "Tidak tersedia")}

                    ${resultItem("Port", data.port || "Tidak tersedia")}

                    ${resultItem("Hostname", data.hostname || "-")}

                </div>
            `;

            return;

        }

        const playersOnline = data.players?.online ?? 0;
        const playersMax = data.players?.max ?? 0;

        const version =
            data.version ||
            data.protocol?.name ||
            "Tidak diketahui";

        const software =
            data.software || "Tidak diketahui";

        const gamemode =
            data.gamemode || "Tidak diketahui";

        const hostname =
            data.hostname || "Tidak tersedia";

        const motd = getMotd(data);

        const playerText =
            `${playersOnline} / ${playersMax}`;

        let iconHTML = "";

        if (
            typeof data.icon === "string" &&
            /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(data.icon)
        ) {

            iconHTML = `
                <img
                    src="${data.icon}"
                    class="result-icon"
                    alt="Server Icon">
            `;

        }

        serverStatus.innerHTML = `

            ${iconHTML}

            <div class="result-status status-online">

                <div class="status-icon">
                    <i class="fa-solid fa-circle-check"></i>
                </div>

                <div>
                    <strong>Server Online</strong>

                    <small>
                        Server berhasil dijangkau.
                    </small>
                </div>

            </div>

            <div class="result-grid">

                ${resultItem("Edition", edition.toUpperCase())}

                ${resultItem("IP Address", data.ip || "Tidak tersedia")}

                ${resultItem("Port", data.port || "Tidak tersedia")}

                ${resultItem("Players", playerText)}

                ${resultItem("Version", version)}

                ${resultItem("Software", software)}

                ${resultItem("Hostname", hostname)}

                ${resultItem("Gamemode", gamemode)}

            </div>

            <div class="result-motd">

                <small>
                    <i class="fa-solid fa-message"></i>
                    Message of the Day
                </small>

                <p>${escapeHTML(motd)}</p>

            </div>

        `;

    }

    /* ======================================
       CHECK SERVER
    ====================================== */

    serverForm.addEventListener("submit", async event => {

        event.preventDefault();

        const edition = editionInput.value;

        const host = ipInput.value.trim();

        let port = "";

        if (!host) {

            ipInput.focus();
            return;

        }

        /* Validate hostname */

        if (
            host.includes("://") ||
            /[\s/?#]/.test(host)
        ) {

            showError(
                "Masukkan IP atau domain yang valid tanpa protokol HTTP maupun path."
            );

            resultModal.show();

            return;

        }

        /* Validate Bedrock port */

        if (edition === "bedrock") {

            port = defaultPort.checked
                ? "19132"
                : portInput.value.trim();

            if (
                !/^\d+$/.test(port) ||
                Number(port) < 1 ||
                Number(port) > 65535
            ) {

                portInput.focus();

                showError(
                    "Port harus berupa angka antara 1 sampai 65535."
                );

                resultModal.show();

                return;

            }

        }

        /* Prepare address */

        const address = edition === "bedrock"
            ? `${host}:${port}`
            : host;

        const endpoint = edition === "java"
            ? `${API_BASE}/3/`
            : `${API_BASE}/bedrock/3/`;

        const apiURL = endpoint + encodeURIComponent(address);

        /* Show modal */

        showLoading();
        resultModal.show();

        checkButton.disabled = true;

        checkButton.innerHTML = `
            <span>
                <i class="fa-solid fa-spinner fa-spin"></i>
                Checking Server...
            </span>

            <i class="fa-solid fa-circle-notch fa-spin"></i>
        `;

        try {

            const controller = new AbortController();

            const timeout = setTimeout(
                () => controller.abort(),
                20000
            );

            let response;

            try {

                response = await fetch(apiURL, {
                    method: "GET",
                    headers: {
                        "Accept": "application/json"
                    },
                    signal: controller.signal
                });

            } finally {

                clearTimeout(timeout);

            }

            if (response.status === 429) {

                throw new Error(
                    "Terlalu banyak permintaan. Silakan coba kembali beberapa saat lagi."
                );

            }

            if (response.status === 403) {

                throw new Error(
                    "Permintaan ditolak oleh API."
                );

            }

            if (!response.ok) {

                throw new Error(
                    `API mengembalikan HTTP ${response.status}.`
                );

            }

            const data = await response.json();

            if (typeof data.online !== "boolean") {

                throw new Error(
                    "Respons API tidak valid."
                );

            }

            displayResult(data, edition);

        } catch (error) {

            console.error("CSSM Error:", error);

            if (error.name === "AbortError") {

                showError(
                    "Permintaan membutuhkan waktu terlalu lama. Silakan coba kembali."
                );

            } else if (error instanceof TypeError) {

                showError(
                    "Tidak dapat menghubungi API. Periksa koneksi internet atau coba beberapa saat lagi."
                );

            } else {

                showError(error.message);

            }

        } finally {

            checkButton.disabled = false;

            checkButton.innerHTML = `
                <span>
                    <i class="fa-solid fa-magnifying-glass"></i>
                    Periksa Server
                </span>

                <i class="fa-solid fa-arrow-right"></i>
            `;

        }

    });

    /* ======================================
       INITIALIZATION
    ====================================== */

    setEdition("java");

});
