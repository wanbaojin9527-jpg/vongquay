
export interface Prize {
  id: number;
  label: string;
  subLabel?: string;
  icon: string;
  image?: string; // Đường dẫn URL hình ảnh sản phẩm
  color: string;
  textColor: string;
}

export interface SpinResult {
  prize: Prize;
  rotation: number;
}
