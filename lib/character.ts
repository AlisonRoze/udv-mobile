export type Gender = "f" | "m";

export type RaceId = "human" | "elf" | "dwarf" | "orc" | "dragon";

export type ClassId = "warrior" | "mage" | "rogue" | "priest" | "ranger";

export type Character = {
  id: string;
  name: string;
  gender: Gender;
  raceId: RaceId;
  race: string;
  classId: ClassId;
  className: string;
  age: number;
  stats: {
    strength: number;
    agility: number;
    intellect: number;
    luck: number;
  };
  weapon: string;
  relic: string;
  story: string;
};

const NAMES: Record<RaceId, { name: string; gender: Gender }[]> = {
  human: [
    { name: "Арина", gender: "f" },
    { name: "Марк", gender: "m" },
    { name: "Елена", gender: "f" },
    { name: "Глеб", gender: "m" },
    { name: "Софья", gender: "f" },
    { name: "Кирилл", gender: "m" },
    { name: "Вера", gender: "f" },
    { name: "Даниил", gender: "m" },
  ],
  elf: [
    { name: "Лириэль", gender: "f" },
    { name: "Таэлин", gender: "m" },
    { name: "Сильвана", gender: "f" },
    { name: "Эларион", gender: "m" },
    { name: "Мираэль", gender: "f" },
    { name: "Каэлен", gender: "m" },
  ],
  dwarf: [
    { name: "Бринна", gender: "f" },
    { name: "Торгрим", gender: "m" },
    { name: "Хильда", gender: "f" },
    { name: "Двалин", gender: "m" },
    { name: "Гунда", gender: "f" },
    { name: "Бофур", gender: "m" },
  ],
  orc: [
    { name: "Шагра", gender: "f" },
    { name: "Грош", gender: "m" },
    { name: "Рукка", gender: "f" },
    { name: "Урзак", gender: "m" },
    { name: "Мог", gender: "m" },
    { name: "Дарг", gender: "m" },
  ],
  dragon: [
    { name: "Зефира", gender: "f" },
    { name: "Ваэрис", gender: "m" },
    { name: "Мирра", gender: "f" },
    { name: "Сарракс", gender: "m" },
    { name: "Игнис", gender: "m" },
    { name: "Дракен", gender: "m" },
  ],
};

const RACES: { id: RaceId; label: string; minAge: number; maxAge: number; origin: string }[] = [
  { id: "human", label: "Человек", minAge: 18, maxAge: 55, origin: "у городских ворот, где чужие истории слышнее своих" },
  { id: "elf", label: "Эльф", minAge: 90, maxAge: 340, origin: "в серебряном лесу, где годы почти не оставляют следа" },
  { id: "dwarf", label: "Дварф", minAge: 45, maxAge: 180, origin: "в горных чертогах, среди молотов и долгой памяти клана" },
  { id: "orc", label: "Орк", minAge: 16, maxAge: 42, origin: "в степном стойбище, где имя зарабатывают, а не получают" },
  { id: "dragon", label: "Драконид", minAge: 30, maxAge: 140, origin: "у тёплого камня гнезда, откуда видно сразу несколько дорог" },
];

const CLASSES: {
  id: ClassId;
  label: string;
  genitive: string;
  weapons: { name: string; verb: "достался" | "досталась" | "досталось" | "достались" }[];
  bias: Partial<Character["stats"]>;
  closing: string;
}[] = [
  {
    id: "warrior",
    label: "Воин",
    genitive: "воина",
    weapons: [
      { name: "Двуручный меч", verb: "достался" },
      { name: "Боевой топор", verb: "достался" },
      { name: "Копьё стража", verb: "досталось" },
    ],
    bias: { strength: 5, agility: 1 },
    closing: "В бою держится ближе, чем советуют, и уходит позже, чем просят.",
  },
  {
    id: "mage",
    label: "Маг",
    genitive: "мага",
    weapons: [
      { name: "Посох искр", verb: "достался" },
      { name: "Жезл рун", verb: "достался" },
      { name: "Кристальный скипетр", verb: "достался" },
    ],
    bias: { intellect: 6, luck: 1 },
    closing: "Заклинания бережёт для момента, когда обычных слов уже мало.",
  },
  {
    id: "rogue",
    label: "Вор",
    genitive: "вора",
    weapons: [
      { name: "Парные кинжалы", verb: "достались" },
      { name: "Короткий клинок", verb: "достался" },
      { name: "Теневой стилет", verb: "достался" },
    ],
    bias: { agility: 6, luck: 2 },
    closing: "Предпочитает дверь, которую никто не считал дверью.",
  },
  {
    id: "priest",
    label: "Жрец",
    genitive: "жреца",
    weapons: [
      { name: "Булава рассвета", verb: "досталась" },
      { name: "Серп храма", verb: "достался" },
      { name: "Посох обетов", verb: "достался" },
    ],
    bias: { intellect: 3, luck: 4, strength: 1 },
    closing: "Лечит первым делом, а спор оставляет на потом.",
  },
  {
    id: "ranger",
    label: "Следопыт",
    genitive: "следопыта",
    weapons: [
      { name: "Длинный лук", verb: "достался" },
      { name: "Охотничий клинок", verb: "достался" },
      { name: "Копьё троп", verb: "досталось" },
    ],
    bias: { agility: 4, luck: 3 },
    closing: "Читает дорогу по пыли, дыму и тому, чего на ней уже нет.",
  },
];

const RELICS = [
  "Амулет странника",
  "Кольцо клятвы",
  "Фляга вечного огня",
  "Карта забытых троп",
  "Перо феникса",
  "Монета удачи",
  "Осколок звезды",
  "Дневник наставника",
];

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function between(min: number, max: number) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function stat(bias = 0) {
  return Math.min(20, Math.max(4, Math.round(7 + Math.random() * 9 + bias)));
}

function agree(gender: Gender, male: string, female: string) {
  return gender === "f" ? female : male;
}

export function yearsLabel(age: number) {
  const mod10 = age % 10;
  const mod100 = age % 100;
  if (mod10 === 1 && mod100 !== 11) return `${age} год`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${age} года`;
  return `${age} лет`;
}

export function createCharacter(): Character {
  const race = pick(RACES);
  const heroClass = pick(CLASSES);
  const person = pick(NAMES[race.id]);
  const stats = {
    strength: stat(heroClass.bias.strength),
    agility: stat(heroClass.bias.agility),
    intellect: stat(heroClass.bias.intellect),
    luck: stat(heroClass.bias.luck),
  };
  const weapon = pick(heroClass.weapons);
  const relic = pick(RELICS);
  const subject = agree(person.gender, "Он", "Она");
  const grew = agree(person.gender, "вырос", "выросла");
  const chose = agree(person.gender, "выбрал", "выбрала");
  const age = between(race.minAge, race.maxAge);

  return {
    id: crypto.randomUUID(),
    name: person.name,
    gender: person.gender,
    raceId: race.id,
    race: race.label,
    classId: heroClass.id,
    className: heroClass.label,
    age,
    stats,
    weapon: weapon.name,
    relic,
    story: `${person.name} — ${race.label.toLowerCase()}. ${subject} ${grew} ${race.origin} и в ${yearsLabel(age)} ${chose} путь ${heroClass.genitive}. ${weapon.name} ${weapon.verb} раньше славы, а ${relic.toLowerCase()} — раньше уверенности. ${heroClass.closing}`,
  };
}
