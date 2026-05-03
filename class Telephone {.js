class Telephone {
  constructor() {
    this.phoneNumbers = [];
    this.observers = [];
  }

git
  // PHONE NUMBER METHODS

  addPhoneNumber(number) {
    this.phoneNumbers.push(number);
    console.log(`Added: ${number}`);
  }

  removePhoneNumber(number) {
    this.phoneNumbers = this.phoneNumbers.filter(num => num !== number);
    console.log(`Removed: ${number}`);
  }

  dialPhoneNumber(number) {
    if (this.phoneNumbers.includes(number)) {
      console.log(`Dialing ${number}...`);
      this.notifyObservers(number);
    } else {
      console.log(`Number ${number} not found!`);
    }
  }

  // -----------------------------
  // OBSERVER METHODS

  addObserver(observer) {
    this.observers.push(observer);
  }

  removeObserver(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  notifyObservers(number) {
    this.observers.forEach(observer => observer.update(number));
  }
}

// ---------------------------------
// OBSERVER CLASSES

class PrintNumberObserver {
  update(number) {
    console.log(number);
  }
}

class DialMessageObserver {
  update(number) {
    console.log(`Now Dialling ${number}`);
  }
}

// ---------------------------------
// TESTING (VERY IMPORTANT)

const phone = new Telephone();

// Add phone numbers
phone.addPhoneNumber("2347023232");
phone.addPhoneNumber("08012345678");

// Create observers
const observer1 = new PrintNumberObserver();
const observer2 = new DialMessageObserver();

// Add observers
phone.addObserver(observer1);
phone.addObserver(observer2);

// Dial a number
phone.dialPhoneNumber("2347023232");