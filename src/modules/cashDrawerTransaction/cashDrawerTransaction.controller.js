// ✅ controller/cashDrawerTransaction.controller.js
import {
  createCashDrawerTransaction,
  getAllCashDrawerTransactions,
  getCashDrawerTransactionById,
  updateCashDrawerTransaction,
  deleteCashDrawerTransaction,
  createRefundTransaction,
  getRefundsByCashierUserId 
} from "./cashDrawerTransaction.service.js";
import {db} from "../../utils/prisma.js";
// 🟣 NEW: Refund with restock logic
export async function refundCashDrawerTransactionHandler(request, reply) {
  try {
    const { cashDrawerId, saleId, variationId, amount, note } = request.body;

    if (!variationId) {
      return reply.status(400).send({ message: 'variationId is required' });
    }

    const transaction = await createCashDrawerTransaction({
      cashDrawerId,
      saleId,
      variationId,
      amount,
      note,
      type: "REFUND",
    });

    return reply.code(201).send(transaction);
  } catch (error) {
    console.error(error);
    return reply.status(500).send({ message: error.message });
  }
}

// 🟢 Existing
export async function createTransactionHandler(req, reply) {
  const transaction = await createCashDrawerTransaction(req.body);

  return reply.code(201).send({
    ...transaction,
    amount: parseFloat(transaction.amount), // ✅ convert Prisma.Decimal to number
    createdAt: transaction.createdAt?.toISOString() || null,
  });
}

export async function getAllTransactionsHandler(req, reply) {
  const transactions = await getAllCashDrawerTransactions();

  // Convert Decimal to number and Date to ISO string
  const transformed = transactions.map(tx => ({
    ...tx,
    amount: parseFloat(tx.amount),           // Decimal → number
    createdAt: tx.createdAt?.toISOString() || null, // Date → string
  }));

  return reply.send(transformed);
}


export async function getTransactionByIdHandler(req, reply) {
  const { id } = req.params;
  const transaction = await getCashDrawerTransactionById(id);
  if (!transaction) return reply.status(404).send({ message: "Not found" });
  return reply.send({
    ...transaction,
    amount: parseFloat(transaction.amount), // ✅ Convert Prisma.Decimal to number
    createdAt: transaction.createdAt?.toISOString() || null, // ✅ Ensure date is string
  });
}

export async function updateTransactionHandler(req, reply) {
  const { id } = req.params;
  const payload = req.body;

  const updated = await db.cashDrawerTransaction.update({
    where: { id: Number(id) },
    data: payload,
  });

  return reply.send({
    ...updated,
    amount: parseFloat(updated.amount), // ✅ Convert Decimal to number
    createdAt: updated.createdAt?.toISOString() || null, // ✅ Convert Date to string
  });
}


export async function deleteTransactionHandler(req, reply) {
  try {
    const { id } = req.params;
    await deleteCashDrawerTransaction(id);
    return reply.code(200).send({ message: "Transaction deleted successfully" });
  } catch (error) {
    if (error.code === "P2025") {
      return reply.code(404).send({ message: "Transaction not found" });
    }
    req.log.error(error);
    return reply.code(500).send({ message: "Internal Server Error" });
  }
}

export async function refundHandler(request, reply) {
  try {
    const cashierUserId = request.user.id; // Assuming user info is added by auth plugin
    const refundData = request.body;
    const result = await createRefundTransaction({ ...refundData, cashierUserId });
    return reply.code(201).send(result);
  } catch (error) {
    console.error(error);
    return reply.status(400).send({ message: error.message });
  }
}

export async function getRefundsForCashierHandler(request, reply) {
  try {
    const cashierUserId = request.user.id;  // Assuming auth middleware adds user info
    const refunds = await getRefundsByCashierUserId(cashierUserId);
    return reply.code(200).send(refunds);
  } catch (error) {
    console.error(error);
    return reply.code(500).send({ message: error.message });
  }
}
