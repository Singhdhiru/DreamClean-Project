#!/usr/bin/env bun
import { prisma } from './lib/prisma.js'

async function testPrismaConnection() {
  console.log('🔍 Testing Prisma connection...\n')

  try {
    // Test connection
    await prisma.$connect()
    console.log('✅ Database connection successful!\n')

    // Count documents in each collection
    const bookingCount = await prisma.booking.count()
    const maidCount = await prisma.maidReg.count()
    
    console.log('📊 Database Statistics:')
    console.log(`   - Bookings: ${bookingCount}`)
    console.log(`   - Maids: ${maidCount}`)
    console.log()

    // Fetch sample data
    if (bookingCount > 0) {
      const latestBooking = await prisma.booking.findFirst({
        orderBy: { createdAt: 'desc' }
      })
      console.log('📅 Latest Booking:')
      console.log(`   - ID: ${latestBooking?.id}`)
      console.log(`   - Services: ${latestBooking?.services.join(', ')}`)
      console.log(`   - Status: ${latestBooking?.status}`)
      console.log(`   - Date: ${latestBooking?.bookingDate}`)
      console.log()
    }

    if (maidCount > 0) {
      const latestMaid = await prisma.maidReg.findFirst({
        orderBy: { createdAt: 'desc' }
      })
      console.log('👤 Latest Maid Registration:')
      console.log(`   - ID: ${latestMaid?.id}`)
      console.log(`   - Name: ${latestMaid?.name}`)
      console.log(`   - Services: ${latestMaid?.services.join(', ')}`)
      console.log(`   - Status: ${latestMaid?.status}`)
      console.log(`   - Locality: ${latestMaid?.locality}`)
      console.log()
    }

    console.log('✨ All tests passed! Prisma is ready to use.')

  } catch (error) {
    console.error('❌ Connection failed!')
    console.error('Error:', error.message)
    console.error('\nTroubleshooting:')
    console.error('1. Check DATABASE_URL in .env.development')
    console.error('2. Verify MongoDB Atlas IP whitelist')
    console.error('3. Run: bun run prisma:generate')
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

testPrismaConnection()
