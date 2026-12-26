import coverUrl from "../../assets/manusia-yang-menulisku/cover.jpg";
import { renderBookPage } from "../book-page.js";
import { bookData } from "./data/book.js";
import { schemaData } from "./data/schema.js";

renderBookPage(bookData, schemaData, coverUrl);
