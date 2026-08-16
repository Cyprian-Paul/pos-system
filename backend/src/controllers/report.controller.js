const prisma = require("../lib/prisma");

async function dailySales(req, res) {
  const { date } = req.query;
  const start = new Date(date || new Date());
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setHours(23, 59, 59, 999);

  const sales = await prisma.sale.findMany({
    where: { createdAt: { gte: start, lte: end }, paymentStatus: "paid" },
    include: { items: true },
  });

  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  const totalTransactions = sales.length;

  res.json({ date: start, totalRevenue, totalTransactions, sales });
}

module.exports = { dailySales };
