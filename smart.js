
// ==========================================
// V.4.1 - ROMANTIC STORY EDITION
// ==========================================

(function () {

    const $ = id => document.getElementById(id);


    // ======================================
    // 1. NAMA TAMU OTOMATIS
    // ======================================

    const params = new URLSearchParams(
        window.location.search
    );

    const guest = (params.get("to") || "")
        .trim()
        .slice(0, 80);

    if (guest) {

        $("guestName").textContent = guest;

    }


    // ======================================
    // 2. ANIMASI FOTO SAAT SCROLL
    // ======================================

    const photos =
        document.querySelectorAll(".photo-animate");

    if ("IntersectionObserver" in window) {

        document.body.classList.add(
            "photo-motion-enabled"
        );

        const photoObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "photo-visible"
                        );

                        photoObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        photos.forEach(function (photo) {

            photoObserver.observe(photo);

        });

    }


    // ======================================
    // 3. GENERATOR LINK UNDANGAN
    // ======================================

    $("generateLink").addEventListener(
        "click",
        function () {

            const name = $("targetGuest").value.trim();

            if (!name) {

                $("shareStatus").textContent =
                    "Masukkan nama tamu terlebih dahulu.";

                return;

            }

            const url = new URL(window.location.href);

            url.search = "";
            url.hash = "";

            url.searchParams.set("to", name);

            $("resultLink").value = url.toString();

            $("copyLink").disabled = false;

            $("shareLink").disabled = false;

            $("shareStatus").textContent =
                "Link berhasil dibuat. Link lokal hanya untuk pengujian.";

        }
    );


    // ======================================
    // 4. COPY LINK
    // ======================================

    async function copyLink() {

        const link = $("resultLink").value;

        if (!link) return;

        try {

            if (!navigator.clipboard) {

                throw new Error("Clipboard unavailable");

            }

            await navigator.clipboard.writeText(link);

            $("shareStatus").textContent =
                "Link berhasil disalin!";

        } catch (error) {

            $("resultLink").focus();

            $("resultLink").select();

            $("shareStatus").textContent =
                "Tekan CTRL + C atau salin secara manual.";

        }

    }

    $("copyLink").addEventListener("click", copyLink);


    // ======================================
    // 5. SHARE UNDANGAN
    // ======================================

    $("shareLink").addEventListener(
        "click",
        async function () {

            const link = $("resultLink").value;

            if (!link) return;

            if (navigator.share) {

                try {

                    await navigator.share({

                        title: "The Wedding of Rizky & Aulia",

                        text: "Dengan hormat, kami mengundang Anda untuk menghadiri acara pernikahan kami.",

                        url: link

                    });

                } catch (error) {

                    if (error.name !== "AbortError") {

                        await copyLink();

                    }

                }

            } else {

                await copyLink();

            }

        }
    );

})();
