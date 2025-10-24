import React from 'react';
import { MapPin, Search, Cpu, Eye, EyeOff, User, ShoppingCart, Heart, Menu, X, Star, ThumbsUp, ThumbsDown, Send, Paperclip } from 'lucide-react';

// Location Icon
export const LocationIcon = () => <MapPin className="h-10 w-10" />;

// Search Icon
export const SearchIcon = () => <Search className="h-10 w-10" />;

// AI Engine Icon
export const AIEngineIcon = () => <Cpu className="h-10 w-10" />;

// Search Icon for the Navbar input
export const NavSearchIcon = () => <Search className="h-5 w-5 text-gray-400" />;

// Eye Icon for password visibility
export const EyeIcon = () => <Eye className="h-5 w-5 text-gray-400" />;

// Eye Off Icon for password visibility
export const EyeOffIcon = () => <EyeOff className="h-5 w-5 text-gray-400" />;

// User Icon
export const UserIcon = () => <User className="h-5 w-5" />;

// Shopping Cart Icon
export const ShoppingCartIcon = () => <ShoppingCart className="h-5 w-5" />;

// Heart Icon
export const HeartIcon = () => <Heart className="h-5 w-5" />;

// Menu Icon
export const MenuIcon = () => <Menu className="h-6 w-6" />;

// Close Icon
export const CloseIcon = () => <X className="h-6 w-6" />;

// Star Icon
export const StarIcon = ({ className }) => <Star className={className} />;

// Thumbs Up Icon
export const ThumbsUpIcon = () => <ThumbsUp className="h-4 w-4 mr-1" />;

// Thumbs Down Icon
export const ThumbsDownIcon = () => <ThumbsDown className="h-4 w-4 mr-1" />;

// Send Icon
export const SendIcon = () => <Send className="h-6 w-6" />;

// Attachment Icon
export const AttachmentIcon = () => <Paperclip className="h-6 w-6 text-gray-500 cursor-pointer hover:text-gray-700" />;
