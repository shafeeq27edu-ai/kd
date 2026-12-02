-- Remove public inserts and discard demo-value data, which may contain secrets.
DROP POLICY IF EXISTS "Allow public insert submissions" ON public."Submission";
ALTER TABLE public."Submission" DROP COLUMN IF EXISTS "demoTestValue";
