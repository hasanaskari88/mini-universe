ALTER TABLE public.racing_attempts
  DROP CONSTRAINT IF EXISTS racing_attempts_status_check;

ALTER TABLE public.racing_attempts
  ADD CONSTRAINT racing_attempts_status_check
  CHECK (status IN ('active', 'completed', 'failed'));
