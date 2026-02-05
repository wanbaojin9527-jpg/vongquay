
import { Prize } from './types';
import { PRODUCT_DATA } from './productConfig';

export const COLORS = {
  primary: '#ed1b6b', // Deep Con Cưng Pink
  secondary: '#fdf2f8', // Very light pink
  gold: '#facc15',
  white: '#ffffff',
  bg: '#ed1b6b'
};

// Tự động ánh xạ màu sắc xen kẽ cho 6 ô từ dữ liệu trong productConfig.ts
export const PRIZES: Prize[] = PRODUCT_DATA.map((product, index) => ({
  ...product,
  color: index % 2 === 0 ? COLORS.white : COLORS.secondary,
  textColor: COLORS.primary,
}));
