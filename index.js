// ------------------ Задача №1 Каталог товаров

const products = [
  { name: "Футболка", price: 1500, category: "Одежда" },
  { name: "Платье", price: 3500, category: "Одежда" },
  { name: "Кольцо", price: 3800, category: "Аксессуары" },
  { name: "Шорты", price: 1300, category: "Одежда" },
  { name: "Подвеска", price: 6500, category: "Аксессуары" },
  { name: "Юбка", price: 2400, category: "Одежда" },
  { name: "Ботинки", price: 5200, category: "Обувь" },
  { name: "Кофта", price: 3000, category: "Одежда" },
  { name: "Туфли", price: 3800, category: "Обувь" },
  { name: "Браслет", price: 5000, category: "Аксессуары" },
  { name: "Сапоги", price: 9000, category: "Обувь" },
];

function getTotalPriceByCategory(category) {
  return products
    .filter((product) => {
      return product.category.toLowerCase() === category.toLowerCase(); // создание нового массива по категории
    })
    .reduce((prevValue, product) => {
      return prevValue + product.price; // вычисление общей суммы товаров определенной категории
    }, 0);
}

console.log(getTotalPriceByCategory("Одежда"));
console.log(getTotalPriceByCategory("Обувь"));
console.log(getTotalPriceByCategory("Аксессуары"));

// ------------------ Задача №2 Список пользователей

const users = [
  { id: 1, name: "Alex", email: "alex@mail.com" },
  { id: 2, name: "Kate", email: "kate@mail.com" },
  { id: 3, name: "Nikita", email: "nikita@mail.com" },
];

function findUserById(users, id) {
  const findUser = users.find((user) => {
    return user.id === id;
  });

  return findUser === undefined ? null : findUser;
}

console.log(findUserById(users, 1));
console.log(findUserById(users, 4));

// ------------------ Задача №3 Библиотека книг

const books = [
  {
    title: "Гарри Поттер",
    author: "Джоан Роулинг",
    genres: ["фантастика", "триллер"],
    isRead: true,
  },
  {
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    genres: ["роман", "фантастика", "мистика"],
    isRead: false,
  },
  {
    title: "Преступление и наказание",
    author: "Фёдор Достоевский",
    genres: ["роман", "психологический", "триллер"],
    isRead: true,
  },
  {
    title: "Цветы для Элджернона",
    author: "Дэниел Киз",
    genres: ["роман", "фантастика", "трагедия"],
    isRead: false,
  },
];

function getBooksByGenre(genre) {
  return books
    .filter((book) => {
      return book.genres.find((bookGenre) => {
        return bookGenre.toLowerCase().includes(genre.toLowerCase()); // ищем в массиве жанров нужный жанр
      });
    })
    .map((book) => {
      return book.title; //создание массива из названий книг определенного жанра
    });
}

console.log(getBooksByGenre("фантастика"));
console.log(books);

function markAsRead(title) {
  const bookNotIsRead = books.find((book) => {
    return book.title.toLowerCase() === title.toLowerCase(); //ищем книгу по названию
  });

  return bookNotIsRead ? (bookNotIsRead.isRead = true) : "Книга не найдена"; // если книга есть в списке, устанавливаем новое значение isRead = true
}

console.log(markAsRead("Цветы для Элджернона"));
console.log(books);

// ------------------ Задача №4 Поиск категорий

const categories = {
  name: "Electronics",
  subcategories: [
    {
      name: "Phones",
      subcategories: [
        { name: "Smartphones", subcategories: [] },
        { name: "Feature Phones", subcategories: [] },
      ],
    },
    {
      name: "Computers",
      subcategories: [
        { name: "Laptops", subcategories: [] },
        { name: "Desktops", subcategories: [] },
      ],
    },
  ],
};

function findCategory(name, tree) {
  if (tree.name === name) {
    return tree;
  }
  for (let subcategory of tree.subcategories) {
    let res = findCategory(name, subcategory);
    if (res) {
      return res;
    }
  }
  return null;
}

console.log(findCategory("Phones", categories));

// ------------------ Задача №5 Копирование объектов

const original = {
  name: "Alice",
  settings: {
    theme: "dark",
    languages: ["en", "ru"],
  },
};

function deepClone(obj) {
  const copyOriginal = Object.assign({}, obj);
  copyOriginal.settings = Object.assign({}, obj.settings);
  copyOriginal.settings.languages = Object.assign([], obj.settings.languages);

  return copyOriginal;
}

const copy = deepClone(original);

copy.settings.theme = "light";
copy.settings.languages.push("fr");

console.log(original.settings.theme); // "dark"
console.log(copy.settings.theme); // light
console.log(original.settings.languages); // ["en", "ru"]
console.log(copy.settings.languages); // ['en', 'ru', 'fr']

// ------------------ Задача №6 Преобразовать массив в объект

const array = [
  { name: "width", value: 123 },
  { name: "height", value: 222 },
];
// {width: 123, height: 222} - должно получиться из массива выше

const result = {};

for (let i = 0; i < array.length; i++) {
  result[array[i].name] = array[i].value;
}

console.log(result);

// ------------------ Задача №7 Подсчёт количества товаров по категориям

const products1 = [
  { name: "Phone", category: "Electronics" },
  { name: "TV", category: "Electronics" },
  { name: "Jeans", category: "Clothing" },
  { name: "T-shirt", category: "Clothing" },
  { name: "Blender", category: "Home" },
];

function countByCategory(products) {
  return products.reduce((res, product) => {
    if (product.category in res) {
      res[product.category]++;
    } else {
      res[product.category] = 1;
    }

    return res;
  }, {});
}

console.log(countByCategory(products1));

// ------------------ Задача №8 Сумма всех значений объекта

const salaries = {
  Alice: 500,
  Bob: 700,
  Charlie: 300,
};

function getTotalSalary(obj) {
  let sum = 0;
  for (let key in obj) {
    sum += obj[key];
  }

  return sum;
}

console.log(getTotalSalary(salaries))

// ------------------ Задача №9 Counter

var createCounter = function (n) {
  return function () {
    return n++;
  };
};

const counter = createCounter(10);
console.log(counter()); // 10
console.log(counter()); // 11
console.log(counter()); // 12

// ------------------ Задача №10 flat

const arr = [1, [2], [3, [4]]];

function flat(arr, depth = 1) {
  return arr.flat(depth)
}

console.log(flat(arr))
// [1, 2, 3, [4]]
console.log(flat(arr, 1))
// [1, 2, 3, [4]]
console.log(flat(arr, 2))
// [1, 2, 3, 4]
