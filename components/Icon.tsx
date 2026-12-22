/**
 * The site's icon set.
 *
 * Every tool and industry used to carry an emoji in its data, rendered as
 * text. That has three problems: emoji render differently on every platform
 * (and some, like the chef and weightlifter, are multi-codepoint sequences
 * that fall apart in older renderers), they cannot be recoloured or sized to
 * match the design, and they read as placeholder rather than product.
 *
 * So the data now stores a lucide icon name and this component resolves it.
 * The map is explicit rather than a wildcard re-export of lucide-react,
 * because importing the whole library to use ninety icons would ship a few
 * hundred unnecessary components to the browser.
 *
 * Adding an icon: add the import, add the entry, done. An unknown name falls
 * back to a neutral shape rather than crashing the page.
 */
import {
  Activity, AudioLines, Ban, Banknote, BarChart3, BedDouble, BookMarked, BookOpen,
  Bot, Brain, Briefcase, Building, Building2, Calculator, Calendar, CalendarDays,
  CalendarRange, CheckCircle2, ChefHat, Clapperboard, ClipboardList, ConciergeBell,
  Contact, CreditCard, Dumbbell, EyeOff, FileSearch, FileStack, FileText, Flame, Flower2, FolderOpen,
  GraduationCap, Handshake, HardHat, Hash, Heart, HelpCircle, Home, Hospital,
  Image as ImageIcon, Laptop, Layers, Leaf, Lightbulb, Lock, Mail, MailOpen, Map as MapIcon, Megaphone,
  MessageSquare, Mic, Microscope, Moon, Newspaper, NotebookPen, Package,
  PartyPopper, PenLine, PenTool, Pill, Plane, Play, RefreshCw, Receipt, Salad,
  Rocket, Scale, Scroll, Search, Send, Shield, ShoppingBag, ShoppingCart, Signpost,
  Smartphone, Soup, Sparkles, Speaker, SprayCan, Star, Stethoscope, Sun, Tag,
  Target, Ticket, TrendingUp, Trophy, Truck, Unlock, UtensilsCrossed, Users, Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Activity, AudioLines, Ban, Banknote, BarChart3, BedDouble, BookMarked, BookOpen,
  Bot, Brain, Briefcase, Building, Building2, Calculator, Calendar, CalendarDays,
  CalendarRange, CheckCircle2, ChefHat, Clapperboard, ClipboardList, ConciergeBell,
  Contact, CreditCard,
  Dumbbell, EyeOff, FileSearch, FileStack, FileText, Flame, Flower2, FolderOpen,
  GraduationCap, Handshake, HardHat, Hash, Heart, HelpCircle, Home, Hospital,
  Image: ImageIcon, Laptop, Layers, Leaf, Lightbulb, Lock, Mail, MailOpen, Map: MapIcon,
  Megaphone, MessageSquare, Mic, Microscope, Moon, Newspaper, NotebookPen,
  Package, PartyPopper, PenLine, PenTool, Pill, Plane, Play, RefreshCw, Receipt,
  Rocket, Salad, Scale, Scroll, Search, Send, Shield, ShoppingBag, ShoppingCart,
  Signpost, Smartphone, Soup, Sparkles, Speaker, SprayCan, Star, Stethoscope,
  Sun, Tag, Target, Ticket, TrendingUp, Trophy, Truck, Unlock, UtensilsCrossed,
  Users, Wallet, Zap,
};

export interface IconProps {
  /** A key of ICONS, e.g. "FileText". */
  name: string;
  /** Pixel size. Defaults to 20. */
  size?: number;
  className?: string;
  /** Stroke width; lucide's default is 2, which can look heavy at small sizes. */
  strokeWidth?: number;
}

export default function Icon({ name, size = 20, className, strokeWidth = 1.9 }: IconProps) {
  const Component = ICONS[name] ?? Sparkles;
  return (
    <Component
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  );
}

/** Exported so a build-time check can confirm every name in the data resolves. */
export const ICON_NAMES = Object.keys(ICONS);
