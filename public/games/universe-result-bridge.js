(() => {
  let activeSession = null;

  window.addEventListener("message", (event) => {
    if (event.source !== window.parent || event.origin !== window.location.origin) return;
    const value = event.data;
    if (!value || value.type !== "grisan-universe:game-session") return;
    if (typeof value.slug !== "string" || typeof value.sessionId !== "string") return;
    activeSession = { slug: value.slug, sessionId: value.sessionId };
  });

  window.GrisanUniverseResult = {
    submit(result) {
      if (window.parent === window || !activeSession || !result) return false;
      if (result.slug !== activeSession.slug || !Array.isArray(result.answers) ||
          result.answers.length !== 5 ||
          result.answers.some((answer) => !Number.isInteger(answer) || answer < 0 || answer > 5)) return false;
      window.parent.postMessage({
        type: "grisan-universe:game-complete",
        slug: activeSession.slug,
        sessionId: activeSession.sessionId,
        answers: result.answers.slice(),
        score: Number.isInteger(result.score) ? result.score : 0
      }, window.location.origin);
      return true;
    }
  };
})();
