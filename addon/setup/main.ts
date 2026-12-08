import type { AppSetup } from "@slidev/types";

const setup: AppSetup = ({ router }) => {
  // Slidev pushes a history entry per slide, so Back would step through every slide before leaving the deck.
  const push = router.push.bind(router);
  router.push = (to) => (router.currentRoute.value.name === "play" ? router.replace(to) : push(to));

  // The index offers "continue from page N"; it reads this key, which is scoped to the deck's base path.
  const key = `jixia:${import.meta.env.BASE_URL}`;
  router.afterEach((to) => {
    if (to.name === "play") localStorage.setItem(key, String(to.params.no));
  });
};

export default setup;
