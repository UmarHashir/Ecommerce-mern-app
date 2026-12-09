/**
 * Cartify seed script
 *
 * Usage (from the server/ directory):
 *   npm run seed              Upsert categories, demo users and the cleaned
 *                             product catalog. Existing reviews are kept and
 *                             each product's rating is recomputed from them.
 *   npm run seed -- --prune   Same as above, plus delete any products that are
 *                             not part of the cleaned catalog (recommended
 *                             once, to remove legacy test products such as
 *                             "pent" or products with unrealistic prices).
 *   npm run seed -- --order   Also create one sample delivered order for the
 *                             demo customer (useful for admin screenshots).
 *
 * Requires MONGO_URI in server/.env. Demo accounts use sample passwords that
 * are documented in the README; they are for demo/portfolio use only.
 */
import dotenv from "dotenv";
import mongoose from "mongoose";
import slugify from "slugify";

import connectDB from "../config/db.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Order from "../models/Order.js";

dotenv.config();

const prune = process.argv.includes("--prune");
const withOrder = process.argv.includes("--order");

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const CATEGORIES = ["Electronics", "Fashion", "Footwear", "Accessories"];

const PRODUCTS = [
  {
    name: "iPhone 15 Pro 128GB",
    brand: "Apple",
    category: "Electronics",
    price: 999,
    discountPrice: 949,
    stock: 15,
    featured: true,
    bestSeller: true,
    description:
      "Apple iPhone 15 Pro with A17 Pro chip, titanium body, 48MP main camera and USB-C. 128GB storage in Natural Titanium.",
    image: img("photo-1695048133142-1a20484d2569"),
  },
  {
    name: "Wireless Noise-Cancelling Headphones",
    brand: "Sony",
    category: "Electronics",
    price: 348,
    discountPrice: 299,
    stock: 25,
    featured: true,
    description:
      "Over-ear wireless headphones with active noise cancellation, 30-hour battery life, Bluetooth multipoint and plush ear cushions for all-day comfort.",
    image: img("photo-1505740420928-5e560c06d30e"),
  },
  {
    name: "Smart Watch Series 9",
    brand: "Apple",
    category: "Electronics",
    price: 399,
    discountPrice: 0,
    stock: 20,
    featured: true,
    description:
      "Smart watch with always-on retina display, ECG and blood-oxygen apps, sleep tracking and water resistance up to 50 meters.",
    image: img("photo-1546868871-7041f2a55e12"),
  },
  {
    name: "Mechanical Gaming Keyboard",
    brand: "Logitech",
    category: "Electronics",
    price: 89.99,
    discountPrice: 74.99,
    stock: 40,
    description:
      "Mechanical keyboard with tactile switches, per-key RGB backlighting, aluminium frame and detachable USB-C cable.",
    image: img("photo-1618384887929-16ec33fab9ef"),
  },
  {
    name: "Wireless Ergonomic Mouse",
    brand: "Logitech",
    category: "Electronics",
    price: 49.99,
    discountPrice: 0,
    stock: 60,
    description:
      "Ergonomic wireless mouse with silent clicks, 4000 DPI sensor and up to 18 months of battery life on a single charge.",
    image: img("photo-1527864550417-7fd91fc51a46"),
  },
  {
    name: "Men's Cotton Casual Shirt",
    brand: "H&M",
    category: "Fashion",
    price: 29.99,
    discountPrice: 24.99,
    stock: 80,
    description:
      "Breathable cotton casual shirt with a regular fit, button-down collar and wrinkle-resistant finish. Available in multiple sizes.",
    image: img("photo-1596755094514-f87e34085b2c"),
  },
  {
    name: "Slim Fit Stretch Jeans",
    brand: "Levi's",
    category: "Fashion",
    price: 59.99,
    discountPrice: 0,
    stock: 50,
    bestSeller: true,
    description:
      "Slim fit jeans in stretch denim with a mid-rise waist, five-pocket styling and fade-resistant wash.",
    image: img("photo-1542272604-787c3835535d"),
  },
  {
    name: "Classic Denim Jacket",
    brand: "Levi's",
    category: "Fashion",
    price: 79.99,
    discountPrice: 64.99,
    stock: 30,
    description:
      "Timeless denim trucker jacket with button front, chest pockets and a regular fit that layers over anything.",
    image: img("photo-1551537482-f2075a1d41f2"),
  },
  {
    name: "Running Sneakers",
    brand: "Nike",
    category: "Footwear",
    price: 119.99,
    discountPrice: 99.99,
    stock: 35,
    featured: true,
    bestSeller: true,
    description:
      "Lightweight running sneakers with responsive foam cushioning, breathable mesh upper and durable rubber outsole.",
    image: img("photo-1542291026-7eec264c27ff"),
  },
  {
    name: "Canvas Everyday Backpack",
    brand: "Herschel",
    category: "Accessories",
    price: 69.99,
    discountPrice: 0,
    stock: 45,
    description:
      "Durable canvas backpack with a padded 15-inch laptop sleeve, front zip pocket and adjustable shoulder straps.",
    image: img("photo-1553062407-98eeb64c6a62"),
  },
  {
    name: "Aviator Sunglasses",
    brand: "Ray-Ban",
    category: "Accessories",
    price: 129,
    discountPrice: 109,
    stock: 28,
    description:
      "Classic aviator sunglasses with polarized lenses, gold-tone metal frame and 100% UV protection. Includes hard case.",
    image: img("photo-1572635196237-14b3f281503f"),
  },
  {
    name: "Leather Bifold Wallet",
    brand: "Fossil",
    category: "Accessories",
    price: 39.99,
    discountPrice: 0,
    stock: 70,
    description:
      "Full-grain leather bifold wallet with eight card slots, two bill compartments and RFID-shielding lining.",
    image: img("photo-1627123424574-724758594e93"),
  },
];

const DEMO_USERS = [
  {
    name: "Demo Admin",
    email: "admin@cartify.demo",
    password: "Admin@123",
    role: "admin",
  },
  {
    name: "Demo Customer",
    email: "customer@cartify.demo",
    password: "Customer@123",
    role: "user",
  },
];

const upsertUser = async ({ name, email, password, role }) => {
  let user = await User.findOne({ email });

  if (!user) {
    user = new User({ name, email, password, role });
  } else {
    user.name = name;
    user.role = role;
    user.password = password; // re-hashed by the pre-save hook
  }

  await user.save();
  console.log(`User ready: ${email} (${role})`);
  return user;
};

const run = async () => {
  await connectDB();

  const categoryIds = {};

  for (const name of CATEGORIES) {
    const slug = slugify(name, { lower: true });
    const category = await Category.findOneAndUpdate(
      { slug },
      { name, slug },
      { upsert: true, returnDocument: 'after' }
    );
    categoryIds[name] = category._id;
    console.log(`Category ready: ${name}`);
  }

  const seededSlugs = [];

  for (const item of PRODUCTS) {
    const slug = slugify(item.name, { lower: true });
    seededSlugs.push(slug);

    let product = await Product.findOne({ slug });

    const fields = {
      name: item.name,
      slug,
      description: item.description,
      price: item.price,
      discountPrice: item.discountPrice || 0,
      stock: item.stock,
      brand: item.brand,
      category: categoryIds[item.category],
      featured: Boolean(item.featured),
      bestSeller: Boolean(item.bestSeller),
      isActive: true,
      images: [
        {
          public_id: `seed/${slug}`,
          url: item.image,
        },
      ],
    };

    if (!product) {
      product = new Product({ ...fields, reviews: [], rating: 0, numReviews: 0 });
    } else {
      Object.assign(product, fields);
      // Ratings always derive from real reviews; no reviews means 0 stars.
      product.numReviews = product.reviews.length;
      product.rating =
        product.numReviews === 0
          ? 0
          : product.reviews.reduce((acc, r) => acc + r.rating, 0) /
            product.numReviews;
    }

    await product.save();
    console.log(`Product ready: ${item.name}`);
  }

  if (prune) {
    const removed = await Product.deleteMany({
      slug: { $nin: seededSlugs },
    });
    console.log(
      `Pruned ${removed.deletedCount} legacy product(s) not in the cleaned catalog.`
    );
  }

  const users = {};

  for (const demoUser of DEMO_USERS) {
    users[demoUser.role] = await upsertUser(demoUser);
  }

  if (withOrder) {
    const customer = users.user;
    const sneakers = await Product.findOne({
      slug: slugify("Running Sneakers", { lower: true }),
    });

    const existing = await Order.findOne({
      user: customer._id,
      "paymentInfo.id": "demo_seed_order",
    });

    if (!existing && sneakers) {
      const price =
        sneakers.discountPrice > 0 ? sneakers.discountPrice : sneakers.price;

      await Order.create({
        user: customer._id,
        orderItems: [
          {
            product: sneakers._id,
            name: sneakers.name,
            image: sneakers.images[0]?.url || "",
            price,
            quantity: 1,
          },
        ],
        shippingInfo: {
          fullName: "Demo Customer",
          phone: "+92 300 0000000",
          address: "Demo Street 1",
          city: "Lahore",
          state: "Punjab",
          postalCode: "54000",
          country: "Pakistan",
        },
        itemsPrice: price,
        shippingPrice: 0,
        totalPrice: price,
        orderStatus: "Delivered",
        paymentInfo: { id: "demo_seed_order", status: "succeeded" },
        isPaid: true,
        paidAt: new Date(),
        isDelivered: true,
        deliveredAt: new Date(),
      });

      console.log("Sample delivered order created for demo customer.");
    } else {
      console.log("Sample order already exists; skipped.");
    }
  }

  console.log("Seed complete.");
  await mongoose.connection.close();
  process.exit(0);
};

run().catch(async (error) => {
  console.error("Seed failed:", error.message);
  await mongoose.connection.close().catch(() => {});
  process.exit(1);
});
