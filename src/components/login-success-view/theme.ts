import styled from 'styled-components';
import { COLORS } from '@/constants/COLORS';
import { BREAKPOINTS } from '@/constants/BREAKPOINTS';

export const SuccessWrapper = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 72px);
  padding: 24px;
  background-color: ${COLORS.CARD_BACKGROUND};

  @media (max-width: ${BREAKPOINTS.tablet}) {
    min-height: calc(100vh - 64px);
    padding: 16px;
  }
`;

export const SuccessMessage = styled.p`
  margin: 0;
  font-size: 34px;
  font-weight: 700;
  line-height: 1.4;
  color: ${COLORS.TEXT_DARK};
  text-align: center;

  @media (max-width: ${BREAKPOINTS.tablet}) {
    font-size: 22px;
  }
`;

export const SuccessEmail = styled.p`
  font-size: 34px;
  font-weight: 700;
  line-height: 1.4;
  color: ${COLORS.TEXT_DARK};
  text-align: center;
  word-break: break-all;

  @media (max-width: ${BREAKPOINTS.tablet}) {
    font-size: 22px;
    margin-top: 8px;
  }
`;

export const ButtonWrapper = styled.div`
  margin-top: 32px;

  @media (max-width: ${BREAKPOINTS.tablet}) {
    margin-top: 24px;
  }
`;
