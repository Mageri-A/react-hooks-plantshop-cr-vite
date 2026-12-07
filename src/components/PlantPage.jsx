import React, { useState, useEffect } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage() {
  // state that holds all plants from the backend
  const [plants, setPlants] = useState([]);
  // state that holds what the user types in the search box
  const [searchTerm, setSearchTerm] = useState("");

  // fetch all plants once, when the page loads
  useEffect(() => {
    fetch("http://localhost:6001/plants")
      .then((r) => r.json())
      .then((data) => setPlants(data));
  }, []);

  // add the newly created plant to the state so it shows on the page
  function handleAddPlant(newPlant) {
    setPlants([...plants, newPlant]);
  }

  // keep only plants whose name contains the search text (ignoring case)
  // an empty search text matches every plant, so all plants show again
  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main>
      <NewPlantForm onAddPlant={handleAddPlant} />
      <Search searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <PlantList plants={filteredPlants} />
    </main>
  );
}

export default PlantPage;