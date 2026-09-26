import re

def fix_terms():
    path = 'src/app/terms/page.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    if 'import Link from' not in content:
        content = content.replace('import React from', 'import React from\nimport Link from "next/link";')
        if 'import Link from' not in content:
            content = 'import Link from "next/link";\n' + content
    content = content.replace('<a href="/shipping-returns" className="text-brand-orange hover:underline">', '<Link href="/shipping-returns" className="text-brand-orange hover:underline">').replace('</a> ', '</Link> ')
    content = content.replace('<a href="mailto:hello@ceylonweaves.co.uk" className="text-brand-orange hover:underline">', '<Link href="mailto:hello@ceylonweaves.co.uk" className="text-brand-orange hover:underline">').replace('</a>', '</Link>')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def fix_shipping():
    path = 'src/app/shipping-returns/page.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    if 'import Link from' not in content:
        content = 'import Link from "next/link";\n' + content
    content = content.replace('<a href="mailto:hello@ceylonweaves.co.uk"', '<Link href="mailto:hello@ceylonweaves.co.uk"').replace('<a href="/contact"', '<Link href="/contact"').replace('</a>', '</Link>')
    content = content.replace('<a\n          href="mailto:hello@ceylonweaves.co.uk"', '<Link\n          href="mailto:hello@ceylonweaves.co.uk"')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def fix_faqs():
    path = 'src/app/faqs/page.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    if 'import Link from' not in content:
        content = 'import Link from "next/link";\n' + content
    content = content.replace('<a href="/contact"', '<Link href="/contact"').replace('</a>', '</Link>')
    content = content.replace('<h3>{faq.question}</h3>', '<h2>{faq.question}</h2>')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def fix_privacy():
    path = 'src/app/privacy/page.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    if 'import Link from' not in content:
        content = 'import Link from "next/link";\n' + content
    content = content.replace('<a href="mailto:hello@ceylonweaves.co.uk"', '<Link href="mailto:hello@ceylonweaves.co.uk"').replace('</a>', '</Link>')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def fix_cookies():
    path = 'src/app/cookies/page.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    if 'import Link from' not in content:
        content = 'import Link from "next/link";\n' + content
    content = content.replace('<a href="https://www.allaboutcookies.org"', '<Link href="https://www.allaboutcookies.org"').replace('<a href="mailto:hello@ceylonweaves.co.uk"', '<Link href="mailto:hello@ceylonweaves.co.uk"').replace('</a>', '</Link>')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def fix_contact():
    path = 'src/app/contact/page.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    if 'import Link from' not in content:
        content = 'import Link from "next/link";\n' + content
    content = content.replace('<a href="tel:+447951324601"', '<Link href="tel:+447951324601"').replace('<a href="mailto:hello@ceylonweaves.co.uk"', '<Link href="mailto:hello@ceylonweaves.co.uk"').replace('</a>', '</Link>')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def fix_product_form():
    path = 'src/components/admin/ProductForm.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    if 'import Image from' not in content:
        content = 'import Image from "next/image";\n' + content
    content = content.replace('{/* eslint-disable-next-line @next/next/no-img-element */}\n                <img src={img} alt={Product } className="w-full h-full object-cover" />', '<Image src={img} width={80} height={80} alt="Product image" className="w-full h-full object-cover" />')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def fix_orders():
    path = 'src/app/admin/orders/page.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    content = content.replace('<select\\n                      className', '<select\\n                      aria-label="Update order status"\\n                      className').replace('<select\\n', '<select\\n').replace('                    <select\\n                      className="text-sm', '                    <select\\n                      aria-label="Update order status"\\n                      className="text-sm')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def fix_checkout():
    path = 'src/app/checkout/page.tsx'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    content = content.replace('pr-2 pr-2', 'pr-2')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

try:
    fix_terms()
    fix_shipping()
    fix_faqs()
    fix_privacy()
    fix_cookies()
    fix_contact()
    fix_product_form()
    fix_orders()
    fix_checkout()
    print("Done applying UI fixes")
except Exception as e:
    print(e)
