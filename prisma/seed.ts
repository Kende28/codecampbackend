import dotenv from 'dotenv';
import { PrismaClient } from "../generated/prisma/client"
import { faker } from '@faker-js/faker';
import { records_kind, records_type } from '../generated/prisma/client';
dotenv.config();

const prisma = new PrismaClient()

async function main() {

  for (let i = 0; i < 8; i++) {
    await prisma.course.create({
      data: {
        kind: records_kind.course,
        name: faker.commerce.productName(),
        type: faker.helpers.enumValue(records_type),
        length: faker.number.int({
          min: 30,
          max: 240
        }),
        instructor: faker.person.fullName()
      }
    })
  }

  for (let i = 0; i < 15; i++) {
    await prisma.appplication.create({
      data: {
        kind: records_kind.application,
        course_id: faker.number.int({
          min: 1,
          max: 8
        }),
        paid_amount: faker.number.int({
          min: 10000,
          max: 60000
        }),
        paid_at: faker.date.recent(),
        receipt_code: faker.string.alpha()
      }
})
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
