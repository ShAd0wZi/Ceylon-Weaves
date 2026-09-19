const fs = require('fs');
const path = require('path');

const files = [
  'customers/route.ts',
  'enquiries/[id]/route.ts',
  'enquiries/route.ts',
  'newsletter/[id]/route.ts',
  'newsletter/route.ts',
  'orders/[id]/route.ts',
  'orders/route.ts',
  'products/[id]/route.ts',
  'products/route.ts',
  'stats/route.ts'
].map(f => path.join('src', 'app', 'api', 'admin', f));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  
  if (!content.includes('requireAdmin')) {
    content = content.replace(/import \{ NextResponse \} from 'next\/server';/, "import { NextResponse } from 'next/server';\nimport { requireAdmin } from '@/lib/auth-server';");
    
    // Add auth check inside each export async function
    content = content.replace(/export async function (GET|POST|PUT|PATCH|DELETE)\((.*?)\) \{/g, "export async function $1($2) {\n  const authError = await requireAdmin();\n  if (authError) return authError;\n");
    
    fs.writeFileSync(file, content);
    console.log('Updated ' + file);
  }
}
