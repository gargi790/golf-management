import { supabase } from "./supabase";

/* =========================
   ADD SCORE (PRD LOGIC)
========================= */
export const addScore = async (userId, score, date) => {
  try {
    if (!userId || !score || !date) {
      return { success: false, message: "Missing fields" };
    }

    // check duplicate date
    const { data: existing, error: fetchError } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .eq("date", date);

    if (fetchError) {
      return { success: false, message: fetchError.message };
    }

    if (existing && existing.length > 0) {
      return { success: false, message: "Score already exists for this date" };
    }

    // insert score
    const { error } = await supabase.from("scores").insert([
      {
        user_id: userId,
        score: Number(score),
        date,
      },
    ]);

    if (error) {
      return { success: false, message: error.message };
    }

    // enforce ONLY last 5 scores (PRD rule)
    const { data: allScores } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .order("date", { ascending: true });

    if (allScores && allScores.length > 5) {
      const extra = allScores.slice(0, allScores.length - 5);

      for (let item of extra) {
        await supabase.from("scores").delete().eq("id", item.id);
      }
    }

    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

/* =========================
   GET LAST 5 SCORES
========================= */
export const getScores = async (userId) => {
  try {
    const { data, error } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .order("date", { ascending: false })
      .limit(5);

    if (error) {
      console.error("Fetch error:", error.message);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error(err);
    return [];
  }
};