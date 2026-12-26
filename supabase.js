
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://awrjpywryhxifqhdmsqp.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_your_actual_key';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
