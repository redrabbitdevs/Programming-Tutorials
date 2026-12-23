import { minLength, required } from "./dm_rules.ts";
import { validate } from "./dm_validate.ts";

class Signup {
  @required @minLength(3) user = "";
  @minLength(8) password = "secret";
}

const form = new Signup();
console.log(validate(form));

form.user = "ada";
form.password = "correct horse";
console.log(validate(form));
