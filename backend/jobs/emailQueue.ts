import {Queue} from "bullmq";

import { type RedisOptions } from "ioredis";

const connection: RedisOptions ={
    host:"127.0.0.1",
    port: 6379    
};

const emailQueue = new Queue("email-queue", {connection})

export default emailQueue;
