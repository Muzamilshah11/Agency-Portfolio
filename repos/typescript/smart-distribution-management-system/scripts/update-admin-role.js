const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  try {
    // Find the first user (or you can specify an email)
    const user = await prisma.user.findFirst()

    if (!user) {
      console.log('No users found in database')
      return
    }

    console.log(`Found user: ${user.email}`)

    // Update role to ADMIN
    const updated = await prisma.user.update({
      where: { id: user.id },
      data: { role: 'ADMIN' }
    })

    console.log(`✓ Updated ${updated.email} role to ADMIN`)
  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

main()
