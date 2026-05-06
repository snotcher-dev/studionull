import React, { useRef } from 'react';
import './App.css';
import DesktopLayout from './DesktopLayout';
import MobileLayout from './MobileLayout';

function App() {
  const isMobile = useRef(window.innerWidth < 768);

  return isMobile.current ? <MobileLayout /> : <DesktopLayout />;
}

export default App;
