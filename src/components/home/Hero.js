"use client";
import styled from "styled-components";
import { float, glow } from "../../styles/animations";
import { colors } from "../../styles/theme";

const HeroContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 450px;
  background:
    ${colors.heroGradient},
    url("https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80");
  background-size: cover;
  background-position: center;
  background-blend-mode: overlay;
  position: relative;
  overflow: hidden;

  &:before {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(
      circle,
      ${colors.primaryGlow} 0%,
      transparent 70%
    );
    animation: ${float} 10s ease-in-out infinite;
  }

  @media (max-width: 768px) {
    min-height: 350px;
  }
`;

const Content = styled.div`
  background: ${colors.overlay};
  backdrop-filter: blur(12px);
  padding: 50px 70px;
  border-radius: 24px;
  border: 1px solid ${colors.primary};
  animation: ${float} 3s ease-in-out infinite;
  text-align: center;
  z-index: 1;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${colors.primaryLight};
    box-shadow: 0 0 30px ${colors.primaryGlow};
  }

  @media (max-width: 768px) {
    padding: 30px 40px;
    margin: 0 20px;
  }
`;

const Title = styled.h2`
  font-size: 48px;
  color: ${colors.primary};
  margin-bottom: 15px;
  text-shadow: 0 0 10px ${colors.primaryGlow};

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: ${colors.textSecondary};
  margin-bottom: 25px;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const CTAButton = styled.button`
  background: ${colors.primaryGradientDark};
  border: none;
  padding: 12px 30px;
  border-radius: 50px;
  color: white;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
  animation: ${glow} 2s ease-in-out infinite alternate;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px ${colors.primaryGlow};
  }
`;

const Badge = styled.div`
  display: inline-block;
  background: ${colors.primaryGlow};
  padding: 5px 15px;
  border-radius: 50px;
  font-size: 12px;
  color: ${colors.primaryLight};
  margin-bottom: 15px;
  font-weight: bold;
`;

export default function Hero() {
  return (
    <HeroContainer>
      <Content>
        <Badge>🔥 OFICIAL</Badge>
        <Title>Comprar & Vender RexCoins</Title>
        <Subtitle>
          Negocie com segurança, taxas zero e os melhores preços do mercado!
        </Subtitle>
        <CTAButton>🚀 Começar Agora</CTAButton>
      </Content>
    </HeroContainer>
  );
}
