// Basic Redis connection for BullMQ queues
const { Queue } = require('bullmq');
const IORedis = require('ioredis');

const redisOptions = {
  host: '127.0.0.1',
  port: 6379,
};

const connection = new IORedis(redisOptions);

module.exports = { connection };