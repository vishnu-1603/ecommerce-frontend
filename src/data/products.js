// Men's Shirts
import ms1 from "../assets/images/men-shirt/shirt1.jpg";
import ms2 from "../assets/images/men-shirt/shirt2.jpg";
import ms3 from "../assets/images/men-shirt/shirt3.jpg";
import ms4 from "../assets/images/men-shirt/shirt4.jpg";

// Men's T-Shirts
import mt1 from "../assets/images/men-tshirt/tshirt1.jpg";
import mt2 from "../assets/images/men-tshirt/tshirt2.jpg";
import mt3 from "../assets/images/men-tshirt/tshirt3.jpg";
import mt4 from "../assets/images/men-tshirt/tshirt4.jpg";

// Men's Pants
import mp1 from "../assets/images/men-pant/pant1.jpg";
import mp2 from "../assets/images/men-pant/pant2.jpg";
import mp3 from "../assets/images/men-pant/pant3.jpg";
import mp4 from "../assets/images/men-pant/pant4.jpg";
import mp5 from "../assets/images/men-pant/pant5.jpg";
import mp6 from "../assets/images/men-pant/pant6.jpg";

// Kids' Shirts
import ks1 from "../assets/images/kids-shirt/shirt1.jpg";
import ks2 from "../assets/images/kids-shirt/shirt2.jpg";
import ks3 from "../assets/images/kids-shirt/shirt3.jpg";
import ks4 from "../assets/images/kids-shirt/shirt4.jpg";
import ks5 from "../assets/images/kids-shirt/shirt5.jpg";
import ks6 from "../assets/images/kids-shirt/shirt6.jpg";

// Kids' T-Shirts
import kt1 from "../assets/images/kids-tshirt/tshirt1.jpg";
import kt2 from "../assets/images/kids-tshirt/tshirt2.jpg";
import kt3 from "../assets/images/kids-tshirt/tshirt3.jpg";
import kt4 from "../assets/images/kids-tshirt/tshirt4.jpg";
import kt5 from "../assets/images/kids-tshirt/tshirt5.jpg";
import kt6 from "../assets/images/kids-tshirt/tshirt6.jpg";

// Kids' Pants
import kp1 from "../assets/images/kids-pant/pant1.jpg";
import kp2 from "../assets/images/kids-pant/pant2.jpg";
import kp3 from "../assets/images/kids-pant/pant3.jpg";
import kp4 from "../assets/images/kids-pant/pant4.jpg";
import kp5 from "../assets/images/kids-pant/pant5.jpg";
import kp6 from "../assets/images/kids-pant/pant6.jpg";
import kp7 from "../assets/images/kids-pant/pant7.jpg";

const products = [
  // MEN SHIRTS
  {
    id: 1,
    name: "Men Cotton Shirt",
    price: 999,
    image: ms1,
    category: "men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Men Formal Shirt",
    price: 1299,
    image: ms2,
    category: "men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 3,
    name: "Men Slim Fit Shirt",
    price: 899,
    image: ms3,
    category: "men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 4,
    name: "Men Casual Shirt",
    price: 1099,
    image: ms4,
    category: "men",
    sizes: ["S", "M", "L", "XL"]
  },

  // MEN T-SHIRTS
  {
    id: 5,
    name: "Men Graphic T-Shirt",
    price: 499,
    image: mt1,
    category: "men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 6,
    name: "Men Plain T-Shirt",
    price: 399,
    image: mt2,
    category: "men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 7,
    name: "Men Polo T-Shirt",
    price: 699,
    image: mt3,
    category: "men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 8,
    name: "Men Oversized T-Shirt",
    price: 599,
    image: mt4,
    category: "men",
    sizes: ["S", "M", "L", "XL"]
  },

  // MEN PANTS
  {
    id: 9,
    name: "Men Chinos",
    price: 1499,
    image: mp1,
    category: "men",
    sizes: ["30", "32", "34", "36"]
  },
  {
    id: 10,
    name: "Men Denim Jeans",
    price: 1999,
    image: mp2,
    category: "men",
    sizes: ["30", "32", "34", "36"]
  },
  {
    id: 11,
    name: "Men Cargo Pants",
    price: 1799,
    image: mp3,
    category: "men",
    sizes: ["30", "32", "34", "36"]
  },
  {
    id: 12,
    name: "Men Formal Trousers",
    price: 1599,
    image: mp4,
    category: "men",
    sizes: ["30", "32", "34", "36"]
  },
  {
    id: 13,
    name: "Men Track Pants",
    price: 899,
    image: mp5,
    category: "men",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 14,
    name: "Men Slim Fit Trousers",
    price: 1399,
    image: mp6,
    category: "men",
    sizes: ["30", "32", "34", "36"]
  },

  // KIDS SHIRTS
  {
    id: 15,
    name: "Kids Printed Shirt",
    price: 599,
    image: ks1,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 16,
    name: "Kids Denim Shirt",
    price: 799,
    image: ks2,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 17,
    name: "Kids Checkered Shirt",
    price: 649,
    image: ks3,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 18,
    name: "Kids Party Wear Shirt",
    price: 899,
    image: ks4,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 19,
    name: "Kids Striped Shirt",
    price: 549,
    image: ks5,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 20,
    name: "Kids Linen Shirt",
    price: 699,
    image: ks6,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },

  // KIDS T-SHIRTS
  {
    id: 21,
    name: "Kids Cartoon T-Shirt",
    price: 299,
    image: kt1,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 22,
    name: "Kids Polo T-Shirt",
    price: 449,
    image: kt2,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 23,
    name: "Kids Striped T-Shirt",
    price: 349,
    image: kt3,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 24,
    name: "Kids Superhero T-Shirt",
    price: 499,
    image: kt4,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 25,
    name: "Kids Basic T-Shirt",
    price: 199,
    image: kt5,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 26,
    name: "Kids Sports T-Shirt",
    price: 399,
    image: kt6,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },

  // KIDS PANTS
  {
    id: 27,
    name: "Kids Joggers",
    price: 599,
    image: kp1,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 28,
    name: "Kids Jeans",
    price: 899,
    image: kp2,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 29,
    name: "Kids Cotton Pants",
    price: 499,
    image: kp3,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 30,
    name: "Kids Shorts",
    price: 399,
    image: kp4,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 31,
    name: "Kids Denim Shorts",
    price: 549,
    image: kp5,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 32,
    name: "Kids Track Pants",
    price: 449,
    image: kp6,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  },
  {
    id: 33,
    name: "Kids Cargo Shorts",
    price: 599,
    image: kp7,
    category: "kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y"]
  }
];

export default products;