
export type Book = {
  id: string;
  title: string;
  author: string;
  category: "money" | "management" | "trading" | "psychology";
  cover: string;
  file: string;
};

const books: Book[] = [
  // أضف الكتب هنا
];

export default books;
