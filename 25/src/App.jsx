import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import FlowerFrame from './FlowerFrame';
import './App.css';

const RegaloMelancolico = () => {
  const [showLetter, setShowLetter] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleOpenLetter = () => {
    setShowLetter(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 10000);
  };

  return (
    <div className="regalo-container">
      
      {/* Flores decorativas de fondo */}
      <div className="flower-background">
        <FlowerFrame />
      </div>
      
      {/* Pétalos cayendo */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={50}
          gravity={0.05}
          colors={['#ffffff', '#f0f0f0', '#e0e0e0', '#1a1a1a', '#2a0a0a']}
          opacity={0.6}
        />
      )}

      <div className="content-wrapper">
        {/* Rosa Marchita con Efecto de Respiración */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ 
            opacity: 1, 
            scale: [0.8, 1, 0.95, 1],
          }} 
          transition={{ 
            duration: 3,
            scale: {
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut"
            }
          }}
          className="rose-container"
        >
          <motion.div 
            animate={{
              filter: [
                'drop-shadow(0 0 15px rgba(255,255,255,0.5))',
                'drop-shadow(0 0 25px rgba(255,255,255,0.7))',
                'drop-shadow(0 0 15px rgba(255,255,255,0.5))',
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            🥀
          </motion.div>
        </motion.div>

        {/* Título Principal */}
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="main-title"
        >
          25.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="subtitle"
        >
          El tiempo no se detiene, nosotros sí.
        </motion.p>

        {/* Botón o Carta */}
        <AnimatePresence mode="wait">
          {!showLetter ? (
            <motion.button 
              key="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              onClick={handleOpenLetter}
              className="open-letter-btn"
            >
              Abrir carta
            </motion.button>
          ) : (
            <motion.div 
              key="letter"
              initial={{ y: 30, opacity: 0, scale: 0.9 }} 
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="letter-content"
            >
              {/* Contenido de la Carta */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1.5 }}
              >
                <p className="letter-text">
                  "Hay una belleza extraña en cómo terminan las cosas.
                </p>
                
                <p className="letter-text">
                  Como el rojo que se vuelve negro cuando la luz se apaga.
                </p>
                
                <p className="letter-text">
                  Hoy cumples 25 y, aunque los caminos ya no se crucen,
                </p>
                
                <p className="letter-text">
                  mi deseo es que esa luz que conocí nunca se extinga en ti..."
                </p>
              </motion.div>

              {/* Línea Divisoria */}
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: 80 }}
                transition={{ delay: 2, duration: 1 }}
                className="divider-line"
              />

              {/* Firma */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1.5 }}
                className="signature"
              >
                <p className="signature-text">
                  Feliz cumpleaños... mapachito.
                </p>
                <p className="signature-name">
                  Con honestidad, yo.
                </p>
              </motion.div>

              {/* Mensaje adicional crudo */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.5, duration: 2 }}
                className="final-message"
              >
                No somos lo que prometimos, pero gracias por lo que fuimos.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default RegaloMelancolico;
