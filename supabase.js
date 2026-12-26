import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://awrjpywryhxifqhdmsqp.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_lKa_ACeDvR1wKPXBFg362Q_e4K1_FOf';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
