// Menu items dataset for StandardFood
export type MenuCategory = "Fast Food" | "Cuisine Africaine" | "Pâtisserie" | "Boissons" | "Box & Formules";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // FCFA
  category: MenuCategory;
  labels?: ("Populaire" | "Epice" | "Veggie")[];
  image: string;
}

const img = (q: string, w = 800) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=${w}&q=70`;

export const MENU: MenuItem[] = [
  // Fast Food
  { id: "ff1", name: "Burger Classic", description: "Steak haché, salade, tomate, cornichons, sauce maison", price: 2500, category: "Fast Food", labels: ["Populaire"], image: img("photo-1568901346375-23c9450c58cd") },
  { id: "ff2", name: "Burger Chicken", description: "Escalope de poulet crispy, salade, mayonnaise épicée", price: 2800, category: "Fast Food", image: img("photo-1606755962773-d324e0a13086") },
  { id: "ff3", name: "Double Smash Burger", description: "Double steak, double fromage, sauce spéciale", price: 3500, category: "Fast Food", labels: ["Populaire"], image: img("photo-1586190848861-99aa4a171e90") },
  { id: "ff4", name: "Pizza Margherita", description: "Sauce tomate, mozzarella, basilic frais", price: 3000, category: "Fast Food", image: img("photo-1604382354936-07c5d9983bd3") },
  { id: "ff5", name: "Pizza Poulet BBQ", description: "Poulet grillé, oignons, poivrons, sauce BBQ", price: 3500, category: "Fast Food", image: img("photo-1565299624946-b28f40a0ae38") },
  { id: "ff6", name: "Nuggets x6", description: "Nuggets croustillants, sauce ketchup ou mayo", price: 1500, category: "Fast Food", image: img("photo-1562967916-eb82221dfb92") },
  { id: "ff7", name: "Wings Épicés x8", description: "Ailes marinées sauce pimentée", price: 2000, category: "Fast Food", labels: ["Epice"], image: img("photo-1527477396000-e27163b481c2") },
  { id: "ff8", name: "Frites Maison", description: "Frites dorées assaisonnées", price: 800, category: "Fast Food", image: img("photo-1576107232684-1279f390859f") },
  { id: "ff9", name: "Sandwich Club", description: "Jambon, œuf, salade, tomate, mayo", price: 2200, category: "Fast Food", image: img("photo-1567234669003-dce7a7a88821") },

  // Cuisine Africaine
  { id: "ca1", name: "Riz au Gras", description: "Riz cuisiné à la sauce tomate, viande de bœuf", price: 2500, category: "Cuisine Africaine", labels: ["Populaire"], image: img("photo-1604329760661-e71dc83f8f26") },
  { id: "ca2", name: "Poulet Braisé", description: "Demi-poulet braisé à la togolaise, riz ou akoumé", price: 3000, category: "Cuisine Africaine", labels: ["Populaire"], image: img("photo-1598103442097-8b74394b95c6") },
  { id: "ca3", name: "Brochettes de Bœuf", description: "4 brochettes marinées aux épices togolaises, sauce piment", price: 2000, category: "Cuisine Africaine", image: img("photo-1529193591184-b1d58069ecdd") },
  { id: "ca4", name: "Akoumé & Sauce Gombo", description: "Akoumé de maïs, sauce gombo au poisson fumé", price: 2200, category: "Cuisine Africaine", image: img("photo-1567620832903-9fc6debc209f") },
  { id: "ca5", name: "Riz Blanc & Sauce Arachide", description: "Riz blanc, sauce d'arachide maison, poulet", price: 2500, category: "Cuisine Africaine", image: img("photo-1596797038530-2c107229654b") },
  { id: "ca6", name: "Fufu & Sauce Légumes", description: "Fufu d'igname, sauce légumes verts", price: 2000, category: "Cuisine Africaine", labels: ["Veggie"], image: img("photo-1565557623262-b51c2513a641") },

  // Pâtisserie
  { id: "pa1", name: "Brownie Chocolat", description: "Brownie fondant maison", price: 800, category: "Pâtisserie", image: img("photo-1606313564200-e75d5e30476c") },
  { id: "pa2", name: "Crêpe Sucrée", description: "Crêpe, Nutella ou confiture", price: 600, category: "Pâtisserie", image: img("photo-1519676867240-f03562e64548") },
  { id: "pa3", name: "Gâteau du Jour", description: "Demandez au comptoir", price: 1200, category: "Pâtisserie", image: img("photo-1565958011703-44f9829ba187") },
  { id: "pa4", name: "Yaourt Glacé", description: "Nature ou aux fruits", price: 700, category: "Pâtisserie", image: img("photo-1488477181946-6428a0291777") },
  { id: "pa5", name: "Salade de Fruits", description: "Fruits frais de saison", price: 1000, category: "Pâtisserie", labels: ["Veggie"], image: img("photo-1490474504059-bf2db5ab2348") },

  // Boissons
  { id: "bo1", name: "Milkshake", description: "Vanille, chocolat ou fraise", price: 1500, category: "Boissons", image: img("photo-1572490122747-3968b75cc699") },
  { id: "bo2", name: "Jus Naturels", description: "Bissap, gingembre, ananas", price: 800, category: "Boissons", image: img("photo-1546171753-97d7676e4602") },
  { id: "bo3", name: "Sodas", description: "Coca-Cola, Fanta, Sprite", price: 500, category: "Boissons", image: img("photo-1554866585-cd94860890b7") },
  { id: "bo4", name: "Eau Minérale", description: "Bouteille 50cl", price: 300, category: "Boissons", image: img("photo-1559839734-2b71ea197ec2") },

  // Box & Formules
  { id: "bx1", name: "Box Standard", description: "1 burger + frites + soda", price: 3500, category: "Box & Formules", labels: ["Populaire"], image: img("photo-1561758033-d89a9ad46330") },
  { id: "bx2", name: "Box Africaine", description: "Poulet braisé + riz au gras + jus naturel", price: 4000, category: "Box & Formules", labels: ["Populaire"], image: img("photo-1604908176997-125f25cc6f3d") },
  { id: "bx3", name: "Box Family", description: "2 burgers + 2 frites + 2 sodas", price: 7000, category: "Box & Formules", image: img("photo-1571091718767-18b5b1457add") },
  { id: "bx4", name: "Box Pâtisserie", description: "2 crêpes + 1 brownie + 1 milkshake", price: 3000, category: "Box & Formules", image: img("photo-1488477181946-6428a0291777") },
];

export const CATEGORIES: MenuCategory[] = ["Fast Food", "Cuisine Africaine", "Pâtisserie", "Boissons", "Box & Formules"];

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string; // raw, e.g. "+22891903088"
  phoneDisplay: string;
}

export const BRANCHES: Branch[] = [
  { id: "avedji", name: "Avédji", address: "Quartier Avédji, Lomé", phone: "+22891903088", phoneDisplay: "+228 91 90 30 88" },
  { id: "gta", name: "GTA", address: "Zone GTA, Lomé", phone: "+22891963061", phoneDisplay: "+228 91 96 30 61" },
  { id: "akodessewa", name: "Akodésséwa", address: "Face Grand Moulin, zone Port", phone: "+22891903088", phoneDisplay: "+228 91 90 30 88" },
  { id: "aeroport", name: "Aéroport", address: "Proximité aéroport de Lomé", phone: "+22891903088", phoneDisplay: "+228 91 90 30 88" },
  { id: "assivito", name: "Assivito", address: "Immeuble Ramco, centre-ville", phone: "+22893168787", phoneDisplay: "+228 93 16 87 87" },
];

export const formatFCFA = (n: number) =>
  `${n.toLocaleString("fr-FR").replace(/,/g, " ")} FCFA`;
