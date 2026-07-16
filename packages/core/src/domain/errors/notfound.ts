import { CoreError } from "./base.js";

export class NotFoundError extends CoreError {
  constructor(message: string = "Not Found") {
    super(message);
    this.name = "NotFoundError";
  }
}
