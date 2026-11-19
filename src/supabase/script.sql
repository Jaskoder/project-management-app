create table teams (
  id bigint generated always as identity primary key,
  owner_id uuid not null default auth.uid() references profiles(user_id) on delete cascade,
  team_name text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index on teams(owner_id);

create table members (
  id bigint generated always as identity primary key,
  owner_id uuid not null default auth.uid() references profiles(user_id) on delete cascade,
  first_name text not null,
  last_name text not null,
  email text,
  photo_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index on members(owner_id);

-- Un membre peut être dans plusieurs équipes, une équipe a plusieurs membres
create table team_members (
  team_id bigint not null references teams(id) on delete cascade,
  member_id bigint not null references members(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (team_id, member_id)
);

create index on team_members(member_id);

-- Un projet peut avoir plusieurs équipes, une équipe peut servir plusieurs projets
create table project_teams (
  project_id bigint not null references projects(project_id) on delete cascade,
  team_id bigint not null references teams(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (project_id, team_id)
);

create index on project_teams(team_id);

-- RLS
alter table teams enable row level security;
create policy "owner manages teams" on teams
  for all to authenticated
  using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

alter table members enable row level security;
create policy "owner manages members" on members
  for all to authenticated
  using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

alter table team_members enable row level security;
create policy "owner manages team_members" on team_members
  for all to authenticated
  using (exists (select 1 from teams t
                 where t.id = team_members.team_id and t.owner_id = auth.uid()))
  with check (
    exists (select 1 from teams t
            where t.id = team_members.team_id and t.owner_id = auth.uid())
    and exists (select 1 from members m
                where m.id = team_members.member_id and m.owner_id = auth.uid())
  );

alter table project_teams enable row level security;
create policy "owner manages project_teams" on project_teams
  for all to authenticated
  using (exists (select 1 from projects p
                 where p.project_id = project_teams.project_id and p.owner_id = auth.uid()))
  with check (
    exists (select 1 from projects p
            where p.project_id = project_teams.project_id and p.owner_id = auth.uid())
    and exists (select 1 from teams t
                where t.id = project_teams.team_id and t.owner_id = auth.uid())
  );

-- updated_at automatique
create trigger set_updated_at before update on teams
  for each row execute procedure extensions.moddatetime(updated_at);
create trigger set_updated_at before update on members
  for each row execute procedure extensions.moddatetime(updated_at);

-- Vue : les participants d'un projet, un membre n'apparaît qu'une fois
-- même s'il est dans plusieurs équipes du même projet
create view project_participants with (security_invoker = true) as
select pt.project_id,
       m.id as member_id, m.first_name, m.last_name, m.email, m.photo_url,
       array_agg(distinct t.team_name) as team_names
from project_teams pt
join teams t on t.id = pt.team_id
join team_members tm on tm.team_id = t.id
join members m on m.id = tm.member_id
group by pt.project_id, m.id;

-- Optionnel : assigner une tâche à un membre
alter table tasks
  add column assignee_id bigint references members(id) on delete set null;
create index on tasks(assignee_id);