import postgres from 'postgres';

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

async function listInvoices() {
  return getSql()<{ amount: number; name: string }[]>`
    SELECT invoices.amount, customers.name
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE invoices.amount = 666;
  `;
}

export async function GET() {
  try {
    return Response.json(await listInvoices());
  } catch (error) {
    console.error('Database Error:', error);
    return Response.json(
      { error: 'Failed to query invoices.' },
      { status: 500 },
    );
  }
}
