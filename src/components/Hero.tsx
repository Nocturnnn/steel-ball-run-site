import { SceneShowcase } from "./SceneShowcase";
import type { Scene } from "../data/scenes";

type HeroProps = {
  scene: Scene;
  activeId: string;
};

export function Hero({ scene, activeId }: HeroProps) {
  return (
    <section className="hero" id="top">
      <SceneShowcase scene={scene} activeId={activeId} animated showIndicators />
    </section>
  );
}
