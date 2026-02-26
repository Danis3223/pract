// data.js

const scheduleData = {
    // Список классов (для селекта)
    classes: [
        "5А", "5Б", "6А", "6Б", "7А", "7Б", "8А", "8Б", "9А", "9Б", "9В", "10А", "11А"
    ],
    // Список учителей (для селекта)
    teachers: [
        "Иванова М.И.",
        "Петров В.А.",
        "Сидорова Е.П.",
        "Козлова Н.В.",
        "Смирнов А.Г.",
        "Васильева Т.И.",
        "Николаев Д.С.",
        "Морозова Л.Н."
    ],
    // Массив уроков
    lessons: [
        // 5А класс
        { className: "5А", day: "Пн", number: 1, subject: "Математика", teacher: "Иванова М.И.", room: 12 },
        { className: "5А", day: "Пн", number: 2, subject: "Русский язык", teacher: "Петров В.А.", room: 14 },
        { className: "5А", day: "Пн", number: 3, subject: "Литература", teacher: "Петров В.А.", room: 14 },
        { className: "5А", day: "Пн", number: 4, subject: "Физкультура", teacher: "Смирнов А.Г.", room: "Спортзал" },
        { className: "5А", day: "Вт", number: 1, subject: "Математика", teacher: "Иванова М.И.", room: 12 },
        { className: "5А", day: "Вт", number: 2, subject: "Английский язык", teacher: "Козлова Н.В.", room: 21 },
        { className: "5А", day: "Вт", number: 3, subject: "История", teacher: "Николаев Д.С.", room: 8 },
        { className: "5А", day: "Ср", number: 1, subject: "Математика", teacher: "Иванова М.И.", room: 12 },
        { className: "5А", day: "Ср", number: 2, subject: "Русский язык", teacher: "Петров В.А.", room: 14 },
        { className: "5А", day: "Ср", number: 3, subject: "Биология", teacher: "Васильева Т.И.", room: 32 },
        { className: "5А", day: "Чт", number: 1, subject: "Математика", teacher: "Иванова М.И.", room: 12 },
        { className: "5А", day: "Чт", number: 2, subject: "География", teacher: "Морозова Л.Н.", room: 19 },
        { className: "5А", day: "Чт", number: 3, subject: "Технология", teacher: "Сидорова Е.П.", room: 25 },
        { className: "5А", day: "Пт", number: 1, subject: "Математика", teacher: "Иванова М.И.", room: 12 },
        { className: "5А", day: "Пт", number: 2, subject: "ИЗО", teacher: "Сидорова Е.П.", room: 25 },
        { className: "5А", day: "Пт", number: 3, subject: "Музыка", teacher: "Васильева Т.И.", room: 31 },

        // 7Б класс
        { className: "7Б", day: "Пн", number: 1, subject: "Физика", teacher: "Козлова Н.В.", room: 17 },
        { className: "7Б", day: "Пн", number: 2, subject: "Алгебра", teacher: "Иванова М.И.", room: 12 },
        { className: "7Б", day: "Пн", number: 3, subject: "Русский язык", teacher: "Петров В.А.", room: 14 },
        { className: "7Б", day: "Вт", number: 1, subject: "Алгебра", teacher: "Иванова М.И.", room: 12 },
        { className: "7Б", day: "Вт", number: 2, subject: "Геометрия", teacher: "Иванова М.И.", room: 12 },
        { className: "7Б", day: "Вт", number: 3, subject: "Литература", teacher: "Петров В.А.", room: 14 },
        { className: "7Б", day: "Ср", number: 1, subject: "Физика", teacher: "Козлова Н.В.", room: 17 },
        { className: "7Б", day: "Ср", number: 2, subject: "История", teacher: "Николаев Д.С.", room: 8 },
        { className: "7Б", day: "Ср", number: 3, subject: "Английский язык", teacher: "Морозова Л.Н.", room: 22 },
        { className: "7Б", day: "Чт", number: 1, subject: "География", teacher: "Морозова Л.Н.", room: 19 },
        { className: "7Б", day: "Чт", number: 2, subject: "Биология", teacher: "Васильева Т.И.", room: 32 },
        { className: "7Б", day: "Чт", number: 3, subject: "Химия", teacher: "Смирнов А.Г.", room: 34 },
        { className: "7Б", day: "Пт", number: 1, subject: "Физкультура", teacher: "Смирнов А.Г.", room: "Спортзал" },
        { className: "7Б", day: "Пт", number: 2, subject: "Информатика", teacher: "Сидорова Е.П.", room: 27 },
        { className: "7Б", day: "Пт", number: 3, subject: "Обществознание", teacher: "Николаев Д.С.", room: 8 },

        // 9В класс
        { className: "9В", day: "Пн", number: 1, subject: "Алгебра", teacher: "Иванова М.И.", room: 12 },
        { className: "9В", day: "Пн", number: 2, subject: "Русский язык", teacher: "Петров В.А.", room: 14 },
        { className: "9В", day: "Вт", number: 1, subject: "Физика", teacher: "Козлова Н.В.", room: 17 },
        { className: "9В", day: "Вт", number: 2, subject: "Химия", teacher: "Смирнов А.Г.", room: 34 },
        { className: "9В", day: "Ср", number: 1, subject: "История", teacher: "Николаев Д.С.", room: 8 },
        { className: "9В", day: "Ср", number: 2, subject: "Биология", teacher: "Васильева Т.И.", room: 32 },
        { className: "9В", day: "Чт", number: 1, subject: "Геометрия", teacher: "Иванова М.И.", room: 12 },
        { className: "9В", day: "Чт", number: 2, subject: "Литература", teacher: "Петров В.А.", room: 14 },
        { className: "9В", day: "Пт", number: 1, subject: "Информатика", teacher: "Сидорова Е.П.", room: 27 },
        { className: "9В", day: "Пт", number: 2, subject: "Физкультура", teacher: "Смирнов А.Г.", room: "Спортзал" }
    ]
};