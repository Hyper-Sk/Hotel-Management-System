
import { createContext, useContext, useEffect, useState } from "react";

const AppDataContext = createContext(null);

const defaultHotels = [
  "Tolichowki Kings",
  "Hill Town",
  "Banjara Hills",
  "Madhapur-Mandi",
  "Banjara Hills-Road no-2",
  "Abids",
  "Mandi Town Tolichowki",
  "Tolichowki Azeboo",
  "Shamshabad Azeboo",
  "Khairatabad",
  "Mataam Al Tur",
  "Mataam Al Faizan",
  "Ladeed",
  "Food Planet",
  "Surpaah",
  "Mehdipatnam Kings",
  "Forest Mandi",
  "Tolichowki",
  "Imran Farhan Rehan",
  "Al Baik",
  "2-Second Trip",
];

const defaultDishes = [
  "Mandi",
  "Handi",
  "Faham",
  "Big Bird",
  "Grill",
  "Wings",
  "Chest B/L",
  "Leg B/L",
  "Tangdi",
  "Full Leg",
  "Tandoori",
  "curry curd",
];

export function AppDataProvider({ children }) {

  // Load data from localStorage
  const [hotels, setHotels] = useState(() => {
    const saved = localStorage.getItem("hotels");
    return saved ? JSON.parse(saved) : defaultHotels;
  });

  const [dishes, setDishes] = useState(() => {
    const saved = localStorage.getItem("dishes");
    return saved ? JSON.parse(saved) : defaultDishes;
  });

  // Save data whenever it changes
  useEffect(() => {
    localStorage.setItem("hotels", JSON.stringify(hotels));
  }, [hotels]);

  useEffect(() => {
    localStorage.setItem("dishes", JSON.stringify(dishes));
  }, [dishes]);


  // HOTEL OPERATIONS
  const addHotel = (hotel) => {
    setHotels((prev) => [ ...prev,hotel]);
  };

  const updateHotel = (name, updatedData) => {
    setHotels((prev) =>
      prev.map((hotel) => (hotel === name ? updatedData : hotel))
    );
  };

  const deleteHotel = (name) => {
    setHotels((prev) => prev.filter((hotel) => hotel !== name));
  };


  // DISH OPERATIONS
  const addDish = (dish) => {
    setDishes((prev) => [dish, ...prev]);
  };

  const updateDish = (name, updatedName) => {
    setDishes((prev) =>
      prev.map((dish) => (dish === name ? updatedName : dish))
    );
  };

  const deleteDish = (name) => {
    setDishes((prev) => prev.filter((dish) => dish !== name));
  };

  const value = {
    hotels,
    dishes,
    setHotels,
    setDishes,
    addHotel,
    updateHotel,
    deleteHotel,
    addDish,
    updateDish,
    deleteDish,
  };

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error("useAppData must be used inside AppDataProvider");
  }

  return context;
}
