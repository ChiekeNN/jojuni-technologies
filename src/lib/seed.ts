import type { LedgerEntry, Project, Task, WorkspaceFile, WorkspaceMessage } from "../../shared/types";

/**
 * Fallback demo content. The workspace renders this immediately (so there is
 * never an empty flash) and replaces it with data from `/api/workspace` as
 * soon as the Neon database answers. If the database is unreachable the UI
 * stays on this data and labels itself "Demo data".
 *
 * These values mirror `db/seed.sql` — keep the two in sync.
 */

export const seedProjects: Project[] = [
  { id: "seed-project-automation", name: "Jojuni Automation", client: "Internal", progress: 86, due: "Aug 30", color: "#6f6f6f", members: ["AM", "KI"] },
];

export const seedTasks: Task[] = [
  { id: "seed-task-3", title: "Map client onboarding workflow", project: "Jojuni Automation", status: "To do", assignee: "KI", due: "Tomorrow", priority: "Medium" },
  { id: "seed-task-6", title: "Publish staging release", project: "Jojuni Automation", status: "Done", assignee: "AM", due: "Aug 24", priority: "Low" },
];

export const seedLedger: LedgerEntry[] = [
  { id: "seed-ledger-2", date: "2025-08-21", description: "AWS cloud infrastructure", category: "Infrastructure", type: "Expense", amount: 186500 },
  { id: "seed-ledger-4", date: "2025-08-17", description: "Design software licenses", category: "Software", type: "Expense", amount: 97000 },
  { id: "seed-ledger-5", date: "2025-08-14", description: "Contract QA support", category: "Contractors", type: "Expense", amount: 325000 },
  { id: "seed-ledger-6", date: "2025-08-10", description: "Website care retainers", category: "Recurring income", type: "Income", amount: 680000 },
];

export const seedFiles: WorkspaceFile[] = [
  { id: "seed-file-3", name: "August delivery tracker.xlsx", project: "Internal", size: "920 KB", type: "sheet", updated: "Yesterday" },
];

export const seedMessages: WorkspaceMessage[] = [
];

export const workspaceChannels = ["Jojuni Automation", "General"];
