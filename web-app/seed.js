const mongoose = require('mongoose');
const config = require('config');
const bcrypt = require('bcryptjs');
const Category = require('./models/Category');
const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');

const MONGO_URI = config.get('mongoURI');

// Safety: this script wipes orders, users, categories and products.
// Only run it against a local database unless explicitly forced.
const isLocal = /^mongodb:\/\/(?:[^@/]*@)?(localhost|127\.0\.0\.1)(:\d+)?\//.test(MONGO_URI);
if (!isLocal && process.env.SEED_FORCE !== 'yes') {
  console.error('Refusing to seed: mongoURI is not a local database.');
  console.error('Set SEED_FORCE=yes only if you are sure you want to wipe that database.');
  process.exit(1);
}

// Sample product images live in public/images/seed/<product-slug>.png
const slugify = require('slugify');
const imageFor = (name) => `/images/seed/${slugify(name, { lower: true, strict: true })}.png`;

const categories = [
  {
    key: 'soft',
    name: 'Soft Toys & Plush',
    description: 'Cuddly stuffed animals and plush friends for every age.',
  },
  {
    key: 'learning',
    name: 'Building & Learning Toys',
    description: 'Blocks, puzzles and STEM toys that build creativity and skills.',
  },
  {
    key: 'girls',
    name: 'Girls Dresses',
    description: 'Party, casual and festive dresses for girls.',
  },
  {
    key: 'boys',
    name: 'Boys Outfits',
    description: 'Smart, comfortable outfits and dress-up sets for boys.',
  },
];

// [category key, name, description, price, featured (shown on the homepage)]
const products = [
  // Soft Toys & Plush
  ['soft', 'Cuddly Teddy Bear', 'Super-soft 40 cm teddy bear with embroidered eyes. Safe for newborns and up.', 18.99, true],
  ['soft', 'Plush Bunny Rabbit', 'Floppy-eared bunny in pastel pink with a satin ribbon.', 15.5],
  ['soft', 'Giant Panda Plush', 'Huggable 60 cm panda, machine washable and hypoallergenic.', 29.99],
  ['soft', 'Baby Elephant Soft Toy', 'Gentle grey elephant with a rattle inside, ideal for babies.', 16.75],
  ['soft', 'Unicorn Plush with Rainbow Mane', 'Sparkly white unicorn with a rainbow mane and golden horn.', 22.0, true],
  ['soft', 'Dino Buddy Plush', 'Friendly green dinosaur with a soft spiky back.', 17.25],
  ['soft', 'Lion Cub Soft Toy', 'Golden lion cub with a fluffy mane, 35 cm tall.', 19.5],

  // Building & Learning Toys
  ['learning', 'Colourful Building Blocks Set (100 pcs)', '100 chunky, easy-grip blocks in bright colours with a storage bag.', 24.99, true],
  ['learning', 'Wooden Alphabet Puzzle', 'Chunky wooden letter puzzle to learn the alphabet through play.', 14.99],
  ['learning', 'Magnetic Tiles Set (60 pcs)', 'Translucent magnetic tiles for building 3D shapes and structures.', 39.99],
  ['learning', 'Shape Sorter Cube', 'Classic sorting cube with 12 shapes to develop motor skills.', 12.99],
  ['learning', 'STEM Robot Building Kit', 'Build and program your own walking robot, ages 8 and up.', 44.5, true],
  ['learning', '48-Piece Animal Jigsaw Puzzle', 'Large-piece jigsaw with a jungle animals theme, ages 4 and up.', 11.5],
  ['learning', 'Wooden Train Track Set', '60-piece wooden railway set with bridge, tunnel and two trains.', 34.0],

  // Girls Dresses
  ['girls', 'Floral Summer Dress', 'Lightweight cotton dress with a pretty floral print and flutter sleeves.', 21.99, true],
  ['girls', 'Princess Party Dress', 'Layered tulle party dress with sequin bodice, perfect for birthdays.', 36.99, true],
  ['girls', 'Polka Dot Frock', 'Classic polka dot frock with a bow belt and a twirl-friendly skirt.', 18.75],
  ['girls', 'Embroidered Festive Kurta Dress', 'Soft cotton kurta-style dress with delicate embroidery for festive days.', 27.5],
  ['girls', 'Denim Pinafore Dress', 'Everyday denim pinafore with adjustable straps and two front pockets.', 23.99],
  ['girls', 'Rainbow Tutu Dress', 'Bright rainbow tutu dress with a stretchy waist, great for dance and play.', 25.0],
  ['girls', 'Winter Velvet Dress', 'Warm velvet dress with long sleeves and a lace collar.', 32.99],

  // Boys Outfits
  ['boys', 'Smart Check Shirt and Trousers Set', 'Two-piece set with a checked cotton shirt and tailored trousers.', 29.99, true],
  ['boys', 'Traditional Kurta Pajama Set', 'Festive cotton kurta pajama set in navy with contrast piping.', 26.5],
  ['boys', 'Dino Print T-Shirt and Shorts Set', 'Comfy cotton summer set with a fun dinosaur print.', 19.99],
  ['boys', 'Formal Waistcoat Set', 'Three-piece set with waistcoat, shirt and bow tie for weddings and events.', 41.99],
  ['boys', 'Superhero Dress-Up Costume', 'Cape, mask and chest-emblem tunic for imaginative play, ages 3 to 8.', 22.99, true],
  ['boys', 'Cotton Hoodie and Joggers Set', 'Soft fleece-lined hoodie with matching joggers for cooler days.', 28.75],
  ['boys', 'Denim Jacket', 'Classic washed denim jacket with button front and chest pockets.', 33.5],
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to DB for seeding...');

    // Orders reference users and products, so remove them first.
    await Order.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});
    await User.deleteMany({});
    console.log('Removed existing orders, products, categories and users.');

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    await User.create([
      { name: 'Admin User', email: 'admin@example.com', password, role: 'admin' },
      { name: 'Normal User', email: 'user@example.com', password, role: 'user' },
    ]);

    // Create sequentially so each document's slug hook runs.
    const byKey = {};
    for (const c of categories) {
      byKey[c.key] = {
        doc: await Category.create({ name: c.name, description: c.description }),
      };
    }

    const docs = products.map(([key, name, description, price, featured = false]) => ({
      name,
      description,
      price,
      featured,
      category: byKey[key].doc._id,
      image: imageFor(name),
    }));
    await Product.create(docs);

    console.log(`Seeded ${categories.length} categories and ${docs.length} products.`);
    console.log('Users: admin@example.com / user@example.com (password: password123)');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
