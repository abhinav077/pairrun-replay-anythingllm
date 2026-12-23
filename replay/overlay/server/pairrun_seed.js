// Data for the pages pairrun opens: 12 workspaces, one with 40 threads, one thread with 30 messages.
const prisma = require("./utils/prisma");

const START = new Date("2026-01-05T09:00:00Z").getTime();
const at = (minutes) => new Date(START + minutes * 60_000);

async function main() {
  await prisma.system_settings.upsert({
    where: { label: "onboarding_complete" },
    update: { value: "true" },
    create: { label: "onboarding_complete", value: "true" },
  });
  for (let w = 1; w <= 12; w++) {
    const name = `Workspace ${String(w).padStart(2, "0")}`;
    await prisma.workspaces.create({
      data: { id: w, name, slug: `workspace-${w}`, createdAt: at(w), lastUpdatedAt: at(w) },
    });
  }
  for (let t = 1; t <= 40; t++) {
    const name = `Thread ${String(t).padStart(2, "0")}`;
    await prisma.workspace_threads.create({
      data: { id: t, name, slug: `thread-${t}`, workspace_id: 1, createdAt: at(100 + t), lastUpdatedAt: at(100 + t) },
    });
  }
  for (let c = 1; c <= 60; c++) {
    await prisma.workspace_chats.create({
      data: {
        workspaceId: 1,
        thread_id: c <= 30 ? 1 : null,
        prompt: `Question ${c}: what does the report say about week ${c}?`,
        response: JSON.stringify({
          text: `Answer ${c}. In week ${c} there were **${c * 7} orders**, and ${c} of them came back.`,
          sources: [],
          type: "chat",
          attachments: [],
          metrics: {},
        }),
        createdAt: at(200 + c),
        lastUpdatedAt: at(200 + c),
      },
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
