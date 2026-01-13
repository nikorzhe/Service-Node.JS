import axios from "axios";

const BOOK_SERVICE_URL = "http://localhost:8080/api/books";

export async function checkBookExists(bookId: string): Promise<boolean> {
    try {
        await axios.get(`${BOOK_SERVICE_URL}/${bookId}`);
        return true;
    } catch (e) {
        return false;
    }
}
