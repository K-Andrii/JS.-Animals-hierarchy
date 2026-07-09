"use strict";

//======================
//Базовий
//======================
class Animals{
    constructor(age, name, weight, limbAmount){
        this.age = age;
        this.name = name;
        this.weight = weight;
        this.limbAmount = limbAmount;
    }

    move() {console.log('animal moves')}
    say() {console.log('animal makes a sound')}
    eat() {console.log('animal eats')}
}

//======================
//класи тварин
//======================
class Mammals extends Animals{}

class Birds extends Animals{
    constructor(age, name, weight ) {
        super(age, name, weight, 4);
        if(this.weight > Birds.maxWeight) this.weight = Birds.maxWeight;
        if(this.age > Birds.maxAge) this.age = Birds.maxAge;
    }

    static isBird(obj){
        return obj instanceof Birds;
    }

    static maxAge = 20;
    static maxWeight = 10;

    move() {console.log('bird fly')}
    say() {console.log('woo hoo')}
    eat() {console.log('bird eats seeds')}
}

class Fish extends Animals{
    constructor(age, name, weight) {
        super(age, name, weight, 0);
        if(this.weight > Fish.maxWeight) this.weight = Fish.maxWeight;
        if(this.age > Fish.maxAge) this.age = Fish.maxAge;
    }

    static maxAge = 15;
    static maxWeight = 15;

    static isFish(obj){
        return obj instanceof Fish;
    }

    move() {console.log('fish swims')}
    say() {console.log('p p p p p (no sound)')}
    eat() {console.log('fish eats algae')}
}

//======================
//види ссавців
//======================
class Predators extends Mammals{}

class Whales extends Mammals{}

class Primates extends Mammals{}

//======================
//конкретні сутності
//======================
class Dog extends Predators{
    constructor(age, name, weight) {
        super(age, name, weight, 4);
        if(this.weight > Dog.maxWeight) this.weight = Dog.maxWeight;
        if(this.age > Dog.maxAge) this.age = Dog.maxAge;
    }

    static maxAge = 40;
    static maxWeight = 100;

    static isDog(obj){
        return obj instanceof Dog;
    }

    move() {console.log('gog walk')}
    say() {console.log('gaf gaf')}
    eat() {console.log('dog eats everything')}
}

class Dolphin extends Whales{
    constructor(age, name, weight) {
        super(age, name, weight, 0);
        if(this.weight > Dolphin.maxWeight) this.weight = Dolphin.maxWeight;
        if(this.age > Dolphin.maxAge) this.age = Dolphin.maxAge;
    }

    static maxAge = 70;
    static maxWeight = 300;

    static isDolphin(obj){
        return obj instanceof Dolphin;
    }

    move() {console.log('Dolphin swims')}
    say() {console.log('kekekeke')}
    eat() {console.log('Dolphin eats small fish maybe')}
}

class Human extends Primates{
    constructor(age, name, weight) {
        super(age, name, weight, 4);
        if(this.weight > Human.maxWeight) this.weight = Human.maxWeight;
        if(this.age > Human.maxAge) this.age = Human.maxAge;
    }

    static maxAge = 100;
    static maxWeight = 200;

    static isHuman(obj){
        return obj instanceof Human;
    }

    move() {console.log('human go')}
    say() {console.log('I learn php, this never die')}
    eat() {console.log('human eats')}
}


//========================
//ЗОНА Тестування
//========================
const animal1 = new Animals(10, 'animal1', 10, 8);
const animal2 = new Animals(15, 'animal2', 70, 12);
console.log(animal1)
animal1.move();
animal1.say();
animal1.eat();

//========================
// Тестування Плахів
//========================
console.log('============= Birds =================')
const bird1 = new Birds(10, 'bird1', 30);
const bird2 = new Birds(10000, 'bird2', 10000);
console.log(bird2)
bird1.move();
bird1.eat();
bird1.say();
console.log(Birds.isBird(bird1))
console.log(Birds.isBird(animal1))
console.log(Birds.maxAge)
console.log(Birds.maxWeight)

//========================
// Тестування Риб
//========================
console.log('============= Fish =================')
const fish1 = new Fish(2, 'Карась', 1);
const fish2 = new Fish(50, 'Сом-мутант', 100); // Ліміти обріжуть його до 15 віку і 15 ваги

console.log(fish2);
fish1.move();
fish1.say();
console.log(`Чи є Карась рибою? ${Fish.isFish(fish1)}`);

//========================
// Тестування Собак
//========================
console.log('============= Dogs =================')
const dog1 = new Dog(5, 'Псевдособака', 40);
const dog2 = new Dog(10, 'Сліпий пес', 25);

console.log(dog1);
dog1.move();
dog1.eat();
console.log(`Чи є Псевдособака дельфіном? ${Dolphin.isDolphin(dog1)}`); // false

//========================
// Тестування Дельфінів
//========================
console.log('============= Dolphins =================')
const flipper = new Dolphin(15, 'Фліппер', 150);
const echo = new Dolphin(5, 'Ехо', 80);

flipper.move();
flipper.eat();
console.log(`Макс вага дельфіна: ${Dolphin.maxWeight}`);

//========================
// Тестування Людей
//========================
console.log('============= Humans =================')
const human1 = new Human(20, 'Андрій', 75);
const human2 = new Human(150, 'Сидорович', 250); // Ліміти обріжуть вік до 100, вагу до 200

console.log(human1);
console.log(human2);
human1.say(); // I learn php, this never die
human1.move();


