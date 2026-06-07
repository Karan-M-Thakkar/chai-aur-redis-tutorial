import Joi from "joi";
import "dotenv/config";

const envVarsSchema = Joi.object().keys({
  PORT: Joi.number().default(3000),
  MONGODB_URL: Joi.string()
    .required()
    .description("missing: MONGODB_URL in environment variables"),
  REDIS_URL: Joi.string()
    .uri()
    .default("redis://127.0.0.1:6379")
    .description("Redis connection string"),
});

const { value: envVars, error } = envVarsSchema
  .prefs({ errors: { label: "key" } })
  .unknown()
  .validate(process.env);

if (error) throw new Error(`Config validation error: ${error.message}`);

export default {
  port: envVars.PORT,
  mongoose: {
    url: envVars.MONGODB_URL,
    options: {
      useCreateIndex: true,
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  },
  redis: {
    url: envVars.REDIS_URL,
  },
};
