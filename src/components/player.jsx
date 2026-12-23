import React, { useEffect, useRef } from "react";

// Runs a game over the page, so that dragging the controls doesn't scroll the site
export default function Player({ project, onClose }) {
  const close = useRef(null);

  useEffect(() => {
    const before = document.activeElement;
    const onKey = (event) => event.key === "Escape" && onClose();
    close.current.focus();
    document.documentElement.classList.add("playing");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("playing");
      window.removeEventListener("keydown", onKey);
      before?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="player" role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="player-bar">
        <p>{project.name}</p>
        <button type="button" ref={close} onClick={onClose}>
          Back to portfolio
        </button>
      </div>
      <iframe
        src={project.live}
        title={project.name}
        allow="autoplay; clipboard-write"
        onLoad={(event) => event.target.contentWindow?.focus()}
      />
    </div>
  );
}
