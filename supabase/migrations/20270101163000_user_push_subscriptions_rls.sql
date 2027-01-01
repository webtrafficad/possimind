-- Allow authenticated users to manage only their own Web Push subscriptions.
-- The client upserts on endpoint, so SELECT, INSERT and UPDATE policies are required.
ALTER TABLE public.user_push_subscriptions ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'user_push_subscriptions'
      AND policyname = 'push_subscriptions_select_own'
  ) THEN
    CREATE POLICY push_subscriptions_select_own
      ON public.user_push_subscriptions
      FOR SELECT
      TO authenticated
      USING (user_id = (SELECT auth.uid()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'user_push_subscriptions'
      AND policyname = 'push_subscriptions_insert_own'
  ) THEN
    CREATE POLICY push_subscriptions_insert_own
      ON public.user_push_subscriptions
      FOR INSERT
      TO authenticated
      WITH CHECK (user_id = (SELECT auth.uid()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'user_push_subscriptions'
      AND policyname = 'push_subscriptions_update_own'
  ) THEN
    CREATE POLICY push_subscriptions_update_own
      ON public.user_push_subscriptions
      FOR UPDATE
      TO authenticated
      USING (user_id = (SELECT auth.uid()))
      WITH CHECK (user_id = (SELECT auth.uid()));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'user_push_subscriptions'
      AND policyname = 'push_subscriptions_delete_own'
  ) THEN
    CREATE POLICY push_subscriptions_delete_own
      ON public.user_push_subscriptions
      FOR DELETE
      TO authenticated
      USING (user_id = (SELECT auth.uid()));
  END IF;
END
$$;
