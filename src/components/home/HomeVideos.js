"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import YouTube from "react-youtube";

import {
    FaPlay,
    FaStop,
    FaVolumeUp,
} from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";

import { Container } from "reactstrap";

const videos = [
    {
        id: 1,
        youtubeId: "PglLnX1jVnY",
        name: "Adwaitya",
        text: "Back to my original weight in 3 months!",
    },
    {
        id: 2,
        youtubeId: "dpDiiNLCCqs",
        name: "Mohit",
        text: "I got thicker hair in just 3 months with Oziva Hair Vitamins",
    },
    {
        id: 3,
        youtubeId: "xaWABvGfbz8",
        name: "Guneet",
        text: "Every day is a great hair day with Oziva Biotin",
    },
    {
        id: 4,
        youtubeId: "Dpz0iuNSXTs",
        name: "Shivani",
        text: "My skin glows with Oziva Collagen Builder each day",
    },
    {
        id: 5,
        youtubeId: "xaWABvGfbz8",
        name: "Riya",
        text: "Feeling healthier and more confident every day!",
    },
    {
        id: 6,
        youtubeId: "Dpz0iuNSXTs",
        name: "Ananya",
        text: "The results have completely changed my routine!",
    },
    {
        id: 7,
        youtubeId: "xaWABvGfbz8",
        name: "Rahul",
        text: "A simple addition that made a huge difference.",
    },
    {
        id: 8,
        youtubeId: "xaWABvGfbz8",
        name: "Priya",
        text: "I feel more confident and energetic every day!",
    },
];

const HomeVideos = () => {
    const playersRef = useRef({});
    const [playing, setPlaying] = useState(null);

    // -----------------------------------------
    // YOUTUBE PLAYER READY
    // -----------------------------------------
    const handlePlayerReady = (event, index) => {
        playersRef.current[index] = event.target;

        // Start muted
        event.target.mute();

        // Try autoplay
        event.target.playVideo();
    };

    // -----------------------------------------
    // PLAY / STOP
    // -----------------------------------------
    const handlePlay = (index) => {
        const currentPlayer = playersRef.current[index];

        if (!currentPlayer) return;

        // Same video -> STOP
        if (playing === index) {
            currentPlayer.pauseVideo();
            currentPlayer.seekTo(0, true);
            currentPlayer.mute();

            setPlaying(null);

            // Start muted again
            setTimeout(() => {
                currentPlayer.playVideo();
            }, 100);

            return;
        }

        // -----------------------------------------
        // STOP ALL OTHER VIDEOS
        // -----------------------------------------
        Object.entries(playersRef.current).forEach(
            ([playerIndex, player]) => {
                if (!player) return;

                if (Number(playerIndex) !== index) {
                    player.pauseVideo();
                    player.seekTo(0, true);
                    player.mute();

                    // Continue muted autoplay
                    player.playVideo();
                }
            }
        );

        // -----------------------------------------
        // PLAY SELECTED WITH AUDIO
        // -----------------------------------------
        currentPlayer.unMute();
        currentPlayer.setVolume(100);
        currentPlayer.playVideo();

        setPlaying(index);
    };

    // -----------------------------------------
    // VIDEO ENDED
    // -----------------------------------------
    const handleStateChange = (event, index) => {
        // YouTube state 0 = ENDED
        if (event.data === 0) {
            const player = playersRef.current[index];

            if (!player) return;

            player.seekTo(0, true);
            player.mute();

            setPlaying(null);

            // Restart muted
            player.playVideo();
        }
    };

    // -----------------------------------------
    // SWIPER CHANGE
    // -----------------------------------------
    const handleSlideChange = () => {
        Object.values(playersRef.current).forEach((player) => {
            if (!player) return;

            player.pauseVideo();
            player.seekTo(0, true);
            player.mute();

            player.playVideo();
        });

        setPlaying(null);
    };

    return (
        <section className="pb-5" data-aos="zoom-in">
            <Container>
                 <div className="mb-4">
            <h3 className="fw-bold">
              Loved by Millions
            </h3>
            <p
              className="mb-0 small"
             
            >
              Our most loved Ayurvedic products
            </p>
          </div>
                <Swiper
                    modules={[Autoplay, Navigation]}
                    navigation={true}
                    onSlideChange={handleSlideChange}
                    loop={true}
                    speed={5000}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    slidesPerView={5}
                    spaceBetween={10}
                    grabCursor={true}
                    breakpoints={{
                        0: {
                            slidesPerView: 2,
                            spaceBetween: 10,
                        },
                        480: {
                            slidesPerView: 2,
                            spaceBetween: 10,
                        },
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 16,
                        },
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 18,
                        },
                        1280: {
                            slidesPerView: 5,
                            spaceBetween: 18,
                        },
                    }}
                >
                    {videos.map((item, index) => (
                        <SwiperSlide key={item.id}>
                            <div
                                style={{
                                    width: "100%",
                                    borderRadius: "20px",
                                    overflow: "hidden",
                                    background: "#fff",
                                    boxShadow:
                                        "0 8px 25px rgba(0,0,0,0.12)",
                                }}
                            >
                                {/* VIDEO */}
                                <div
                                    style={{
                                        position: "relative",
                                        width: "100%",
                                        aspectRatio: "9 / 14",
                                        background: "#111",
                                        overflow: "hidden",
                                    }}
                                >
                                    <YouTube
                                        videoId={item.youtubeId}
                                        onReady={(event) =>
                                            handlePlayerReady(
                                                event,
                                                index
                                            )
                                        }
                                        onStateChange={(event) =>
                                            handleStateChange(
                                                event,
                                                index
                                            )
                                        }
                                        opts={{
                                            width: "100%",
                                            height: "100%",
                                            playerVars: {
                                                autoplay: 1,
                                                mute: 1,
                                                controls: 0,
                                                rel: 0,
                                                modestbranding: 1,
                                                playsinline: 1,
                                                loop: 1,
                                                playlist:
                                                    item.youtubeId,
                                            },
                                        }}
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            width: "100%",
                                            height: "100%",
                                        }}
                                    />

                                    {/* GRADIENT */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            background:
                                                "linear-gradient(to bottom, rgba(0,0,0,0.02) 40%, rgba(0,0,0,0.45) 100%)",
                                            pointerEvents: "none",
                                            zIndex: 2,
                                        }}
                                    />

                                    {/* PLAY / STOP BUTTON */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handlePlay(index)
                                        }
                                        aria-label={
                                            playing === index
                                                ? "Stop video"
                                                : "Play video"
                                        }
                                        style={{
                                            position: "absolute",
                                            top: "50%",
                                            left: "50%",
                                            transform:
                                                "translate(-50%, -50%)",
                                            width: "62px",
                                            height: "62px",
                                            borderRadius: "50%",
                                            border: "none",
                                            background:
                                                "rgba(255,255,255,0.92)",
                                            color: "#555",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            cursor: "pointer",
                                            padding: 0,
                                            zIndex: 10,
                                            boxShadow:
                                                "0 5px 25px rgba(0,0,0,0.22)",
                                        }}
                                    >
                                        {playing === index ? (
                                            <FaStop size={18} />
                                        ) : (
                                            <FaPlay
                                                size={20}
                                                style={{
                                                    marginLeft: "3px",
                                                }}
                                            />
                                        )}
                                    </button>

                                    {/* VOLUME ICON */}
                                    {playing === index && (
                                        <div
                                            style={{
                                                position: "absolute",
                                                top: "12px",
                                                right: "12px",
                                                width: "36px",
                                                height: "36px",
                                                borderRadius: "50%",
                                                background:
                                                    "rgba(0,0,0,0.55)",
                                                color: "#fff",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                zIndex: 10,
                                            }}
                                        >
                                            <FaVolumeUp size={15} />
                                        </div>
                                    )}
                                </div>

                                {/* TESTIMONIAL */}
                                <div
                                    className="bg-st"
                                    style={{
                                        minHeight: "110px",
                                        padding: "18px 15px 15px",
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center",
                                    }}
                                >
                                    <p
                                        style={{
                                            margin: "7px 0 6px",
                                            fontSize: "14px",
                                            lineHeight: "1.35",
                                            fontWeight: 600,
                                            textAlign: "center",
                                        }}
                                    >
                                        {item.text}
                                    </p>

                                    <p
                                        style={{
                                            margin: 0,
                                            fontSize: "11px",
                                            lineHeight: "1.2",
                                            fontWeight: 500,
                                            textAlign: "center",
                                            opacity: 0.9,
                                        }}
                                    >
                                        - {item.name}
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Container>
        </section>
    );
};

export default HomeVideos;
