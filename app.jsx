/* global React, ReactDOM, UrgencyBar, Nav, Hero, ProblemHook, MidCTA, Testi, FinalCTA, Footer, WAFloat, VideoModal, RegisterModal */
const { useState: useStateA, useEffect: useEffectA } = React;

function App() {
  const [videoOpen, setVideoOpen] = useStateA(false);
  const [regOpen, setRegOpen] = useStateA(false);

  // lock body scroll when a modal is open
  useEffectA(() => {
    const open = videoOpen || regOpen;
    document.body.style.overflow = open ? "hidden" : "";
  }, [videoOpen, regOpen]);

  const openRegister = () => setRegOpen(true);
  const openVideo = () => setVideoOpen(true);

  return (
    <>
      <UrgencyBar />
      <Nav onCTA={openRegister} />
      <Hero onPlay={openVideo} onRegister={openRegister} />
      <ProblemHook />
      <MidCTA onRegister={openRegister} />
      <Testi />
      <FinalCTA onRegister={openRegister} />
      <Footer />
      <WAFloat />
      {videoOpen && <VideoModal onClose={() => setVideoOpen(false)} />}
      {regOpen && <RegisterModal onClose={() => setRegOpen(false)} />}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
