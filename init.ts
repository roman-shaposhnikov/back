import * as z from "zod";

const Config = z.object({
  DB: z.enum(["postgresql", "sqlite"]),
  DB_URL: z.string().nonempty(),
})

declare global {
  namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof Config> {}
  }
}

export const checkEnv = () => {
  Config.parse(process.env)
}
