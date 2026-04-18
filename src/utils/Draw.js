import { supabase } from "./supabase";

export const runDraw = async () => {
  try {
    const { data: users } = await supabase
      .from("users")
      .select("*");

    const { data: scores } = await supabase
      .from("scores")
      .select("*");

    if (!users || users.length === 0) {
      return { success: false, message: "No users found" };
    }

    // pick random winner
    const winner =
      users[Math.floor(Math.random() * users.length)];

    // calculate total score
    const userScores = scores.filter(
      (s) => s.user_id === winner.id
    );

    const totalScore = userScores.reduce(
      (acc, curr) => acc + curr.score,
      0
    );

    // insert into winners table (YOUR schema)
    const { error } = await supabase.from("winners").insert([
      {
        user_id: winner.id,     // ✅ correct
        name: winner.name,
        status: "WINNER",
        payout: totalScore,
      },
    ]);

    if (error) {
      return { success: false, message: error.message };
    }

    return {
      success: true,
      winner,
    };
  } catch (err) {
    return { success: false, message: err.message };
  }
};