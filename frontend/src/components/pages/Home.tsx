"use client";

import { useState } from "react";

import { useGame } from "../../context/GameContext";
import { useFirstVisit } from "../../hooks/useFirstVisit";
import HomeHeader from "../home/HomeHeader";
import HeroSection from "../home/HeroSection";
import IntroSection from "../home/IntroSection";
import RulesSection from "../home/RulesSection";
import Footer from "../Footer";

export default function Home() {
  const { createGame, setError, isConnected } = useGame();
  const { savedCode, isFirstVisit, hasCheckedVisit } = useFirstVisit();
  const [btnDisabled, setBtnDisabled] = useState(false);

  // Création d'une partie (déclenchée par le header et par le bouton principal)
  const startGame = () => {
    if (!isConnected) {
      setError("Connexion au serveur en cours... Veuillez patienter.");
      return;
    }
    setError(null);
    setBtnDisabled(true);
    createGame();
  };

  return (
    <>
      <HomeHeader onPlay={startGame} />
      <HeroSection
        onPlay={startGame}
        playDisabled={btnDisabled}
        savedCode={savedCode}
        isFirstVisit={isFirstVisit}
        hasCheckedVisit={hasCheckedVisit}
      />
      <IntroSection />
      <RulesSection />
      <Footer />
    </>
  );
}
