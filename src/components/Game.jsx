import React from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  // int health values
  let [monster, setmonster] = React.useState(100);
  let [player, setplayer] = React.useState(100);

  // usestates to view update values on the fly
  let [monsterHP, setmonsterHP] = React.useState({width: "100%"});
  let [playerHP, setplayerHP] = React.useState({width: "100%"});


  // Battle Log
  let [log, newlog] = React.useState([{}]);
  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  // Create an attack log
  function createLogAttack(damage) {
    newlog([...log, {text: "Player dealt " + damage }]);
  }

  function monsterLogAttack(damage) {
    newlog([...log, {text: "Monster dealt " + damage}]);
  }

  // Create a healing log
  function createLogHeal(healing) {
    newlog([...log, {text: "Player healed " + healing}]);
  }

  function MonsterAttack() {
    let dmg = getRandomValue(10, 50);
    setplayer(player - dmg);
    setplayerHP({width: player + "%"});
    monsterLogAttack(dmg);
  }

  function Attack() {
    let dmg = getRandomValue(10, 25);
    setmonster(monster - dmg);
    setmonsterHP({width: monster + "%"});

    createLogAttack(dmg);
    MonsterAttack();
  }

  function Special() {
    let dmg = getRandomValue(30, 50);
    setmonster(monster - dmg);
    setmonsterHP({width: monster + "%"});

    createLogAttack(dmg);
    MonsterAttack();
  }

  function Heal() {
    let heal = getRandomValue(10, 25)
    setplayer(player + heal);

    // Make sure you don't overheal
    if (player >= 100) {
      setplayer(100);
    }

    setplayerHP({width: player + "%"});
    createLogHeal(heal);
  }

  // "Kill yourself" -LowTierGod
  function LowTierGodMove() {
    setplayer(0);
    setplayerHP({width: player + "%"});
  }

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return <>
      <div>
      <section class="container">
        <h2>Monster Health</h2>
        <div class="healthbar">
          <div style={monsterHP} class="healthbar__value"></div>
        </div>
        </section>
      </div>

    <section class="container">
      <h2>Your Health</h2>
      <div class="healthbar">
        <div style={playerHP} class="healthbar__value"></div>
      </div>
    </section>

    <section class="container">
      <h2>Game Over!</h2>
      <h3>You lost!</h3>
      <h3>You won!</h3>
      <button>Start New Game</button>
    </section>

    <section id="controls">
      <button onClick={Attack}>ATTACK</button>
      <button onClick={Special}>SPECIAL !</button>
      <button onClick={Heal}>HEAL</button>
      <button onClick={LowTierGodMove}>KILL YOURSELF</button>
    </section>

    <section id="log" class="container">
      <h2>Battle Log</h2>
      <ul>
        {log.map((x, idx) => <li key={idx}>{x.text}</li>)}
      </ul>
    </section>
  </>;
}

export default Game;
