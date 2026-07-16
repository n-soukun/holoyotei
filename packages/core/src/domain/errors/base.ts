export class CoreError extends Error {
  constructor(message?: string) {
    super(message);
    this.name = "CoreError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
