import styled from 'styled-components';
import { COLORS } from '@/constants/COLORS';
import { BREAKPOINTS } from '@/constants/BREAKPOINTS';

export const Section = styled.section`
  width: 100%;
  margin: 8px auto;
  background: ${COLORS.WHITE};
  max-width: 720px;
  padding: 24px;
  border-radius: 12px;

  @media (max-width: ${BREAKPOINTS.tablet}) {
    padding: 24px;
    max-width: none;
  }
`;

export const SectionTitle = styled.h2`
  margin: 0 0 16px 0;
  padding: 0 8px;
  color: ${COLORS.TEXT_DARK};
  font-size: 20px;
  font-weight: 700;
  line-height: 1.3;

  @media (min-width: ${BREAKPOINTS.tablet}) {
    font-size: 24px;
    margin-bottom: 20px;
  }
`;

export const SliderWrapper = styled.div`
  position: relative;
  width: 100%;
  margin: 0 -8px;

  @media (min-width: ${BREAKPOINTS.tablet}) {
    margin: 0;
  }
`;

export const SliderTrack = styled.div<{ $isDragging?: boolean }>`
  display: flex;
  gap: 12px;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  cursor: ${(p) => (p.$isDragging ? 'grabbing' : 'grab')};
  user-select: none;
  padding: 4px 8px 16px;
  margin: -4px -8px -16px;

  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-track {
    background: ${COLORS.CARD_BACKGROUND};
    border-radius: 3px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${COLORS.BORDER_COLOR};
    border-radius: 3px;
  }

  @media (min-width: ${BREAKPOINTS.tablet}) {
    gap: 16px;
    padding: 4px 0 16px;
    margin: -4px 0 -16px;
  }
`;

export const SlideCard = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  width: 250px;
  height: 338px;
  scroll-snap-align: start;
  background: ${COLORS.CARD_BACKGROUND};
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
`;

export const SlideCardTitle = styled.h3`
  margin: 24px 16px 16px;
  width: 60%;
  color: ${COLORS.TEXT_DARK};
  font-size: 16px;
  font-weight: 600;
  text-align: center;

  @media (min-width: ${BREAKPOINTS.tablet}) {
    margin: 24px 16px 16px;
    width: 70%;
    font-size: 17px;
  }
`;

export const SlideCardPlaceholder = styled.div`
  width: 162px;
  height: 246px;
  aspect-ratio: 16 / 10;
  background: ${COLORS.CARD_HOVER};
  border-radius: 24px 24px 0 0;
`;
