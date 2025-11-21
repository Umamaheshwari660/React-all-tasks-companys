// ✅ 1. TODO APP (Very Common Task)
// ✔ Features

// Add Task
// Show Task
// Delete Task

// ✔ Code (React – Single File, Easy Version)
// import { useState } from "react";

// function App() {
//   const [task, setTask] = useState("");
//   const [list, setList] = useState([]);

//   const addTask = () => {
//     if (task.trim() === "") return;
//     setList([...list, task]);
//     setTask("");
//   };

//   const deleteTask = (index) => {
//     setList(list.filter((_, i) => i !== index));
//   };

//   return (
//     <div>
//       <h2>Todo App</h2>
//       <input value={task} onChange={(e) => setTask(e.target.value)} />
//       <button onClick={addTask}>Add</button>

//       <ul>
//         {list.map((t, index) => (
//           <li key={index}>
//             {t} <button onClick={() => deleteTask(index)}>X</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

// ✅ 2. COUNTER APP
// ✔ Features

// Increase
// Decrease
// Reset

// ✔ Code
// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>Counter: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>+</button>
//       <button onClick={() => setCount(count - 1)}>-</button>
//       <button onClick={() => setCount(0)}>Reset</button>
//     </div>
//   );
// }

// export default App;

// // ✅ 3. MOVIE SEARCH APP
// // ✔ Features

// // Search movies
// // Fetch from API (OMDB Free API)

// // ✔ Code

// // 👉 Use API Key: https://www.omdbapi.com/?apikey=YOUR_KEY&s=movie

// import { useState } from "react";

// function App() {
//   const [query, setQuery] = useState("");
//   const [movies, setMovies] = useState([]);

//   const searchMovie = async () => {
//     const res = await fetch(
//       `https://www.omdbapi.com/?apikey=aa12b1e&s=${query}`
//     );
//     const data = await res.json();
//     setMovies(data.Search || []);
//   };

//   return (
//     <div>
//       <h2>Movie Search</h2>

//       <input onChange={(e) => setQuery(e.target.value)} />
//       <button onClick={searchMovie}>Search</button>

//       <div>
//         {movies.map((m) => (
//           <p key={m.imdbID}>{m.Title}</p>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

// ✅ 4. MINI E-COMMERCE APP
// ✔ Features

// Show product list
// Add to cart
// Cart Count

// ✔ Code
// import { useState } from "react";

// function App() {
//   const products = [
//     { id: 1, name: "Chocolate", price: 100 },
//     { id: 2, name: "Candy", price: 50 },
//   ];

//   const [cart, setCart] = useState([]);

//   const addToCart = (item) => {
//     setCart([...cart, item]);
//   };

//   return (
//     <div>
//       <h2>Mini eCommerce</h2>
//       <p>Cart Items: {cart.length}</p>

//       {products.map((p) => (
//         <div key={p.id}>
//           <h4>{p.name} - ₹{p.price}</h4>
//           <button onClick={() => addToCart(p)}>Add to Cart</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;

// ✅ 5. WEATHER APP
// ✔ Features

// Enter city
// Show temperature
// Uses OpenWeather API

// ✔ Code

// 👉 Use URL: https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_KEY&units=metric

// import { useState } from "react";

// function App() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState(null);

//   const getWeather = async () => {
//     const res = await fetch(
//       `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=300f4fa8c213860dde638&units=metric`
//     );
//     const data = await res.json();
//     setWeather(data);
//   };

//   return (
//     <div>
//       <h2>Weather App</h2>

//       <input onChange={(e) => setCity(e.target.value)} />
//       <button onClick={getWeather}>Search</button>

//       {weather && (
//         <p>{weather.name}: {weather.main.temp}°C</p>
//       )}
//     </div>
//   );
// }

// export default App;

// ✅ 6. CRUD APP (Create, Read, Update, Delete)
// ✔ Features

// Add User
// List Users
// Edit User
// Delete User

// ✔ Code (Simple In-Memory CRUD)
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addUser = () => {
    if (editIndex !== null) {
      const updated = [...list];
      updated[editIndex] = name;
      setList(updated);
      setEditIndex(null);
    } else {
      setList([...list, name]);
    }
    setName("");
  };

  const deleteUser = (i) => {
    setList(list.filter((_, index) => index !== i));
  };

  const editUser = (i) => {
    setName(list[i]);
    setEditIndex(i);
  };

  return (
    <div>
      <h2>CRUD App</h2>

      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={addUser}>{editIndex !== null ? "Update" : "Add"}</button>

      <ul>
        {list.map((item, i) => (
          <li key={i}>
            {item}
            <button onClick={() => editUser(i)}>Edit</button>
            <button onClick={() => deleteUser(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

// ⭐ If you want, I can give:
// ✔ All code in separate files
// ✔ Add CSS
// ✔ API-based CRUD
// ✔ More beginner projects
// ✔ Interview-ready small projects

// Just tell me which project you want next!
