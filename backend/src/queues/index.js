// BullMQ queues for likes and saves (bookmarks)
const { Queue } = require('bullmq');
const { connection } = require('./queue-connection');

const likeQueue = new Queue('likes', { connection });
const saveQueue = new Queue('saves', { connection });

module.exports = {
  likeQueue,
  saveQueue,
};
