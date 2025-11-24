import React from "react";

import logo from "../../assets/logo.png";

const Logo = () => {
  return (
    <div className="flex items-center">
      <img src={logo} alt="" />
      <p className="text-2xl font-bold">Zap Shift</p>
    </div>
  );
};

export default Logo;
