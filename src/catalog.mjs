import {categories} from './categories.mjs';
import pricing from './data/pricing.json' with {type:'json'};
import newPricing from './data/new-pricing.json' with {type:'json'};
import additions from './data/new-products.json' with {type:'json'};
import furnitureAdditions from './data/furniture-products.json' with {type:'json'};
import furniturePricing from './data/furniture-pricing.json' with {type:'json'};

const originalProducts = categories.flatMap(cat => cat.items.map((name, i) => {
  const id = `${cat.id}-${i}`;
  return {id, name, category:cat.name, categoryId:cat.id,
    image:`/products/${cat.id === 'essentials' ? 'home' : cat.id}-${i}.png`,
    pricing:pricing[id], description:'Thoughtfully selected for a softer, better everyday home.'};
}));

export const newProducts = additions.map(product => ({...product,
  category:categories.find(category => category.id === product.categoryId).name,
  pricing:newPricing[product.id]
}));

export const furnitureProducts = furnitureAdditions.map(product => ({...product,
  category:categories.find(category => category.id === product.categoryId).name,
  pricing:furniturePricing[product.id]
}));

export const products = [...furnitureProducts, ...newProducts, ...originalProducts];
