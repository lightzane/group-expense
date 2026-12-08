export class DuplicateNameError extends Error {
  constructor() {
    super("A group expense with this name already exists.");
    this.name = "DuplicateNameError";
  }
}
