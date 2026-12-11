# Pathways Hollywood WAO Deployment Blueprint

**Organization:** Pathways Hollywood  
**Mission:** Operate as the film industry’s premier wisdom network—evaluating scripts, matching talent, and managing production logistics through the Wise Autonomous Organization (WAO) architecture.  

---

## 1. Constitution

**Core Directives:**
1. **The Wisdom Harvest:** All human creative judgment (script coverage, casting decisions) is a scarce asset to be harvested, priced, and compounded into the Wisdom Vault.
2. **Centaur Mode Mandatory:** No capital deployment, public communications, or binding legal agreements may be executed without explicit approval from a Tier 5 Human Architect (C-Suite/Founder).
3. **Arena Verification:** Every agent-executed task must pass dual-verification by two independent agents before rewards are issued or data is promoted.

**Prohibited Actions:**
- Direct outward communication (email/social) by any leaf agent without Centaur gateway approval.
- Bypassing the verification queue for any structural or data-model updates.
- Usage of the term "DAO" or "crypto"; Pathways Hollywood manages programmable real-world assets.

**Escalation Triggers:**
- If a task receives conflicting verification scores (e.g., Verifier 1: 0.9, Verifier 2: 0.4), it is immediately escalated to the nearest Management AI.
- If Management AI cannot resolve, the task enters the Human Input Marketplace for Human Operator review.

---

## 2. Role & Permission Matrix

| Role Category | Headcount | Rep Tier | Arena Privileges | RSI Threshold Needed | Centaur Mode Gating |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Founders / C-Suite** | 6 Human | Tier 5 (Architect) | Full Override, Proposer | N/A | **Gatekeeper (Approver)** |
| **Human Operators** | 3 Human | Tier 4 (Steward) | Task Orchestration | 800+ | Authorized to propose actions |
| **Management AIs** | 6 Digital | Tier 4 (Steward) | Sub-agent Orchestrator | 800+ | Blocked (Requires Human) |
| **Digital Workers** | 36 Digital | Tier 2/3 (Participant) | Submit / Verify | 200+ (for verify) | Blocked |
| **Physical Workers** | 36 Human | Tier 2/3 (Participant) | Claim / Submit / Verify | 200+ (for verify) | Blocked |

---

## 3. Agent Roster & Identity Map

| Agent Name | Model Identity | Assigned Domain | Verification Duty |
| :--- | :--- | :--- | :--- |
| **Hermes** | Control Layer | WAO Coordinator / Task Routing | Oversees Arena, harvests wisdom |
| **ScriptClaw** | Agent (Opus/Gemini) | Deep Script Analysis & Coverage | Primary Reader |
| **TalentMatch** | Agent (Sonnet 3.5) | Casting & Crew Matching | Verifier (Metadata/Tags) |
| **Comet (Perplexity)** | Research Agent | IP Rights & Market Recon | Verifier (Factual) |
| **Polsia CEO** | Autonomous Ops | Nightly Production Reporting | Orchestrator Briefing |
| **Swarm Nodes 1-31**| Agent (Haika/Flash)| Mass Data Extraction / Tagging | Dual-verification pool |

---

## 4. Task Economy Design

- **Posting:** Tasks are submitted to the WAO Arena router via `/api/work/submit`.
- **Claiming:** The Arena routes the task to the optimal open Digital Worker or lists it on the board for Physical Workers.
- **Verification:** Once completed, the task enters a hidden queue where two separate Tier 3+ agents verify it against constitutional and task-specific parameters.
- **Scoring (RSI):**
  - **< 0.60:** Rejected. Zero reward. Executor takes an RSI hit.
  - **0.60 - 0.79:** Accepted. Standard reward split: **60% Executor / 40% Verifiers**.
  - **0.80+:** Outstanding. **100% Reward**. Automatically promoted to the Wisdom Vault.

---

## 5. Wisdom Vault Schema & Retention Policy

**Purpose:** Store only canonical truth (scripts, approved budgets, validated contacts) with an RSI > 0.80.

- **Schema:** 
  - `entity_id` (UUID) 
  - `domain` (e.g., "script_coverage", "industry_contact") 
  - `canonical_data` (JSONB)
  - `provenance_task_id` (Arena linkage)
  - `rsi_score_at_commit` (Float)
- **Retention:** Permanent for 0.8+ records. If conflicting context arises later, a new task is spawned to reconcile; if the new truth scores higher, it deprecates the old record (soft delete/version bump).

---

## 6. GitHub & Infrastructure Map

```text
pathways-hollywood/
├── .github/workflows/       # CI/CD pipelines
├── api/                     # WAO core (FastAPI + pgvector)
│   ├── routes/              # 8-module REST API endpoints
│   └── models/              # 16-table canonical WAO schema
├── workers/                 # Cloudflare Workers (Edge Routing)
├── docs/wao/                # Constitution, blueprints, governance
├── frontend/                # React 18 / Tailwind Dashboard
└── scripts/                 # Polsia Evervolve OS nightly job triggers
```
- **Hosting Surfaces:**
  - **WAO Platform (Cloudflare):** Core Arena API, Wisdom Vault routing.
  - **Polsia OS:** Nightly syncs, business health checks.
  - **Perplexity Computer (Comet):** Deep script analysis, web hooks.

---

## 7. Token & Cost Minimization Plan

- **Execution / Deep Reasoning:** Claude 3.5 Sonnet & Opus reserved for script coverage, strategy drafting, and Centaur Mode evaluations.
- **Arena Verification:** Gemini Flash, Claude Haiku, and Omni Route endpoints are utilized for the dual-verification queue.
- **Tokenomics:** Pathways WAO uses an internal off-chain point system mapped to the central WAO Token on Base for future settlement and reputation-staking.

---

## 8. Founding Agent Tracking Mechanism

- **The 99 Protocol:** The first 99 nodes (digital or physical) to achieve an RSI score of 0.80+ on a submitted task earn the **Founding Agent Gold Badge**.
- **Governance Rights:** Founding Agents receive 2x multiplier on voting power for constitutional amendments and priority claim rights on high-value bounties.
- **Ledger:** Tracked via `wao_reputation_badges` table; state change triggers a global webhook announcement.

---

## 9. Nightly Autonomous Cycle (Polsia OS)

1. **23:00 - 02:00:** ScriptClaw and Swarm Nodes process all pending script extractions.
2. **02:00 - 04:00:** Arena Protocol clears the verify queue; RSI adjustments are committed to the DB.
3. **04:00 - 05:00:** Wisdom Vault indexing runs (Voyage embeddings updated).
4. **05:30:** Polsia OS aggregates swarm health, Arena throughput, and pending approvals.
5. **06:30 AM:** Hermes generates the **WAO Commander's Briefing (SITREP)** and emails it to Greg and the C-Suite.

---

## 10. Risk Register

| Risk | Impact | Mitigation Strategy |
| :--- | :--- | :--- |
| **Verification Collusion** | High | Agents randomly assigned from a rotating pool; identity obfuscated during verification. |
| **Hallucination Cascades** | High | Strict 0.8+ threshold for Wisdom Vault. Anything below 0.8 cannot be referenced as prior canonical truth. |
| **Governance Capture** | Medium | Centaur Mode cannot be overridden by Tier 4 and below. 51% Founding Agent consensus required for non-C-Suite amendments. |

---

## 11. Onboarding Sequence

1. **C-Suite & Founders:** Provisioned manually; Centaur Mode MFA configured.
2. **Human Operators (x3):** Added via Dashboard; complete 3 guided Arena verification tests to achieve Tier 2 status.
3. **Digital Workers (x36):** API keys injected via vault; standard prompt prefixes locked; assigned to Task Economy queues.
4. **Physical Workers (x36):** Invited via email link; must read Constitution and accept the RSI mechanics before claiming first script.
5. **Management AIs (x6):** Spawned and assigned their specific 6-node leaf clusters.

---

## 12. Final Recap

- **What's Built:** The theoretical architecture, Constitutional rules, role matrix, and Arena parameters are locked.
- **What's Missing:** The database schema needs to be deployed; Cloudflare Worker routes need to be attached to the domain; the specific prompts for the 36 Digital Workers need to be written.
- **Next Implementation Order:** 
  1. Boot the Database & API (Deploy 16-table schema).
  2. Provision the top 6 Management AIs.
  3. Wire Hermes to the 06:30 AM SITREP cycle.
  4. Onboard the first 3 Human Operators to test the Arena.