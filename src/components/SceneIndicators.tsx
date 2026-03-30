import clsx from "clsx";
import { scenes } from "../data/scenes";

type SceneIndicatorsProps = {
  activeId: string;
  compact?: boolean;
};

export function SceneIndicators({
  activeId,
  compact = false,
}: SceneIndicatorsProps) {
  return (
    <aside
      className={clsx("scene-indicators", compact && "scene-indicators--compact")}
      id="chapters"
    >
      {scenes.map((scene) => (
        <a
          key={scene.id}
          href={`#${scene.id}`}
          className={clsx("scene-indicator", activeId === scene.id && "is-active")}
        >
          <span className="scene-indicator__index">{scene.index}</span>
          <img src={scene.image} alt={scene.name} />
          <div className="scene-indicator__body">
            <strong translate="no" className="notranslate">
              {scene.name}
            </strong>
            <span>{scene.chapter}</span>
          </div>
        </a>
      ))}
    </aside>
  );
}
