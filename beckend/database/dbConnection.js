import mongoose from 'mongoose'

let connectionPromise

async function dbConnection() {
    if (mongoose.connection.readyState === 1) return
    if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI is not configured')
    }

    if (!connectionPromise) {
        connectionPromise = Promise.resolve()
            .then(() => mongoose.connect(
                process.env.MONGO_URI,
                {
                    dbName: "mk",
                    serverSelectionTimeoutMS: 8000
                }
            ))
            .then(() => {
                console.log("The db is runnig")
            })
            .finally(() => {
                connectionPromise = undefined
            })
    }

    await connectionPromise
}

export default dbConnection
