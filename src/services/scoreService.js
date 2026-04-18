// Add or update score
export const addOrUpdateScore = (players, playerId, newScore) => {
  return players.map((player) => {
    if (player.id !== playerId) return player;

    // check duplicate date
    const exists = player.scores.find(
      (s) => s.date === newScore.date
    );

    let updatedScores;

    if (exists) {
      // update existing score
      updatedScores = player.scores.map((s) =>
        s.date === newScore.date ? newScore : s
      );
    } else {
      // add new score
      updatedScores = [...player.scores, newScore];

      // keep only last 5
      if (updatedScores.length > 5) {
        updatedScores = updatedScores.slice(-5);
      }
    }

    return {
      ...player,
      scores: updatedScores
    };
  });
};