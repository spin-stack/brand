// The world the console's screens are drawn in: one installation at one moment, each fact once. No
// markup, no DOM and no import, so a test elsewhere can read it: the fixtures behind the preview of
// spin's dashboard are this world answered by its API. Every name is a fixture, as spin's e2e
// fixture has it: no installation's data and no person's.
//
// `minutes` is how long before the clock a thing happened or came to its state, and `inMinutes` how
// long after it a thing is due.
export const clock = '2026-12-05T14:10:00Z';

export const person = { id: '0194f0c2-7a10-7000-8000-00000000a0a0', name: 'E2E Admin', email: 'admin@e2e.test', initials: 'EA', roles: ['Operator', 'security admin', 'auditor'] };

// The person's teams, each over the teams below it and its projects, with how many people and
// workspaces it has. Each count is its own: a team below it counts for itself.
export const teams = [
	{ name: 'Payments', path: '/payments', owner: person.email, members: 4, workspaces: 3, projects: ['payments'], teams: [
		{ name: 'Refunds', path: '/payments/refunds', owner: person.email, members: 2, workspaces: 1, projects: ['chargebacks', 'refunds-api'], teams: [] },
		{ name: 'Payments sandbox', path: '/payments/sandbox', owner: person.email, members: 1, workspaces: 0, projects: [], teams: [] },
	] },
	{ name: 'Platform', path: '/platform', owner: 'ops@e2e.test', members: 6, workspaces: 5, projects: ['payments'], teams: [] },
	{ name: 'Personal', path: '', owner: person.email, members: 1, workspaces: 7, projects: ['mobile', 'platform', 'search'], teams: [] },
];

// What Payments' own page lists: its project, with how many of its workspaces are the person's, and
// its people, the last asked in and not in yet.
export const payments = {
	projects: [{ name: 'payments', says: 'The ledger, refunds and invoices', repository: 'github.com/acme/payments', ref: 'main', yours: 2, prebuilds: 2 }],
	members: [
		{ name: person.name, email: person.email, role: 'Owner' },
		{ name: 'Maya Chen', email: 'maya@e2e.test', role: 'Admin' },
		{ name: 'Tom Okafor', email: 'tom@e2e.test', role: 'Member' },
		{ name: 'Priya Raman', email: 'priya@e2e.test', role: 'Member' },
	],
	invited: { email: 'sam@contractor.example', role: 'Member', inMinutes: 5 * 24 * 60 },
};

// The size a workspace is made at unless its project names another: what it holds, and what it may
// borrow.
export const size = { name: 'Standard', vcpus: 2, maxVcpus: 4, gb: 4, diskGb: 20 };

// A machine's last hour, the vCPUs it used in each minute of it, the same on every load.
const lastHour = (seed, base, spread, [from, to, more] = [0, 0, 0]) => {
	let x = seed;
	return Array.from({ length: 60 }, (_, i) => {
		x = (x * 9301 + 49297) % 233280;
		return Math.max(0.05, base + spread * (x / 233280 - 0.5) + (i > from && i < to ? more : 0));
	});
};
const id = (n) => `0194f0c2-7a10-7000-8000-${String(n).padStart(12, '0')}`;
const machine = (vcpus, gb, diskGb) => ({ vcpus, maxVcpus: vcpus * 2, gb, diskGb });
const byDefault = ['github'], withGo = ['github', 'goproxy'];

// The person's workspaces in the order the list has them. One at rest is suspended, with its memory,
// or stopped, with its disk alone; one that runs has its last hour (`cpu`) and the memory it uses.
export const workspaces = [
	{ id: id(1), name: 'qboot-73', state: 'failed', minutes: 60, project: 'platform', runner: 'builder', policies: byDefault, ...machine(2, 4, 10),
		failure: 'Its machine\'s kernel panicked, which ended the machine.' },
	{ id: id(2), name: 'payments-ledger', state: 'running', minutes: 4, project: 'payments', runner: 'builder', policies: withGo, ...machine(2, 4, 10), cpu: lastHour(7, 0.35, 0.25), usedGb: 2.1 },
	{ id: id(3), name: 'mobile-app', state: 'suspended', minutes: 179, project: 'mobile', runner: 'builder', policies: ['web'], ...machine(2, 4, 10) },
	{ id: id(4), name: 'payments-refunds', state: 'running', minutes: 26, project: 'payments', runner: 'builder', policies: withGo, ...machine(2, 4, 20), cpu: lastHour(3, 0.2, 0.15), usedGb: 1.4 },
	{ id: id(5), name: 'webhooks', state: 'running', minutes: 72, project: 'platform', runner: 'builder', policies: withGo, ...machine(2, 4, 10), cpu: lastHour(11, 1.2, 0.6, [38, 52, 1.4]), usedGb: 3.3 },
	{ id: id(6), name: 'ranking-model', state: 'running', minutes: 184, project: 'search', runner: 'builder', policies: withGo, ...machine(4, 16, 10), cpu: lastHour(5, 3.1, 1.2, [20, 60, 2.6]), usedGb: 13.2 },
	{ id: id(7), name: 'vmutils', state: 'stopped', minutes: 2 * 24 * 60, project: '', runner: '', policies: byDefault, ...machine(2, 4, 10) },
];
export const trash = { names: ['spike-otel'], days: 7 };

// The person's agent tasks, each of the kind the control plane says it is (Task.kind, by the
// dashboard's names). A workspace's row says the first of its own here.
export const tasks = [
	{ title: 'Migrate invoices to the new ledger', kind: 'request', minutes: 4, workspace: 'payments-ledger' },
	{ title: 'Fix the login screen', kind: 'asleep-request', minutes: 3, workspace: 'mobile-app' },
	{ title: 'Bump the kernel config', kind: 'failed-workspace', minutes: 60, workspace: 'qboot-73' },
	{ title: 'Refactor webhook retries', kind: 'working', minutes: 0.05, workspace: 'webhooks', file: 'internal/webhooks/retry.go' },
	{ title: 'Rebuild the index', kind: 'running-command', minutes: 0.7, workspace: 'ranking-model' },
	{ title: 'Rotate signing keys', kind: 'failed-run', minutes: 30, workspace: 'payments-ledger', failure: 'Its model\'s provider failed: overloaded' },
	{ title: 'Write the changelog', kind: 'not-sent', minutes: 40, workspace: 'webhooks' },
	{ title: 'Train the ranking model', kind: 'quiet', minutes: 25, workspace: 'ranking-model' },
	{ title: 'Drop the legacy signer', kind: 'stopped', minutes: 20, workspace: 'payments-ledger' },
	{ title: 'Add idempotency keys', kind: 'finished', minutes: 12, workspace: 'payments-refunds', model: 'claude-opus-5-5',
		pull: { number: 1532, additions: 182, deletions: 47, checks: 'passing', state: 'open' } },
	{ title: 'Document the buttons', kind: 'starting', minutes: 1, workspace: '' },
	{ title: 'Profile the boot', kind: 'asleep', minutes: 1, workspace: 'vmutils' },
	{ title: 'Pin vmutils', kind: 'done', minutes: 5, workspace: 'vmutils' },
];

// payments-refunds, the workspace whose page is drawn: what its runner, its guest and its history
// say of it. `putDown` is how long ago its person left it, where it is drawn at rest.
export const refunds = {
	name: 'payments-refunds', image: 'ghcr.io/spin-stack/base:20261201', volume: '0194f0c2-7a10-7000-8000-00003f9a2c1e', putDown: 2,
	runner: { class: 'default', machine: 'm7i.4xlarge', zone: 'us-east-1a' },
	checkout: { ref: 'main', commit: '4f2c1a9e7b3d', path: '/workspace/payments', minutes: 25 },
	snapshots: [{ id: '0194f0c2-7a10-7000-9000-000000000003', minutes: 0.4 }, { id: '0194f0c2-7a10-7000-9000-000000000002', minutes: 13, note: 'After the refund keys' }, { id: '0194f0c2-7a10-7000-9000-000000000001', minutes: 158, note: 'Before the idempotency keys' }],
	refused: { name: 'registry.npmjs.org', policy: 'npm' },
	ports: { listening: [5173], published: [{ port: 8080, note: 'API', access: 'Private' }] },
	happened: [{ minutes: 26, says: 'Workspace started' }, { minutes: 27, says: 'Resumed from a snapshot\'s memory' }, { minutes: 50, says: 'Suspended after nobody used it' }, { minutes: 154, says: 'Workspace created' }],
};

// The installation's runners, and what happened to them. e2e-host-b is cordoned.
export const release = 'v20261125.01';
export const runners = [
	{ name: 'builder', condition: 'degraded', minutes: 14 / 60, heard: 10 / 60, clockOffMs: 690.5, cordoned: false, vcpus: 16, gb: 32 },
	{ name: 'e2e-host-a.local', condition: 'not-connected', minutes: 6, heard: 6, cordoned: false, vcpus: 16, gb: 32 },
	{ name: 'e2e-host-b.local', condition: 'not-connected', minutes: 6, heard: 6, cordoned: true, vcpus: 16, gb: 32 },
];
export const runnerEvents = [
	{ minutes: 14 / 60, runner: 'builder', kind: 'check-failed' },
	{ minutes: 3, runner: 'e2e-host-b.local', kind: 'drained', by: 'admin@e2e.test' },
	{ minutes: 6 + 5 / 60, runner: 'e2e-host-b.local', kind: 'disconnected' },
	{ minutes: 6 + 5 / 60, runner: 'e2e-host-a.local', kind: 'disconnected' },
	{ minutes: 5 * 60, runner: 'builder', kind: 'registered' },
];
// The root shells asked for on a runner, newest first; one whose runner was removed has its id alone.
export const shells = [
	{ minutes: 26 * 60, runner: 'builder', by: 'admin@e2e.test', approvedBy: 'owner@e2e.test', forMinutes: 30, reason: 'The disk is slow to answer; reading its kernel log' },
	{ minutes: 3 * 24 * 60, runner: '', id: '000000a9', by: 'admin@e2e.test', approvedBy: 'owner@e2e.test', forMinutes: 15, incident: true, reason: 'Its workspaces would not stop; looking at QEMU\'s threads' },
];

// The installation's network policies, by name: what each lets a workspace reach, and on which ports.
// Each is applied. Every runner has offline, which nobody declares.
export const policies = [
	{ name: 'diagnostics', destinations: ['1.1.1.1/32'], ports: ['53/udp', 'ping'] },
	{ name: 'github', destinations: ['github.com', '*.githubusercontent.com'], ports: ['443/tcp'], installationDefault: true },
	{ name: 'goproxy', destinations: ['proxy.golang.org', 'sum.golang.org'], ports: ['443/tcp'] },
	{ name: 'offline', builtIn: true },
	{ name: 'web', destinations: [], ports: ['80/tcp', '443/tcp'] },
];
export const blockedSites = ['pastebin.com'];
// What the runners refused in the last day, by name.
export const refusals = [{ name: 'registry.npmjs.org', kind: 'lookup', by: 'agent', count: 3, workspace: 'payments-refunds' }];
// What the kernels of workspaces' machines refused, by workspace: the one still held first, then the
// most refused. Each reason is by the name the kernel's protection gives it, the most refused first,
// and its count is of those workspaces' whole boots; `minutes` is how long ago the last was reported.
// `hold` is whether the installation held the workspace for it, and whether it still does.
export const kernelRefusals = [
	{ workspace: 'fraud-rules', owner: 'owner@e2e.test', minutes: 41, hold: 'held', reasons: [{ reason: 'daemon_connect', count: 12 }, { reason: 'ptrace_access_check', count: 3 }, { reason: 'socket_create', count: 1 }] },
	{ workspace: 'ledger-export', owner: 'owner@e2e.test', minutes: 6, reasons: [{ reason: 'daemon_connect', count: 1840 }] },
	{ workspace: 'prebuild-7f3a', prebuildOf: 'payments', minutes: 9 * 60, reasons: [{ reason: 'device_rebind', count: 7 }] },
	{ workspace: 'ranking-model', owner: person.email, minutes: 26 * 60, hold: 'released', reasons: [{ reason: 'file_ioctl', count: 2 }] },
];

// Kernel protection across the installation, as its administrators' page reads it (a proposal,
// spin-stack/spin#4450's step 3). Each workspace has its kernel, sealed or plain, and where it runs
// what was last proved of it: held, failed, out of date (stale), or not asked since it started
// (yet); one with none does not run, or is plain and cannot be proved. `proved` is how long ago that
// was. `waits` is a policy it has not loaded yet. `quiet` is what each says on a day when nothing
// needs anybody, where that is another thing.
export const kernel = {
	round: 5,
	workspaces: [
		{ name: 'refunds-api', owner: 'maya@e2e.test', kernel: 'sealed', proof: 'failed', proved: 15, policies: [], failure: 'Its machine gave no proof when the installation asked for it.', quiet: { proof: 'holds', proved: 5 } },
		{ name: 'search-index', owner: 'priya@e2e.test', kernel: 'sealed', proof: 'stale', proved: 50, policies: [], quiet: { proof: 'holds', proved: 5 } },
		{ name: 'payments-ledger', owner: person.email, kernel: 'sealed', proof: 'yet', proved: 4, policies: ['kernel-crypto', 'tracing'], waits: 'tracing', quiet: { proof: 'holds', proved: 5, waits: undefined } },
		{ name: 'ranking-model', owner: person.email, kernel: 'plain', running: true, policies: [], quiet: { kernel: 'sealed', proof: 'holds', proved: 5 } },
		{ name: 'vmutils', owner: person.email, kernel: 'plain', policies: [], quiet: { kernel: 'sealed' } },
		{ name: 'payments-refunds', owner: person.email, kernel: 'sealed', proof: 'holds', proved: 5, policies: ['kernel-crypto'] },
		{ name: 'webhooks', owner: person.email, kernel: 'sealed', proof: 'holds', proved: 5, policies: [] },
		{ name: 'chargebacks', owner: 'tom@e2e.test', kernel: 'sealed', proof: 'holds', proved: 5, policies: [] },
		{ name: 'invoices', owner: 'maya@e2e.test', kernel: 'sealed', proof: 'holds', proved: 5, policies: [] },
		{ name: 'platform-docs', owner: 'ops@e2e.test', kernel: 'sealed', proof: 'holds', proved: 5, policies: [] },
		{ name: 'fraud-rules', owner: 'owner@e2e.test', kernel: 'sealed', policies: [], held: true, quiet: { held: false } },
		{ name: 'ledger-export', owner: 'owner@e2e.test', kernel: 'sealed', policies: [], held: true, quiet: { held: false } },
		{ name: 'mobile-app', owner: person.email, kernel: 'sealed', policies: [] },
		{ name: 'mobile-login', owner: 'tom@e2e.test', kernel: 'sealed', policies: [] },
		{ name: 'prebuild-7f3a', owner: 'prebuild of payments', kernel: 'sealed', policies: [] },
		{ name: 'qboot-73', owner: person.email, kernel: 'sealed', policies: [] },
	],
	// Who holds what: kernelRefusals says what fraud-rules is held for. Each refusal of a held one has
	// whom it was last of, where its source says, how long ago it was last reported, and whether it
	// holds the workspace: for this one, this one too, or not at all.
	holds: [
		{ workspace: 'fraud-rules', owner: 'owner@e2e.test', minutes: 41, asks: { minutes: 18, says: 'I attached strace to every process to see why the rules engine hangs. It was me, by hand. I need it back before the 16:00 run.' },
			refused: [{ source: 'guard', reason: 'ptrace_access_check', count: 3, by: 'root (uid 0)', minutes: 41, holds: 'for' }, { source: 'guard', reason: 'socket_create', count: 1, by: 'agent claude (uid 61004)', minutes: 41, holds: 'too' }, { source: 'seal', reason: 'daemon_connect', count: 12, minutes: 44 }] },
		{ workspace: 'ledger-export', owner: 'owner@e2e.test', minutes: 5, by: 'ops@e2e.test', why: '1,840 tries at its container daemon. I want to see what runs in it first.',
			refused: [{ source: 'seal', reason: 'daemon_connect', count: 1840, minutes: 6 }] },
	],
	// The rules a policy may name: Spinbox's own, and what was pulled from a publisher.
	rules: [{ name: 'af-alg-block', says: 'Refuses AF_ALG sockets', from: 'Spinbox' }, { name: 'acme-trace', says: 'Traces system calls', from: 'probes', package: 'acme-obs 1.2.0' }],
	policies: [
		{ name: 'kernel-crypto', says: 'No AF_ALG sockets', rules: ['af-alg-block'], sizes: ['Standard'] },
		{ name: 'tracing', says: 'The publisher\u2019s system call tracer', rules: ['acme-trace'], sizes: [] },
	],
	publishers: [{ name: 'probes', address: 'oci://registry.probes.test/upatches', signers: 1, pulled: 'acme-obs 1.2.0', by: 'ana@e2e.test' }],
};

// What the person typed and did not save, and what the server answered: a new policy, github and web
// changed, a port and a project not made yet. `refused` is a draft the server refused, field by
// field, and `savedSince` what somebody else saved over the object while the draft was open.
export const drafts = {
	npm: { name: 'npm', destinations: ['registry.npmjs.org'], ports: ['443/tcp'] },
	github: { destinations: ['github.com', '*.githubusercontent.com', '140.82.112.0/20'], ports: ['443/tcp', '22/tcp'] },
	githubRefused: { destinations: ['github.com', '*.githubusercontent.com', '140.82.112.0/33'], ports: ['443/tcp', '65536/tcp'],
		refused: [{ field: 'destinations', says: 'It allows “140.82.112.0/33”, which is not a CIDR such as 10.0.0.0/8.' }, { field: 'ports', at: 1, says: 'The port “65536” is not a number from 1 to 65535.' }] },
	githubSavedSince: { by: 'ops@e2e.test', minutes: 1, destinations: ['github.com', '*.githubusercontent.com', 'ghcr.io'], ports: ['443/tcp'] },
	web: { destinations: [], ports: ['80/tcp', '443/tcp', '8080/tcp'] },
	port: { port: 3000, note: 'Development server' },
	project: { repository: 'https://github.com/e2e/invoices', ref: 'main', others: '', name: 'Invoices', slug: 'invoices', size: 'Standard', prebuilds: 'main', keep: 1, every: 10 },
	projectRefused: { repository: 'https://github.com/e2e/invoice', slug: 'Invoices_2',
		refused: [{ field: 'repository', says: 'No repository at https://github.com/e2e/invoice that your GitHub account can read.' },
			{ field: 'slug', says: 'A project’s slug is lower-case letters, digits and dashes, starting and ending with a letter or digit; not “Invoices_2”.' }] },
	registry: { name: 'acme', address: 'oci://registry.acme.test/upatches', index: '', indexPrint: '', signer: '', signerPrint: '', credential: 'None, it answers anybody' },
};

// Every key that logs in as the person. nightly-build is the one that runs out today.
export const keys = {
	ssh: [{ name: 'e2e user', fingerprint: 'SHA256:0jd+/RkT3m8vQx2LwYp5nE7sHcA1bF9uZi6oGdAVMF', minutes: 4 * 24 * 60 + 120 },
		{ name: 'Browser terminal', fingerprint: 'SHA256:Xq3nT8a2RkLmP0wZ7yQv4sB1cD6eF9gHjU5iOvbKc2L', minutes: 60, inMinutes: 11 * 60 }],
	passkeys: [{ name: 'e2e', minutes: 4 * 24 * 60 + 120 }],
	api: [{ name: 'nightly-build', prefix: 'sk_Rk7bN2hW', scopes: ['workspace:read', 'workspace:write', 'project:read'], inMinutes: 4 * 60 + 30 },
		{ name: 'ci deploy', prefix: 'sk_9fQm2Lx7', scopes: ['workspace:read', 'project:read'], inMinutes: 86 * 24 * 60 - 130 }],
	terminal: [{ name: 'session into payments-refunds', prefix: 'sk_uV1odjP1', scopes: 6, minutes: 7 * 60 + 30, inMinutes: 4 * 60 + 30 }],
};
// What an agent logs in to a model with where no team key is given, and how the person's next
// workspace begins.
export const subscriptions = [{ provider: 'Anthropic', client: 'Claude Code', minutes: 3 * 24 * 60, address: 'https://api.anthropic.com' }, { provider: 'OpenAI', client: 'Codex' }];
export const preferences = { shell: 'Zsh', variables: ['EDITOR', 'GOFLAGS'], vscode: ['editor.fontSize'], taskfile: '', dotfiles: 'https://github.com/e2e-admin/dotfiles', perTask: false };
// What the person is emailed about a workspace of theirs.
export const notifications = [
	{ name: 'Has an agent waiting for you', says: 'An agent asked you something and still waits a few minutes later', on: true },
	{ name: 'Has an agent whose run failed', says: 'Mailed a few minutes later, unless you marked the task done by then', on: true },
	{ name: 'Failed', says: 'It could not start or keep running, and is still failed a few minutes later', on: true },
	{ name: 'Ran out of memory', says: 'A process in it, or its whole machine, was killed for memory', on: false },
	{ name: 'Moved off a lost runner', says: 'Moved on its own, giving up what its runner had not published', on: true },
	{ name: 'Held far more than it used for a week', says: 'A smaller size would fit what it used; nothing resizes it on its own', on: false },
];
export const github = { account: 'e2e-admin', inMinutes: 171 * 24 * 60 };

// The control plane's jobs: when each last ran, or is due where it never has, and its last sixteen
// runs, oldest first: o succeeded, x failed, r running.
export const jobs = [
	{ title: 'Vulnerability scan', runs: 'ooooooooooooooxx', minutes: 120, inMinutes: 22 * 60, failure: 'trivy could not fetch its database: 503 Service Unavailable' },
	{ title: 'Prebuilds', runs: 'ooooooooooooooor', minutes: 0.2, usually: 50 },
	{ title: 'Trash erasure', runs: '', inMinutes: 180 },
	{ title: 'Expired sessions', runs: 'oooooooooooooooo', minutes: 3, did: 'Deleted 1' },
	{ title: 'Notifications', runs: 'oooooooooooooooo', minutes: 0.9, did: 'Sent 2' },
	{ title: 'Storage collection', runs: 'oooooooooooooooo', minutes: 41, did: 'Deleted 312 objects, 1.1 GB' },
	{ title: 'Stuck workspaces', runs: 'oooooooooooooooo', minutes: 1, did: 'Found nothing to do' },
	{ title: 'Usage sampling', runs: 'oooooooooooooooo', minutes: 0.2, did: 'Sampled 4' },
];

// What the installation has spent this month, in dollars, what it is forecast to and its budget; and
// each month's bill, oldest first and this one last, with the estimate of what of it was runners
// nobody held and bytes no workspace keeps. A month before there was a budget has none.
export const costs = {
	spent: 211.44, forecast: 1585.8, budget: 900,
	months: [
		{ name: 'Jan', total: 402.1, idle: 96, unstored: 2 }, { name: 'Feb', total: 455.72, idle: 88, unstored: 4 }, { name: 'Mar', total: 610.35, idle: 131, unstored: 11 },
		{ name: 'Apr', total: 588.04, idle: 74, unstored: 19 }, { name: 'May', total: 702.6, idle: 92, unstored: 24 }, { name: 'Jun', total: 816.18, idle: 120, unstored: 36 },
		{ name: 'Jul', total: 904.47, idle: 141, unstored: 52 }, { name: 'Aug', total: 1020.9, idle: 166, unstored: 71 }, { name: 'Sep', total: 1145.26, idle: 158, unstored: 12, budget: 900 },
		{ name: 'Oct', total: 1310, idle: 180, unstored: 8, budget: 900 }, { name: 'Nov', total: 1188, idle: 152, unstored: 8, budget: 900 }, { name: 'Dec', total: 211.44, idle: 14, unstored: 3, budget: 900 },
	],
};

// What the installation's services wrote: how many records at each level in each minute of the last
// hour and in each half hour of the last day, oldest first, a level at the places it was written at
// where those are few; and the newest records.
export const logs = {
	hour: {
		error: { 49: 1, 54: 1, 59: 1 }, warn: { 4: 1, 11: 1, 12: 1, 18: 1, 23: 1, 24: 1, 25: 1, 37: 1, 44: 1, 51: 1, 55: 1, 58: 1 },
		info: [25, 22, 20, 15, 16, 22, 16, 20, 15, 22, 18, 15, 16, 20, 21, 21, 23, 16, 22, 20, 15, 17, 26, 23, 28, 23, 26, 23, 23, 17, 23, 25, 17, 22, 16, 19, 22, 17, 16, 18, 19, 16, 23, 16, 15, 23, 26, 22, 20, 20, 21, 21, 19, 18, 18, 17, 18, 16, 18, 22],
	},
	day: {
		fatal: { 24: 2 }, error: { 9: 3, 24: 96, 25: 41, 46: 1, 47: 2 }, warn: { 3: 4, 8: 6, 9: 14, 15: 3, 23: 44, 24: 130, 25: 72, 26: 18, 33: 7, 39: 5, 44: 4, 46: 8, 47: 4 },
		info: [608, 590, 604, 572, 547, 549, 495, 476, 478, 448, 407, 420, 346, 334, 356, 351, 327, 367, 329, 373, 360, 361, 375, 345, 346, 369, 347, 363, 356, 362, 354, 329, 368, 406, 444, 483, 504, 488, 508, 569, 584, 573, 606, 610, 624, 612, 606, 583],
		debug: { 24: 164, 25: 388, 26: 401, 27: 120 }, none: { 10: 22, 11: 38, 12: 31, 24: 61, 25: 22, 26: 14, 34: 40, 35: 52, 36: 47 },
	},
	newest: [
		{ minutes: 0.1, level: 'info', service: 'spin-controlplane', message: 'GET /spin.v1.WorkspaceService/ListWorkspaces 200 in 14 ms' },
		{ minutes: 0.4, level: 'info', service: 'spin-proxy', message: 'routed payments-refunds.e2e.test to builder' },
		{ minutes: 0.9, level: 'error', service: 'spin-runner', runner: 'builder', message: '“Clock kept in time” failed: its clock is 690.5 ms off its time source, more than 100 ms' },
		{ minutes: 1.6, level: 'warn', service: 'spin-controlplane', message: 'the heartbeat of e2e-host-a.local is 3 min late' },
		{ minutes: 2.2, level: 'info', service: 'spin-controlplane', message: 'job usage succeeded in 2 s: sampled 4' },
		{ minutes: 3, level: 'info', service: 'spin-runner', runner: 'builder', message: 'workspace payments-refunds checkpointed in 1.2 s' },
		{ minutes: 4.4, level: 'warn', service: 'spin-proxy', message: 'upstream webhooks answered 502 to a health check' },
		{ minutes: 5.9, level: 'error', service: 'spin-runner', runner: 'builder', message: '“Clock kept in time” failed: its clock is 688.2 ms off its time source, more than 100 ms' },
		{ minutes: 7.5, level: 'info', service: 'spin-controlplane', message: 'job sessions succeeded in 2 s: deleted 1' },
		{ minutes: 9.1, level: 'info', service: 'spin-proxy', message: 'routed ranking-model.e2e.test to builder' },
		{ minutes: 10.9, level: 'error', service: 'spin-runner', runner: 'builder', message: '“Clock kept in time” failed: its clock is 684.9 ms off its time source, more than 100 ms' },
		{ minutes: 12.8, level: 'info', service: 'spin-controlplane', message: 'GET /spin.v1.TaskService/ListTasks 200 in 9 ms' },
	],
};

// What the audit log holds of the last day, newest first, its logins left out but for one that failed.
export const audit = [
	{ minutes: 3, by: 'admin@e2e.test', from: '10.0.0.12', action: 'Drained', kind: 'runner', name: 'e2e-host-b.local', says: 'Its clock and its network were to be looked at' },
	{ minutes: 26, by: 'admin@e2e.test', from: '10.0.0.12', action: 'Resumed', kind: 'workspace', name: 'payments-refunds', says: 'On builder' },
	{ minutes: 41, by: 'root@e2e.test', from: '203.0.113.9', action: 'Login', failed: true, says: 'No account of that address' },
	{ minutes: 58, by: 'ops@e2e.test', from: '10.0.0.7', action: 'Declared', kind: 'network policy', name: 'goproxy', says: '2 destinations on 443/tcp' },
	{ minutes: 72, by: 'admin@e2e.test', from: '10.0.0.12', action: 'Started', kind: 'workspace', name: 'webhooks', says: 'On builder' },
	{ minutes: 184, by: 'admin@e2e.test', from: '10.0.0.12', action: 'Started', kind: 'workspace', name: 'ranking-model', says: 'On builder, lent 2 vCPUs' },
	{ minutes: 300, by: 'ops@e2e.test', from: '10.0.0.7', action: 'Registered', kind: 'runner', name: 'builder', says: 'On release v20261125.01' },
	{ minutes: 7 * 60 + 30, by: 'admin@e2e.test', from: '10.0.0.12', action: 'Made a key', kind: 'API key', name: 'sk_uV1odjP1', says: 'A terminal’s, for 12 hours' },
];
