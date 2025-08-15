import { useState } from "react";
import css from "./GameSettingPage.module.css";
import TicTacToeGame from "../../components/TicTacToeGame/TicTacToeGame";
import GameSettingsModal from "../../components/GameSettingsModal/GameSettingsModal";
import GameStatusLoading from "../../components/GameStatusLoading/GameStatusLoading";
import LoadingScreen from "../../components/LoadingScreen/LoadingScreen";
import Loader from "../../components/Loader/Loader";

const GameSettingPage = () => {
  const [settings, setSettings] = useState(null);
  const [showModal, setShowModal] = useState(true);
  const [showLoading, setShowLoading] = useState(false);
  const [showStatusLoading, setShowStatusLoading] = useState(false);
  const [startGame, setStartGame] = useState(false);
  const [showGlobalLoader, setShowGlobalLoader] = useState(false);

  const handleStart = data => {
    setShowModal(false);
    setShowGlobalLoader(true);
    setShowLoading(true);

    setTimeout(() => {
      setShowGlobalLoader(false);
      setShowLoading(false);
      setTimeout(() => {
        setShowStatusLoading(true);
        setTimeout(() => {
          setShowStatusLoading(true);
          setSettings(data);
          setStartGame(true);
        }, 1000); // Пауза перед стартом гри
      }, 1000); // Невелика затримка між лоадерами
    }, 1000); // Показ першого лоадера 1с
  };

  return (
    <section className={css.container}>
      {showLoading && <LoadingScreen />}
      {showStatusLoading && <GameStatusLoading />}

      {showModal && (
        <GameSettingsModal
          onClose={() => setShowModal(false)}
          onStart={handleStart}
        />
      )}
      {/* Глобальний Loader */}
      {showGlobalLoader && <Loader />}

      {startGame && settings && (
        <TicTacToeGame
          name="Olexandr"
          age={settings.age}
          language={settings.language}
          settings={settings}
        />
      )}
    </section>
  );
};

export default GameSettingPage;
