import {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategoryById,
    deleteCategoryById,
    getAllVariationInfo
  } from "./category.service.js";
  import { db } from "../../utils/prisma.js";

  async function createCategoryHandler(request, reply) {
    const body = request.body;
    try {
      const category = await createCategory(body);
      reply.code(201).send(category);
    } catch (err) {
      reply.code(500).send({ message: err.message });
    }
  }
  
  async function getAllCategoriesHandler(request, reply) {
    try {
      const categories = await getAllCategories();
      reply.send(categories);
    } catch (err) {
      reply.code(500).send({ message: err.message });
    }
  }
  
  async function getCategoryHandler(request, reply) {
    const { id } = request.params;
    try {
      const category = await getCategoryById(id);
      if (!category) {
        return reply.code(404).send({ message: "Category not found" });
      }
      reply.send(category);
    } catch (err) {
      reply.code(500).send({ message: err.message });
    }
  }
  
  async function updateCategoryHandler(request, reply) {
    const { id } = request.params;
    const body = request.body;
    try {
      const updatedCategory = await updateCategoryById(id, body);
      reply.send(updatedCategory);
    } catch (err) {
      reply.code(500).send({ message: err.message });
    }
  }
  
  async function deleteCategoryHandler(request, reply) {
    const { id } = request.params;
    try {
      await deleteCategoryById(id);
      reply.send({ message: "Category deleted successfully" });
    } catch (err) {
      reply.code(500).send({ message: err.message });
    }
  }

  async function getMenuInfoHandler(request, reply) {
    try {
      const categories = await db.category.findMany({
        orderBy: { createdDate: "desc" },
        include: {
          items: { include: { variations: true } },
        },
      });
  
      const result = (categories || []).map((category) => ({
        categoryId: Number(category.id),                  // ensure number
        categoryName: category.name || "",                // ensure string
        items: (category.items || []).map((item) => ({
          itemId: Number(item.id),
          itemName: item.name || "",
          price: Number(item.price || 0),
          variations: (item.variations || []).map((variation) => ({
            variationId: Number(variation.id),
            name: variation.name || "",
          })),
        })),
      }));
  
      return reply.send(result);
    } catch (err) {
      console.error(err);
      return reply.status(500).send({ message: "Error fetching menu info" });
    }
  }
  

async function getAllVariationInfoHandler(request, reply) {
  try {
    const variations = await getAllVariationInfo();
    reply.send(variations);
  } catch (err) {
    console.error(err);
    reply.status(500).send({ message: "Failed to fetch variation data" });
  }
}
  
  export {
    createCategoryHandler,
    getAllCategoriesHandler,
    getCategoryHandler,
    updateCategoryHandler,
    deleteCategoryHandler,
    getMenuInfoHandler,
    getAllVariationInfoHandler
  };
  