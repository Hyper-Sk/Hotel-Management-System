
export const initialHotels = [
  {
    id: 1,
    name: "Royal Hotel",
    address: "Charminar, Hyderabad",
    phone: "9876543210",
    status: true,
  },
  {
    id: 2,
    name: "Grand Palace",
    address: "Mehdipatnam, Hyderabad",
    phone: "9876543211",
    status: true,
  },
  {
    id: 3,
    name: "City Restaurant",
    address: "Tolichowki, Hyderabad",
    phone: "9876543212",
    status: true,
  },
  {
    id: 4,
    name: "Food Court",
    address: "Malakpet, Hyderabad",
    phone: "9876543213",
    status: false,
  },
];

export const initialDishes = [
    "Handi", "Mandi", "Curry Chicken"
];

export const getHotels = () => {
  const saved = localStorage.getItem("hotel-management-hotels");
  return saved ? JSON.parse(saved) : initialHotels;
};

export const saveHotels = (hotels) => {
  localStorage.setItem(
    "hotel-management-hotels",
    JSON.stringify(hotels)
  );
};

export const getDishes = () => {
  const saved = localStorage.getItem("hotel-management-dishes");
  return saved ? JSON.parse(saved) : initialDishes;
};

export const saveDishes = (dishes) => {
  localStorage.setItem(
    "hotel-management-dishes",
    JSON.stringify(dishes)
  );
};


