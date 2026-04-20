"use client";
import styled from "styled-components";
import { colors } from "../../styles/theme";

const Foot = styled.footer`
  text-align: center;
  padding: 30px 20px;
  background: ${colors.glassBg};
  backdrop-filter: blur(10px);
  border-top: 2px solid ${colors.primary};
  color: ${colors.textSecondary};
  font-size: 14px;
  margin-top: 40px;

  span {
    color: ${colors.primary};
    font-weight: bold;
  }

  .heart {
    color: ${colors.primary};
    display: inline-block;
    transition: transform 0.3s ease;
  }

  &:hover .heart {
    transform: scale(1.2);
  }
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 15px;
  flex-wrap: wrap;

  a {
    color: ${colors.textSecondary};
    text-decoration: none;
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      color: ${colors.primary};
      transform: translateY(-2px);
    }
  }
`;

const Copyright = styled.p`
  margin-top: 15px;
  font-size: 12px;
  color: ${colors.textMuted};
`;

export default function Footer() {
  return (
    <Foot>
      <SocialLinks>
        <a>📷 Instagram</a>
        <a>🐦 Twitter</a>
        <a>💬 Discord</a>
        <a>📧 Email</a>
      </SocialLinks>

      <Copyright>
        © 2026 <span>RexCoins</span> • Todos os direitos reservados
        <br />
        Feito com <span className="heart">❤️</span> para você investir com
        segurança
      </Copyright>
    </Foot>
  );
}
