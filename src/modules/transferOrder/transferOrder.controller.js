import {
  createTransferOrder,
  getAllTransferOrders,
  getTransferOrderById,
  updateTransferOrderById,
  deleteTransferOrderById,
  receivedTransferOrder
} from "./transferOrder.service.js";

export async function createTransferOrderHandler(req, reply) {
  try {
    const order = await createTransferOrder(req.body);
    return reply.status(201).send(order);
  } catch (err) {
    console.error("Create TransferOrder Error:", err);
    return reply.status(400).send({ message: err.message || "Internal Server Error" });
  }
}

const normalizeStatus = (status) => {
  const validStatuses = ["Pending", "Approved", "Completed", "Cancelled","Received"];
  if (!status || !validStatuses.includes(status)) return "Pending";
  return status;
};

export async function getAllTransferOrdersHandler(req, reply) {
  try {
    const orders = await getAllTransferOrders();

    // Normalize status for each order
    const normalizedOrders = orders.map(order => ({
      ...order,
      status: normalizeStatus(order.status)
    }));

    return reply.send(normalizedOrders);
  } catch (err) {
    console.error(err);
    return reply.status(500).send({ message: err.message || "Internal Server Error" });
  }
}

export async function getTransferOrderHandler(req, reply) {
  try {
    const { id } = req.params;
    const order = await getTransferOrderById(id);

    if (!order) {
      return reply.status(404).send({ message: "Transfer order not found" });
    }

    // Normalize status to match Zod enum
    const validStatuses = ["Pending", "Approved", "Completed", "Cancelled","Received"];
    if (!order.status || !validStatuses.includes(order.status)) {
      order.status = "Pending"; // default if invalid
    }

    return reply.send(order);
  } catch (err) {
    console.error("Get TransferOrder Error:", err);
    return reply.status(500).send({ message: err.message || "Internal Server Error" });
  }
}

export async function updateTransferOrderHandler(req, reply) {
  try {
    const { id } = req.params;
    const order = await updateTransferOrderById(Number(id), req.body);

    if (!order) {
      return reply.status(404).send({ message: "Transfer order not found" });
    }

    // Ensure status matches enum
    const validStatuses = ["Pending", "Approved", "Completed", "Cancelled", "Received"];
    if (!order.status || !validStatuses.includes(order.status)) {
      order.status = "Pending"; // default if invalid
    }

    return reply.send(order);
  } catch (err) {
    console.error("Update TransferOrder Error:", err);
    return reply.status(500).send({ message: err.message || "Internal Server Error" });
  }
}


export async function deleteTransferOrderHandler(req, reply) {
  const { id } = req.params;
  await deleteTransferOrderById(Number(id));
  return reply.send({ message: "Transfer order deleted successfully" });
}

export async function receivedTransferOrderHandler(req, reply) {
  try {
    const { id } = req.params;
    const order = await receivedTransferOrder(Number(id));
    return reply.send(order);
  } catch (err) {
    console.error("Received TransferOrder Error:", err);
    return reply.status(500).send({ message: err.message || "Internal Server Error" });
  }
}