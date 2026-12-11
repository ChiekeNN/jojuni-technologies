-- ---------------------------------------------------------------------------
-- Jojuni Technologies — demo seed data
--
-- Only inserts when a table is empty, so it is safe to run repeatedly:
--
--     npm run db:seed
--
-- This mirrors the demo content the workspace UI used to hard-code, which
-- makes a brand-new Neon database feel alive immediately.
-- ---------------------------------------------------------------------------

insert into public.projects (name, client, progress, due, color, members, position)
select v.*
from (
  values
    ('Jojuni Automation', 'Internal',         86, 'Aug 30', '#6f6f6f', array['AM', 'KI']::text[],       2)
) as v (name, client, progress, due, color, members, position)
where not exists (select 1 from public.projects);

insert into public.tasks (title, project, status, assignee, due, priority, position)
select v.*
from (
  values
    ('Map client onboarding workflow',   'Jojuni Automation', 'To do',       'KI', 'Tomorrow', 'Medium', 2),
    ('Publish staging release',          'Jojuni Automation', 'Done',        'AM', 'Aug 24',   'Low',    5)
) as v (title, project, status, assignee, due, priority, position)
where not exists (select 1 from public.tasks);

insert into public.ledger_entries (entry_date, description, category, type, amount)
select v.*
from (
  values
    ('2025-08-21'::date, 'AWS cloud infrastructure',    'Infrastructure',    'Expense',  186500::numeric),
    ('2025-08-17'::date, 'Design software licenses',    'Software',          'Expense',   97000::numeric),
    ('2025-08-14'::date, 'Contract QA support',         'Contractors',       'Expense',  325000::numeric),
    ('2025-08-10'::date, 'Website care retainers',      'Recurring income',  'Income',   680000::numeric)
) as v (entry_date, description, category, type, amount)
where not exists (select 1 from public.ledger_entries);

insert into public.workspace_files (name, project, size_label, kind, updated_label)
select v.*
from (
  values
    ('August delivery tracker.xlsx',      'Internal',          '920 KB',  'sheet',    'Yesterday')
) as v (name, project, size_label, kind, updated_label)
where not exists (select 1 from public.workspace_files);
