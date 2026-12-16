import React from 'react';
import {
  Target,
  TrendingUp,
  Layers,
  BarChart3,
  Zap,
  ShoppingCart,
  Code,
  Smartphone,
  Globe,
  ShieldCheck,
  Palette,
  MousePointer,
  Search,
  PlayCircle,
  Brush,
  Image as ImageIcon,
  Package,
  RefreshCw,
  Wrench,
  ClipboardCheck,
  Eye,
} from 'lucide-react';
import { SiFigma } from './BrandIcons';

export interface ServiceIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
}

const ICON_MAP: Record<string, React.ComponentType<ServiceIconProps>> = {
  Target,
  TrendingUp,
  Layers,
  BarChart3,
  Zap,
  ShoppingCart,
  Code,
  Smartphone,
  Globe,
  ShieldCheck,
  Palette,
  MousePointer,
  Search,
  PlayCircle,
  Brush,
  Image: ImageIcon,
  Package,
  RefreshCw,
  Wrench,
  ClipboardCheck,
  Eye,
  Figma: SiFigma as unknown as React.ComponentType<ServiceIconProps>,
};

export function getServiceIcon(
  iconName?: string
): React.ComponentType<ServiceIconProps> {
  if (!iconName) return Layers;
  return ICON_MAP[iconName] || Layers;
}

export function ServiceIcon({
  name,
  ...props
}: ServiceIconProps & { name?: string }) {
  const Component = (name && ICON_MAP[name]) || Layers;
  return React.createElement(Component, props);
}
