# Product Catalog Management - Frontend Exercise

**Duration**: 1 hour
**Tech Stack**: React, TypeScript, Ant Design, React Router

---

## 🎯 Overview

You are building a product catalog management system. The application should allow users to view a list of products and add/edit products through a form.

---

## 📋 Requirements

Create a React application with **two pages**:

### Page 1: Products List (`/products`)

Display all products in a table with the following columns:
- Product Name
- Category
- Price
- Stock Quantity
- Launch Date

**Features:**
- "Edit" button for each row that navigates to the edit form
- "Add Product" button that navigates to the creation form
- Data should be loaded from the provided `products.json` file

### Page 2: Product Form (`/products/:id` or `/products/new`)

Create a form to add or edit a product with these fields:

**Required Fields:**
- **Product Name** (text input, required, min 3 characters)
- **Category** (dropdown select, required)
  - Options: Electronics, Clothing, Home & Garden, Sports & Outdoors, Books, Toys & Games
- **Price** (number input, required, must be > 0, display as USD with $ prefix)
- **Stock Quantity** (number input, required, must be >= 0)
- **Launch Date** (date picker, required)
- **Specifications** (dynamic key-value pairs)
  - User can add/remove specification rows
  - At least one specification is required
  - Each specification has a "key" and "value" field

**Form Features:**
- Proper validation for all fields
- Show loading states when fetching data
- Display success/error messages after save
- Include "Save" and "Cancel" buttons
- "Cancel" should navigate back to the products list

---

## 🔧 Technical Requirements

1. Use **React** with **TypeScript**
2. Use **React Router** for navigation
3. Use **Ant Design** components for the UI
4. Create a fake API service that:
   - Simulates async calls (add realistic delays with setTimeout)
   - Loads products from the JSON file
   - Stores changes in memory (in-memory array)
5. Proper error handling and user feedback
6. Clean, organized code structure

---

## 📦 Product Type Definition

Use this TypeScript interface:

```typescript
interface ProductSpecification {
  key: string;
  value: string;
}

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stockQuantity: number;
  launchDate: string; // YYYY-MM-DD format
  specifications: ProductSpecification[];
}
```

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Open Browser

Navigate to `http://localhost:5173`

## ⭐ Bonus Points (if time permits)

- Add localStorage persistence for products
- Add table sorting/filtering
- Add a "Back to Products" button in the form
- Show different colors for stock levels (green/orange/red based on quantity)
- Implement a delete product feature
- Better loading states and animations

---

## 💡 Tips

- Feel free to reference [Ant Design documentation](https://ant.design/)
- Ask questions if requirements are unclear
- Focus on core requirements first, then add bonuses if time allows
- Write clean, readable code with proper TypeScript types
- Don't forget to handle loading and error states!

---

## 📊 What We're Evaluating

- **React & TypeScript fundamentals** - Proper use of hooks, types, and patterns
- **Routing implementation** - Correct use of React Router with URL parameters
- **Form handling** - Validation, dynamic fields, state management
- **UI/UX** - Proper use of Ant Design, loading states, user feedback
- **Code organization** - Clean structure, separation of concerns
- **Problem-solving** - How you approach and solve challenges

---

## 📝 Sample Data

The `src/data/products.json` file contains 6 sample products. Your fake API service should load this data and allow CRUD operations in memory.

---

Good luck! 🚀
