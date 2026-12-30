"use client";

import * as React from "react";
import type { WorkspaceUser } from "../../lib/use-workspace-user";
import {
  ACCOUNTS,
  ACTIVITY_SEED,
  APPROVALS,
  clock,
  minutesAgo,
  relative,
  type AgentDef,
  type Approval,
  type LogEntry,
} from "./data";

/**
 * In-memory state for the demo dashboard, shared by all six pages so an action
 * on one page is reflected on the others (pause an agent → the overview shows
 * it paused; approve an item → the sidebar counter ticks down). Nothing is
 * persisted or sent anywhere; a reload restores the sample state.
 */

export type AgentState = "run" | "wait" | "done" | "paused";

export interface AgentLive {
  state: AgentState;
  label: string;
  last: string;
}

interface DashboardValue {
  user: WorkspaceUser | null;
  demo: boolean;
  /** False during the short first-paint skeleton. */
  ready: boolean;
  /** Timestamp the sample day is anchored to (0 until booted). */
  bootAt: number;
  /** A coarse clock (updates every 20 s) for relative labels. */
  now: number;
  approvals: Approval[];
  log: LogEntry[];
  paused: string[];
  drafts: string[];
  /** account id → last sync timestamp, or null when not connected. */
  accounts: Record<string, number | null>;
  /** Removes the item, writes the log line, returns an undo function. */
  approve: (id: string) => (() => void) | null;
  editApproval: (id: string, detail: string) => void;
  pushLog: (agent: string, text: string) => void;
  setPaused: (agentId: string, paused: boolean) => void;
  addDraft: (templateId: string) => void;
  removeDraft: (templateId: string) => void;
  setAccount: (accountId: string, syncedAt: number | null) => void;
  reset: () => void;
}

const Ctx = React.createContext<DashboardValue | null>(null);

function seedLog(now: number): LogEntry[] {
  return ACTIVITY_SEED.map((a, i) => ({
    id: `seed-${i}`,
    time: minutesAgo(now, a.min),
    agent: a.agent,
    text: a.text,
  }));
}

function seedAccounts(now: number): Record<string, number | null> {
  return Object.fromEntries(ACCOUNTS.map((a) => [a.id, a.connected ? now - 2 * 60_000 : null]));
}

const LOG_LIMIT = 40;

export function DashboardProvider({
  user,
  children,
}: {
  user: WorkspaceUser | null;
  children: React.ReactNode;
}) {
  const [booted, setBooted] = React.useState(false);
  const [userWaitOver, setUserWaitOver] = React.useState(false);
  const [bootAt, setBootAt] = React.useState(0);
  const [now, setNow] = React.useState(0);
  const [approvals, setApprovals] = React.useState<Approval[]>(APPROVALS);
  const [log, setLog] = React.useState<LogEntry[]>([]);
  const [paused, setPausedState] = React.useState<string[]>([]);
  const [drafts, setDrafts] = React.useState<string[]>([]);
  const [accounts, setAccounts] = React.useState<Record<string, number | null>>({});

  const approvalsRef = React.useRef(approvals);
  approvalsRef.current = approvals;

  // Boot: anchor the sample day to the visitor's clock (client only, so the
  // prerendered HTML never freezes a build-time date), then lift the skeleton.
  React.useEffect(() => {
    const t = Date.now();
    setBootAt(t);
    setNow(t);
    setLog(seedLog(t));
    setAccounts(seedAccounts(t));
    const boot = window.setTimeout(() => setBooted(true), 620);
    const wait = window.setTimeout(() => setUserWaitOver(true), 2500);
    const tick = window.setInterval(() => setNow(Date.now()), 20_000);
    return () => {
      window.clearTimeout(boot);
      window.clearTimeout(wait);
      window.clearInterval(tick);
    };
  }, []);

  const approve = React.useCallback((id: string) => {
    const list = approvalsRef.current;
    const index = list.findIndex((a) => a.id === id);
    if (index < 0) return null;
    const item = list[index];
    const entry: LogEntry = {
      id: `ok-${id}-${Date.now()}`,
      time: clock(new Date()),
      agent: item.agent,
      text: item.approvedText,
    };
    setApprovals((prev) => prev.filter((a) => a.id !== id));
    setLog((prev) => [entry, ...prev].slice(0, LOG_LIMIT));
    return () => {
      setApprovals((prev) =>
        prev.some((a) => a.id === id) ? prev : [...prev.slice(0, index), item, ...prev.slice(index)],
      );
      setLog((prev) => prev.filter((l) => l.id !== entry.id));
    };
  }, []);

  const editApproval = React.useCallback((id: string, detail: string) => {
    setApprovals((prev) => prev.map((a) => (a.id === id ? { ...a, detail, edited: true } : a)));
  }, []);

  const pushLog = React.useCallback((agent: string, text: string) => {
    const entry: LogEntry = {
      id: `live-${Date.now()}-${Math.round(performance.now())}`,
      time: clock(new Date()),
      agent,
      text,
    };
    setLog((prev) => [entry, ...prev].slice(0, LOG_LIMIT));
  }, []);

  const setPaused = React.useCallback((agentId: string, value: boolean) => {
    setPausedState((prev) => {
      const has = prev.includes(agentId);
      if (value === has) return prev;
      return value ? [...prev, agentId] : prev.filter((p) => p !== agentId);
    });
  }, []);

  const addDraft = React.useCallback((templateId: string) => {
    setDrafts((prev) => (prev.includes(templateId) ? prev : [templateId, ...prev]));
  }, []);

  const removeDraft = React.useCallback((templateId: string) => {
    setDrafts((prev) => prev.filter((d) => d !== templateId));
  }, []);

  const setAccount = React.useCallback((accountId: string, syncedAt: number | null) => {
    setAccounts((prev) => ({ ...prev, [accountId]: syncedAt }));
  }, []);

  const reset = React.useCallback(() => {
    const t = Date.now();
    setBootAt(t);
    setNow(t);
    setApprovals(APPROVALS);
    setLog(seedLog(t));
    setPausedState([]);
    setDrafts([]);
    setAccounts(seedAccounts(t));
  }, []);

  const value = React.useMemo<DashboardValue>(
    () => ({
      user,
      demo: user?.demo ?? false,
      ready: booted && (user !== null || userWaitOver),
      bootAt,
      now,
      approvals,
      log,
      paused,
      drafts,
      accounts,
      approve,
      editApproval,
      pushLog,
      setPaused,
      addDraft,
      removeDraft,
      setAccount,
      reset,
    }),
    [
      user,
      booted,
      userWaitOver,
      bootAt,
      now,
      approvals,
      log,
      paused,
      drafts,
      accounts,
      approve,
      editApproval,
      pushLog,
      setPaused,
      addDraft,
      removeDraft,
      setAccount,
      reset,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDashboard(): DashboardValue {
  const v = React.useContext(Ctx);
  if (!v) throw new Error("useDashboard must be used inside <DashboardProvider>");
  return v;
}

/** The live state of one agent, derived from the shared store. */
export function agentLive(
  agent: AgentDef,
  s: Pick<DashboardValue, "paused" | "approvals" | "bootAt" | "now">,
): AgentLive {
  if (s.paused.includes(agent.id)) {
    return { state: "paused", label: "Szünetel", last: "kézzel megállítva" };
  }
  if (agent.status === "vár" && s.approvals.some((a) => a.agentId === agent.id)) {
    return { state: "wait", label: "Vár", last: "jóváhagyásra vár" };
  }
  if (agent.status === "vár") {
    return { state: "run", label: "Fut", last: "jóváhagyás után folytatja" };
  }
  if (agent.status === "kész") {
    return { state: "done", label: "Kész", last: s.bootAt ? `ma ${minutesAgo(s.bootAt, agent.lastMin)}` : "ma" };
  }
  const elapsed = Math.max(0, s.now - s.bootAt) + agent.lastMin * 60_000;
  return { state: "run", label: "Fut", last: relative(elapsed) };
}
