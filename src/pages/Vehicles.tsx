import { useState } from "react";
import styled from "styled-components";
import { theme } from "../styles/theme";
import VehicleCard from "../components/vehicle/VehicleCard";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Filters = styled.div`
  background: ${theme.colors.background};
  padding: ${theme.space[4]};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.md};
  margin-bottom: ${theme.space[6]};
`;

const FilterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.space[4]};
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space[2]};
`;

const Label = styled.label`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[600]};
  font-weight: 500;
`;

const Select = styled.select`
  padding: ${theme.space[2]};
  border: 1px solid ${theme.colors.gray[200]};
  border-radius: ${theme.radii.md};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[900]};
  background: ${theme.colors.background};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;

const Input = styled.input`
  padding: ${theme.space[2]};
  border: 1px solid ${theme.colors.gray[200]};
  border-radius: ${theme.radii.md};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[900]};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;

const VehicleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.space[6]};
`;

// Sample data - in a real app, this would come from an API
const vehicles = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
    title: "2020 Chevrolet Camaro SS",
    price: 45000,
    year: 2020,
    mileage: 15000,
    location: "Los Angeles, CA",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888",
    title: "2021 Tesla Model 3",
    price: 55000,
    year: 2021,
    mileage: 8000,
    location: "San Francisco, CA",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d",
    title: "2019 Ford Mustang GT",
    price: 38000,
    year: 2019,
    mileage: 25000,
    location: "Miami, FL",
  },
  // Add more sample vehicles here
];

const Vehicles = () => {
  const [filters, setFilters] = useState({
    make: "",
    minPrice: "",
    maxPrice: "",
    year: "",
  });

  const handleFilterChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Container>
      <Filters>
        <FilterGrid>
          <FilterGroup>
            <Label htmlFor="make">Make</Label>
            <Select
              id="make"
              name="make"
              value={filters.make}
              onChange={handleFilterChange}
            >
              <option value="">All Makes</option>
              <option value="chevrolet">Chevrolet</option>
              <option value="tesla">Tesla</option>
              <option value="ford">Ford</option>
            </Select>
          </FilterGroup>

          <FilterGroup>
            <Label htmlFor="minPrice">Min Price</Label>
            <Input
              type="number"
              id="minPrice"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleFilterChange}
              placeholder="Min Price"
            />
          </FilterGroup>

          <FilterGroup>
            <Label htmlFor="maxPrice">Max Price</Label>
            <Input
              type="number"
              id="maxPrice"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              placeholder="Max Price"
            />
          </FilterGroup>

          <FilterGroup>
            <Label htmlFor="year">Year</Label>
            <Select
              id="year"
              name="year"
              value={filters.year}
              onChange={handleFilterChange}
            >
              <option value="">All Years</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
              <option value="2019">2019</option>
            </Select>
          </FilterGroup>
        </FilterGrid>
      </Filters>

      <VehicleGrid>
        {vehicles.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            image={vehicle.image}
            title={vehicle.title}
            price={vehicle.price}
            year={vehicle.year}
            mileage={vehicle.mileage}
            location={vehicle.location}
            onWatchlistClick={() => console.log("Watchlist clicked")}
          />
        ))}
      </VehicleGrid>
    </Container>
  );
};

export default Vehicles;
