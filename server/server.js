import { fileURLToPath } from "url";
import express from "express";
import path from "path";
import cors from "cors";
import { promises as fs } from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "db.json");

const app = express();
const PORT = 3000;

app.use(express.json());

let films = [];
let favoritesFilms = [];
let server;

// Чтение файла
async function loadData() {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    const db = JSON.parse(data);

    films = db.films || [];
    favoritesFilms = db.favoritesFilms || [];
  } catch (err) {
    films = [
      {
        id: crypto.randomUUID(),
        name: "Подарок",
        year: 2015,
        genres: ["Триллер", "Драма", "Детектив"],
        rating: 6.5,
        description:
          "В жизнь Саймона врывается человек из далекого прошлого – его бывший одноклассник Гордо. Человек дружелюбный, немного неуклюжий, но с большими странностями. До встречи с одноклассником Саймон и его молодая супруга Робин считали свою жизнь идеальной, однако Гордо вносит в жизнь молодоженов свои коррективы.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1599028/6f3e6aa4-6916-4ff8-aae3-34349da66d65/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "Аватар",
        year: 2009,
        genres: ["Фантастика", "Драма", "Боевик", "Приключения"],
        rating: 8,
        description:
          "Бывший морпех Джейк Салли прикован к инвалидному креслу. Несмотря на немощное тело, Джейк в душе по-прежнему остается воином. Он получает задание совершить путешествие в несколько световых лет к базе землян на планете Пандора, где корпорации добывают редкий минерал, имеющий огромное значение для выхода Земли из энергетического кризиса.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1600647/106d6805-df6f-4a45-ad2a-4d1152ff2fe3/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "1+1",
        year: 2011,
        genres: ["Комедия", "Драма"],
        rating: 8.9,
        description:
          "Пострадав в результате несчастного случая, богатый аристократ Филипп нанимает в помощники человека, который менее всего подходит для этой работы, – молодого жителя предместья Дрисса, только что освободившегося из тюрьмы. Несмотря на то, что Филипп прикован к инвалидному креслу, Дриссу удается привнести в размеренную жизнь аристократа дух приключений.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1898899/4c78b2e3-ffed-4985-bbc2-642952c92f5e/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "Люди в чёрном",
        year: 1997,
        genres: ["Фантастика", "Боевик", "Комедия", "Приключения"],
        rating: 8,
        description:
          "Они - самый большой секрет Земли. Они работают на неофициальное правительственное агентство, регулирующее деятельность инопланетян на Земле.Они - это лучшая, последняя и единственная линия защиты Земли от отбросов вселенной. Их работа секретна, их оружие совершенно, им нет равных, они не оставляют следов. Они - это Люди в черном.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/0ae91596-664e-4b18-bbc3-6ef0e8e24563/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "Ла-Ла Ленд",
        year: 2016,
        genres: ["Мюзикл", "Мелодрама", "Драма", "Комедия", "Музыка"],
        rating: 8,
        description:
          "Это история любви старлетки, которая между прослушиваниями подает кофе состоявшимся кинозвездам, и фанатичного джазового музыканта, вынужденного подрабатывать в заштатных барах. Но пришедший к влюбленным успех начинает подтачивать их отношения.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/50ac315c-4028-4e22-9bc3-8be73ad77d52/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "Интерстеллар",
        year: 2014,
        genres: ["Фантастика", "Драма", "Приключения"],
        rating: 8.7,
        description:
          "Когда засуха, пыльные бури и вымирание растений приводят человечество к продовольственному кризису, коллектив исследователей и учёных отправляется сквозь червоточину (которая предположительно соединяет области пространства-времени через большое расстояние) в путешествие, чтобы превзойти прежние ограничения для космических путешествий человека и найти планету с подходящими для человечества условиями.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1599028/4170de47-303c-41ac-a00f-15306da764c7/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "Побег из Шоушенка",
        year: 1994,
        genres: ["Драма"],
        rating: 9.1,
        description:
          "Бухгалтер Энди Дюфрейн обвинён в убийстве собственной жены и её любовника. Оказавшись в тюрьме под названием Шоушенк, он сталкивается с жестокостью и беззаконием, царящими по обе стороны решётки. Каждый, кто попадает в эти стены, становится их рабом до конца жизни. Но Энди, обладающий живым умом и доброй душой, находит подход как к заключённым, так и к охранникам, добиваясь их особого к себе расположения.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/e26044e5-2d5a-4b38-a133-a776ad93366f/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "Джентльмены",
        year: 2019,
        genres: ["Криминал", "Комедия", "Боевик"],
        rating: 8.7,
        description:
          "Один ушлый американец ещё со студенческих лет приторговывал наркотиками, а теперь придумал схему нелегального обогащения с использованием поместий обедневшей английской аристократии и очень неплохо на этом разбогател. Другой пронырливый журналист приходит к Рэю, правой руке американца, и предлагает тому купить киносценарий, в котором подробно описаны преступления его босса при участии других представителей лондонского криминального мира — партнёра-еврея, китайской диаспоры, чернокожих спортсменов и даже русского олигарха.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/c4783768-9a0e-406f-bf1e-457f73fd9a85/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "Остров проклятых",
        year: 2009,
        genres: ["Триллер", "Детектив", "Драма"],
        rating: 8.6,
        description:
          "Два американских судебных пристава отправляются на один из островов в штате Массачусетс, чтобы расследовать исчезновение пациентки клиники для умалишенных преступников. При проведении расследования им придется столкнуться с паутиной лжи, обрушившимся ураганом и смертельным бунтом обитателей клиники.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/f7e36b9d-1abb-403d-b6eb-f4607cee9d18/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "Зеленая миля",
        year: 1999,
        genres: ["Триллер", "Детектив", "Драма"],
        rating: 9.1,
        description:
          "Пол Эджкомб — начальник блока смертников в тюрьме «Холодная гора», каждый из узников которого однажды проходит «зеленую милю» по пути к месту казни. Пол повидал много заключённых и надзирателей за время работы. Однако гигант Джон Коффи, обвинённый в страшном преступлении, стал одним из самых необычных обитателей блока.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1898899/443e111e-f714-4954-83d0-3e0acca2a561/orig",
      },
      {
        id: crypto.randomUUID(),
        name: "Властелин колец: Возвращение короля",
        year: 2003,
        genres: ["Фэнтези", "Приключения", "Драма", "Боевик"],
        rating: 8.7,
        description:
          "Повелитель сил тьмы Саурон направляет свою бесчисленную армию под стены Минас-Тирита, крепости Последней Надежды. Он предвкушает близкую победу, но именно это мешает ему заметить две крохотные фигурки — хоббитов, приближающихся к Роковой Горе, где им предстоит уничтожить Кольцо Всевластья.",
        image:
          "https://avatars.mds.yandex.net/get-kinopoisk-image/1600647/28333b53-34eb-440b-98c4-573e29bfca5d/orig",
      },
    ];
    favoritesFilms = [];

    saveData();
  }
}

// Запись в файл
async function saveData() {
  await fs.writeFile(
    DB_PATH,
    JSON.stringify({ films, favoritesFilms }, null, 2),
    "utf-8",
  );
}

/*
 * Разрешённые источники (origins) для CORS
 */
const ALLOWED_ORIGINS = ["http://localhost:5173"];
/**
 * Настройка CORS с динамической проверкой origin
 * Разрешает credentials и нужные заголовки
 */
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        callback(null, true);
      } else {
        console.warn("❌ CORS blocked:", origin);
        callback(new Error("CORS not allowed"));
      }
    },
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
/**
 * Обработчик ошибок CORS
 * Возвращает 403 при блокировке
 */
app.use((err, req, res, next) => {
  if (err.message === "CORS not allowed") {
    return res.status(403).json({ error: "CORS blocked" });
  }
  next();
});

app.use(express.json());

app.get("/api/films", (req, res) => {
  res.json(films);
});

app.get("/api/film/:id", (req, res) => {
  const film = films.find((film) => film.id === req.params.id);
  res.json(film);
});

app.get("/api/favorites", (req, res) => {
  const favoriteMovies = films.filter((film) =>
    favoritesFilms.includes(film.id),
  );

  res.json(favoriteMovies);
});

app.post("/api/favorite/:id", async (req, res) => {
  const { id } = req.params;

  if (films.some((film) => film.id === id) && !favoritesFilms.includes(id))
    favoritesFilms.push(id);

  saveData();

  res.json({ success: true });
});

// Удалить из избранного
app.delete("/api/favorite/:id", (req, res) => {
  const { id } = req.params;
  favoritesFilms = favoritesFilms.filter((fid) => fid !== id);

  saveData();

  res.json({ success: true });
});

loadData().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Сервер запущен на http://localhost:${PORT}`);
    console.log(`📁 База: ${DB_PATH}`);
    console.log(`🔒 CORS: разрешены ${ALLOWED_ORIGINS.join(", ")}`);
  });
});
