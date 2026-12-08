import type { AppSetup } from "@slidev/types";

const setup: AppSetup = ({ router }) => {
  // Slidev pushes a history entry per slide, so Back would step through every slide before leaving the deck.
  const push = router.push.bind(router);
  router.push = (to) => (router.currentRoute.value.name === "play" ? router.replace(to) : push(to));
};

export default setup;
