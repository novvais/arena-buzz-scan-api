import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const sampleResponses = [
  {
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "(11) 99999-9999",
    category: "pool",
    question:
      "Qual destes fatores mais te motivou a participar desta ativação?",
    answer: "prize",
  },
  {
    name: "Maria Santos",
    email: "maria.santos@email.com",
    phone: "(11) 88888-8888",
    category: "zipline",
    question:
      "Em uma escala de 0 a 10, quanto você avalia ativações de adrenalina em ambientes como este?",
    answer: "9",
  },
  {
    name: "Pedro Costa",
    email: "pedro.costa@email.com",
    phone: "(11) 77777-7777",
    category: "wifi",
    question:
      "Em uma escala de 0 a 10, qual é a sua expectativa para a experiência na Arena BRB hoje?",
    answer: "8",
  },
  {
    name: "Ana Oliveira",
    email: "ana.oliveira@email.com",
    phone: "(11) 66666-6666",
    category: "play",
    question:
      "Em uma escala de 0 a 10, o quão alta está sua 'Vibe' para o evento de hoje?",
    answer: "10",
  },
  {
    name: "Carlos Ferreira",
    email: "carlos.ferreira@email.com",
    phone: "(11) 55555-5555",
    category: "pool",
    question:
      "Qual destes fatores mais te motivou a participar desta ativação?",
    answer: "curiosity",
  },
  {
    name: "Lucia Rodrigues",
    email: "lucia.rodrigues@email.com",
    phone: "(11) 44444-4444",
    category: "zipline",
    question:
      "Em uma escala de 0 a 10, quanto você avalia ativações de adrenalina em ambientes como este?",
    answer: "7",
  },
  {
    name: "Roberto Alves",
    email: "roberto.alves@email.com",
    phone: "(11) 33333-3333",
    category: "wifi",
    question:
      "Em uma escala de 0 a 10, qual é a sua expectativa para a experiência na Arena BRB hoje?",
    answer: "6",
  },
  {
    name: "Fernanda Lima",
    email: "fernanda.lima@email.com",
    phone: "(11) 22222-2222",
    category: "play",
    question:
      "Em uma escala de 0 a 10, o quão alta está sua 'Vibe' para o evento de hoje?",
    answer: "9",
  },
];

async function main() {
  console.log("🌱 Iniciando seed do banco de dados...");

  // Limpar dados existentes
  await prisma.surveyResponse.deleteMany();
  console.log("🗑️ Dados existentes removidos");

  // Inserir dados de exemplo
  for (const response of sampleResponses) {
    await prisma.surveyResponse.create({
      data: response,
    });
  }

  console.log(`✅ ${sampleResponses.length} respostas de exemplo inseridas`);
  console.log("🎉 Seed concluído com sucesso!");
}

main()
  .catch((e) => {
    console.error("❌ Erro durante o seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
