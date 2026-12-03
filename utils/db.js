const mongoose = require('mongoose');

const globalCache = global.__mongooseCache || { conn: null, promise: null };
global.__mongooseCache = globalCache;

async function connectToDatabase(mongoUrl) {
    if (!mongoUrl) {
        throw new Error('MONGO_URL is not set');
    }

    if (globalCache.conn) {
        return globalCache.conn;
    }

    if (!globalCache.promise) {
        mongoose.set('bufferCommands', false);
        globalCache.promise = mongoose.connect(mongoUrl, {
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
            maxPoolSize: 5
        }).then((connection) => {
            console.log('Connected to MongoDB');
            return connection;
        });
    }

    try {
        globalCache.conn = await globalCache.promise;
    } catch (error) {
        globalCache.promise = null;
        throw error;
    }

    return globalCache.conn;
}

module.exports = { connectToDatabase };
