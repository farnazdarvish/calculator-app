import React, { useState } from 'react';
import './App.css';
import Background from './components/background';
import Calculator from "./components/calculate";
import Footer from './components/footer';

export default function App() {
  return (
    <Background>
      <Calculator />
      <Footer />
    </Background>
  );
}