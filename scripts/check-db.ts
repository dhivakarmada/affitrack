import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    datasources: {
        db: {
            url: 'file:C:/coding/affi/infrastructure/database/prisma/dev.db',
        },
    },
});

async function check() {
    try {
        console.log('Connecting to DB...');
        const marketer = await prisma.user.findUnique({ where: { email: 'test-marketer@affi.com' } });
        console.log('Marketer:', marketer ? marketer.id : 'NOT FOUND');

        const product = await prisma.product.findUnique({ where: { id: 'test-shoes-101' } });
        console.log('Product:', product ? product.name : 'NOT FOUND');
    } catch (e) {
        console.error('DB Error:', e);
    } finally {
        await prisma.$disconnect();
    }
}

check();
