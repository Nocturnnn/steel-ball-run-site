import { AnimatePresence, motion } from "framer-motion";

export type IntroStage = "idle" | "revealing";

type IntroOverlayProps = {
  stage: IntroStage;
  onStart: () => void;
  logoSrc: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function IntroOverlay({
  stage,
  onStart,
  logoSrc,
}: IntroOverlayProps) {
  return (
    <motion.div
      className="intro-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease } }}
    >
      <div className="intro-overlay__backdrop" />
      <div className="intro-overlay__grain" />
      <div className="intro-overlay__halo intro-overlay__halo--left" />
      <div className="intro-overlay__halo intro-overlay__halo--right" />

      <AnimatePresence mode="wait">
        {stage === "idle" ? (
          <motion.button
            key="prompt"
            type="button"
            className="intro-overlay__button"
            onClick={onStart}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.98 }}
            transition={{ duration: 0.65, ease }}
          >
            <span className="intro-overlay__prompt">Clique para continuar</span>
            <strong
              translate="no"
              className="intro-overlay__title notranslate"
            >
              Steel Ball Run
            </strong>
            <span className="intro-overlay__hint">
              Ative a abertura e entre na corrida.
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="logo"
            className="intro-overlay__logo-stage"
            initial={{ opacity: 0, scale: 0.88, filter: "blur(18px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.08, filter: "blur(14px)" }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="intro-overlay__prompt">Opening sequence</span>
            <div className="intro-overlay__logo-shell">
              <img
                className="intro-overlay__logo"
                src={logoSrc}
                alt="Logo de Steel Ball Run"
                translate="no"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
