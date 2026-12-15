import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {categories} from '../src/categories.mjs';
import {products, newProducts, furnitureProducts} from '../src/catalog.mjs';
import {isVerifiedPrice, isDocumentedPrice, canPurchase, formatMoney, cartTotal} from '../src/pricing.mjs';

const pricing = JSON.parse(fs.readFileSync(new URL('../src/data/pricing.json', import.meta.url), 'utf8'));
const verified = {
  status:'verified', market:'US', currency:'USD', priceCents:799,
  specification:'Test fixture: one cotton towel, 28 × 55 inches', reviewedOn:'2026-12-15',
  source:{match:'exact-product', retailer:'Test retailer', product:'Test towel', currency:'USD', priceCents:799, url:'https://example.com/towel'}
};

test('every catalog product has an explicit valid pricing record', () => {
  const ids = categories.flatMap(cat => cat.items.map((name, i) => {
    const id = `${cat.id}-${i}`;
    const record = pricing[id];
    assert.equal(record.name, name);
    assert.equal(record.market, 'US');
    assert.equal(record.currency, 'USD');
    if (record.status === 'pending') {
      assert.equal(record.priceCents, null);
      assert.equal(canPurchase({pricing:record}), false);
    } else {
      assert.ok(isDocumentedPrice(record), `Missing pricing evidence for ${id}`);
    }
    return id;
  }));
  assert.deepEqual(Object.keys(pricing).sort(), ids.sort());
});

test('verified prices require a documented matching US product', () => {
  assert.ok(isVerifiedPrice(verified));
  for (const change of [
    {status:'pending'}, {priceCents:null}, {priceCents:0}, {priceCents:7.99},
    {currency:'CNY'}, {market:'CN'}, {specification:null}, {reviewedOn:null},
    {source:null}, {source:{...verified.source, match:'similar-category-only'}},
    {source:{...verified.source, priceCents:899}},
    {source:{...verified.source, url:'javascript:alert(1)'}}
  ]) assert.equal(isVerifiedPrice({...verified,...change}), false);
  assert.equal(canPurchase({}), false);
});

test('market references retain their evidence without claiming an exact match', () => {
  const reference = {...verified, status:'market-reference', specification:null,
    pricingBasis:'Comparable US retail price; exact specifications unconfirmed',
    source:{...verified.source, match:'similar-category-only'}};
  assert.ok(canPurchase({pricing:reference}));
  assert.equal(isVerifiedPrice(reference), false);
  assert.equal(isDocumentedPrice({...reference, pricingBasis:null}), false);
  assert.equal(isDocumentedPrice({...reference, source:{...reference.source, priceCents:599}}), false);
  assert.equal(isDocumentedPrice({...reference, source:{...reference.source, priceCents:999}}), true);
  for (const [id, cents] of [['essentials-15',1499],['essentials-14',1299],['essentials-7',799]]) {
    assert.equal(pricing[id].priceCents,cents);
    assert.ok(canPurchase({pricing:pricing[id]}));
    assert.equal(isVerifiedPrice(pricing[id]),false);
  }
});

test('30 additions have unique images, specifications and supported affordable prices', () => {
  assert.equal(newProducts.length,30);
  assert.equal(products.length,103);
  assert.equal(new Set(products.map(p=>p.id)).size,products.length);
  assert.equal(new Set(newProducts.map(p=>p.image)).size,30);
  const counts={};
  for (const product of newProducts) {
    counts[product.categoryId]=(counts[product.categoryId]||0)+1;
    assert.ok(categories.some(c=>c.id===product.categoryId));
    assert.ok(product.specification);
    assert.equal(product.pricing.specification,product.specification);
    assert.equal(product.pricing.name,product.name);
    assert.ok(canPurchase(product));
    assert.ok(product.pricing.priceCents<=product.pricing.source.priceCents);
    assert.ok(product.image.endsWith('.webp'));
    const asset=fs.readFileSync(new URL('../public'+product.image,import.meta.url));
    assert.equal(asset.toString('ascii',0,4),'RIFF');
    assert.equal(asset.toString('ascii',8,12),'WEBP');
  }
  assert.deepEqual(counts,{furniture:4,soft:10,essentials:8,decor:8});
  const newCart=newProducts.map(p=>({...p,qty:1}));
  assert.equal(cartTotal(newCart),newProducts.reduce((total,p)=>total+p.pricing.priceCents,0));
  assert.equal(newProducts.find(p=>p.id==='new-white-sheet-set').pricing.priceCents,1597);
});

test('cart amounts use integer cents and reject pending prices or invalid quantities', () => {
  const product = {pricing:verified, qty:3};
  assert.equal(cartTotal([product]), 2397);
  assert.equal(formatMoney(cartTotal([product])), '$23.97');
  assert.equal(cartTotal([product,{pricing:{status:'pending'},qty:1}]), null);
  for (const qty of [0,-1,0.5,Infinity,Number.MAX_SAFE_INTEGER]) assert.equal(cartTotal([{...product,qty}]), null);
  assert.equal(formatMoney(null), 'Price pending');
  assert.equal(formatMoney(0), '$0.00');
});

test('10 furniture additions cover five types with complete images and supported pricing', () => {
  assert.equal(furnitureProducts.length,10);
  const counts={};
  const usedImages=new Set(products.map(p=>p.image));
  assert.equal(usedImages.size,products.length);
  for (const product of furnitureProducts) {
    counts[product.furnitureType]=(counts[product.furnitureType]||0)+1;
    assert.equal(product.categoryId,'furniture');
    assert.ok(canPurchase(product));
    assert.equal(product.specification,product.pricing.specification);
    assert.equal(product.name,product.pricing.name);
    assert.ok(product.pricing.priceCents<=product.pricing.source.priceCents);
    const asset=fs.readFileSync(new URL('../public'+product.image,import.meta.url));
    assert.equal(asset.toString('ascii',0,4),'RIFF');
    assert.equal(asset.toString('ascii',8,12),'WEBP');
    if(product.furnitureType==='bed') {
      assert.ok(product.specification.includes('no mattress'));
      assert.ok(product.specification.includes('slats included'));
    }
    if(product.furnitureType==='dining-table') assert.ok(product.specification.includes('table only'));
  }
  assert.deepEqual(counts,{sofa:2,bed:2,wardrobe:2,'dining-table':2,'coffee-table':2});
  const cart=furnitureProducts.map(p=>({...p,qty:2}));
  assert.equal(cartTotal(cart),furnitureProducts.reduce((sum,p)=>sum+2*p.pricing.priceCents,0));
});
