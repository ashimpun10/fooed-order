import prisma from "../src/lib/prisma.js";

async function main() {
  // Clear old data
  await prisma.dish.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.category.deleteMany();

  // Categories
  const categories = await Promise.all([
    prisma.category.create({ data: { name: "Pizza", icon: "Pizza" } }),
    prisma.category.create({ data: { name: "Burgers", icon: "Hamburger" } }),
    prisma.category.create({ data: { name: "Sushi", icon: "UtensilsCrossed" } }),
    prisma.category.create({ data: { name: "Asian", icon: "UtensilsCrossed" } }),
    prisma.category.create({ data: { name: "Healthy", icon: "Heart" } }),
    prisma.category.create({ data: { name: "Desserts", icon: "Star" } }),
    prisma.category.create({ data: { name: "Mexican", icon: "Flame" } }),
    prisma.category.create({ data: { name: "Italian", icon: "UtensilsCrossed" } }),
  ]);

  const categoryMap = Object.fromEntries(
    categories.map((c) => [c.name, c.id])
  );

  // Restaurants
  const burgerKingpin = await prisma.restaurant.create({
    data: {
      name: "Burger Kingpin",
      image:
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&h=600&fit=crop",
      rating: 4.8,
      reviewCount: 2341,
      deliveryTime: "25-35 min",
      deliveryFee: 2.99,
      isOpen: true,
      featured: true,
      categories: {
        connect: [{ id: categoryMap.Burgers }],
      },
    },
  });

  const sakura = await prisma.restaurant.create({
    data: {
      name: "Sakura Sushi",
      image:
        "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&h=600&fit=crop",
      rating: 4.9,
      reviewCount: 1892,
      deliveryTime: "30-45 min",
      deliveryFee: 3.99,
      isOpen: true,
      featured: true,
      categories: {
        connect: [{ id: categoryMap.Sushi }],
      },
    },
  });

  const mama = await prisma.restaurant.create({
    data: {
      name: "Mama's Pizzeria",
      image:
        "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&h=600&fit=crop",
      rating: 4.6,
      reviewCount: 3156,
      deliveryTime: "20-30 min",
      deliveryFee: 1.99,
      isOpen: true,
      categories: {
        connect: [
          { id: categoryMap.Pizza },
          { id: categoryMap.Italian },
        ],
      },
    },
  });

  const greenBowl = await prisma.restaurant.create({
    data: {
      name: "Green Bowl",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
      rating: 4.7,
      reviewCount: 987,
      deliveryTime: "15-25 min",
      deliveryFee: 2.49,
      isOpen: true,
      categories: {
        connect: [{ id: categoryMap.Healthy }],
      },
    },
  });

  // Dishes
  await prisma.dish.createMany({
    data: [
      {
        name: "Truffle Mushroom Burger",
        description:
          "Premium beef patty with truffle aioli, caramelized onions, and aged cheddar",
        price: 16.99,
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
        rating: 4.9,
        calories: 850,
        popular: true,
        restaurantId: burgerKingpin.id,
      },
      {
        name: "Dragon Roll Special",
        description:
          "Fresh salmon, avocado, and eel with spicy mayo and unagi sauce",
        price: 18.5,
        image:
          "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=600&h=400&fit=crop",
        rating: 4.8,
        calories: 420,
        popular: true,
        restaurantId: sakura.id,
      },
      {
        name: "Margherita DOP",
        description:
          "San Marzano tomatoes, buffalo mozzarella, fresh basil, and extra virgin olive oil",
        price: 14.99,
        image:
          "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop",
        rating: 4.7,
        calories: 680,
        popular: true,
        restaurantId: mama.id,
      },
      {
        name: "Buddha Bowl",
        description:
          "Quinoa, roasted chickpeas, avocado, kale, tahini dressing, and hemp seeds",
        price: 13.99,
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
        rating: 4.8,
        calories: 520,
        popular: false,
        restaurantId: greenBowl.id,
      },
    ],
  });

  console.log("Database seeded");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });