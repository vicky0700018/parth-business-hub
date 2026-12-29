# Parth Business Hub

# PROJECT: PARTH AND MULTISERVICES LLP – INVENTORY & BUSINESS MANAGEMENT SOFTWARE

Develop a premium, modern, dynamic, fully interactive Inventory and Business Management Software Demo for **Parth and Multiservices LLP**, founded by **Nanasaheb Patil**, based in Osmanabad, Maharashtra.

The company works as a contractor for Maharashtra Mahavitaran (MSEDCL), handling electrical infrastructure projects, Farm Distribution Transformer (Farm DP) equipment, electrical materials, procurement, inventory, project execution and related services.

The objective is to create a centralized business management software that allows the company to manage inventory, purchases, suppliers, projects, stock movements, accounts, expenses, income, profit/loss and business reports from one professional dashboard.

## 1. STRICT TECHNOLOGY REQUIREMENTS

Use ONLY:

- React.js
- Vite
- Tailwind CSS

Important restrictions:
- Do not use Next.js.
- Do not use any backend.
- Do not use any database.
- Do not use Firebase or Supabase.
- Do not use any additional UI frameworks or component libraries.
- Do not use any additional JavaScript libraries.
- Use React state and localStorage for demo data persistence.
- Use mock data throughout the application.
- All features must work as a frontend-only software demonstration.

Build reusable components using React and Tailwind CSS.

## 2. DESIGN & BRANDING

Create a premium enterprise-level electrical infrastructure and business management software interface.

Suggested brand color palette:
- Primary Navy Blue: #102A43
- Deep Blue: #163B65
- Electric Blue: #2563EB
- Accent Orange: #F59E0B
- Success Green: #16A34A
- Background: #F4F7FB
- White: #FFFFFF
- Text: #1E293B

Design direction:
- Professional electrical infrastructure industry appearance.
- Premium SaaS dashboard interface.
- Modern typography with smooth and readable fonts.
- Clean cards, elegant shadows and subtle gradients.
- Smooth transitions and micro-interactions.
- Professional tables, charts and data visualization.
- Fully responsive for desktop, tablet and mobile.
- Consistent spacing, border radius and typography.
- Premium sidebar navigation and dashboard layout.
- Avoid basic templates and overly simplistic designs.

## 3. PUBLIC WEBSITE – HOME PAGE

Create a premium landing page introducing the company and its software.

Header:
- Company logo and name.
- Home
- About Company
- Services
- Software Features
- Projects
- Contact
- Admin Login

Hero Section:
- Large professional electrical infrastructure banner image.
- Use a high-quality image featuring electrical distribution transformers, power lines, electrical infrastructure or field engineering.
- Main heading: "Smart Inventory & Business Management for Electrical Infrastructure"
- Supporting text explaining how Parth and Multiservices LLP manages electrical materials, Farm DP equipment, purchases, projects and business finances.
- CTA: Explore Software Demo.
- Secondary CTA: Contact Us.

Other homepage sections:
1. Company Introduction.
2. Our Business Activities.
3. Software Management Solutions.
4. Inventory Management Features.
5. Purchase & Supplier Management.
6. Project & Service Management.
7. Accounts & Financial Management.
8. Business Statistics with mock data.
9. Why Choose Our Management System.
10. Contact Section.
11. Professional Footer.

The homepage must present all important company and software information in an organized way.

## 4. SOFTWARE AUTHENTICATION

Create a professional login page for authorized administrators.

Admin login:
- Email/Username field.
- Password field.
- Show/Hide password.
- Remember me.
- Login button.
- Form validation.
- Professional error and success messages.

DEMO LOGIN CREDENTIALS:

Username: admin@parthmultiservices.com
Password: Parth@123

IMPORTANT:
- Display demo credentials on the login page.
- Add a dedicated "Auto Fill Demo Credentials" button.
- Clicking this button should automatically populate the username and password.
- Login must work with the provided demo credentials.
- Redirect successfully authenticated users to the Admin Dashboard.
- Add logout functionality.
- Protect admin routes using frontend authentication state.

This is demonstration-only authentication, not production-grade security.

## 5. ADMIN DASHBOARD

Create a premium dashboard with a collapsible sidebar and top navigation.

Dashboard overview cards:
- Total Inventory Items.
- Total Stock Quantity.
- Total Inventory Value.
- Total Purchases.
- Total Suppliers.
- Active Projects.
- Completed Projects.
- Total Income.
- Total Expenses.
- Net Profit/Loss.

Dashboard visualizations:
- Monthly income vs expenses.
- Purchase overview.
- Stock movement overview.
- Project status distribution.
- Recent transactions.
- Low-stock alerts.
- Recent project activities.

Use realistic mock data and ensure all dashboard values update when relevant records are added, edited or deleted.

## 6. INVENTORY MANAGEMENT

Create a complete Inventory Management module.

Features:
- Add new electrical materials.
- Edit material details.
- Delete materials.
- View material details.
- Search and filter materials.
- Category-based filtering.
- Stock quantity tracking.
- Minimum stock level.
- Low-stock alerts.
- Material pricing.
- Total stock valuation.

Material categories should include:

Electrical Materials:
- Electrical cables.
- Conductors.
- Insulators.
- Switches.
- Electrical poles.
- Distribution equipment.
- Connectors.
- Fuses.
- Other electrical accessories.

Farm DP Equipment:
- Distribution transformers.
- Transformer accessories.
- DP structures.
- Earthing materials.
- Electrical protection equipment.
- Supporting installation materials.

Each material record should include:
- Material ID.
- Material name.
- Category.
- Description.
- Unit.
- Available quantity.
- Minimum stock quantity.
- Purchase price.
- Selling/issue price.
- Supplier.
- Date added.
- Stock status.

## 7. PURCHASE MANAGEMENT

Create a complete Purchase Management module.

Features:
- Record new purchases.
- Select supplier.
- Add multiple materials to one purchase.
- Enter quantity and unit price.
- Automatically calculate subtotal.
- Add applicable tax and additional charges as mock fields.
- Calculate final purchase amount.
- Purchase date.
- Invoice number.
- Payment status.
- Payment method.
- Amount paid.
- Pending payment.
- Purchase history.

Payment statuses:
- Paid.
- Partially Paid.
- Unpaid.

Purchase records should be editable and deletable.

Automatically increase inventory stock when a purchase is recorded.

## 8. SUPPLIER MANAGEMENT

Create a dedicated supplier management module.

Features:
- Add supplier.
- Edit supplier.
- Delete supplier.
- View supplier details.
- Supplier contact information.
- Company name.
- Address.
- Phone number.
- Email.
- GST number (optional mock field).
- Total purchases.
- Total amount paid.
- Outstanding balance.
- Purchase history.
- Payment history.

Add supplier-wise purchase and outstanding payment summaries.

## 9. STOCK MANAGEMENT

Create a separate Stock Management module.

Track:
- Stock In.
- Stock Out.
- Material Transfers (demo records).
- Material Usage.
- Available Stock.
- Damaged Stock.
- Returned Materials.

Every stock movement should contain:
- Transaction ID.
- Material name.
- Movement type.
- Quantity.
- Date.
- Related project.
- Reason/description.
- Recorded by.

Important functionality:
- Stock-in should increase available inventory.
- Stock-out should decrease available inventory.
- Project material usage should be reflected in stock records.
- Prevent issuing more material than available stock.
- Display stock movement history.
- Show low-stock warnings.

Avoid duplicate stock deductions when editing or updating existing transactions.

## 10. PROJECT & SERVICE MANAGEMENT

Create a dedicated Project Management module.

Features:
- Create new projects.
- Edit project details.
- Delete projects.
- View project details.
- Assign project ID.
- Project name.
- Client/department details.
- Project location.
- Project description.
- Project start date.
- Expected completion date.
- Actual completion date.
- Project budget.
- Project contract value.
- Project expenses.
- Project status.

Project statuses:
- Pending.
- In Progress.
- On Hold.
- Completed.
- Cancelled.

Project-wise material management:
- Add materials used in projects.
- Track material quantities.
- Calculate material costs.
- Maintain material issue history.
- Track project expenses.
- Track project income.

SERVICE HISTORY:

Maintain complete service records including:
- Service ID.
- Project reference.
- Service description.
- Service date.
- Location.
- Materials used.
- Labour expenses.
- Additional expenses.
- Service status.
- Remarks.

Create project-wise detailed history and activity timelines.

## 11. ACCOUNTS MANAGEMENT

Create a complete business accounting demonstration module.

Income Management:
- Add income.
- Edit income.
- Delete income.
- Income category.
- Project reference.
- Amount.
- Date.
- Payment method.
- Description.

Expense Management:
- Add expenses.
- Edit expenses.
- Delete expenses.
- Expense category.
- Project reference.
- Amount.
- Date.
- Payment method.
- Description.

Expense categories:
- Material Purchases.
- Labour Charges.
- Transportation.
- Equipment.
- Maintenance.
- Office Expenses.
- Other Expenses.

Supplier Payments:
- Record supplier payments.
- Select supplier.
- Payment amount.
- Payment date.
- Payment method.
- Reference number.
- Payment remarks.
- Outstanding balance calculation.

Create transaction history with search, date filters and category filters.

## 12. PROFIT & LOSS MANAGEMENT

Create a dedicated Profit & Loss module.

Calculate:

Total Revenue = Total Income.

Total Expenses = Material Costs + Labour + Transportation + Other Expenses.

Net Profit/Loss = Total Revenue - Total Expenses.

Show:
- Overall business revenue.
- Overall business expenses.
- Net profit.
- Net loss.
- Project-wise profitability.
- Monthly profitability.
- Yearly profitability.

Project-wise profit calculation:
Project Revenue - Project Expenses = Project Profit/Loss.

Include:
- Financial summary cards.
- Monthly profit/loss chart.
- Project profitability comparison.
- Income vs expense chart.
- Financial transaction breakdown.

Ensure calculations are derived dynamically from the application's records, not hardcoded values.

Avoid double-counting purchase expenses and supplier payments. Clearly distinguish purchase liabilities, actual cash payments and operational expenses.

## 13. REPORTS & ANALYTICS

Create a comprehensive Reports module.

Available reports:

1. Daily Business Report.
2. Monthly Business Report.
3. Yearly Business Report.
4. Inventory Report.
5. Stock In/Out Report.
6. Purchase Report.
7. Supplier Payment Report.
8. Project Report.
9. Project Material Usage Report.
10. Income Report.
11. Expense Report.
12. Profit & Loss Report.

Report functionality:
- Select date range.
- Daily, monthly and yearly filters.
- Project-wise filtering.
- Supplier-wise filtering.
- Category filtering.
- Generate reports dynamically.
- Display totals and summaries.
- Print-friendly report layout.
- Add Print Report button using browser print functionality.

## 14. ADMIN PANEL – COMPLETE CONTROL

Most of the application's management should be handled through the admin panel.

Admin should be able to manage:

- Dashboard.
- Inventory.
- Material Categories.
- Purchases.
- Suppliers.
- Stock Movements.
- Projects.
- Service History.
- Income.
- Expenses.
- Supplier Payments.
- Profit & Loss.
- Reports.
- Company Profile.
- Software Settings.

For every relevant management module, provide complete CRUD operations:

- Create.
- View.
- Edit.
- Delete.

Use clear action icons:
- Eye icon for View.
- Pencil icon for Edit.
- Trash icon for Delete.

Include:
- Search.
- Sorting.
- Filters.
- Pagination where useful.
- Confirmation dialog before deleting.
- Success/error toast messages.
- Empty states.
- Form validation.

All admin changes should immediately reflect in the dashboard and relevant modules.

## 15. NAVIGATION & PAGE ROUTING – VERY IMPORTANT

Every navigation item MUST open its own dedicated page.

Do not make all navigation links redirect to the Home page.

Public website pages:
- Home.
- About Company.
- Services.
- Software Features.
- Projects.
- Contact.
- Admin Login.

Admin software pages:
- Dashboard.
- Inventory.
- Purchases.
- Suppliers.
- Stock Management.
- Projects.
- Service History.
- Accounts.
- Profit & Loss.
- Reports.
- Settings.

Use separate React page components and working navigation routes.

The active navigation item should be visually highlighted.

Ensure:
- Direct URL access works.
- Refreshing a page does not break the route.
- Browser back and forward navigation works.
- No broken links.
- No placeholder navigation that always opens Home.

## 16. FLOATING CONTACT BUTTONS

Add three fixed floating buttons at the bottom-right of the website:

1. Instagram.
2. WhatsApp.
3. Call.

Requirements:
- Attractive circular buttons.
- Recognizable icons.
- Smooth hover animations.
- Mobile responsive.
- Fixed positioning at the bottom-right.
- WhatsApp should open a WhatsApp conversation.
- Call should use a tel: link.
- Instagram should open the company's Instagram profile.

Use configurable placeholder contact links until actual details are provided.

## 17. HERO BANNER & IMAGE HANDLING

Use premium, relevant images throughout the website.

Required images:
- Electrical infrastructure hero banner.
- Distribution transformer.
- Farm DP equipment.
- Electrical field work.
- Power distribution infrastructure.
- Project execution photographs.

IMPORTANT IMAGE REQUIREMENTS:

- Use valid, publicly accessible HTTPS image URLs.
- Prefer stable image sources.
- Avoid broken or temporary image links.
- Use appropriate image fallbacks.
- Set correct image dimensions and object-fit properties.
- Add loading states where useful.
- Ensure images load correctly after Vercel deployment.
- Verify every image URL before final delivery.
- Do not use local development-only image paths.
- Avoid images that work in preview but disappear after production deployment.

## 18. FOOTER

Create a premium footer containing:

- Company name.
- Company introduction.
- Quick Links.
- Software Modules.
- Contact Information.
- Social Media Links.
- Admin Login redirect link.

Mandatory footer credit:

"Designed and development by SOSynch Ai Tech"

Keep this exact wording and capitalization.

The Admin Login link must redirect to the actual admin login page.

## 19. DEMO DATA

Populate the entire software with realistic Indian electrical contracting business mock data.

Include sample:
- Electrical material inventory.
- Farm DP equipment.
- Suppliers.
- Purchase invoices.
- Stock transactions.
- Projects.
- Service records.
- Income entries.
- Expense entries.
- Supplier payments.
- Financial reports.

Use Indian Rupees (₹) for all financial values.

Use realistic Indian date formatting (DD-MM-YYYY).

The software should look populated and functional immediately after the first login.

## 20. FUNCTIONALITY & DATA CONSISTENCY

This is not just a static UI design.

All primary buttons, forms, tables, filters and navigation must work.

Implement:
- Functional CRUD operations.
- Dynamic dashboard calculations.
- Automatic stock updates.
- Purchase-to-inventory integration.
- Project-to-stock integration.
- Supplier payment calculations.
- Dynamic profit/loss calculations.
- Search and filtering.
- Data persistence through localStorage.
- Demo data reset option in admin settings.

Important:
- Maintain consistent data across modules.
- Prevent negative stock.
- Avoid duplicate transactions.
- Update all relevant summaries after edits and deletions.
- Use proper financial calculation logic.
- Show confirmation before destructive operations.

## 21. VERCEL DEPLOYMENT & FINAL QUALITY CHECK

The application must be ready for deployment on Vercel.

Before completing the project:

1. Verify all pages and routes.
2. Verify all navigation links.
3. Verify admin login and auto-fill credentials.
4. Test all CRUD operations.
5. Verify stock-in and stock-out calculations.
6. Verify purchase and supplier payment calculations.
7. Verify project material usage.
8. Verify profit/loss calculations.
9. Verify all charts and reports.
10. Verify responsive layouts on desktop, tablet and mobile.
11. Verify all banner and content images.
12. Test images after production build, not only in preview.
13. Fix broken images, console errors and layout issues.
14. Verify the production build completes successfully.
15. Ensure Vercel refresh and direct navigation work on all routes.

## 22. FINAL EXPECTATION

Deliver a premium, enterprise-level, fully interactive electrical contractor Inventory and Business Management Software Demo for Parth and Multiservices LLP.

The software should feel like a real business ERP/SaaS platform, not a basic website template.

Prioritize:
- Professional UI/UX.
- Smooth user experience.
- Fully functional admin panel.
- Complete inventory and purchase management.
- Project and service tracking.
- Accounts and financial management.
- Accurate profit/loss calculations.
- Detailed business reporting.
- Reliable Vercel deployment.

Do not leave any important module incomplete or any major button non-functional.

Build the complete project with all public pages and admin software modules.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0a0d6aee-32e6-441f-809d-442d24a219de).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
