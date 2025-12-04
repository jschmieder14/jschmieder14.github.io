import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Teaching from '../models/teaching.js';

dotenv.config();

async function migrateCourses() {
  try {
    await connectDB();
    console.log('✅ Connected to MongoDB');
    
    const result = await Teaching.updateMany(
      { 'courses.isPublic': { $exists: false } },
      { $set: { 'courses.$[].isPublic': true } }
    );
    
    console.log(`✅ Migrated ${result.modifiedCount || 0} courses`);
    console.log(`📊 Matched ${result.matchedCount || 0} teachings`);
    console.log('🎉 Migration complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

migrateCourses();

