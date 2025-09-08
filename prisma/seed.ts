import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting AssetHub Enterprise database seeding...');

  // Create departments
  console.log('Creating departments...');
  const engineering = await prisma.department.create({
    data: {
      name: 'Engineering',
      description: 'Software development team',
      costCenter: 'ENG-001',
    },
  });

  const sales = await prisma.department.create({
    data: {
      name: 'Sales',
      description: 'Sales and business development',
      costCenter: 'SAL-001',
    },
  });

  // Create locations
  console.log('Creating locations...');
  const hamburg = await prisma.location.create({
    data: {
      name: 'Hamburg Office',
      address: 'Koreastraße 1, 20457 Hamburg',
      contactPerson: 'Office Manager',
    },
  });

  // Create asset categories
  console.log('Creating categories...');
  const laptops = await prisma.assetCategory.create({
    data: {
      name: 'Laptops',
      description: 'Portable computers',
      customFields: { processor: 'text', ram: 'number' },
    },
  });

  const monitors = await prisma.assetCategory.create({
    data: {
      name: 'Monitors',
      description: 'External displays',
      customFields: { size: 'number', resolution: 'text' },
    },
  });

  // Create users
  console.log('Creating users...');
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@assethub.local',
      name: 'System Administrator',
      role: 'IT_ADMIN',
      departmentId: engineering.id,
      status: 'ACTIVE',
    },
  });

  const employeeUser = await prisma.user.create({
    data: {
      email: 'user@assethub.local',
      name: 'John Doe',
      role: 'EMPLOYEE',
      departmentId: sales.id,
      status: 'ACTIVE',
    },
  });

  // Create sample assets
  console.log('Creating assets...');
  const macbook = await prisma.asset.create({
    data: {
      tag: 'LT-2024-001',
      name: 'MacBook Pro 14" M3',
      categoryId: laptops.id,
      model: 'MacBook Pro M3 Pro',
      serial: 'C02XL0ABJGH6',
      status: 'ASSIGNED',
      locationId: hamburg.id,
      purchasedAt: new Date('2024-01-15'),
      purchaseCost: 249900, // €2,499.00 in cents
      currentBookValue: 208250,
      depreciationMethod: 'LINEAR',
      costCenter: 'ENG-HARDWARE',
      departmentId: engineering.id,
      warrantyExpiresAt: new Date('2027-01-15'),
    },
  });

  const monitor = await prisma.asset.create({
    data: {
      tag: 'MON-2024-045',
      name: 'Dell UltraSharp 27"',
      categoryId: monitors.id,
      model: 'U2723QE',
      serial: 'DU2723QE045',
      status: 'AVAILABLE',
      locationId: hamburg.id,
      purchasedAt: new Date('2024-02-20'),
      purchaseCost: 59900,
      currentBookValue: 51915,
      depreciationMethod: 'LINEAR',
    },
  });

  // Create asset assignment
  await prisma.assetAssignment.create({
    data: {
      assetId: macbook.id,
      userId: adminUser.id,
      validFrom: new Date('2024-01-15'),
      note: 'Initial assignment',
    },
  });

  // Create sample tickets
  console.log('Creating tickets...');
  await prisma.ticket.create({
    data: {
      type: 'REPAIR',
      priority: 'P1',
      title: 'MacBook Pro display flickering',
      description: 'Screen flickers making work impossible',
      status: 'OPEN',
      assetId: macbook.id,
      requesterId: employeeUser.id,
      responseTargetAt: new Date(Date.now() + 1 * 60 * 60 * 1000),
      resolutionTargetAt: new Date(Date.now() + 8 * 60 * 60 * 1000),
    },
  });

  // Create knowledge base
  console.log('Creating knowledge base...');
  await prisma.knowledgeBase.create({
    data: {
      title: 'MacBook Display Troubleshooting',
      content: '# Quick Fixes\n1. Reset SMC\n2. Reset NVRAM\n3. Safe Mode',
      category: 'Hardware',
      tags: ['macbook', 'display'],
      ownerId: adminUser.id,
      status: 'PUBLISHED',
      selfFixSuccessRate: 78.5,
    },
  });

  console.log('✅ Seeding completed!');
  console.log('🎯 Admin Login: admin@assethub.local / AssetHub2024!');
  console.log('🌐 Access: http://localhost:3000');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });