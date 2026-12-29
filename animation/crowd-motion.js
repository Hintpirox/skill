// Original crowd motion: every background person gets small natural motion.
export function crowdAgent(seed){
  return { seed, phase: (seed*0.37)%6.28, speed: 0.7+((seed*13)%10)/20 };
}
export function crowdOffset(agent, time){
  // walk bob + sway, never frozen
  return {
    bobY: Math.abs(Math.sin(time*agent.speed*3+agent.phase))*0.04,
    swayX: Math.sin(time*agent.speed+agent.phase)*0.05,
    headTurn: Math.sin(time*0.5+agent.phase)*0.2,
  };
}
// Cafe = waiter + customers eating/talking. Market/street = walking/shopping/carrying bags.
