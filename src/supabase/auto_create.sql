-- Creates the profile automatically when a user signs up.
-- Reads first_name / last_name / user_name from the metadata passed to
-- supabase.auth.signUp({ options: { data: {...} } }).
--
-- security definer: runs with the function owner's rights, so it works even
-- when the new user has no session yet (e.g. email confirmation enabled),
-- where the "can create own profile" RLS policy would reject a client insert.
-- If the insert fails (e.g. duplicate user_name), the whole sign-up is rolled
-- back: no auth user without a profile.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id, email, user_name, first_name, last_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'user_name',
    new.raw_user_meta_data ->> 'first_name',
    new.raw_user_meta_data ->> 'last_name'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();