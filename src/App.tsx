import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./App.css";
import "./rainbow.css";
import openingTheme from "./assets/audio/STEEL BALL RUN OP Music.mp3";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { IntroOverlay, type IntroStage } from "./components/IntroOverlay";
import { SceneSection } from "./components/SceneSection";
import { SteelBallLayer } from "./components/SteelBallLayer";
import { scenes } from "./data/scenes";
import { useActiveScene } from "./hooks/useActiveScene";

const steelBallRunLogoUrl =
  "https://static.jojowiki.com/images/d/d9/latest/20210708043159/Steel_Ball_Run_Logo.png";
type AppIntroStage = IntroStage | "complete";

function hexToRgb(hex: string) {
  return hex
    .replace("#", "")
    .match(/.{1,2}/g)
    ?.map((value) => parseInt(value, 16))
    .join(", ");
}

function App() {
  const [introStage, setIntroStage] = useState<AppIntroStage>("idle");
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const chapterExperienceRef = useRef<HTMLElement>(null);
  const ids = scenes.map((scene) => scene.id);
  const activeSceneId = useActiveScene(ids);

  const activeScene =
    scenes.find((scene) => scene.id === activeSceneId) ?? scenes[0];

  useEffect(() => {
    if (introStage === "complete") {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      return;
    }

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [introStage]);

  useEffect(() => {
    if (introStage !== "revealing") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setIntroStage("complete");
    }, 2600);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [introStage]);

  function handleStartIntro() {
    if (introStage !== "idle") {
      return;
    }

    setIntroStage("revealing");

    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.currentTime = 0;
    audio.volume = 0.72;

    const playback = audio.play();
    if (playback !== undefined) {
      void playback.catch(() => {
        // Browsers can still delay playback briefly while the track buffers.
      });
    }
  }

  function handleToggleAudio() {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (audio.paused) {
      const playback = audio.play();
      if (playback !== undefined) {
        void playback.catch(() => {
          setIsAudioPlaying(false);
        });
      }
      return;
    }

    audio.pause();
  }

  return (
    <div
      className={
        introStage === "complete" ? "app-shell" : "app-shell app-shell--intro-active"
      }
      style={
        {
          "--accent": activeScene.accent,
          "--accent-rgb": hexToRgb(activeScene.accent),
          "--accent-strong": activeScene.accentStrong,
          "--accent-soft": activeScene.accentSoft,
          "--bg-deep": activeScene.bgDeep,
          "--bg-mid": activeScene.bgMid,
          "--glow": activeScene.glow,
          "--scene-count": `${scenes.length}`,
        } as CSSProperties
      }
    >
      <audio
        ref={audioRef}
        src={openingTheme}
        preload="auto"
        loop
        onPlay={() => setIsAudioPlaying(true)}
        onPause={() => setIsAudioPlaying(false)}
        onEnded={() => setIsAudioPlaying(false)}
      />
      <div className="theme-bg" />
      <div className="theme-noise" />
      <div className="theme-glow" />
      <div className="theme-vignette" />
      <div className="rainbow-layer" aria-hidden="true">
        <div className="rainbow-layer__arc" />
        <div className="rainbow-layer__wave rainbow-layer__wave--primary" />
        <div className="rainbow-layer__wave rainbow-layer__wave--secondary" />
        <div className="rainbow-layer__glow" />
      </div>
      <SteelBallLayer scrollTargetRef={chapterExperienceRef} />

      <Navbar
        accent={activeScene.accent}
        scenes={scenes}
        activeId={activeSceneId}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
      />

      <main ref={chapterExperienceRef} className="chapter-experience">
        <div className="chapter-experience__sticky">
          <Hero scene={activeScene} activeId={activeSceneId} />
        </div>

        <div className="chapter-experience__track">
          {scenes.map((scene) => (
            <SceneSection key={scene.id} scene={scene} />
          ))}
        </div>
      </main>

      <AnimatePresence>
        {introStage !== "complete" ? (
          <IntroOverlay
            stage={introStage}
            onStart={handleStartIntro}
            logoSrc={steelBallRunLogoUrl}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default App;
