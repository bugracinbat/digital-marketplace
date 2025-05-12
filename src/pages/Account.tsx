import styled from "styled-components";
import { theme } from "../styles/theme";

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: ${theme.space[6]};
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

const Section = styled.section`
  background: ${theme.colors.background};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.md};
  padding: ${theme.space[6]};
  margin-bottom: ${theme.space[6]};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.fontSizes.xl};
  color: ${theme.colors.gray[900]};
  margin-bottom: ${theme.space[4]};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.space[4]};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.space[2]};
`;

const Label = styled.label`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[600]};
  font-weight: 500;
`;

const Input = styled.input`
  padding: ${theme.space[3]};
  border: 1px solid ${theme.colors.gray[200]};
  border-radius: ${theme.radii.md};
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.gray[900]};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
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
  align-self: flex-start;

  &:hover {
    background: ${theme.colors.secondary};
  }
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.space[4]};
  margin-bottom: ${theme.space[6]};
`;

const StatCard = styled.div`
  background: ${theme.colors.gray[50]};
  padding: ${theme.space[4]};
  border-radius: ${theme.radii.lg};
  text-align: center;
`;

const StatValue = styled.div`
  font-size: ${theme.fontSizes["2xl"]};
  font-weight: 600;
  color: ${theme.colors.primary};
  margin-bottom: ${theme.space[1]};
`;

const StatLabel = styled.div`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[600]};
`;

const Account = () => {
  return (
    <Container>
      <Header>
        <Title>Account Settings</Title>
        <Subtitle>Manage your account and preferences</Subtitle>
      </Header>

      <Stats>
        <StatCard>
          <StatValue>12</StatValue>
          <StatLabel>Vehicles Watched</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>3</StatValue>
          <StatLabel>Active Bids</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>2</StatValue>
          <StatLabel>Listed Vehicles</StatLabel>
        </StatCard>
      </Stats>

      <Section>
        <SectionTitle>Profile Information</SectionTitle>
        <Form>
          <FormGroup>
            <Label htmlFor="name">Full Name</Label>
            <Input type="text" id="name" defaultValue="John Doe" />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="email">Email Address</Label>
            <Input type="email" id="email" defaultValue="john@example.com" />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="phone">Phone Number</Label>
            <Input type="tel" id="phone" defaultValue="+1 (555) 123-4567" />
          </FormGroup>
          <Button type="submit">Save Changes</Button>
        </Form>
      </Section>

      <Section>
        <SectionTitle>Change Password</SectionTitle>
        <Form>
          <FormGroup>
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input type="password" id="currentPassword" />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="newPassword">New Password</Label>
            <Input type="password" id="newPassword" />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input type="password" id="confirmPassword" />
          </FormGroup>
          <Button type="submit">Update Password</Button>
        </Form>
      </Section>
    </Container>
  );
};

export default Account;
