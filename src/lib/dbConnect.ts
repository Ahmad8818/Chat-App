import mongoose from "mongoose";


type ConnectionObject = {
    isConnected?:number
}

const connection : ConnectionObject = {}

async function dbConnect():Promise<void> {
  if(connection.isConnected){
    console.log("Already connected to database");
    return
  }
  try {
  // Pool caps: each serverless instance holds its own pool, and the Atlas
  // cluster is shared with other apps, so keep per-instance connections
  // small and prune idle sockets instead of holding them forever.
  const db = await mongoose.connect(process.env.MONGODB_URI || '',{
    appName: 'chat-app',
    maxPoolSize: 5,
    minPoolSize: 0,
    maxIdleTimeMS: 30000,
    waitQueueTimeoutMS: 5000,
    serverSelectionTimeoutMS: 5000,
  })

 connection.isConnected = db.connections[0].readyState
 console.log("DB Connected Successfully");


} catch (error) {
    console.log("DB Connection Failed",error);
    process.exit(1)

  }
}

export default dbConnect
