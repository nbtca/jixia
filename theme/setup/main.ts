import type { AppSetup } from "@slidev/types";

const setup: AppSetup = ({ router }) => {
  // The build writes a per-deck font subset; the path depends on the deck's base, so CSS cannot name it.
  const face = new FontFace("Jixia Serif", `url(${import.meta.env.BASE_URL}fonts/serif.woff2)`, { weight: "400 900" });
  void face.load().then((f) => document.fonts.add(f));

  // Slidev pushes a history entry per slide, so Back would step through every slide before leaving the deck.
  const push = router.push.bind(router);
  router.push = (to) => (router.currentRoute.value.name === "play" ? router.replace(to) : push(to));
};

export default setup;
