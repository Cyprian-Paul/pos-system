const prisma = require("../lib/prisma");

async function search(req, res) {
  const { q } = req.query;

  const customers = await prisma.customer.findMany({
    where: {
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { phone: { contains: q } },
      ],
    },
  });

  res.json(customers);
}

async function create(req, res) {
  const { name, phone, email } = req.body;

  const customer = await prisma.customer.create({
    data: { name, phone, email },
  });

  res.json(customer);
}

module.exports = { search, create };
