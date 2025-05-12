import styled from "styled-components";
import { theme } from "../styles/theme";
import VehicleCard from "../components/vehicle/VehicleCard";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: ${theme.space[8]};
  text-align: center;
`;

const Title = styled.h1`
  font-size: ${theme.fontSizes["3xl"]};
  color: ${theme.colors.gray[900]};
  margin-bottom: ${theme.space[2]};
`;

const Subtitle = styled.p`
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.gray[600]};
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${theme.space[12]};
  background: ${theme.colors.gray[50]};
  border-radius: ${theme.radii.lg};
  margin: ${theme.space[8]} 0;
`;

const EmptyStateTitle = styled.h2`
  font-size: ${theme.fontSizes["2xl"]};
  color: ${theme.colors.gray[900]};
  margin-bottom: ${theme.space[2]};
`;

const EmptyStateText = styled.p`
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.gray[600]};
  margin-bottom: ${theme.space[4]};
`;

const Button = styled.button`
  background: ${theme.colors.primary};
  color: ${theme.colors.background};
  padding: ${theme.space[3]} ${theme.space[6]};
  border-radius: ${theme.radii.md};
  font-size: ${theme.fontSizes.md};
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: background-color ${theme.transitions.default};

  &:hover {
    background: ${theme.colors.secondary};
  }
`;

const VehicleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.space[6]};
`;

// Sample data - in a real app, this would come from an API or state management
const watchlistVehicles = [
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
];

const Watchlist = () => {
  const hasWatchlistItems = watchlistVehicles.length > 0;

  return (
    <Container>
      <Header>
        <Title>Your Watchlist</Title>
        <Subtitle>Keep track of vehicles you're interested in</Subtitle>
      </Header>

      {hasWatchlistItems ? (
        <VehicleGrid>
          {watchlistVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              image={vehicle.image}
              title={vehicle.title}
              price={vehicle.price}
              year={vehicle.year}
              mileage={vehicle.mileage}
              location={vehicle.location}
              onWatchlist={true}
              onWatchlistClick={() => console.log("Remove from watchlist")}
            />
          ))}
        </VehicleGrid>
      ) : (
        <EmptyState>
          <EmptyStateTitle>Your watchlist is empty</EmptyStateTitle>
          <EmptyStateText>
            Start browsing vehicles and add them to your watchlist to keep track
            of your favorites.
          </EmptyStateText>
          <Button onClick={() => (window.location.href = "/vehicles")}>
            Browse Vehicles
          </Button>
        </EmptyState>
      )}
    </Container>
  );
};

export default Watchlist;
