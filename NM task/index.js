const fs = require("fs");
const path = require("path");

// Path to JSON files
const libraryDataPath = path.join(__dirname, "libraryData.json");
const appConfigPath = path.join(__dirname, "app.json");

// Helper function to read JSON file
function readJsonFile(filePath) {
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading file:", filePath);
    console.error(error.message);
    return null;
  }
}

// Display basic project info
function displayProjectInfo() {
  const appConfig = readJsonFile(appConfigPath);
  if (!appConfig) return;

  console.log("===== LIBRARY MANAGEMENT SYSTEM =====");
  console.log(`Project Title : ${appConfig.projectTitle}`);
  console.log(`Developer     : ${appConfig.developerName}`);
  console.log(`College       : ${appConfig.collegeName} (${appConfig.collegeCode})`);
  console.log(`Department    : ${appConfig.department}`);
  console.log(`NM ID         : ${appConfig.nmId}`);
  console.log("=====================================\n");
}

// Display all books
function displayAllBooks() {
  const books = readJsonFile(libraryDataPath);
  if (!books) return;

  console.log("--------- ALL BOOK RECORDS ---------\n");

  books.forEach((book) => {
    console.log(`Book ID   : ${book.bookId}`);
    console.log(`Title     : ${book.title}`);
    console.log(`Author    : ${book.author}`);
    console.log(`ISBN      : ${book.isbn}`);
    console.log(`Category  : ${book.category}`);
    console.log(`Status    : ${book.availabilityStatus}`);
    console.log("------------------------------------\n");
  });
}

// Display only available books
function displayAvailableBooks() {
  const books = readJsonFile(libraryDataPath);
  if (!books) return;

  const availableBooks = books.filter(
    (book) => book.availabilityStatus.toLowerCase() === "available"
  );

  console.log("------ AVAILABLE BOOKS ONLY ------\n");

  availableBooks.forEach((book) => {
    console.log(`Book ID : ${book.bookId} | Title : ${book.title} | Author : ${book.author}`);
  });

  console.log("\nTotal Available Books:", availableBooks.length);
}

// Main function
function main() {
  displayProjectInfo();
  displayAllBooks();
  displayAvailableBooks();
}

main();
