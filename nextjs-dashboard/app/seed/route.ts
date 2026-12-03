import bcrypt from 'bcrypt';
import postgres from 'postgres';
import { customers, invoices, revenue, users } from '../lib/placeholder-data';

let sql: ReturnType<typeof postgres> | undefined;

function getSql() {
  const connectionString = process.env.POSTGRES_URL;
  if (!connectionString) {
    throw new Error('POSTGRES_URL is not configured.');
  }

  if (!sql) {
    sql = postgres(connectionString, { ssl: 'require' });
  }

  return sql;
}

async function seedDatabase() {
  const database = getSql();
  const hashedUsers = await Promise.all(
    users.map(async (user) => ({
      ...user,
      password: await bcrypt.hash(user.password, 10),
    })),
  );

  await database.begin(async (transaction) => {
    await transaction`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

    await transaction`
      CREATE TABLE IF NOT EXISTS users (
        id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL
      )
    `;

    await transaction`
      CREATE TABLE IF NOT EXISTS customers (
        id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        image_url VARCHAR(255) NOT NULL
      )
    `;

    await transaction`
      CREATE TABLE IF NOT EXISTS invoices (
        id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
        customer_id UUID NOT NULL,
        amount INT NOT NULL,
        status VARCHAR(255) NOT NULL,
        date DATE NOT NULL
      )
    `;

    await transaction`
      CREATE TABLE IF NOT EXISTS revenue (
        month VARCHAR(4) NOT NULL UNIQUE,
        revenue INT NOT NULL
      )
    `;

    for (const user of hashedUsers) {
      await transaction`
        INSERT INTO users (id, name, email, password)
        VALUES (${user.id}, ${user.name}, ${user.email}, ${user.password})
        ON CONFLICT (id) DO NOTHING
      `;
    }

    for (const customer of customers) {
      await transaction`
        INSERT INTO customers (id, name, email, image_url)
        VALUES (${customer.id}, ${customer.name}, ${customer.email}, ${customer.image_url})
        ON CONFLICT (id) DO NOTHING
      `;
    }

    for (const invoice of invoices) {
      await transaction`
        INSERT INTO invoices (id, customer_id, amount, status, date)
        VALUES (${invoice.id}, ${invoice.customer_id}, ${invoice.amount}, ${invoice.status}, ${invoice.date})
        ON CONFLICT (id) DO NOTHING
      `;
    }

    for (const item of revenue) {
      await transaction`
        INSERT INTO revenue (month, revenue)
        VALUES (${item.month}, ${item.revenue})
        ON CONFLICT (month) DO NOTHING
      `;
    }
  });
}

export async function GET() {
  try {
    await seedDatabase();
    return Response.json({ message: 'Database seeded successfully' });
  } catch (error) {
    console.error('Database Error:', error);
    return Response.json(
      { error: 'Failed to seed the database.' },
      { status: 500 },
    );
  }
}
