import { ordersService } from "../services/orders.service.js";
import { successResponse } from "../utils/apiResponse.js";
import logger from "../config/logger.js";

export const getOrders = async (req, res, next) => {
  try {
    const orders = await ordersService.getOrders();

    logger.info(`Pedido creado correctamente: ${order._id}`);

    return successResponse(res, {
      message: "Lista de pedidos",
      payload: orders,
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await ordersService.getOrderById(req.params.id);
    return successResponse(res, {
      message: "Pedido encontrado",
      payload: order,
    });
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const order = await ordersService.createOrder(req.body);
    return successResponse(res, {
      statusCode: 201,
      message: "Pedido creado",
      payload: order,
    });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await ordersService.updateOrderStatus(
      req.params.id,
      req.body.status,
    );
    return successResponse(res, {
      message: "Estado del pedido actualizado",
      payload: order,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteOrder = async (req, res, next) => {
  try {
    const order = await ordersService.deleteOrder(req.params.id);
    return successResponse(res, {
      message: "Pedido eliminado",
      payload: order,
    });
  } catch (error) {
    next(error);
  }
};
