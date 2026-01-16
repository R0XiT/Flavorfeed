// BullMQ queue processors for likes and saves
const { Worker } = require('bullmq');
const likeModel = require('../models/likes.model');
const saveModel = require('../models/save.model');
const foodModel = require('../models/food.model');
const { likeQueue, saveQueue } = require('./index');

// Like/Unlike processor
new Worker('likes', async job => {
  const { userId, foodId } = job.data;
  const isAlreadyLiked = await likeModel.findOne({ user: userId, food: foodId });
  if (isAlreadyLiked) {
    await likeModel.deleteOne({ user: userId, food: foodId });
    await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } });
    return { action: 'unliked' };
  } else {
    await likeModel.create({ user: userId, food: foodId });
    await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: 1 } });
    return { action: 'liked' };
  }
}, { connection: likeQueue.client });

// Save/Unsave processor
new Worker('saves', async job => {
  const { userId, foodId } = job.data;
  const isAlreadySaved = await saveModel.findOne({ user: userId, food: foodId });
  if (isAlreadySaved) {
    await saveModel.deleteOne({ user: userId, food: foodId });
    await foodModel.findByIdAndUpdate(foodId, { $inc: { savesCount: -1 } });
    return { action: 'unsaved' };
  } else {
    await saveModel.create({ user: userId, food: foodId });
    await foodModel.findByIdAndUpdate(foodId, { $inc: { savesCount: 1 } });
    return { action: 'saved' };
  }
}, { connection: saveQueue.client });
