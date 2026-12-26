import { createBookSchema } from "../../book-schema.js";
import { bookData } from "./book.js";

export const schemaData = createBookSchema(bookData);
