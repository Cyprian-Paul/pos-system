const prisma = require("../lib/prisma");

async function openShift(req, res) {
  const { cashFloat } = req.body;
  const cashierId = req.user.id;

  const shift = await prisma.shift.create({
    data: { cashierId, cashFloat },
  });

  res.json(shift);
}

async function closeShift(req, res) {
  const { id } = req.params;
  const { cashCount } = req.body;

  const shift = await prisma.shift.findUnique({ where: { id } });
  if (!shift) return res.status(404).json({ error: "Shift not found" });

  const sales = await prisma.sale.findMany({ where: { shiftId: id, paymentStatus: "paid" } });
  const cashSalesTotal = sales
    .filter((s) => s.paymentMethod === "cash")
    .reduce((sum, s) => sum + s.total, 0);

  const expectedCash = shift.cashFloat + cashSalesTotal;
  const variance = cashCount - expectedCash;

  const updated = await prisma.shift.update({
    where: { id },
    data: { closedAt: new Date(), cashCount, variance },
  });

  res.json({ ...updated, expectedCash, totalSales: sales.length });
}

module.exports = { openShift, closeShift };
