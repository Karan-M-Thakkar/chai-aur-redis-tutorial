export type ConfigurationValue =
  | string
  | number
  | boolean
  | Record<string, unknown>;

export interface Configuration {
  name: string;
  value: ConfigurationValue;
}
