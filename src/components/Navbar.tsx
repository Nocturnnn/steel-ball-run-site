import type { Scene } from "../data/scenes";

type NavbarProps = {
  accent: string;
  scenes: Scene[];
  activeId: string;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
};

function AudioIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M10.2 6.2a1 1 0 0 1 1.7.7v10.2a1 1 0 0 1-1.7.7l-3.6-3.6H4.5a1.5 1.5 0 0 1-1.5-1.5v-1.4a1.5 1.5 0 0 1 1.5-1.5h2.1l3.6-3.6Z"
        fill="currentColor"
      />
      {active ? (
        <>
          <path
            d="M15.3 9.2a1 1 0 0 1 1.4 0 4.7 4.7 0 0 1 0 6.6 1 1 0 1 1-1.4-1.4 2.7 2.7 0 0 0 0-3.8 1 1 0 0 1 0-1.4Z"
            fill="currentColor"
          />
          <path
            d="M18.6 6.5a1 1 0 0 1 1.4 0 8.5 8.5 0 0 1 0 11.9 1 1 0 1 1-1.4-1.4 6.5 6.5 0 0 0 0-9.1 1 1 0 0 1 0-1.4Z"
            fill="currentColor"
          />
        </>
      ) : (
        <path
          d="M18.8 7.3 7.3 18.8"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2.2"
        />
      )}
    </svg>
  );
}

export function Navbar({
  accent,
  scenes,
  activeId,
  isAudioPlaying,
  onToggleAudio,
}: NavbarProps) {
  return (
    <header className="navbar">
      <a href="#top" className="navbar__brand">
        <span
          className="navbar__dot"
          style={{ boxShadow: `0 0 18px ${accent}` }}
        />
        <span translate="no" className="navbar__title notranslate">
          Steel Ball Run
        </span>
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

      <div className="navbar__actions">
        <button
          type="button"
          className={
            isAudioPlaying ? "navbar__audio is-active" : "navbar__audio"
          }
          onClick={onToggleAudio}
          aria-label={isAudioPlaying ? "Desativar musica" : "Ativar musica"}
          aria-pressed={isAudioPlaying}
          title={isAudioPlaying ? "Desativar musica" : "Ativar musica"}
        >
          <AudioIcon active={isAudioPlaying} />
        </button>

        <div className="navbar__chapter">
          <span>Chapter</span>
          <strong>{scenes.find((scene) => scene.id === activeId)?.index}</strong>
        </div>
      </div>
    </header>
  );
}
