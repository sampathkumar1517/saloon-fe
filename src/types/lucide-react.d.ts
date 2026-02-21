declare module 'lucide-react' {
  import * as React from 'react';
  type IconProps = React.SVGProps<SVGSVGElement> & { size?: number; color?: string; fill?: string };

  export const MapPin: React.FC<IconProps>;
  export const Phone: React.FC<IconProps>;
  export const Mail: React.FC<IconProps>;
  export const Clock: React.FC<IconProps>;
  export const Star: React.FC<IconProps>;
  export const ChevronRight: React.FC<IconProps>;
  export const User: React.FC<IconProps>;
  export const LogOut: React.FC<IconProps>;
  export const Menu: React.FC<IconProps>;
  export const X: React.FC<IconProps>;
  export const Search: React.FC<IconProps>;

  const Lucide: { [key: string]: React.FC<IconProps> };
  export default Lucide;
}
