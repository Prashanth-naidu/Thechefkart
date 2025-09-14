export const dishes = [
  // 🥗 STARTERS (8)
  {
    id: 1,
    name: "Paneer Tikka",
    description: "Grilled paneer cubes marinated in spices.",
    image: "https://images.unsplash.com/photo-1701579231320-cc2f7acad3cd?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Spices", quantity: "2 tbsp" }
    ]
  },
  {
    id: 2,
    name: "Veg Spring Rolls",
    description: "Crispy rolls stuffed with mixed vegetables.",
    image: "https://plus.unsplash.com/premium_photo-1664648119259-8ecee964b49d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Cabbage", quantity: "1 cup" },
      { name: "Carrot", quantity: "1/2 cup" },
      { name: "Spring Roll Sheets", quantity: "6 pcs" }
    ]
  },
  {
    id: 3,
    name: "Chicken Tikka",
    description: "Grilled chicken marinated in yogurt and spices.",
    image: "https://images.unsplash.com/photo-1714799263303-29e7d638578a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNoaWNrZW4lMjB0aWtrYXxlbnwwfHwwfHx8MA%3D%3D",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken", quantity: "300g" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Spices", quantity: "3 tbsp" }
    ]
  },
  {
    id: 4,
    name: "Fish Fingers",
    description: "Crispy fried fish fillets served with dip.",
    image: "https://media.istockphoto.com/id/2161744419/photo/air-fryer-tilapia-fish-with-condiment-directly-above-photo.jpg?s=2048x2048&w=is&k=20&c=CeqOmD6hTqYYTg3BZ93ZLRG83TTIl29drlw6VnouMmc=",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Fish Fillet", quantity: "250g" },
      { name: "Breadcrumbs", quantity: "1 cup" },
      { name: "Egg", quantity: "1 pc" }
    ]
  },
  {
    id: 5,
    name: "Veg Manchurian",
    description: "Crispy veggie balls tossed in tangy sauce.",
    image: "https://media.istockphoto.com/id/1208081427/photo/veg-manchurian-very-popular-chinese-snack-popular-in-india.jpg?s=2048x2048&w=is&k=20&c=_eENherOlW8OJ2bFyfUQLlKlVrVqm8pJY-rRzUdO1Nc=",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Cabbage", quantity: "1 cup" },
      { name: "Corn Flour", quantity: "3 tbsp" },
      { name: "Soy Sauce", quantity: "2 tbsp" }
    ]
  },
  {
    id: 6,
    name: "Chicken Lollipop",
    description: "Fried chicken wings coated in spicy batter.",
    image: "https://media.istockphoto.com/id/1090739066/photo/appetizer-chicken-lollipop.jpg?s=2048x2048&w=is&k=20&c=Ib902T1M-kB_pfRNOi1juFeRCF4wSVJ0CfwaKhvNhx0=",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Wings", quantity: "8 pcs" },
      { name: "Spices", quantity: "2 tbsp" },
      { name: "Corn Flour", quantity: "1/2 cup" }
    ]
  },
  {
    id: 7,
    name: "Hara Bhara Kebab",
    description: "Spinach and peas patties shallow fried.",
    image: "https://media.istockphoto.com/id/1321654731/photo/hara-bhara-kabab.webp?a=1&b=1&s=612x612&w=0&k=20&c=myRSNAX2rMzb_TPlxV4YPxR7Dao8WxKkBAuswyGRNWY=",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Spinach", quantity: "1 cup" },
      { name: "Green Peas", quantity: "1/2 cup" },
      { name: "Potato", quantity: "2 pcs" }
    ]
  },
  {
    id: 8,
    name: "Mutton Seekh Kebab",
    description: "Grilled minced mutton skewers with spices.",
    image: "https://media.istockphoto.com/id/501196061/photo/chicken-seekh-kabab.webp?a=1&b=1&s=612x612&w=0&k=20&c=GD47DAmIo2WqJORfVbYynARf38C8-eN2KiNfq6G3SdE=",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Mutton Mince", quantity: "300g" },
      { name: "Onion", quantity: "1 pc" },
      { name: "Spices", quantity: "2 tbsp" }
    ]
  },

  // 🍛 MAIN COURSE (8)
  {
    id: 9,
    name: "Kadhai Paneer",
    description: "Paneer cubes in spicy onion-tomato gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Onion", quantity: "2 pcs" },
      { name: "Tomato", quantity: "2 pcs" }
    ]
  },
  {
    id: 10,
    name: "Dal Makhani",
    description: "Slow cooked black lentils in buttery gravy.",
    image: "https://media.istockphoto.com/id/1170374719/photo/dal-makhani-at-dark-background.jpg?s=2048x2048&w=is&k=20&c=vj91C4Ra1LbxWsIojvR2Z-RqdC_YgfHnvNWatEtTk4U=",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Black Lentils", quantity: "1 cup" },
      { name: "Cream", quantity: "2 tbsp" },
      { name: "Butter", quantity: "1 tbsp" }
    ]
  },
  {
    id: 11,
    name: "Chicken Curry",
    description: "Classic Indian chicken curry with spices.",
    image: "https://images.unsplash.com/photo-1631292784640-2b24be784d5d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hpY2tlbiUyMEN1cnJ5fGVufDB8fDB8fHww",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken", quantity: "500g" },
      { name: "Onion", quantity: "2 pcs" },
      { name: "Spices", quantity: "3 tbsp" }
    ]
  },
  {
    id: 12,
    name: "Mutton Rogan Josh",
    description: "Rich Kashmiri-style mutton curry.",
    image: "https://media.istockphoto.com/id/1253934130/photo/mutton-masala-curry-in-plastic-container-for-home-delivery.webp?a=1&b=1&s=612x612&w=0&k=20&c=YfBWKFt3Zje8yRAlAdteLnL5vhJvCnf2Vj2CU2ytgE4=",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Mutton", quantity: "500g" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Spices", quantity: "4 tbsp" }
    ]
  },
  {
    id: 13,
    name: "Palak Paneer",
    description: "Paneer in creamy spinach gravy.",
    image: "https://media.istockphoto.com/id/1250399530/photo/vegetarian-palak-paneer.webp?a=1&b=1&s=612x612&w=0&k=20&c=2euIGtU3mYxSOh3_23NS0K0b0lh3BooXrHU1y4Q2ZIA=",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Spinach", quantity: "2 cups" },
      { name: "Paneer", quantity: "150g" },
      { name: "Cream", quantity: "1 tbsp" }
    ]
  },
  {
    id: 14,
    name: "Fish Curry",
    description: "Tangy fish curry with tamarind base.",
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8RmlzaCUyMEN1cnJ5fGVufDB8fDB8fHww",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Fish", quantity: "500g" },
      { name: "Tamarind", quantity: "2 tbsp" },
      { name: "Onion", quantity: "1 pc" }
    ]
  },
  {
    id: 15,
    name: "Veg Biryani",
    description: "Aromatic rice with vegetables and spices.",
    image: "https://images.unsplash.com/photo-1630409346824-4f0e7b080087?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VmVnJTIwQmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Rice", quantity: "2 cups" },
      { name: "Vegetables", quantity: "1 cup" },
      { name: "Spices", quantity: "2 tbsp" }
    ]
  },
  {
    id: 16,
    name: "Chicken Biryani",
    description: "Fragrant rice with chicken and spices.",
    image: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hpY2tlbiUyMEJpcnlhbml8ZW58MHx8MHx8fDA%3D",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Rice", quantity: "2 cups" },
      { name: "Chicken", quantity: "300g" },
      { name: "Spices", quantity: "2 tbsp" }
    ]
  },

  // 🍨 DESSERTS (8)
  {
    id: 17,
    name: "Gulab Jamun",
    description: "Soft fried dumplings in sugar syrup.",
    image: "https://media.istockphoto.com/id/163064596/photo/gulab-jamun.webp?a=1&b=1&s=612x612&w=0&k=20&c=F_5_AgCdrsecO13W-wiuCZAwYZPBpN3UETTyYtQQlLM=",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Milk Powder", quantity: "1 cup" },
      { name: "Sugar Syrup", quantity: "2 cups" },
      { name: "Ghee", quantity: "2 tbsp" }
    ]
  },
  {
    id: 18,
    name: "Rasgulla",
    description: "Spongy chhena balls in sugar syrup.",
    image: "https://media.istockphoto.com/id/1044080542/photo/indian-rasgulla-or-rosogulla-dessert-sweet-served-in-a-bowl-selective-focus.webp?a=1&b=1&s=612x612&w=0&k=20&c=DIQag-19lJnJ1PX5T2ppu2fc3hH0Pg83j2-9A-YPeSo=",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Chhena", quantity: "200g" },
      { name: "Sugar", quantity: "1 cup" },
      { name: "Water", quantity: "2 cups" }
    ]
  },
  {
    id: 19,
    name: "Ice Cream",
    description: "Classic vanilla ice cream scoops.",
    image: "https://media.istockphoto.com/id/157472912/photo/ice-cream-composition-on-a-bowl.webp?a=1&b=1&s=612x612&w=0&k=20&c=e1yPCusQJl2scx955yuv9LUcbx5e7OcARC_VgEDdz5Y=",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Milk", quantity: "500ml" },
      { name: "Sugar", quantity: "1/2 cup" },
      { name: "Vanilla", quantity: "1 tsp" }
    ]
  },
  {
    id: 20,
    name: "Brownie",
    description: "Chocolate brownie served warm.",
    image: "https://media.istockphoto.com/id/134203159/photo/brownie-cake.webp?a=1&b=1&s=612x612&w=0&k=20&c=qu1txGWytRZPqWjVl617ayc7r3ZEB4_U3PXm25vifno=",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Flour", quantity: "1 cup" },
      { name: "Cocoa", quantity: "1/2 cup" },
      { name: "Sugar", quantity: "1/2 cup" }
    ]
  },
  {
    id: 21,
    name: "Cheesecake",
    description: "Creamy cheesecake with biscuit base.",
    image: "https://images.unsplash.com/photo-1695088957420-c3b97d1f1138?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2hlZXNlY2FrZXxlbnwwfHwwfHx8MA%3D%3D",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Cream Cheese", quantity: "200g" },
      { name: "Biscuits", quantity: "1 cup" },
      { name: "Sugar", quantity: "1/2 cup" }
    ]
  },
  {
    id: 22,
    name: "Fruit Salad",
    description: "Fresh seasonal fruits with cream.",
    image: "https://images.unsplash.com/photo-1658431618300-a69b07fb5782?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZnJ1aXQlMjBzYWxhZHxlbnwwfHwwfHx8MA%3D%3D",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Mixed Fruits", quantity: "2 cups" },
      { name: "Cream", quantity: "1/2 cup" },
      { name: "Honey", quantity: "2 tbsp" }
    ]
  },
  {
    id: 23,
    name: "Phirni",
    description: "Rice pudding flavored with saffron.",
    image: "https://images.unsplash.com/photo-1589970343009-c6147c707b3d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGhpcm5pfGVufDB8fDB8fHww",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Rice", quantity: "1/2 cup" },
      { name: "Milk", quantity: "2 cups" },
      { name: "Sugar", quantity: "1/2 cup" }
    ]
  },
  {
    id: 24,
    name: "Chocolate Mousse",
    description: "Light and creamy chocolate dessert.",
    image: "https://media.istockphoto.com/id/177094160/photo/chocolate-mousse.webp?a=1&b=1&s=612x612&w=0&k=20&c=xwkU6VrpPnOJJpFHbg62dRcO0Gm0CpVq8jQW0Fit5eA=",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Chocolate", quantity: "200g" },
      { name: "Cream", quantity: "1 cup" },
      { name: "Sugar", quantity: "1/4 cup" }
    ]
  },

  // 🍟 SIDES (8)
  {
    id: 25,
    name: "French Fries",
    description: "Crispy golden fried potato strips.",
    image: "https://media.istockphoto.com/id/1218213212/photo/homemade-french-fries-with-ketchup-and-mayonnaise-on-rustic-wooden-table.webp?a=1&b=1&s=612x612&w=0&k=20&c=QYwXP0-whoz7Cni7CXNfIyT_pOcRpZUYHqkTYH4MEhA=",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Potato", quantity: "3 pcs" },
      { name: "Oil", quantity: "1 cup" },
      { name: "Salt", quantity: "1 tsp" }
    ]
  },
  {
    id: 26,
    name: "Garlic Bread",
    description: "Toasted bread with garlic butter.",
    image: "https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FybGljJTIwYnJlYWR8ZW58MHx8MHx8fDA%3D",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Bread", quantity: "4 slices" },
      { name: "Garlic", quantity: "2 cloves" },
      { name: "Butter", quantity: "2 tbsp" }
    ]
  },
  {
    id: 27,
    name: "Green Salad",
    description: "Fresh cucumber, tomato, lettuce salad.",
    image: "https://images.unsplash.com/photo-1636654931290-418d20865e03?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Z3JlZWslMjBzYWxhZHxlbnwwfHwwfHx8MA%3D%3D",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Lettuce", quantity: "1 cup" },
      { name: "Tomato", quantity: "1 pc" },
      { name: "Cucumber", quantity: "1 pc" }
    ]
  },
  {
    id: 28,
    name: "Onion Rings",
    description: "Crispy deep-fried onion rings.",
    image: "https://media.istockphoto.com/id/534716619/photo/onion-rings.webp?a=1&b=1&s=612x612&w=0&k=20&c=JAl3aZB31ybml5_1Pr95qD1FHVYWlj7R30T9k-oKAWk=",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Onion", quantity: "2 pcs" },
      { name: "Flour", quantity: "1 cup" },
      { name: "Oil", quantity: "1 cup" }
    ]
  },
  {
    id: 29,
    name: "Boiled Eggs",
    description: "Simple boiled eggs with salt and pepper.",
    image: "https://media.istockphoto.com/id/1309201616/photo/close-up-of-boiled-egg-slices.webp?a=1&b=1&s=612x612&w=0&k=20&c=uPoviPmJyu985RhVjvqz2PJMtxnmV3wAmcwkrl0dzbM=",
    mealType: "SIDES",
    type: "NON-VEG",
    ingredients: [
      { name: "Eggs", quantity: "2 pcs" },
      { name: "Salt", quantity: "1 tsp" },
      { name: "Pepper", quantity: "1/2 tsp" }
    ]
  },
  {
    id: 30,
    name: "Chicken Sausages",
    description: "Grilled chicken sausages with herbs.",
    image: "https://media.istockphoto.com/id/2199404664/photo/two-grilled-sausages-ready-to-eat-served-in-a-black-plate.webp?a=1&b=1&s=612x612&w=0&k=20&c=IQ01xM9-MD3msPFv9RhdJDrFm_TTAVPQ0bFP8gm2g9Y=",
    mealType: "SIDES",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Sausages", quantity: "4 pcs" },
      { name: "Olive Oil", quantity: "1 tbsp" },
      { name: "Herbs", quantity: "1 tsp" }
    ]
  },
  {
    id: 31,
    name: "Mashed Potatoes",
    description: "Creamy mashed potatoes with butter.",
    image: "https://images.unsplash.com/photo-1633436375153-d7045cb93e38?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFzaGVkJTIwcG90YXRvZXN8ZW58MHx8MHx8fDA%3D",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Potato", quantity: "3 pcs" },
      { name: "Butter", quantity: "2 tbsp" },
      { name: "Milk", quantity: "1/2 cup" }
    ]
  },
  {
    id: 32,
    name: "Coleslaw",
    description: "Cabbage and carrot salad with mayo dressing.",
    image: "https://images.unsplash.com/photo-1537784969314-05a37106f68e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZXNsYXd8ZW58MHx8MHx8fDA%3D",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Cabbage", quantity: "1 cup" },
      { name: "Carrot", quantity: "1/2 cup" },
      { name: "Mayonnaise", quantity: "2 tbsp" }
    ]
  }
];
