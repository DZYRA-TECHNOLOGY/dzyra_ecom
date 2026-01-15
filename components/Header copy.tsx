import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";
import SearchBar from "./SearchBar";
import CartIcon from "./CartIcon";
import FavoriteButton from "./FavoriteButton";

const Header = () => {
  return (
    <div className="bg-white py-5 border-b border-b-black/20">
      <Container className="flex items-center justify-between">
        {/* Logo - mengambil space sesuai konten */}
        <Logo />

        {/* HeaderMenu - di tengah secara otomatis */}
        <HeaderMenu />

        {/* Icons - grouping dalam satu div */}
        <div className="flex items-center gap-5">
          <SearchBar />
          <CartIcon />
          <FavoriteButton />
        </div>
      </Container>
    </div>
  );
};

export default Header;
