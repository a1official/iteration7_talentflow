import Dexie from 'dexie'

export const db = new Dexie('talentflow_db')

db.version(3).stores({
  jobs: '++id,slug,title,status,order',
  candidates: '++id,name,email,stage,jobId,[email+jobId]',
  assessments: '++id,jobId',
  applications: '++id,jobId,candidateId,[jobId+candidateId],status'
})

export async function ensureSeed(seedFn, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`🔍 Ensuring seed data (attempt ${attempt}/${retries})...`);
      
      // Ensure database is open
      if (!db.isOpen()) {
        await db.open();
        console.log('📂 Database opened');
      }
      
      // Check if data already exists
      const jobCount = await db.jobs.count();
      console.log('📊 Current job count:', jobCount);
      
      if (jobCount === 0) {
        console.log('🌱 No existing data found, creating seed data...');
        await seedFn(db);
        console.log('✅ Seed data creation completed');
        
        // Verify seed data was created
        const newJobCount = await db.jobs.count();
        const candidateCount = await db.candidates.count();
        const assessmentCount = await db.assessments.count();
        
        console.log('📈 Seed data created:', {
          jobs: newJobCount,
          candidates: candidateCount,
          assessments: assessmentCount
        });
        
        if (newJobCount === 0) {
          throw new Error('Seed data creation failed - no jobs created');
        }
        
        return true;
      } else {
        console.log('✅ Seed data already exists, skipping creation');
        return true;
      }
    } catch (error) {
      console.error(`❌ Error in ensureSeed (attempt ${attempt}):`, error);
      
      if (attempt === retries) {
        console.error('💥 All seed attempts failed');
        throw error;
      } else {
        console.log(`🔄 Retrying in ${attempt * 1000}ms...`);
        await new Promise(resolve => setTimeout(resolve, attempt * 1000));
      }
    }
  }
}
