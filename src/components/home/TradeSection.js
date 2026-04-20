"use client";
import { useState } from "react";
import styled from "styled-components";
import { glow } from "../../styles/animations";
import { colors } from "../../styles/theme";

const Section = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding: 60px 50px;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 40px 20px;
    gap: 30px;
  }
`;

const Card = styled.div`
  background: ${colors.cardGradient};
  backdrop-filter: blur(10px);
  padding: 30px;
  border-radius: 24px;
  border: 1px solid ${colors.borderLight};
  transition: all 0.3s ease;
  box-shadow: 0 8px 32px ${colors.shadow};

  &:hover {
    transform: translateY(-5px);
    border-color: ${colors.primary};
    box-shadow: 0 12px 40px ${colors.shadowGlow};
  }

  h3 {
    font-size: 28px;
    margin-bottom: 20px;
    color: ${colors.primary};
  }
`;

const PriceBadge = styled.div`
  display: inline-block;
  background: ${colors.primaryGlow};
  padding: 8px 16px;
  border-radius: 50px;
  font-size: 14px;
  color: ${colors.primaryLight};
  margin: 10px 0;
  font-weight: bold;
`;

const Label = styled.p`
  color: ${colors.textSecondary};
  margin: 20px 0 10px 0;
  font-weight: 500;
`;

const InputRange = styled.input`
  width: 100%;
  height: 6px;
  border-radius: 5px;
  background: ${colors.primaryGradient};
  outline: none;
  cursor: pointer;
  margin: 15px 0;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: ${colors.primary};
    cursor: pointer;
    box-shadow: 0 0 6px ${colors.primary};
    transition: 0.2s;

    &:hover {
      transform: scale(1.2);
    }
  }
`;

const TotalBox = styled.div`
  background: ${colors.glassBg};
  padding: 15px;
  border-radius: 12px;
  margin: 20px 0;
  text-align: center;
  border: 1px solid ${colors.primary};
`;

const TotalLabel = styled.p`
  color: ${colors.textSecondary};
  font-size: 14px;
  margin-bottom: 5px;
`;

const TotalValue = styled.p`
  font-size: 24px;
  font-weight: bold;
  color: ${colors.primary};
`;

const ActionButton = styled.button`
  background: ${colors.primaryGradientDark};
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 50px;
  color: white;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
  animation: ${glow} 2s ease-in-out infinite alternate;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0 8px 25px ${colors.primaryGlow};
  }
`;

const Quantity = styled.p`
  font-size: 24px;
  font-weight: bold;
  color: ${colors.primaryLight};
  text-align: center;
  margin: 10px 0;
`;

export default function TradeSection() {
  const [buy, setBuy] = useState(100);
  const [sell, setSell] = useState(100);

  const buyPrice = 0.0884;
  const sellPrice = 0.07;

  return (
    <Section>
      {/* COMPRA */}
      <Card>
        <h3>💰 Comprar Coins</h3>
        <PriceBadge>🔥 Preço: R$ {buyPrice.toFixed(4)}</PriceBadge>

        <Label>📦 Quantidade</Label>
        <Quantity>{parseInt(buy).toLocaleString()} coins</Quantity>

        <InputRange
          type="range"
          min="0"
          max="10000"
          step="100"
          value={buy}
          onChange={(e) => setBuy(e.target.value)}
        />

        <TotalBox>
          <TotalLabel>💵 TOTAL A PAGAR</TotalLabel>
          <TotalValue>R$ {(buy * buyPrice).toFixed(2)}</TotalValue>
        </TotalBox>

        <ActionButton>💳 Pagar com PIX →</ActionButton>
      </Card>

      {/* VENDA */}
      <Card>
        <h3>💸 Vender Coins</h3>
        <PriceBadge>🔥 Preço: R$ {sellPrice.toFixed(4)}</PriceBadge>

        <Label>📦 Quantidade</Label>
        <Quantity>{parseInt(sell).toLocaleString()} coins</Quantity>

        <InputRange
          type="range"
          min="0"
          max="10000"
          step="100"
          value={sell}
          onChange={(e) => setSell(e.target.value)}
        />

        <TotalBox>
          <TotalLabel>💵 TOTAL A RECEBER</TotalLabel>
          <TotalValue>R$ {(sell * sellPrice).toFixed(2)}</TotalValue>
        </TotalBox>

        <ActionButton>🔄 Vender Agora →</ActionButton>
      </Card>
    </Section>
  );
}
