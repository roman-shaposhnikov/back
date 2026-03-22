import { checkEnv } from "./init"
import { startApp } from "./packages/pure"

try {
  checkEnv()
  startApp()
} catch (e) {
  // @todo handle properly
  throw new Error("Config is bad", { cause: e })
}

