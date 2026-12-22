import mongoose from 'mongoose';

const COLLECTION = 'admin_credentials';
const OWNER = 'owner';

function collection() {
  if (mongoose.connection.readyState !== 1) throw new Error('Owner credential store unavailable');
  return mongoose.connection.collection(COLLECTION);
}

export function findOwnerCredential() {
  return collection().findOne({ _id: OWNER }, {
    projection: { email: 1, passwordHash: 1 }, readConcern: { level: 'majority' },
  });
}

export async function provisionOwnerCredential(email, passwordHash) {
  try {
    const result = await collection().insertOne({
      _id: OWNER,
      email,
      passwordHash,
      createdAt: new Date(),
    }, { writeConcern: { w: 'majority', wtimeoutMS: 5000 } });
    if (result?.acknowledged !== true) throw new Error('Owner provisioning outcome unconfirmed');
    return true;
  } catch (error) {
    // _id is MongoDB's built-in unique index; concurrent inserts cannot both create the owner.
    if (error?.code === 11000) return false;
    throw error;
  }
}
