import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  Heart, 
  Menu, 
  X, 
  Sparkles, 
  User, 
  LogOut, 
  LayoutDashboard, 
  PlusCircle, 
  Crown,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  user?: {
    email: string;
    fullName?: string;
    avatarUrl?: string;
    planType?: 'free' | 'basic' | 'vip';
  } | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user = null, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const location = useLocation();
  const { goToCreateWedding } = useAuth();

  const navLinks = [
    { name: 'Trang chủ', path: '/' },
    { name: 'Cặp đôi đã tạo', path: '/cap-doi-da-tao' },
    { name: 'Kho giao diện', path: '/kho-giao-dien' },
    { name: 'Bảng giá', path: '/bang-gia' },
  ];

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 glass-nav border-b border-rose-border shadow-sm shadow-pink-100/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link 
            to="/" 
            onClick={closeMenu}
            className="flex items-center space-x-2.5 group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-primary via-rose-accent to-pink-400 flex items-center justify-center text-white shadow-md shadow-rose-primary/25 group-hover:scale-105 transition-transform duration-300">
              <Heart className="w-6 h-6 fill-white stroke-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-rose-dark group-hover:text-rose-primary transition-colors">
                Rosé<span className="text-rose-primary">Wedding</span>
              </span>
              <span className="text-[11px] font-medium text-rose-muted tracking-wider uppercase -mt-1">
                Thiệp Cưới Online
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (4 tabs + Auth tab) */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 relative ${
                    isActive
                      ? 'text-rose-primary bg-rose-surface font-semibold shadow-sm'
                      : 'text-rose-dark/80 hover:text-rose-primary hover:bg-rose-surface/50'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-rose-primary" />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Right Action: Tab 5 (Đăng nhập / User Profile) */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-rose-border hover:border-rose-primary/50 bg-white transition-all shadow-sm"
                >
                  <img
                    src={user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                    alt="User Avatar"
                    className="w-8 h-8 rounded-full object-cover border border-rose-cherry"
                  />
                  <span className="text-sm font-medium text-rose-dark max-w-[120px] truncate">
                    {user.fullName || user.email.split('@')[0]}
                  </span>
                  <ChevronDown className="w-4 h-4 text-rose-muted" />
                </button>

                {/* Dropdown Menu */}
                {isUserDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-rose-border py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-2 border-b border-rose-border/60">
                      <p className="text-xs text-rose-muted">Đang đăng nhập với</p>
                      <p className="text-sm font-semibold text-rose-dark truncate">{user.email}</p>
                      <span className="inline-flex items-center mt-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-surface text-rose-primary border border-rose-cherry">
                        Gói: {user.planType?.toUpperCase() || 'FREE'}
                      </span>
                    </div>

                    <Link
                      to="/quan-ly"
                      onClick={() => setIsUserDropdownOpen(false)}
                      className="flex items-center px-4 py-2 text-sm text-rose-dark hover:bg-rose-surface hover:text-rose-primary transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 mr-2.5 text-rose-muted" />
                      Quản lý thiệp của tôi
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        void goToCreateWedding();
                      }}
                      className="w-full flex items-center px-4 py-2 text-sm text-rose-dark hover:bg-rose-surface hover:text-rose-primary transition-colors"
                    >
                      <PlusCircle className="w-4 h-4 mr-2.5 text-rose-muted" />
                      Tạo thiệp mới
                    </button>

                    <Link
                      to="/bang-gia"
                      onClick={() => setIsUserDropdownOpen(false)}
                      className="flex items-center px-4 py-2 text-sm text-amber-700 hover:bg-amber-50 transition-colors"
                    >
                      <Crown className="w-4 h-4 mr-2.5 text-amber-500" />
                      Nâng cấp gói VIP
                    </Link>

                    <div className="border-t border-rose-border/60 my-1"></div>

                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        onLogout?.();
                      }}
                      className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4 mr-2.5" />
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/dang-nhap"
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    location.pathname === '/dang-nhap'
                      ? 'text-rose-primary bg-rose-surface font-semibold'
                      : 'text-rose-dark hover:text-rose-primary'
                  }`}
                >
                  <span className="flex items-center">
                    <User className="w-4 h-4 mr-1.5" />
                    Đăng nhập
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => void goToCreateWedding()}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md shadow-rose-primary/25 hover:shadow-lg hover:shadow-rose-primary/35 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Sparkles className="w-4 h-4 mr-1.5" />
                  Tạo thiệp ngay
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-rose-dark hover:text-rose-primary hover:bg-rose-surface transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-rose-border bg-white/95 backdrop-blur-md px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'text-rose-primary bg-rose-surface font-semibold'
                    : 'text-rose-dark hover:text-rose-primary hover:bg-rose-surface/50'
                }`}
              >
                {link.name}
              </NavLink>
            );
          })}

          <div className="pt-2 border-t border-rose-border">
            {user ? (
              <div className="space-y-1">
                <div className="px-4 py-2 flex items-center space-x-3">
                  <img
                    src={user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                    alt="User Avatar"
                    className="w-9 h-9 rounded-full object-cover border border-rose-cherry"
                  />
                  <div>
                    <p className="text-sm font-semibold text-rose-dark">{user.fullName || 'Người dùng'}</p>
                    <p className="text-xs text-rose-muted">{user.email}</p>
                  </div>
                </div>

                <Link
                  to="/quan-ly"
                  onClick={closeMenu}
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium text-rose-dark hover:bg-rose-surface"
                >
                  Quản lý thiệp của tôi
                </Link>

                <button
                  onClick={() => {
                    closeMenu();
                    onLogout?.();
                  }}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <div className="space-y-2 pt-1">
                <Link
                  to="/dang-nhap"
                  onClick={closeMenu}
                  className="block w-full text-center px-4 py-3 rounded-xl text-base font-medium text-rose-primary bg-rose-surface"
                >
                  Đăng nhập / Đăng ký
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    void goToCreateWedding();
                  }}
                  className="block w-full text-center px-4 py-3 rounded-xl text-base font-semibold text-white bg-rose-primary shadow-md shadow-rose-primary/25"
                >
                  Tạo thiệp miễn phí ngay
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
