import styled from "styled-components";
import { theme } from "../styles/theme";
import VehicleCard from "../components/vehicle/VehicleCard";

const Hero = styled.section`
  background: linear-gradient(
    135deg,
    ${theme.colors.primary} 0%,
    ${theme.colors.secondary} 100%
  );
  color: ${theme.colors.background};
  padding: ${theme.space[16]} ${theme.space[4]};
  text-align: center;
  margin-bottom: ${theme.space[12]};
`;

const HeroTitle = styled.h1`
  font-size: ${theme.fontSizes["4xl"]};
  margin-bottom: ${theme.space[4]};
  font-weight: 700;
`;

const HeroSubtitle = styled.p`
  font-size: ${theme.fontSizes.xl};
  max-width: 600px;
  margin: 0 auto;
  opacity: 0.9;
`;

const Section = styled.section`
  margin-bottom: ${theme.space[12]};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.fontSizes["3xl"]};
  margin-bottom: ${theme.space[6]};
  text-align: center;
`;

const VehicleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.space[6]};
  max-width: 1200px;
  margin: 0 auto;
`;

// Sample data - in a real app, this would come from an API
const featuredVehicles = [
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
];

const Home = () => {
  return (
    <>
      <Hero>
        <HeroTitle>Find Your Dream Vehicle</HeroTitle>
        <HeroSubtitle>
          Browse thousands of vehicles, bid on auctions, and find the perfect
          match for your needs.
        </HeroSubtitle>
      </Hero>

      <Section>
        <SectionTitle>Featured Vehicles</SectionTitle>
        <VehicleGrid>
          {featuredVehicles.map((vehicle) => (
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
      </Section>
    </>
  );
};

export default Home;
