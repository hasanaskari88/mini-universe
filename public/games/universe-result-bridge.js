(() => {
  window.GrisanUniverseResult = {
    submit(result) {
      if (window.parent === window) return;
      const runId = crypto.randomUUID();
      window.parent.postMessage({
        type: "grisan-universe:game-complete",
        slug: result.slug,
        runId,
        points: Math.max(0, Math.floor(Number(result.points) || 0)),
        score: Math.max(0, Math.floor(Number(result.score) || 0)),
        correctCount: Math.max(0, Math.floor(Number(result.correctCount) || 0)),
        totalQuestions: Math.max(0, Math.floor(Number(result.totalQuestions) || 0))
      }, window.location.origin);
    }
  };
})();
