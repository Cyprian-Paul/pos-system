const prisma = require("../lib/prisma");

async function search(req, res) {
  const { q } = req.query;

  const products = await prisma.product.findMany({
    where: {
      OR: [
        { barcode: q },
        { name: { contains: q, mode: "insensitive" } },
      ],
    },
  });

  res.json(products);
}

async function getByBarcode(req, res) {
  const { barcode } = req.params;

  const product = await prisma.product.findUnique({ where: { barcode } });
  if (!product) return res.status(404).json({ error: "Product not found" });

  res.json({ ...product, inStock: product.stock > 0 });
}

async function create(req, res) {
  const { name, barcode, price, stock } = req.body;

  const product = await prisma.product.create({
    data: { name, barcode, price, stock },
  });

  res.json(product);
}

module.exports = { search, getByBarcode, create };
