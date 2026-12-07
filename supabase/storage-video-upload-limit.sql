-- Area Connect video upload allowance
-- Run this in the Supabase SQL Editor for the Area Connect project.
-- This sets the area-connect-posts bucket limit to 50 MiB.
-- The Supabase project-wide Storage limit still takes precedence.
-- On Supabase Free, 50 MiB is the maximum global file size.

do $$
begin
  if not exists (
    select 1
    from storage.buckets
    where id = 'area-connect-posts'
  ) then
    raise exception 'Storage bucket area-connect-posts was not found. Create/check the bucket before applying this setting.';
  end if;

  update storage.buckets
  set file_size_limit = 52428800
  where id = 'area-connect-posts';
end
$$;
