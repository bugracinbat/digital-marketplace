import styled from "styled-components";
import { theme } from "../../styles/theme";

interface VehicleCardProps {
  image: string;
  title: string;
  price: number;
  year: number;
  mileage: number;
  location: string;
  onWatchlist?: boolean;
  onWatchlistClick?: () => void;
}

const Card = styled.div`
  background: ${theme.colors.background};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.md};
  overflow: hidden;
  transition: transform ${theme.transitions.default};

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${theme.shadows.lg};
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Content = styled.div`
  padding: ${theme.space[4]};
`;

const Title = styled.h3`
  font-size: ${theme.fontSizes.lg};
  margin-bottom: ${theme.space[2]};
  color: ${theme.colors.gray[900]};
`;

const Price = styled.div`
  font-size: ${theme.fontSizes.xl};
  font-weight: 600;
  color: ${theme.colors.primary};
  margin-bottom: ${theme.space[2]};
`;

const Details = styled.div`
  display: flex;
  gap: ${theme.space[4]};
  margin-bottom: ${theme.space[3]};
  color: ${theme.colors.gray[600]};
  font-size: ${theme.fontSizes.sm};
`;

const Location = styled.div`
  color: ${theme.colors.gray[500]};
  font-size: ${theme.fontSizes.sm};
`;

const WatchlistButton = styled.button<{ isOnWatchlist: boolean }>`
  position: absolute;
  top: ${theme.space[2]};
  right: ${theme.space[2]};
  background: ${(props) =>
    props.isOnWatchlist ? theme.colors.primary : theme.colors.background};
  color: ${(props) =>
    props.isOnWatchlist ? theme.colors.background : theme.colors.primary};
  border: 2px solid ${theme.colors.primary};
  border-radius: ${theme.radii.full};
  padding: ${theme.space[2]} ${theme.space[3]};
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  transition: all ${theme.transitions.default};

  &:hover {
    background: ${(props) =>
      props.isOnWatchlist ? theme.colors.primary : theme.colors.gray[100]};
  }
`;

const VehicleCard: React.FC<VehicleCardProps> = ({
  image,
  title,
  price,
  year,
  mileage,
  location,
  onWatchlist = false,
  onWatchlistClick,
}) => {
  return (
    <Card>
      <ImageContainer>
        <Image src={image} alt={title} />
        {onWatchlistClick && (
          <WatchlistButton
            isOnWatchlist={onWatchlist}
            onClick={onWatchlistClick}
          >
            {onWatchlist ? "Watching" : "Watch"}
          </WatchlistButton>
        )}
      </ImageContainer>
      <Content>
        <Title>{title}</Title>
        <Price>${price.toLocaleString()}</Price>
        <Details>
          <span>{year}</span>
          <span>{mileage.toLocaleString()} miles</span>
        </Details>
        <Location>{location}</Location>
      </Content>
    </Card>
  );
};

export default VehicleCard;
