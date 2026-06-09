import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const roles = [
    { name: "SUPER_ADMIN", description: "Full system access" },
    { name: "ADMIN", description: "Admin panel access" },
    { name: "CLIENT", description: "Client portal access" },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: role,
    });
  }

  const departments = [
    { name: "Technical Support", description: "Technical issues and support" },
    { name: "Billing", description: "Billing and payment inquiries" },
    { name: "General Inquiry", description: "General questions" },
    { name: "Escalation", description: "Escalated complaints" },
  ];

  for (const dept of departments) {
    await prisma.department.upsert({
      where: { name: dept.name },
      update: {},
      create: dept,
    });
  }

  console.log("Seed completed: roles + departments created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
