import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPass = await bcrypt.hash("Admin@123", 10);
  const customerPass = await bcrypt.hash("Customer@123", 10);

  await prisma.user.upsert({
    where: { email: "admin@rjstore.com" },
    update: {},
    create: {
      name: "RJ Admin",
      email: "admin@rjstore.com",
      password: adminPass,
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "customer@rjstore.com" },
    update: {},
    create: {
      name: "RJ Customer",
      email: "customer@rjstore.com",
      password: customerPass,
      role: "CUSTOMER",
    },
  });

  const groceries = await prisma.category.upsert({
    where: { slug: "groceries" },
    update: {},
    create: { name: "Groceries", slug: "groceries" },
  });

  const household = await prisma.category.upsert({
    where: { slug: "household" },
    update: {},
    create: { name: "Household", slug: "household" },
  });

  const products = [
    {
      name: "Basmati Rice 5kg",
      slug: "basmati-rice-5kg",
      description: "Premium quality rice",
      price: 1850,
      imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c",
      stock: 40,
      categoryId: groceries.id,
      isActive: true,
    },
    {
      name: "Cooking Oil 3L",
      slug: "cooking-oil-3l",
      description: "Healthy cooking oil",
      price: 2100,
      imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5",
      stock: 25,
      categoryId: groceries.id,
      isActive: true,
    },
    {
      name: "Laundry Detergent",
      slug: "laundry-detergent",
      description: "Deep cleaning power",
      price: 950,
      imageUrl: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce",
      stock: 30,
      categoryId: household.id,
      isActive: true,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  console.log("Seed complete");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
