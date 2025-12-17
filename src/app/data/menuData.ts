export interface MenuItem {
    id: string;
    name: string;
    price: number;
    description: string;
    category: string;
    image?: string;
    isVeg: boolean;
    isBestSeller?: boolean;
}

export const menuItems: MenuItem[] = [
    // Combos
    {
        id: "c1",
        name: "Quick Lunch",
        price: 179,
        description: "2 portions of flavorful rice, 2 soft phulkas, rich gravy curry, crispy fry, and cool curd.",
        category: "Combos",
        isVeg: true,
        isBestSeller: true,
        image: "/assets/images/veg_thali.png"
    },
    {
        id: "c2",
        name: "Satvik Veg Lunch Box",
        price: 119,
        description: "Pure veg satvik lunch box with rice, dal/sambar, seasonal curry and roti pickle. No onion, no garlic.",
        category: "Combos",
        isVeg: true,
        image: "/assets/images/satvik_lunch_box.jpg"
    },
    // Rice Varieties
    {
        id: "r1",
        name: "Tomato Rice",
        price: 145,
        description: "Homestyle tomato rice cooked with fresh spices, served with cool curd and comforting gravy.",
        category: "Rice Varieties",
        isVeg: true,
        image: "/assets/images/tomato_rice.jpg"
    },
    {
        id: "r2",
        name: "Curd Rice",
        price: 85,
        description: "Cool, creamy curd rice made the homely way, served with tangy pickle.",
        category: "Rice Varieties",
        isVeg: true,
        image: "/assets/images/curd_rice.jpg"
    },
    {
        id: "r3",
        name: "Paneer Fried Rice",
        price: 199,
        description: "A flavorful and satisfying fusion of Indian paneer and fragrant fried rice.",
        category: "Rice Varieties",
        isVeg: true,
        image: "/assets/images/paneer_fried_rice.jpg"
    },
    // Dosa
    {
        id: "d1",
        name: "Teenmar Dosa",
        price: 259,
        description: "Spicy, tangy, and loaded with flavor, a bold dosa that dances on your taste buds!",
        category: "Dosa",
        isVeg: true,
        isBestSeller: true,
        image: "/assets/images/masala_dosa.png"
    },
    {
        id: "d2",
        name: "Pizza Dosa",
        price: 220,
        description: "A fusion twist! Dosa topped with cheese, veggies, and pizza sauce.",
        category: "Dosa",
        isVeg: true,
        image: "/assets/images/pizza_dosa.jpg"
    },
    {
        id: "d3",
        name: "Chocolate Dosa",
        price: 249,
        description: "A sweet delight for chocolate lovers — crispy dosa layered with melted chocolate.",
        category: "Dosa",
        isVeg: true,
        image: "/assets/images/chocolate_dosa.jpg"
    },
    {
        id: "d4",
        name: "Butter Paneer Masala Dosa",
        price: 259,
        description: "Creamy butter paneer wrapped in a crispy dosa, a delightful vegetarian twist.",
        category: "Dosa",
        isVeg: true,
        image: "/assets/images/butter_paneer_dosa.jpg"
    },
    // South Indian Dishes
    {
        id: "s1",
        name: "Idly (3 Pieces)",
        price: 69,
        description: "Soft, fluffy idlis served with creamy peanut and zesty ginger chutneys, paired with sambar.",
        category: "South Indian Dishes",
        isVeg: true,
        image: "/assets/images/idli_sambar.png"
    },
    {
        id: "s2",
        name: "Vada (3 Pieces)",
        price: 95,
        description: "Crunchy vadas paired with peanut and ginger chutneys & a comforting bowl of sambar.",
        category: "South Indian Dishes",
        isVeg: true,
        image: "/assets/images/vada.jpg"
    },
    {
        id: "s3",
        name: "Poori (3 Pieces)",
        price: 129,
        description: "Freshly fried pooris served with mildly spiced aloo sagu and creamy peanut chutney.",
        category: "South Indian Dishes",
        isVeg: true,
        image: "/assets/images/poori.jpg"
    }
];

export const categories = ["Combos", "Rice Varieties", "Dosa", "South Indian Dishes"];
