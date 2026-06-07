import { model, Schema } from 'mongoose';
import { Configuration } from './configuration.types.js';

const configurationSchema = new Schema<Configuration>({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  value: {
    type: Schema.Types.Mixed,
    required: true,
  },
});

export default model<Configuration>('Configuration', configurationSchema);
