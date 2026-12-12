import type { StoreData } from "../types";

// Initial data follows the structure supplied in the assignment mock-up.
export const initialData: StoreData = {
  store_info: [
    {
      id: 1,
      name: "Coffee & Us",
      description: "The go to store for coffee",
      phone_number: "555-5555"
    }
  ],
  coffee: [
    {
      id: 1,
      description: "Medium Roast, nutty flavor",
      name: "Vanilla Bean",
      origin: "Columbia",
      flavor: "Nutty",
      price: 10.0
    },
    {
      id: 2,
      description: "Dark Roast, Rich flavor",
      name: "House Blend",
      origin: "Vietnam",
      flavor: "Rich",
      price: 12.0
    }
  ]
};
