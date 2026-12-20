"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Products from "@/components/Products";
import PointsOfSale from "@/components/PointsOfSale";
import Story from "@/components/Story";
import Why from "@/components/Why";
import Quote from "@/components/Quote";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import CartToast from "@/components/CartToast";

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  return (
    <main className="site-shell">
      <Header onCartOpen={() => setCartOpen(true)} />
      <Hero />
      <Manifesto />
      <Products />
      <PointsOfSale />
      <Story />
      <Why />
      <Quote />
      <Newsletter />
      <Footer />
      {!cartOpen && <CartToast onOpen={() => setCartOpen(true)} />}
      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
    </main>
  );
}
