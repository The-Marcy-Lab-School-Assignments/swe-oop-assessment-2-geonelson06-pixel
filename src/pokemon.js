class Pokemon {
  static allPokemon = [];

  #health = 100;

  #level = 1;

  constructor(name, type) {
    this.name = name;
    this.type = type;

    Pokemon.allPokemon.push(this);
  }

  // GETTERS
  getHealth() {
    return this.#health;
  }

  getLevel() {
    return this.#level;
  }

  // LEVEL UP
  levelUp() {
    this.#level++;
    this.#health += 10;
    console.log(`${this.name} leveled up to level ${this.#level}!`);
  }

  // CHECK FAINT STATUS
  isFainted() {
    return this.#health <= 0;
  }

  // ATTACK OTHER POKEMON
  attack(target) {
    const damage = this.#level * 10;
    target.#health -= damage;
    console.log(`${this.name} attacked ${target.name}!`);
  }

  // STATIC METHODS
  static getTotalPokemon() {
    return Pokemon.allPokemon.length;
  }

  static findByName(name) {
    return Pokemon.allPokemon.find((p) => p.name === name);
  }
}

// TEST YOUR CODE HERE

// DO NOT REMOVE
module.exports = { Pokemon };
