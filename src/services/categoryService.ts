import { Category } from '../models';
import { ErrorHandler, logger } from '../utils';

export class CategoryService {
  async createCategory(data) {
    try {
      const category = new Category(data);
      await category.save();
      return category;
    } catch (error) {
      logger.error(`Category creation failed: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async getCategoryById(categoryId: string) {
    try {
      const category = await Category.findById(categoryId);
      if (!category) {
        throw new ErrorHandler(404, 'Category not found');
      }
      return category;
    } catch (error) {
      logger.error(`Failed to get category: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async updateCategory(categoryId: string, updateData) {
    try {
      const category = await Category.findByIdAndUpdate(categoryId, updateData, { new: true });
      if (!category) {
        throw new ErrorHandler(404, 'Category not found');
      }
      return category;
    } catch (error) {
      logger.error(`Category update failed: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async deleteCategory(categoryId: string) {
    try {
      const category = await Category.findByIdAndDelete(categoryId);
      if (!category) {
        throw new ErrorHandler(404, 'Category not found');
      }
      return category;
    } catch (error) {
      logger.error(`Category deletion failed: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }
}