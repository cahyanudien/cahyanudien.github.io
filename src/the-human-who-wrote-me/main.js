import coverUrl from "../../assets/the-human-who-wrote-me/cover.jpg";
import { renderBookPage } from "../book-page.js";
import { bookData } from "./data/book.js";
import { schemaData } from "./data/schema.js";

renderBookPage(bookData, schemaData, coverUrl);
