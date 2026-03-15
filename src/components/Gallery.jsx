import SearchBar from "./SearchBar";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { useState, useReducer, useEffect, useCallback, useMemo } from "react";
import { favouriteReducer } from "../reducer/favouriteReducer";


function Gallery() {
  const { photos, loading, error } = useFetchPhotos();
  const [search, setSearch] = useState("");
const handleSearch = useCallback((value) => {
  setSearch(value);
}, []);
  const filteredPhotos = useMemo(() => {
  return photos.filter((photo) =>
    photo.author.toLowerCase().includes(search.toLowerCase())
  );
}, [photos, search]);

 const [favourites, dispatch] = useReducer(
  favouriteReducer,
  JSON.parse(localStorage.getItem("favourites")) || []
);

useEffect(() => {
  localStorage.setItem("favourites", JSON.stringify(favourites));
}, [favourites]);

const toggleFavourite = (photo) => {
  dispatch({
    type: "TOGGLE_FAV",
    payload: photo
  });
};

  if (loading) {
    return <p className="text-center mt-10">Loading photos...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      <SearchBar search={search} setSearch={handleSearch} />
      {filteredPhotos.map((photo) => (
      <div key={photo.id} className="border rounded-lg overflow-hidden shadow hover:shadow-xl transition duration-300 hover:scale-105">
          <img
            src={photo.download_url}
            alt={photo.author}
            className="w-full h-48 object-cover hover:opacity-90 transition"
          />

          <div className="p-2 flex justify-between items-center">
            <p className="text-sm">{photo.author}</p>
            <button onClick={() => toggleFavourite(photo)}>
            {favourites.find((fav) => fav.id === photo.id) ? "❤️" : "🤍"}
          </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Gallery;