"use client";
import styled from "styled-components";
import { colors } from "../../styles/theme";

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 50px;
  background: ${colors.glassBg};
  backdrop-filter: blur(10px);
  border-bottom: 2px solid ${colors.primary};
  position: sticky;
  top: 0;
  z-index: 100;

  @media (max-width: 768px) {
    padding: 15px 20px;
    flex-direction: column;
    gap: 15px;
  }
`;

const Logo = styled.h1`
  color: ${colors.primary};
  font-size: 28px;
  letter-spacing: -0.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-shadow: 0 0 10px ${colors.primaryGlow};

  &:hover {
    transform: scale(1.05);
    color: ${colors.primaryLight};
  }
`;

const Links = styled.div`
  display: flex;
  gap: 30px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;

  span {
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 500;
    color: ${colors.text};
    position: relative;

    &:after {
      content: "";
      position: absolute;
      width: 0;
      height: 2px;
      bottom: -5px;
      left: 0;
      background: ${colors.primary};
      transition: width 0.3s ease;
    }

    &:hover {
      color: ${colors.primaryLight};

      &:after {
        width: 100%;
      }
    }
  }
`;

const WhatsAppButton = styled.button`
  background: linear-gradient(
    135deg,
    ${colors.whatsapp},
    ${colors.whatsappDark}
  );
  border: none;
  padding: 10px 20px;
  border-radius: 50px;
  color: white;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
  margin-left: 10px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
  }

  @media (max-width: 768px) {
    margin-left: 0;
    margin-top: 10px;
  }
`;

export default function Navbar() {
  return (
    <Nav>
      <Logo>🔥 RexCoins</Logo>
      <Links>
        <span>Início</span>
        <span>Comprar/Vender</span>
        <span>Catálogo</span>
        <span>Intermediação</span>
        <span>Contas</span>
        <span>Contato</span>
        <WhatsAppButton>📱 WhatsApp</WhatsAppButton>
      </Links>
    </Nav>
  );
}
