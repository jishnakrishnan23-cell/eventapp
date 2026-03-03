import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://rkfloxbdnznuspyjxkph.supabase.co";
const supabaseAnonKey = "sb_publishable_s9kOwmShQfflk0NffMYd3Q_H3bLr1dV";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
