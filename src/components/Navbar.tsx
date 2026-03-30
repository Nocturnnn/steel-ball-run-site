import type { Scene } from "../data/scenes";

type NavbarProps = {
  accent: string;
  scenes: Scene[];
  activeId: string;
};

export function Navbar({ accent, scenes, activeId }: NavbarProps) {
  return (
    <header className="navbar">
      <a href="#top" className="navbar__brand">
        <span
          className="navbar__dot"
          style={{ boxShadow: `0 0 18px ${accent}` }}
        />
        <span className="navbar__title">Steel Ball Run</span>
      </a>

      <nav className="navbar__nav">
        {scenes.map((scene) => (
          <a
            key={scene.id}
            href={`#${scene.id}`}
            className={activeId === scene.id ? "is-active" : undefined}
          >
            <span translate="no" className="notranslate">
              {scene.name.split(" ")[0]}
            </span>
          </a>
        ))}
      </nav>

      <div className="navbar__chapter">
        <span>Chapter</span>
        <strong>{scenes.find((scene) => scene.id === activeId)?.index}</strong>
      </div>
    </header>
  );
}
