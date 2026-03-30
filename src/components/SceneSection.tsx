import { SceneShowcase } from "./SceneShowcase";
import type { Scene } from "../data/scenes";

type SceneSectionProps = {
  scene: Scene;
};

export function SceneSection({ scene }: SceneSectionProps) {
  return (
    <section id={scene.id} className="scene-trigger" aria-label={scene.name}>
      <div className="scene-trigger__card">
        <SceneShowcase
          scene={scene}
          className="opening-card--inline"
          panelLabel="Chapter panel"
        />
      </div>

      <div className="scene-trigger__meta">
        <span>{scene.index}</span>
        <strong>{scene.chapter}</strong>
      </div>
    </section>
  );
}
