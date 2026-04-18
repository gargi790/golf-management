import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xiobjyxywzdxtvwufniu.supabase.co";

const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhpb2JqeXh5d3pkeHR2d3Vmbml1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0Mjg3MjEsImV4cCI6MjA5MjAwNDcyMX0.-PadyrlG4v-Jc_iPPnBjkFR01RvnuIXrq70V0LCH7pM";

export const supabase = createClient(supabaseUrl, supabaseKey);