import React, { useState } from "react";
import { vegItems } from "../../assets/data";
import VegCard from "./vegCard";

const Veg = () => {
  const [item, setItem] = useState(vegItems);
  const [sortType, setSortType] = useState("");
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    const filteredItems = vegItems.filter((i) =>
      i.name.toLowerCase().includes(value.toLowerCase())
    );
    setItem(filteredItems);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSortType(value);

    let sortedItems = [...item];
    if (value === "price") {
      sortedItems.sort((a, b) => a.price - b.price);
    } else if (value === "az") {
      sortedItems.sort((a, b) => a.name.localeCompare(b.name));
    } else if (value === "rating") {
      sortedItems.sort((a, b) => b.rating - a.rating);
    }
    setItem(sortedItems);
  };

  return (
    <>
      <div className="veg-filter">
        <h1 className="veg-items">Veg Items</h1>

        <input
          type="text"
          placeholder="search items"
          className="veg-input"
          onChange={handleSearch}
          value={search}
        />
        <select
          className="sorting"
          value={sortType}
          onChange={handleSortChange}
        >
          <option value="" disabled>
            sort by
          </option>
          <option value="price">price</option>
          <option value="az">A-Z</option>
          <option value="rating">rating</option>
        </select>
      </div>
      <div className="veg">
        {item.map((i) => (
          <div key={i.id}>
            <VegCard data={i} />
          </div>
        ))}
      </div>
    </>
  );
};

export default Veg;

// import React, { useState } from "react";
// import { vegItems } from "../../assets/data";
// import VegCard from "./vegCard";

// const Veg = () => {
//   const [item, setItem] = useState(vegItems);
//   const [sortType, setSortType] = useState("");
//   const [search, setSearch] = useState("");

//   const handleSearch = (e) => {
//     const value = e.target.value;
//     setSearch(value);

//     const filteredItems = vegItems.filter((i) =>
//       i.name.toLowerCase().includes(value.toLowerCase())
//     );
//     setItem(filteredItems);
//   };

//   const handleSortChange = (e) => {
//     const value = e.target.value;
//     setSortType(value);

//     let sortedItems = [...item];
//     if (value === "price") {
//       sortedItems.sort((a, b) => a.price - b.price);
//     } else if (value === "az") {
//       sortedItems.sort((a, b) => a.name.localeCompare(b.name));
//     } else if (value === "rating") {
//       sortedItems.sort((a, b) => b.rating - a.rating);
//     }
//     setItem(sortedItems);
//   };

//   return (
//     <>
//       <div className="veg-filter">
//         <h1 className="veg-items">Veg Items</h1>

//         <input
//           type="text"
//           placeholder="search-items"
//           className="veg-input"
//           onChange={handleSearch}
//           value={search}
//         />
//         <select
//           className="sorting"
//           value={sortType}
//           onChange={handleSortChange}
//         >
//           <option value="" disabled>
//             sort by
//           </option>
//           <option value="price">price</option>
//           <option value="az">A-Z</option>
//           <option value="rating">rating</option>
//         </select>
//       </div>
//       <div className="veg">
//         {item.map((i) => (
//           <div key={i.id}>
//             <VegCard data={i} />
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default Veg;
