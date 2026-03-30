import { AnimatePresence, motion } from "framer-motion";
import { SceneIndicators } from "./SceneIndicators";
import type { Scene } from "../data/scenes";

type HeroProps = {
  scene: Scene;
  activeId: string;
};

export function Hero({ scene, activeId }: HeroProps) {
  return (
    <section className="hero" id="top">
      <motion.div
        className="opening-card"
        initial={{ opacity: 0, y: 40, rotateX: 8, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="opening-card__veil" />

        <div className="opening-card__content">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.id}
              className="opening-card__copy"
              initial={{ opacity: 0, y: 22, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="opening-card__eyebrow">{scene.chapter}</span>
              <p className="opening-card__kicker">
                Editorial chapter collection / {scene.index}
              </p>
              <h1 translate="no" className="notranslate">
                {scene.name}
              </h1>
            </motion.div>
          </AnimatePresence>

          <div className="opening-card__meta">
            <div className="opening-card__detail-grid">
              <div className="detail-card">
                <span>Atmosphere</span>
                <strong>{scene.mood}</strong>
              </div>
              <div className="detail-card">
                <span>Notes</span>
                <strong>{scene.era}</strong>
              </div>
            </div>

            <div className="opening-card__stats">
              {scene.stats.map((stat) => (
                <div key={stat.label} className="scene-stat">
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="opening-card__media">
          <div className="opening-card__caption">
            <span>Active panel</span>
            <strong>{scene.index}</strong>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={scene.id}
              className="opening-card__frame"
              initial={{ opacity: 0, y: 40, scale: 0.9, rotate: -4 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -30, scale: 0.95, rotate: 2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="opening-card__frame-inner">
                <img src={scene.image} alt={scene.name} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="opening-card__dock">
          <SceneIndicators activeId={activeId} compact />
        </div>
      </motion.div>
    </section>
  );
}
