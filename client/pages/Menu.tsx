import { motion } from "framer-motion";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

const menuData = [
  {
    category: "NOS ENTRÉES",
    emoji: "🍽️",
    items: [
      { name: "Soupe du Jour", price: "300 DA" },
      { name: "Omelette au Fromage", price: "350 DA" },
      { name: "Salade Camembert Rôti", price: "400 DA" },
      { name: "Salade César", price: "450 DA" },
      { name: "Omelette aux Champignons", price: "500 DA" },
      { name: "Salade Caprese", price: "600 DA" },
    ]
  },
  {
    category: "NOS PLATS",
    emoji: "🥩",
    items: [
      { name: "Diet Meal (À emporter)", price: "650 DA" },
      { name: "Poulet Grillé", price: "700 DA" },
      { name: "Poulet Pané", price: "800 DA" },
      { name: "Escalope à la Crème", price: "850 DA" },
      { name: "Steak de Boeuf Grillé", price: "950 DA" },
      { name: "Faux Filet en Sauce", price: "1200 DA" },
    ]
  },
  {
    category: "PASTA",
    emoji: "🍝",
    items: [
      { name: "Pasta Salad", price: "500 DA" },
      { name: "Penne à l'Arrabiata", price: "550 DA" },
      { name: "Mac and Cheese", price: "750 DA" },
      { name: "Pasta Bolognaise", price: "750 DA" },
      { name: "Spaghetti alla Carbonara", price: "750 DA" },
      { name: "Tagliatelles à l'Alfredo", price: "750 DA" },
      { name: "Lasagna Bolognesi", price: "850 DA" },
      { name: "Linguine au Pesto", price: "1000 DA" },
    ]
  },
  {
    category: "TACOS",
    emoji: "🌮",
    items: [
      { name: "Tacos Poulet", price: "450 DA" },
      { name: "Tacos Steak Haché", price: "500 DA" },
      { name: "Tacos Chicken Twister", price: "500 DA" },
      { name: "Tacos Mexicain", price: "500 DA" },
      { name: "Tacos Mixed", price: "550 DA" },
      { name: "Pepper'Tacos", price: "550 DA" },
      { name: "L'Indien", price: "550 DA" },
      { name: "Tacos Smokey Gratiné", price: "600 DA" },
      { name: "Tacos 3 Fromages Gratiné", price: "650 DA" },
    ]
  },
  {
    category: "TORPEDO",
    emoji: "🥖",
    items: [
      { name: "Chicken Torpedo", price: "350 DA" },
      { name: "Beef Torpedo", price: "450 DA" },
      { name: "Tender'Chic", price: "450 DA" },
      { name: "Steak Cheese", price: "650 DA" },
    ]
  },
  {
    category: "BURGERS",
    emoji: "🍔",
    items: [
      { name: "Economy Chicken", price: "300 DA" },
      { name: "American Cheese", price: "400 DA" },
      { name: "Krusty", price: "400 DA" },
      { name: "Wild Swiss", price: "450 DA" },
      { name: "Le Poivré", price: "450 DA" },
      { name: "L'Argentin", price: "450 DA" },
      { name: "Double Cheese Beef", price: "550 DA" },
      { name: "First Class", price: "650 DA" },
    ]
  },
  {
    category: "FRITES & FAKE POUTINE",
    emoji: "🍟",
    items: [
      { name: "Frites Classiques", price: "150 DA" },
      { name: "Frites Épicées", price: "200 DA" },
      { name: "Frites Sauce Fromagère", price: "300 DA" },
      { name: "FAKE Poutine Chicken", price: "550 DA" },
      { name: "FAKE Poutine Beef", price: "600 DA" },
      { name: "FAKE Poutine DELUXE", price: "650 DA" },
    ]
  },
  {
    category: "PIZZA SAUCE ROUGE",
    emoji: "🍕",
    items: [
      { name: "Margharita", price: "400 DA" },
      { name: "Régina", price: "600 DA" },
      { name: "Chicken", price: "600 DA" },
      { name: "Veggie", price: "600 DA" },
      { name: "BBQ Chicken", price: "650 DA" },
      { name: "Arrabiata", price: "650 DA" },
      { name: "Napolitaine", price: "650 DA" },
      { name: "The Red Smokey", price: "650 DA" },
      { name: "Beef & Cheese", price: "650 DA" },
      { name: "Pepperoni", price: "650 DA" },
      { name: "L'Orientale", price: "700 DA" },
      { name: "La Thonata", price: "700 DA" },
      { name: "3 Fromages", price: "750 DA" },
      { name: "L'Apache", price: "750 DA" },
      { name: "Bolognesi", price: "850 DA" },
      { name: "L'Américaine", price: "850 DA" },
      { name: "IL Pesto", price: "800 DA" },
      { name: "Méditérranéenne", price: "950 DA" },
      { name: "5 Fromages", price: "1000 DA" },
      { name: "Norvegienne", price: "1200 DA" },
    ]
  },
  {
    category: "PIZZA SAUCE BLANCHE",
    emoji: "🍕",
    items: [
      { name: "Poulet Alfredo", price: "600 DA" },
      { name: "The Smokey", price: "700 DA" },
      { name: "3 Fromages", price: "750 DA" },
      { name: "La Fermière", price: "750 DA" },
      { name: "Alla Carbonara", price: "750 DA" },
      { name: "Poulet Pesto", price: "850 DA" },
      { name: "Miel Pesto", price: "850 DA" },
      { name: "Rock'n'Fort", price: "950 DA" },
      { name: "5 Fromages", price: "1000 DA" },
    ]
  },
  {
    category: "PIZZA DU CHEF",
    emoji: "🍕",
    items: [
      { name: "Agli Spinaci", price: "800 DA" },
      { name: "Caprese", price: "950 DA" },
      { name: "Philly Steak Cheese", price: "1000 DA" },
      { name: "Dakota", price: "1200 DA" },
    ]
  },
  {
    category: "DESSERTS",
    emoji: "🍰",
    items: [
      { name: "Crêpe Confiture", price: "200 DA" },
      { name: "Mousse au Chocolat", price: "300 DA" },
      { name: "Crème Brûlée", price: "300 DA" },
      { name: "Brownie", price: "350 DA" },
      { name: "Crêpe Nutella", price: "350 DA" },
      { name: "Crêpe Nutella Banane", price: "400 DA" },
      { name: "Verrines du Jour", price: "400 DA" },
      { name: "Cheescake", price: "400 DA" },
      { name: "ROYAL'Cookie", price: "450 DA" },
      { name: "Cheescake Newyorkais", price: "450 DA" },
    ]
  },
  {
    category: "BOISSONS",
    emoji: "☕",
    items: [
      { name: "Eau Plate / Gazeuse", price: "50 DA" },
      { name: "Canette", price: "100 DA" },
      { name: "Boisson Gazeuse 1L", price: "150 DA" },
      { name: "Sélection de Thé", price: "150 DA" },
      { name: "Café", price: "150 DA" },
      { name: "Tisane / Verveine / Ginger", price: "150 DA" },
      { name: "Chocolat Chaud", price: "200 DA" },
      { name: "Cappuccino", price: "250 DA" },
    ]
  },
  {
    category: "SMOOTHIES & MOCKTAILS",
    emoji: "🥤",
    items: [
      { name: "Jus Naturel Solo", price: "300 DA" },
      { name: "Virgin Mojito", price: "300 DA" },
      { name: "Strawberry Mojito", price: "350 DA" },
      { name: "Bloody Merry", price: "350 DA" },
      { name: "Frapuccino", price: "350 DA" },
      { name: "Old Fashioned (Blue Berry)", price: "350 DA" },
      { name: "Bora Bora", price: "400 DA" },
      { name: "Piña Colada", price: "450 DA" },
    ]
  }
];

export default function Menu() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#111111] text-foreground selection:bg-primary/30 py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <Button
            variant="ghost"
            className="text-primary hover:text-primary/80 hover:bg-primary/10 rounded-full"
            asChild
          >
            <Link to="/">
              <ArrowLeft className="mr-2 w-5 h-5" /> Back to Home
            </Link>
          </Button>
          <div className="text-right">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-primary gold-glow">
              OUR <span className="text-white">MENU</span>
            </h1>
            <p className="text-muted-foreground mt-2">TakeOff Lounge Constantine</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {menuData.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 border-b border-primary/20 pb-2 mb-4">
                <span className="text-2xl">{category.emoji}</span>
                <h2 className="text-2xl font-bold text-[#00CED1] tracking-wide text-shadow-teal">
                  {category.category}
                </h2>
              </div>
              <div className="space-y-3">
                {category.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="flex justify-between items-baseline group"
                  >
                    <span className="text-lg font-medium group-hover:text-primary transition-colors">
                      {item.name}
                    </span>
                    <div className="flex-1 border-b border-dotted border-muted-foreground/30 mx-3 mb-1" />
                    <span className="text-primary font-bold">{item.price}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-muted-foreground italic mb-8">
            "Where Every Bite Takes You Higher"
          </p>
          <Button
            size="lg"
            className="gold-gradient gold-glow text-black font-semibold rounded-full px-12 py-8 text-xl"
            asChild
          >
            <Link to="/">
              <UtensilsCrossed className="mr-3 w-6 h-6" /> Return to Lounge
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
