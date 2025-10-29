import productsData from '../data/products.json';  // Changed from '@/data/products.json'

export class Product {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.category = data.category;
    this.price = data.price;
    this.image_url = data.image_url;
    this.description = data.description;
    this.brand = data.brand;
  }

  static async list() {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = productsData.products.map(productData => new Product(productData));
        resolve(products);
      }, 500);
    });
  }

  static async findById(id) {
    const products = await this.list();
    return products.find(product => product.id === id);
  }

  static async findByCategory(category) {
    const products = await this.list();
    return products.filter(product => product.category === category);
  }
}