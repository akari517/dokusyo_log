//src/entitie/book/model/types.ts //bookの中にあるtypesだからbookの型ってわかるからBooktypesじゃなくていいらしい（確かに）

// entities/book/model/types.ts
export type Book = {
  id: string;
  title: string;
  author?: string;
  coverUrl?: string;
};
