import React from 'react';
import Navabar from "./Navabar";
import { Outlet } from 'react-router-dom';

const Layout = () => (
  <>
    <Navabar />
    <Outlet /> {/* This renders the child route component */}
  </>
);

export default Layout;
