// =====================================================
//                      ТИПЫ
// =====================================================

// Задание №4 — тип для статуса загрузки
export type UploadStatus = 'loading' | 'success' | 'error';

// Задание №5 — тип для формата текста
export type TextFormat = 'uppercase' | 'lowercase' | 'capitalize';


// =====================================================
//                    ИНТЕРФЕЙСЫ
// =====================================================

// Задание №6 — интерфейс пользователя (phone — опциональное поле)
export interface IUser {
  id: number;
  name: string;
  email: string;
  age: number;
  phone?: string;
}

// Задание №7 — интерфейс, расширяющий IUser
export interface IStudent extends IUser {
  university: string;
  course: number;
  isActive: boolean;
}


// =====================================================
//                    ПЕРЕМЕННЫЕ
// =====================================================

// Задание №4
export let uploadStatus: UploadStatus = 'loading';

// Задание №5
export let textFormat: TextFormat = 'capitalize';

// Пример объекта по интерфейсу из задания №7
export const student: IStudent = {
  id: 100,
  name: 'Анна',
  email: 'anna@mail.com',
  age: 20,
  university: 'МГУ',
  course: 2,
  isActive: true,
};

// Задание №10 — массив объектов по интерфейсу IUser
export const users: IUser[] = [
  { id: 1, name: 'Иван', email: 'ivan@mail.com', age: 17 },
  { id: 2, name: 'Мария', email: 'maria@mail.com', age: 25, phone: '+79990000000' },
  { id: 3, name: 'Пётр', email: 'petr@mail.com', age: 15 },
  { id: 4, name: 'Ольга', email: 'olga@mail.com', age: 32, phone: '+79991111111' },
];


// =====================================================
//                     ФУНКЦИИ
// =====================================================

// Задание №3 — сумма двух чисел
export function sum(a: number, b: number): number {
  return a + b;
}

// Задание №8 — форматирование строки по варианту из задания №5
export function formatText(text: string, format: TextFormat): string {
  switch (format) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'capitalize':
      // Каждое слово с большой буквы: "hello world" -> "Hello World"
      return text
        .toLowerCase()
        .split(' ')
        .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
  }
}

// Задание №9 — удалить из строки все вхождения символа
export function removeChar(text: string, char: string): string {
  return text.replaceAll(char, '');
}

// Задание №10 — фильтрация массива: только совершеннолетние
export const adultUsers: IUser[] = users.filter((user: IUser) => user.age >= 18);