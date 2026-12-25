
// ==========================================
// V4.4 - CINEMATIC CARTOON ENGINE
// ==========================================

(function () {

    "use strict";

    const PI = Math.PI;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const clamp = (n, min, max) =>
        Math.max(min, Math.min(max, n));

    const lerp = (a, b, t) =>
        a + (b - a) * t;

    const ease = t => {

        t = clamp(t, 0, 1);

        return t * t * (3 - 2 * t);

    };


    // ======================================
    // CANVAS HELPER
    // ======================================

    function ellipse(ctx, x, y, rx, ry, color) {

        ctx.beginPath();

        ctx.ellipse(x, y, rx, ry, 0, 0, PI * 2);

        ctx.fillStyle = color;

        ctx.fill();

    }

    function line(ctx, points, color, width) {

        ctx.beginPath();

        ctx.moveTo(points[0][0], points[0][1]);

        points.slice(1).forEach(point => {

            ctx.lineTo(point[0], point[1]);

        });

        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.lineWidth = width;
        ctx.strokeStyle = color;

        ctx.stroke();

    }

    function shape(ctx, color, draw) {

        ctx.beginPath();

        draw(ctx);

        ctx.closePath();

        ctx.fillStyle = color;

        ctx.fill();

    }


    // ======================================
    // GAMBAR LOVE
    // ======================================

    function heart(ctx, x, y, size, color) {

        ctx.save();

        ctx.translate(x, y);

        ctx.scale(size / 30, size / 30);

        shape(ctx, color, c => {

            c.moveTo(0, 13);

            c.bezierCurveTo(
                -30, -5, -13, -23, 0, -10
            );

            c.bezierCurveTo(
                13, -23, 30, -5, 0, 13
            );

        });

        ctx.restore();

    }


    // ======================================
    // KILAUAN
    // ======================================

    function sparkle(ctx, x, y, size, color) {

        shape(ctx, color, c => {

            c.moveTo(x, y - size);

            c.lineTo(x + size * 0.2, y - size * 0.2);

            c.lineTo(x + size, y);

            c.lineTo(x + size * 0.2, y + size * 0.2);

            c.lineTo(x, y + size);

            c.lineTo(x - size * 0.2, y + size * 0.2);

            c.lineTo(x - size, y);

            c.lineTo(x - size * 0.2, y - size * 0.2);

        });

    }


    // ======================================
    // CINCIN EMAS DAN BERLIAN
    // ======================================

    function drawRing(ctx, x, y, time) {

        ctx.save();

        ctx.translate(x, y);

        ctx.shadowColor = "#f7d27d";

        ctx.shadowBlur = 12;

        ctx.beginPath();

        ctx.ellipse(0, 5, 15, 18, 0, 0, PI * 2);

        ctx.strokeStyle = "#d5a33d";

        ctx.lineWidth = 7;

        ctx.stroke();

        ctx.shadowBlur = 0;

        ctx.strokeStyle = "#ffe5a1";

        ctx.lineWidth = 2;

        ctx.stroke();

        shape(ctx, "#d9f7ff", c => {

            c.moveTo(-10, -15);
            c.lineTo(-15, -22);
            c.lineTo(-7, -31);
            c.lineTo(7, -31);
            c.lineTo(15, -22);
            c.lineTo(0, -10);

        });

        line(ctx, [
            [-15, -22],
            [15, -22]
        ], "#ffffff", 2);

        sparkle(

            ctx,

            23,

            -26,

            5 + Math.sin(time * 6) * 2,

            "#ffffff"

        );

        ctx.restore();

    }


    // ======================================
    // KARAKTER CHIBI PENGANTIN
    // ======================================

    function drawChibi(
        ctx,
        x,
        ground,
        scale,
        type,
        walk,
        kneel,
        reach,
        time
    ) {

        const bride = type === "bride";

        const direction = bride ? -1 : 1;

        const crouch = bride ? 0 : kneel * 24;

        const step = Math.sin(time * 10) * walk;

        const skin = "#ffd9bf";

        ctx.save();

        ctx.translate(x, ground);

        ctx.scale(scale * direction, scale);


        // BAYANGAN KARAKTER

        ellipse(
            ctx, 0, 3,
            33, 6,
            "#9b52662b"
        );


        // KAKI PENGANTIN PRIA

        if (!bride) {

            line(ctx, [

                [-13, -39 + crouch],

                [-13 + step * 12, -18],

                [-16, -5]

            ], "#36414e", 15);

            line(ctx, [

                [12, -39 + crouch],

                [12 + kneel * 19 - step * 12, -19],

                [15 + kneel * 17, -5]

            ], "#465463", 15);

            ellipse(
                ctx, -17, -3,
                12, 5, "#21242b"
            );

            ellipse(
                ctx, 17 + kneel * 17, -3,
                12, 5, "#21242b"
            );

        }

        ctx.translate(0, crouch);


        // RAMBUT DAN VEIL BELAKANG

        if (bride) {

            shape(ctx, "#fffafd", c => {

                c.moveTo(-27, -128);

                c.quadraticCurveTo(
                    -60, -100, -47, -35
                );

                c.lineTo(36, -41);

                c.quadraticCurveTo(
                    44, -111, 18, -133
                );

            });

            ellipse(
                ctx, -21, -105,
                24, 33, "#68463b"
            );

        }


        // BADAN DAN PAKAIAN

        if (bride) {

            const dress = ctx.createLinearGradient(
                -40, -72, 40, 0
            );

            dress.addColorStop(0, "#ffffff");
            dress.addColorStop(1, "#f3c9df");

            shape(ctx, dress, c => {

                c.moveTo(-20, -76);
                c.lineTo(20, -76);

                c.quadraticCurveTo(
                    24, -44, 46, -8
                );

                c.quadraticCurveTo(
                    0, 9, -46, -8
                );

                c.quadraticCurveTo(
                    -22, -43, -20, -76
                );

            });

            line(ctx, [
                [-19, -50],
                [19, -50]
            ], "#de81a8", 4);

            ellipse(
                ctx, 0, -50,
                5, 5, "#fffafb"
            );

        } else {

            shape(ctx, "#344252", c => {

                c.moveTo(-24, -76);
                c.lineTo(24, -76);
                c.lineTo(25, -34);
                c.lineTo(-25, -34);

            });

            shape(ctx, "#f7fbff", c => {

                c.moveTo(-9, -75);
                c.lineTo(9, -75);
                c.lineTo(0, -43);

            });

            shape(ctx, "#ce7696", c => {

                c.moveTo(-10, -76);
                c.lineTo(0, -69);
                c.lineTo(10, -76);
                c.lineTo(10, -65);
                c.lineTo(0, -69);
                c.lineTo(-10, -65);

            });

        }


        // TANGAN BELAKANG

        const sleeve = bride
            ? "#f7dbea"
            : "#344252";

        line(ctx, [

            [-20, -66],

            [-29 - step * 7, -50],

            [-26, -38]

        ], sleeve, 13);

        ellipse(
            ctx, -26, -37,
            6, 7, skin
        );


        // TANGAN UNTUK MEMBERIKAN CINCIN

        const handX = 36 + reach * 20;

        const handY = -48 - reach * 18;

        line(ctx, [

            [20, -67],

            [29 + reach * 8, -53],

            [handX, handY]

        ], sleeve, 14);

        ellipse(
            ctx, handX, handY,
            8, 7, skin
        );


        // KEPALA

        ellipse(
            ctx, 0, -106,
            35, 37,
            "#8b5945"
        );

        ellipse(
            ctx, 3, -101,
            31, 32,
            skin
        );

        ellipse(
            ctx, -28, -101,
            5, 8, skin
        );


        // RAMBUT DEPAN

        shape(ctx, bride ? "#68463b" : "#302c30", c => {

            c.moveTo(-34, -106);

            c.bezierCurveTo(
                -45, -155, 42, -159, 33, -105
            );

            c.quadraticCurveTo(
                15, -111, 5, -128
            );

            c.quadraticCurveTo(
                -5, -114, -34, -106
            );

        });


        // AKSESORIS PENGANTIN WANITA

        if (bride) {

            for (let i = 0; i < 5; i++) {

                ellipse(

                    ctx,

                    -20 + i * 7,

                    -136 - Math.sin(i) * 3,

                    5,

                    5,

                    "#fff1fa"

                );

            }

        }


        // MATA DAN EKSPRESI

        const blink = Math.sin(time * 1.6) > 0.995;

        if (blink) {

            line(ctx, [
                [-13, -101],
                [-5, -101]
            ], "#403038", 2);

            line(ctx, [
                [11, -101],
                [19, -101]
            ], "#403038", 2);

        } else {

            ellipse(
                ctx, -9, -102,
                4, 6, "#403038"
            );

            ellipse(
                ctx, 15, -102,
                4, 6, "#403038"
            );

            ellipse(
                ctx, -8, -104,
                1.3, 1.5, "#ffffff"
            );

            ellipse(
                ctx, 16, -104,
                1.3, 1.5, "#ffffff"
            );

        }

        ellipse(
            ctx, -15, -91,
            6, 3, "#f19ca5"
        );

        ellipse(
            ctx, 22, -91,
            6, 3, "#f19ca5"
        );

        ctx.beginPath();

        ctx.arc(4, -90, 6, 0.1, PI - 0.1);

        ctx.strokeStyle = "#9c5359";

        ctx.lineWidth = 2;

        ctx.stroke();

        ctx.restore();


        // POSISI TANGAN PADA CANVAS

        return {

            x: x + direction * scale * handX,

            y: ground + scale * (
                handY + crouch
            )

        };

    }


    // ======================================
    
// ==========================================
// V4.5 - CUSTOM NAILONG ANIMATION SYSTEM
// ==========================================

    const NAILONG_REACTION =
    "characters/216019.gif";


    // ======================================
    // PANGGUNG CHIBI
    // ======================================

    const weddingScene =
        document.getElementById("weddingScene");

    let wedding = null;

    if (weddingScene) {

        weddingScene.replaceChildren();

        const visual =
            document.createElement("div");

        visual.className = "wedding-visual";

        const canvas =
            document.createElement("canvas");

        canvas.width = 720;

        canvas.height = 320;

        canvas.setAttribute(

            "aria-label",

            "Animasi kedua pengantin menyerahkan cincin"

        );

        visual.appendChild(canvas);


        // ==================================
        // GIF NAILONG PENGANTIN
        // ==================================

        const nailong =
            document.createElement("img");

        nailong.className = "nailong-wedding";

        nailong.alt = "Nailong pengantin";

        nailong.hidden = true;

        

        weddingScene.appendChild(visual);

        const ctx = canvas.getContext("2d");

        if (ctx) {

            wedding = {

                ctx: ctx,

                canvas: canvas,

                nailong: nailong,

                element: weddingScene,

                active: false,

                start: 0,

                mascotVisible: false

            };

        }

    }


    // ======================================
    // MENJALANKAN ANIMASI PERNIKAHAN
    // ======================================

    function renderWedding(t) {

        if (!wedding) return;

        const ctx = wedding.ctx;

        ctx.clearRect(0, 0, 720, 320);


        // BACKGROUND PINK

        const bg = ctx.createLinearGradient(

            0, 0, 0, 320

        );

        bg.addColorStop(0, "#fff9fc");

        bg.addColorStop(1, "#fbd2e2");

        ctx.fillStyle = bg;

        ctx.fillRect(0, 0, 720, 320);


        // ORNAMEN LOVE

        for (let i = 0; i < 13; i++) {

            heart(

                ctx,

                i * 61 + 12,

                30 + (i % 3) * 70,

                10 + (i % 4) * 3,

                "#ef9ab526"

            );

        }

        ellipse(

            ctx,

            360,

            270,

            265,

            32,

            "#f2afc766"

        );


        // ==================================
        // KEDUA CHIBI BERJALAN
        // ==================================

        const progress = ease(t / 3.2);

        const groomX = lerp(

            -60,

            275,

            progress

        );

        const brideX = lerp(

            780,

            445,

            progress

        );

        const walking = t < 3.2 ? 1 : 0;


        // ==================================
        // CHIBI PRIA BERLUTUT
        // ==================================

        const kneel =

            ease((t - 3.2) / 0.8) *

            (1 - ease((t - 6) / 0.8));

        const groomReach = lerp(

            0.4,

            1,

            ease((t - 3.2) / 0.7)

        );

        const brideReach = ease(

            (t - 3.6) / 0.8

        );


        // ==================================
        // GAMBAR KEDUA CHIBI
        // ==================================

        const groomHand = drawChibi(

            ctx,

            groomX,

            265,

            1.28,

            "groom",

            walking,

            kneel,

            groomReach,

            t

        );

        const brideHand = drawChibi(

            ctx,

            brideX,

            265,

            1.28,

            "bride",

            walking,

            0,

            brideReach,

            t

        );


        // ==================================
        // PENYERAHAN CINCIN
        // ==================================

        const transfer = ease(

            (t - 4.2) / 1.45

        );

        const ringX = lerp(

            groomHand.x,

            brideHand.x,

            transfer

        );

        const ringY = lerp(

            groomHand.y,

            brideHand.y,

            transfer

        ) - 12 -

            Math.sin(transfer * PI) * 25;

        drawRing(

            ctx,

            ringX,

            ringY,

            t

        );


        // ==================================
        // EFEK LOVE
        // ==================================

        if (t > 5.65) {

            for (let i = 0; i < 12; i++) {

                const life = (

                    (t - 5.65) * 0.5 +

                    i / 12

                ) % 1;

                ctx.globalAlpha = 1 - life;

                heart(

                    ctx,

                    360 +
                    Math.sin(i * 7) * 110,

                    170 - life * 135,

                    10 + i % 4 * 4,

                    "#e86f9c"

                );

            }

            ctx.globalAlpha = 1;

            sparkle(

                ctx,

                360,

                75,

                10,

                "#ffffff"

            );

        }


        // ==================================
        // NAILONG PENGANTIN BERJALAN
        // ==================================

        

    }


    // ======================================
    // TOMBOL PUTAR ULANG
    // ======================================

    function startWedding() {

        if (!wedding) return;

        wedding.start = performance.now();

        wedding.active = true;

    

    }

    if (wedding) {

        const replay =
            document.createElement("button");

        replay.type = "button";

        replay.className = "replay-animation";

        replay.textContent =
            "↻ Putar Ulang Animasi";

        replay.addEventListener(

            "click",

            startWedding

        );

        wedding.element.appendChild(replay);

        renderWedding(reducedMotion ? 7 : 0);

    }


    // ======================================
    // NAILONG NAIK SEPEDA
    // ======================================

    const bikeVideo =
        document.getElementById("nailongBike");

    function playBike() {

        if (!bikeVideo || reducedMotion) return;

        bikeVideo.muted = true;

        bikeVideo.loop = true;

        bikeVideo.play().catch(function () {

            bikeVideo.controls = true;

        });

    }

    if (bikeVideo) {

        bikeVideo.muted = true;

        bikeVideo.loop = true;

        if (reducedMotion) {

            bikeVideo.controls = true;

        }

    }


    // ======================================
    // ANIMASI NAILONG MENOLAK JAWABAN
    // ======================================

    const gameResult =
        document.getElementById("gameResult");

    const reactionGif =
        document.getElementById("nailongReaction");

    function updateReaction() {

        if (!gameResult || !reactionGif) return;

        if (!gameResult.hidden) {

            reactionGif.src =
                NAILONG_REACTION;

        } else {

            reactionGif.removeAttribute("src");

        }

    }

    if (gameResult && reactionGif) {

        const gameObserver =
            new MutationObserver(updateReaction);

        gameObserver.observe(gameResult, {

            attributes: true,

            attributeFilter: ["hidden"]

        });

        updateReaction();

    }


    // ======================================
    // OBSERVER ANIMASI WEBSITE
    // ======================================

    if ("IntersectionObserver" in window) {

        // ANIMASI PEMBUKAAN

        if (wedding) {

            const weddingObserver =
                new IntersectionObserver(

                    function (entries) {

                        entries.forEach(function (entry) {

                            if (entry.isIntersecting) {

                                startWedding();

                                weddingObserver.unobserve(

                                    entry.target

                                );

                            }

                        });

                    },

                    {
                        threshold: 0.1
                    }

                );

            weddingObserver.observe(

                wedding.element

            );

        }


        // VIDEO NAILONG SEPEDA

        if (bikeVideo) {

            const bikeObserver =
                new IntersectionObserver(

                    function (entries) {

                        entries.forEach(function (entry) {

                            if (entry.isIntersecting) {

                                playBike();

                            } else {

                                bikeVideo.pause();

                            }

                        });

                    },

                    {
                        threshold: 0.2
                    }

                );

            bikeObserver.observe(bikeVideo);

        }

    } else {

        startWedding();

        playBike();

    }


    // ======================================
    // ANIMATION FRAME
    // ======================================

    function animate(now) {

        if (wedding && wedding.active) {

            let time = (

                now - wedding.start

            ) / 1000;

            if (reducedMotion) {

                time = 7;

            }

            renderWedding(

                Math.min(time, 12.2)

            );

            if (time >= 12.2 || reducedMotion) {

                wedding.active = false;

            }

        }

        requestAnimationFrame(animate);

    }

    requestAnimationFrame(animate);

})();
