import type { CSSProperties } from "react";
import "./App.css";
import "./rainbow.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SceneSection } from "./components/SceneSection";
import { scenes } from "./data/scenes";
import { useActiveScene } from "./hooks/useActiveScene";

function hexToRgb(hex: string) {
  return hex
    .replace("#", "")
    .match(/.{1,2}/g)
    ?.map((value) => parseInt(value, 16))
    .join(", ");
}

function App() {
  const ids = scenes.map((scene) => scene.id);
  const activeSceneId = useActiveScene(ids);

  const activeScene =
    scenes.find((scene) => scene.id === activeSceneId) ?? scenes[0];

  return (
    <div
      className="app-shell"
      style={
        {
          "--accent": activeScene.accent,
          "--accent-rgb": hexToRgb(activeScene.accent),
          "--accent-strong": activeScene.accentStrong,
          "--accent-soft": activeScene.accentSoft,
          "--bg-deep": activeScene.bgDeep,
          "--bg-mid": activeScene.bgMid,
          "--glow": activeScene.glow,
        } as CSSProperties
      }
    >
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

      <Navbar
        accent={activeScene.accent}
        scenes={scenes}
        activeId={activeSceneId}
      />

      <main className="chapter-experience">
        <div className="chapter-experience__sticky">
          <Hero scene={activeScene} activeId={activeSceneId} />
        </div>

        <div className="chapter-experience__track">
          {scenes.map((scene) => (
            <SceneSection key={scene.id} scene={scene} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
