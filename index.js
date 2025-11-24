// 1. Реализуйте класс Worker (Работник), который будет иметь
// следующие свойства: name (имя), surname (фамилия), rate
// (ставка за день работы), days (количество отработанных дней).
// Также класс должен иметь метод getSalary(), который будет
// выводить зарплату работника. Зарплата - это произведение
// (умножение) ставки rate на количество отработанных дней
// days. И метод getFullName() - имя и фамилия работника.

// class Worker {
//   constructor(name, surname, rate, day) {
//     this.name = name;
//     this.surname = surname;
//     this.rate = rate;
//     this.day = day;
//   }
//   getFullName() {
//     return `${this.name} ${this.surname}`;
//   }
//   getSalary() {
//     return this.rate * this.day;
//   }
// }

// const worker1 = new Worker("Evgeniy", "Shkolnikov", 10000, 20);

// console.log(worker1.getFullName());
// console.log(worker1.getSalary());

// 2. Напишите новый класс Boss, этот класс наследуется от класса
// Worker и прошлого задания. Появляется новые свойство:
// workers - количество работников. И зарплата считается по
// другому: произведение (умножение) ставки rate на количество
// отработанных дней и на количество работников.

// class Boss extends Worker {
//   constructor(name, surname, rate, day, workers) {
//     super(name, surname, rate, day);
//     this.workers = workers;
//   }
//   getSumSalary() {
//     return this.rate * this.day * this.workers;
//   }
// }

// const worker1 = new Boss("Evgeniy", "Shkolnikov", 10000, 20, 5);

// console.log(worker1.getSumSalary());

// 3. Модифицируйте класс Worker из предыдущей задачи
// следующим образом: для свойства rate и для свойства days
// сделайте и методы-сеттеры и методы-геттеры для их чтения.

// class Worker {
//   constructor(name, surname, rate, days) {
//     this.name = name;
//     this.surname = surname;
//     this._rate = rate;
//     this._days = days;
//   }

//   get rate() {
//     return this._rate;
//   }

//   set rate(value) {
//     if (value >= 0) {
//       this._rate = value;
//     } else {
//       console.error("А где зарплата?");
//     }
//   }

//   get days() {
//     return this._days;
//   }

//   set days(value) {
//     if (value >= 0) {
//       this._days = value;
//     } else {
//       console.error("Не был на работе?");
//     }
//   }
// }

// 4. Реализуйте класс MyString, который будет иметь следующие
// методы: метод reverse(), который параметром принимает
// строку, а возвращает ее в перевернутом виде, метод ucFirst(),
// который параметром принимает строку, а возвращает эту же
// строку, сделав ее первую букву заглавной и метод ucWords,
// который принимает строку и делает заглавной первую букву
// каждого слова этой строки.

// class MyString {
//   reverse(str) {
//     return str.split("").reverse().join("");
//   }

//   ucFirst(str) {
//     if (str.length === 0) return str;
//     return str.charAt(0).toUpperCase() + str.slice(1);
//   }

//   ucWords(str) {
//     return str
//       .split(" ")
//       .map((word) => {
//         if (word.length === 0) return word;
//         return word.charAt(0).toUpperCase() + word.slice(1);
//       })
//       .join(" ");
//   }
// }

// const myString = new MyString();

// console.log(myString.reverse("evgeniy"));
// console.log(myString.ucFirst("evgeniy"));
// console.log(myString.ucWords("evgeniy shkolnikov master"));

// 5. Реализуйте класс Validator, который будет проверять строки. К
// примеру, у него будет метод isEmail параметром принимает
// строку и проверяет, является ли она корректным е мейлом или
// нет. Если является - возвращает true, если не является - то
// false. Кроме того, класс будет иметь следующие методы: метод
// isDomain для проверки домена, метод isDate для проверки
// даты и метод isPhone для проверки телефона.

// 6. Реализуйте класс Student (Студент), который будет
// наследовать от класса User, подобно тому, как это сделано в
// теоретической части урока. Этот класс должен иметь
// следующие свойства: name (имя, наследуется от User),
// surname (фамилия, наследуется от User), year (год
// поступления в вуз). Класс должен иметь метод getFullName()
// (наследуется от User), с помощью которого можно вывести
// одновременно имя и фамилию студента. Также класс должен
// иметь метод getCourse(), который будет выводить текущий
// курс студента (от 1 до 5). Курс вычисляется так: нужно от
// текущего года отнять год поступления в вуз. Текущий год
// получите самостоятельно с помощью new Date.

class User {
  constructor(name, surname) {
    this.name = name;
    this.surname = surname;
  }
  //полное Имя
  getFullName() {
    return `${this.name} ${this.surname}`;
  }
}

class Student extends User {
  constructor(name, surname, year) {
    super(name, surname);
    this.year = year;
  }
  //курс студента
  getCourse() {
    const currentYear = new Date().getFullYear();
    const course = currentYear - this.year + 1;

    // Ограничиваем курс от 1 до 5
    if (course < 1) return 1;
    if (course > 5) return 5;
    return course;
  }
}

const student = new Student("Evgeniy", "Shkolnikov", 2024);

console.log(student.getFullName());
console.log(student.getCourse());
console.log(student.year);
