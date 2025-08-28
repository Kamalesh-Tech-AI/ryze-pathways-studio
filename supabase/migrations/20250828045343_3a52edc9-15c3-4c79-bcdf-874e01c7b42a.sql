-- Create internship applications table
CREATE TABLE public.internship_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  internship_selected TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create contact submissions table
CREATE TABLE public.contact_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.internship_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public access for form submissions
CREATE POLICY "Allow public insert on internship applications" 
ON public.internship_applications 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Allow public insert on contact submissions" 
ON public.contact_submissions 
FOR INSERT 
WITH CHECK (true);

-- Create policies for admin viewing (we'll implement auth later)
CREATE POLICY "Allow read access for admin" 
ON public.internship_applications 
FOR SELECT 
USING (true);

CREATE POLICY "Allow read access for admin contacts" 
ON public.contact_submissions 
FOR SELECT 
USING (true);