import mongoose from 'mongoose';

const recordSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    title: { type: String, required: true },
    type: { type: String, required: true }, // PDF, JPG
    size: { type: String },
    date: { type: String, required: true },
    icon: { type: String },
    category: { type: String }, // Hypertension, etc.
}, { timestamps: true });

const Record = mongoose.model('Record', recordSchema);
export default Record;
