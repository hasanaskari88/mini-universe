(() => {
  let activeSession = null;
  let roundCompleted = false;
  const pendingRounds = new Map();

  window.addEventListener("message", (event) => {
    if (event.source !== window.parent || event.origin !== window.location.origin) return;
    const value = event.data;
    if (!value || typeof value !== "object") return;

    if (value.type === "grisan-universe:game-session") {
      if (typeof value.slug !== "string" || typeof value.sessionId !== "string") return;
      activeSession = { slug: value.slug, sessionId: value.sessionId };
      if (typeof value.requestId === "string" && pendingRounds.has(value.requestId)) {
        const resolve = pendingRounds.get(value.requestId);
        pendingRounds.delete(value.requestId);
        roundCompleted = false;
        resolve(true);
      }
      return;
    }

    if (value.type === "grisan-universe:game-session-error" && typeof value.requestId === "string") {
      const resolve = pendingRounds.get(value.requestId);
      if (resolve) {
        pendingRounds.delete(value.requestId);
        resolve(false);
      }
    }
  });

  window.GrisanUniverseResult = {
    submit(result) {
      if (window.parent === window || !activeSession || !result || roundCompleted) return false;
      if (result.slug !== activeSession.slug || !Array.isArray(result.answers) ||
          result.answers.length > 5 ||
          result.answers.some((answer) => !Number.isInteger(answer) || answer < 0 || answer > 3)) return false;
      roundCompleted = true;
      window.parent.postMessage({
        type: "grisan-universe:game-complete",
        slug: activeSession.slug,
        sessionId: activeSession.sessionId,
        answers: result.answers.slice(),
        score: Number.isInteger(result.score) ? result.score : 0
      }, window.location.origin);
      return true;
    },
    requestNextRound() {
      if (window.parent === window || !activeSession || !roundCompleted) return Promise.resolve(true);
      const requestId = window.crypto?.randomUUID?.() || String(Date.now()) + Math.random().toString(36).slice(2);
      return new Promise((resolve) => {
        const timeout = window.setTimeout(() => {
          pendingRounds.delete(requestId);
          resolve(false);
        }, 15000);
        pendingRounds.set(requestId, (ready) => {
          window.clearTimeout(timeout);
          resolve(ready);
        });
        window.parent.postMessage({
          type: "grisan-universe:game-next-round",
          slug: activeSession.slug,
          sessionId: activeSession.sessionId,
          requestId
        }, window.location.origin);
      });
    }
  };
})();
