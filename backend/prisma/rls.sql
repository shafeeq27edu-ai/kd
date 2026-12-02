-- Enable Row Level Security on the Submission table
ALTER TABLE public."Submission" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running
DROP POLICY IF EXISTS "Allow public insert submissions" ON public."Submission";
DROP POLICY IF EXISTS "Allow authorized admin select" ON public."Submission";
DROP POLICY IF EXISTS "Allow authorized admin delete" ON public."Submission";
DROP POLICY IF EXISTS "Allow authorized admin update" ON public."Submission";

-- Allow visitors to insert new submissions
CREATE POLICY "Allow public insert submissions"
  ON public."Submission"
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only the single authorized admin email can read submissions
CREATE POLICY "Allow authorized admin select"
  ON public."Submission"
  FOR SELECT
  TO authenticated
  USING (lower(auth.jwt() ->> 'email') = 'shafeeq27.edu@gmail.com');

-- Only the single authorized admin email can delete submissions
CREATE POLICY "Allow authorized admin delete"
  ON public."Submission"
  FOR DELETE
  TO authenticated
  USING (lower(auth.jwt() ->> 'email') = 'shafeeq27.edu@gmail.com');

-- Only the single authorized admin email can update submissions
CREATE POLICY "Allow authorized admin update"
  ON public."Submission"
  FOR UPDATE
  TO authenticated
  USING (lower(auth.jwt() ->> 'email') = 'shafeeq27.edu@gmail.com')
  WITH CHECK (lower(auth.jwt() ->> 'email') = 'shafeeq27.edu@gmail.com');
