const prisma = require("../lib/prisma");

// Creates the sale, deducts stock, and awards loyalty points in one transaction.
// Matches flow steps 10 to 14: Payment, Receipt, Update Inventory, Update Sales Report, Update Loyalty Points.
async function checkout(req, res) {
  const { shiftId, customerId, items, discount, paymentMethod } = req.body;
  const cashierId = req.user.id;

  try {
    const result = await prisma.$transaction(async (tx) => {
      let total = 0;
      const saleItemsData = [];

      for (const item of items) {
        const product = await tx.product.findUnique({ where: { id: item.productId } });
        if (!product) throw new Error(`Product ${item.productId} not found`);
        if (product.stock < item.quantity) {
          throw new Error(`Insufficient stock for ${product.name}`);
        }

        total += product.price * item.quantity;
        saleItemsData.push({
          productId: product.id,
          quantity: item.quantity,
          price: product.price,
        });

        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: item.quantity } },
        });
      }

      total = total - (discount || 0);

      const sale = await tx.sale.create({
        data: {
          cashierId,
          shiftId,
          customerId: customerId || null,
          discount: discount || 0,
          total,
          paymentMethod,
          paymentStatus: "paid",
          items: { create: saleItemsData },
        },
        include: { items: true },
      });

      // Award 1 loyalty point per 100 currency units spent
      if (customerId) {
        const points = Math.floor(total / 100);
        await tx.customer.update({
          where: { id: customerId },
          data: { loyaltyPoints: { increment: points } },
        });
      }

      return sale;
    });

    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function cancel(req, res) {
  const { id } = req.params;

  const sale = await prisma.sale.update({
    where: { id },
    data: { paymentStatus: "cancelled" },
  });

  res.json(sale);
}

module.exports = { checkout, cancel };
