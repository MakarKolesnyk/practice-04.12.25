class Ticket {
  #price;
  constructor(price) {
    this.price = price;
  }
  set price(value) {
    if (typeof value !== "number") {
      throw new TypeError("price must be number");
    }
    if (value <= 0 || value > 100000) {
      throw new RangeError("price must be posetive and less 100000");
    }
    this.#price = value;
  }
  get price() {
    return this.#price;
  }
}
class StudentTicket extends Ticket {
  constructor(price, discount = 10) {
    super(price);
    this.discount = discount;
  }
  get discountPrice() {
    return super.price - super.price * this.discount / 100;
  }
}
try {
  const ticket = new Ticket(100);
  ticket.price = 200;
  console.log(ticket.price);
  const ticket2 = new StudentTicket(300)
  console.log(ticket2.discountPrice);
} catch (error) {
  console.error(error);
}

// Gamer
// -nickname
// -level

class Gamer {
  #level;
  #nickname;
  constructor(nickname) {
    this.nickname = nickname;
    this.#level = 0;
  }
  set nickname(value) {
    if (typeof value !== "string") {
      throw new TypeError("nickname must be string");
    }
    if (value.trim().length <= 3 || value.trim().length > 15) {
      throw new RangeError("nickname must be from 4 to 15");
    }
    this.#nickname = value;
  }
  get nickname() {
    return this.#nickname + ", level = " + this.#level;
  }
  levelUp() {
    this.#level++;
  }
}

try {
  const user = new Gamer("Danil");
  //   console.log(user.nickname);
  user.levelUp();
  user.levelUp();
  user.levelUp();
  user.levelUp();
  user.levelUp();
  user.levelUp();
  //   console.log(user.nickname);
} catch (error) {
  console.error(error);
}

class Card {
  #balance;
  constructor(balance) {
    this.balance = balance;
  }
  set balance(value) {
    if (typeof value !== "number") {
      throw new TypeError("balance must be a number");
    }
    if (value < 0) {
      throw new RangeError("balance must be posetive");
    }
    this.#balance = value;
  }
  get balance() {
    return this.#balance;
  }
  buy(summa) {
    if (this.balance >= summa) {
      this.balance = this.#balance - summa;
    } else {
      console.log("not enough");
    }
  }
}
try {
  const card = new Card(1000);
  //   console.log(card.balance);
  card.buy(100);
  //   console.log(card.balance);
  // card.buy(1000);
  //   console.log(card.balance);
} catch (error) {
  console.error(error);
}
