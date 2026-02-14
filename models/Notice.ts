import mongoose, { Schema, model, models } from 'mongoose';

const NoticeSchema = new Schema({
  title: { type: String, required: true, default: 'Untitled' },
  body: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

export const NoticeModel = models.Notice || model('Notice', NoticeSchema);