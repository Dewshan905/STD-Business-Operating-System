# STD Business System v1.0

## Master Business Blueprint

Prepared for: STD Group, Sri Lanka  
Purpose: Enterprise business architecture for remote owner-managed retail, rental, agriculture, wholesale, and future online operations.  
Scope: Business design only. No software code, APIs, database scripts, or technical implementation details.

---

## Executive Principle

Every business process, module, permission, report, and dashboard in STD Business System exists to answer one question:

> Will this help the owner manage the business remotely?

If a feature does not improve visibility, control, accountability, scalability, or decision-making without the owner being physically present, it should not be included in version 1.

---

# 1. Business Vision

## Mission

To build a trusted Sri Lankan family retail group that provides reliable products, fair prices, disciplined service, and transparent operations across retail, wholesale, rental, agriculture, and digital commerce.

## Vision

By 2035, STD Group will operate as a professionally managed, data-driven retail chain with 10+ branches, a central warehouse, wholesale distribution, online sales, mobile access for leadership, and AI-supported automation.

## Core Values

| Value | Meaning in Daily Operations |
|---|---|
| Trust | Accurate billing, honest stock handling, transparent reporting |
| Discipline | Standard processes for every branch and employee |
| Accountability | Every transaction, approval, movement, and change has an owner |
| Customer Respect | Fast service, fair returns, consistent prices |
| Cost Control | Waste, leakage, theft, and dead stock are actively managed |
| Growth Mindset | Systems are designed for 100 branches, not only 2 shops |
| Family Legacy | The business becomes an institution, not a job for the owner |

## Business Philosophy

STD Group should operate through systems, not memory. Decisions must be based on live data, not verbal updates. Branches should follow one operating model, one reporting format, one approval structure, and one inventory language.

## Growth Strategy

1. Stabilize current retail shops with strict stock, sales, cash, and employee controls.
2. Introduce centralized purchasing and supplier discipline.
3. Build a central warehouse before aggressive expansion.
4. Standardize branch operating procedures.
5. Add wholesale and online channels only after inventory accuracy is mature.
6. Use reporting and dashboards to identify expansion-ready categories, locations, and teams.

## Expansion Strategy

| Stage | Business Model | Management Requirement |
|---|---|---|
| Current | 2 shops, stock room, rental, plantation | Owner visibility and daily controls |
| 2-5 branches | Small chain | Branch manager accountability |
| 5-10 branches | Regional retail operation | Central purchasing and warehouse |
| 10-25 branches | Retail and wholesale network | Department heads and standardized SOPs |
| 25-50 branches | National chain | Regional managers and automated exception reporting |
| 50-100 branches | Enterprise group | AI forecasting, advanced analytics, formal governance |

## Automation Strategy

Automation should first remove owner dependency from high-risk areas:

1. Daily sales visibility.
2. Cash closing and deposit control.
3. Stock receiving and transfer tracking.
4. Discount and refund approval.
5. Attendance and salary preparation.
6. Reorder alerts and dead stock detection.
7. Branch performance comparison.
8. Exception alerts for unusual activity.

---

# 2. Business Structure

## Organizational Hierarchy

```text
Owner / Managing Director
|
+-- Board / Family Directors
|   +-- Finance Director
|   +-- Operations Director
|   +-- Growth / Property Director
|
+-- General Manager
    |
    +-- Retail Operations Manager
    |   +-- Branch Managers
    |       +-- Supervisors
    |       +-- Cashiers
    |       +-- Sales Assistants
    |       +-- Store Helpers
    |
    +-- Warehouse Manager
    |   +-- Receiving Staff
    |   +-- Picking / Packing Staff
    |   +-- Stock Audit Staff
    |   +-- Delivery Staff
    |
    +-- Purchasing Officer
    |   +-- Supplier Coordinator
    |
    +-- Finance & Accounts
    |   +-- Accountant
    |   +-- Accounts Assistant
    |   +-- Cash Reconciliation Officer
    |
    +-- HR & Administration
    |   +-- Attendance Officer
    |   +-- Payroll Officer
    |
    +-- Marketing & Customer
    |   +-- Promotions Coordinator
    |   +-- Customer Service Officer
    |
    +-- IT & Systems
    |   +-- IT Administrator
    |   +-- System Support
    |
    +-- Rental Property Unit
    |   +-- Property Officer
    |   +-- Maintenance Coordinator
    |
    +-- Agriculture Unit
        +-- Plantation Supervisor
        +-- Field Workers
        +-- Harvest Contractors
```

## Future Departments

| Department | Trigger for Creation |
|---|---|
| Internal Audit | 5+ branches or recurring stock/cash differences |
| Legal & Compliance | More rental agreements, employment contracts, supplier contracts |
| E-commerce | Online store launch |
| Wholesale Distribution | Dedicated wholesale customers and credit control |
| Data & AI | 10+ branches with mature data |
| Regional Management | 25+ branches |

---

# 3. Business Processes

## Process Control Philosophy

Every process should define:

| Control Element | Requirement |
|---|---|
| Owner | Person responsible for completion |
| Evidence | Document, photo, receipt, system entry, or approval |
| Time | Expected completion window |
| Exception | What happens when the process fails |
| Visibility | What the owner can see remotely |

## Opening Shop

1. Branch manager or supervisor arrives before opening time.
2. Attendance is marked for all arriving staff.
3. Cashier receives opening cash float.
4. POS terminals, barcode scanners, payment devices, and printers are checked.
5. Shop floor cleanliness and product display are inspected.
6. High-value shelves are checked against previous closing status.
7. Branch manager confirms opening readiness.
8. System records branch opening time, staff present, and float amount.
9. Owner dashboard shows branch status as open.

## Closing Shop

1. Cashier stops new billing at closing time unless manager approves extension.
2. Cashier counts physical cash by denomination.
3. Card, QR, bank transfer, and credit payments are reconciled.
4. Refunds, discounts, voids, and exchanges are reviewed.
5. Supervisor checks high-risk stock categories.
6. Branch manager confirms closing cash and sales summary.
7. Difference between expected and physical cash is recorded.
8. Branch closing photo or checklist is submitted where required.
9. Owner receives alert for cash shortage, late closing, or unapproved adjustment.

## Customer Purchase

1. Customer selects products.
2. Sales assistant helps identify size, color, quantity, or alternative.
3. Cashier scans barcode or selects product by approved search.
4. System applies current price.
5. Discount is applied only within user permission.
6. Payment method is selected.
7. Receipt is issued.
8. Stock is reduced immediately.
9. Sale appears in live owner dashboard.

## Stock Receiving

1. Supplier delivery arrives at branch or warehouse.
2. Receiving staff compare goods against purchase order or approved manual receipt.
3. Quantity, cost, expiry date, batch, size, color, and damage status are checked.
4. Differences are recorded before acceptance.
5. Manager approves receiving.
6. Stock becomes available only after approval.
7. Supplier payable is created for finance review.
8. Owner can see received value, supplier, and discrepancies.

## Supplier Purchasing

1. Reorder need is identified by minimum stock, manager request, or sales trend.
2. Purchasing officer compares supplier prices, lead times, and reliability.
3. Purchase request is created.
4. Manager or owner approves based on value threshold.
5. Purchase order is sent to supplier.
6. Expected delivery date is recorded.
7. Late orders trigger follow-up alerts.
8. Receiving closes the purchase cycle.

## Stock Transfer

1. Requesting branch identifies stock need.
2. Source branch or warehouse confirms availability.
3. Transfer request is approved.
4. Items are picked, scanned, and packed.
5. Dispatch note is created.
6. Receiving branch checks and confirms quantity.
7. In-transit stock is visible until received.
8. Differences require investigation and approval.

## Product Return

1. Customer presents receipt or verified sale record.
2. Staff checks return policy, item condition, and return window.
3. Return reason is selected.
4. Manager approval is required for high-value or damaged items.
5. Product is classified as resellable, damaged, supplier return, or write-off.
6. Stock is updated according to classification.
7. Owner can see return trends by product, staff, branch, and reason.

## Customer Refund

1. Refund request is linked to original sale.
2. Refund method follows original payment method where possible.
3. Cash refunds above threshold require approval.
4. Refund reason and approver are recorded.
5. Receipt or refund confirmation is issued.
6. Refund appears in daily cash closing.
7. Unusual refund frequency triggers owner alert.

## Price Change

1. Price change request is created by purchasing, manager, or owner.
2. Reason is selected: cost increase, promotion, clearance, correction, competitor response.
3. Effective date and branch scope are defined.
4. Approval is required based on margin impact.
5. Shelf labels and POS prices are updated together.
6. Price change report is available to owner.

## Discount Approval

1. Cashier requests discount during sale.
2. System checks cashier discount limit.
3. If above limit, supervisor or manager approves.
4. If above manager limit, owner approval is requested remotely.
5. Discount reason is recorded.
6. Margin impact appears in sales reports.

## Daily Cash Closing

1. Cashier submits cash count.
2. System compares expected cash to counted cash.
3. Card and QR settlements are checked.
4. Expenses paid from cash drawer are attached with evidence.
5. Manager approves closing.
6. Deposit amount is recorded.
7. Differences are categorized as shortage, excess, pending settlement, or error.
8. Owner dashboard highlights exceptions.

## Monthly Stock Audit

1. Audit schedule is created by branch and category.
2. Counting teams are assigned.
3. Sales are controlled during count where needed.
4. Physical quantities are captured.
5. System compares physical and book stock.
6. Variances are investigated.
7. Adjustments require approval.
8. Repeated variance products and staff are flagged.

## Employee Leave

1. Employee submits leave request.
2. Supervisor checks roster impact.
3. Manager approves or rejects.
4. Leave balance is updated.
5. Payroll receives approved leave data.
6. Owner can view branch staffing risk.

## Attendance

1. Employee marks in and out.
2. Late arrivals, early departures, and absences are recorded.
3. Manager verifies exceptions.
4. Attendance feeds payroll.
5. Owner sees staff availability by branch.

## Salary Process

1. Attendance and leave data are finalized.
2. Allowances, deductions, advances, and overtime are reviewed.
3. Manager confirms employee-level data.
4. Accountant prepares salary summary.
5. Owner approves total payroll.
6. Payments are recorded.
7. Payslip history is retained.

## Warehouse Process

1. Goods are received into receiving zone.
2. Quality and quantity checks are completed.
3. Products are assigned to rack and shelf locations.
4. Branch replenishment orders are picked.
5. Items are packed and dispatched.
6. In-transit stock is tracked.
7. Damaged, returned, and dead stock are separated.
8. Warehouse accuracy is measured monthly.

## Rental Collection

1. Tenant agreement defines rent, due date, deposit, and penalties.
2. Monthly rent due is generated.
3. Payment is recorded with method and receipt.
4. Late payment alerts are sent.
5. Maintenance requests are logged separately.
6. Owner sees rental income, overdue tenants, and property profitability.

## Coconut Harvest Process

1. Plantation supervisor schedules harvest.
2. Workers or contractors are assigned.
3. Harvest quantity is recorded.
4. Sales, consumption, wastage, and storage are tracked.
5. Labor, transport, equipment, and fertilizer expenses are recorded.
6. Yield per period is reported.
7. Owner sees plantation profit and seasonal trends.

---

# 4. Business Modules

| Module | Purpose | Key Features | Inputs | Outputs | Relationships | Future Expansion |
|---|---|---|---|---|---|---|
| Employee Management | Control staff records and responsibility | Profiles, roles, documents, salary, leave | Employee data, documents | Staff master, payroll inputs | Attendance, payroll, approvals | HR portal, performance scoring |
| Inventory | Maintain accurate stock | SKU, barcode, stock levels, transfers, audits | Products, receipts, adjustments | Stock reports, alerts | Sales, purchasing, warehouse | RFID, AI forecasting |
| Sales | Process retail transactions | Billing, returns, discounts, payments | Products, customer, payment | Receipts, sales reports | Inventory, finance, customer | Online, mobile POS |
| Purchasing | Control buying | Purchase requests, approvals, orders | Reorder alerts, supplier quotes | Purchase orders | Suppliers, inventory, finance | Auto replenishment |
| Supplier Management | Track supplier performance | Contacts, terms, pricing, reliability | Supplier records | Supplier scorecards | Purchasing, finance | Supplier portal |
| Customer Management | Build customer history | Profiles, purchase history, returns | Customer details, sales | Customer reports | Sales, loyalty | CRM, loyalty tiers |
| Finance | Track money and profitability | Income, expenses, cash flow, closing | Sales, purchases, expenses | P&L, cash flow | All modules | Accounting integration |
| Expenses | Control operating costs | Expense categories, approvals, evidence | Bills, receipts | Expense reports | Finance, branches | Budget control |
| Bank | Reconcile deposits and payments | Accounts, deposits, withdrawals | Bank entries | Reconciliation | Finance, cash closing | Bank feeds |
| Rental | Manage properties and tenants | Agreements, rent, due dates | Tenant and property data | Rental reports | Finance | Maintenance planning |
| Agriculture | Manage coconut plantation | Trees, harvest, labor, sales | Harvest and expense data | Yield reports | Finance | Crop forecasting |
| Reports | Convert operations into insight | Standard reports, filters, exports | Transaction data | Management reports | All modules | BI analytics |
| Dashboard | Give instant owner visibility | KPIs, alerts, branch status | Live data | Executive view | All modules | AI recommendations |
| Notifications | Push urgent exceptions | Alerts, approvals, reminders | Trigger events | Messages | Dashboard, mobile app | Smart escalation |
| Settings | Configure business rules | Branches, categories, permissions | Admin setup | System behavior | All modules | Multi-company support |
| Audit Logs | Preserve accountability | User activity, changes, approvals | System actions | Investigation trail | Security, all modules | Risk scoring |
| System Administration | Manage users and system health | Users, access, backups | Admin actions | Secure operation | Security | Enterprise IT controls |

---

# 5. User Roles

## Permission Philosophy

Users should only access what they need to perform their duties. High-risk actions require approval, evidence, and audit trails.

| Role | View | Create | Edit | Delete | Approve | Reject |
|---|---|---|---|---|---|---|
| Owner | All branches, finance, reports, audit logs | Strategic records | All high-level settings | Restricted master data only | All approvals | All approvals |
| General Manager | Operations, branch performance, staff | Operational plans | Branch and staff data | Limited inactive records | Medium/high operational approvals | Operational requests |
| Branch Manager | Own branch sales, stock, staff, cash | Transfers, expenses, attendance corrections | Own branch records | No sales deletion | Discounts, refunds, closing, leave | Own branch requests |
| Supervisor | Shift data, limited stock, sales | Discount requests, return checks | Limited shift corrections | None | Low discounts, shift actions | Low requests |
| Cashier | POS, own transactions | Sales, payment records, return requests | Current transaction before completion | None | None except own allowed discounts | None |
| Sales Assistant | Product lookup, availability | Customer assistance notes | None | None | None | None |
| Warehouse Staff | Warehouse stock, picking lists | Receiving entries, transfer packing | Before approval only | None | None | None |
| Accountant | Finance, cash, supplier payable, payroll | Expenses, finance entries | Finance entries before closing | No operational deletion | Financial closing drafts | Incorrect submissions |
| Purchasing Officer | Suppliers, stock needs, purchase history | Purchase requests, supplier records | Supplier prices, draft orders | None | Low-value purchase requests if authorized | Supplier quote options |
| IT Administrator | Users, system health, logs | Users, settings | Technical settings | No business transaction deletion | Access changes within policy | Access requests |
| Admin | Configured administrative scope | Master data | Master data | Limited inactive records | Configured approvals | Configured requests |

## High-Risk Actions

| Action | Minimum Control |
|---|---|
| Delete transaction | Prohibited; use reversal instead |
| Change price | Approval and effective date |
| Refund cash | Manager approval above threshold |
| Stock adjustment | Evidence and approval |
| Supplier payment | Accountant preparation and owner approval above threshold |
| Payroll approval | Owner or finance director |
| User permission change | IT admin plus owner visibility |

---

# 6. Inventory Philosophy

## Inventory Objective

STD Group should know what stock exists, where it is, what it cost, how fast it sells, who moved it, and whether it is profitable.

## SKU System

Recommended SKU pattern:

```text
DEPT-CAT-BRAND-ITEM-VARIANT-SIZE-COLOR
```

Example:

```text
CLO-SHT-NIKE-001-M-BLK
```

SKU rules:

1. Every sellable item has one unique SKU.
2. Size and color differences require separate SKUs.
3. Supplier codes are recorded but do not replace internal SKU.
4. SKU naming must remain stable even if price changes.
5. Discontinued SKUs are inactive, not reused.

## Barcode Strategy

1. Use supplier barcodes when reliable and unique.
2. Generate internal barcodes for local, loose, bundled, or unbarcoded items.
3. Barcode must be mandatory for high-volume retail billing.
4. Duplicate barcode detection is mandatory.
5. Future barcode labels should support QR or RFID mapping.

## Category and Department Structure

```text
Department
  Category
    Subcategory
      Brand
        Product
          Variant
```

Examples:

| Department | Category | Subcategory |
|---|---|---|
| Clothing | Men | Shirts |
| Clothing | Women | Dresses |
| General Retail | Household | Cleaning |
| General Retail | Grocery | Dry Goods |
| Agriculture | Coconut | Harvest Output |

## Location Coding

Branch location format:

```text
BRANCH-FLOOR-ZONE-RACK-SHELF-BIN
```

Warehouse location format:

```text
WH-ZONE-AISLE-RACK-SHELF-BIN
```

Example:

```text
MAIN-F2-MENS-R03-S02-B01
```

## Warehouse Zones

| Zone | Purpose |
|---|---|
| Receiving | New goods waiting for verification |
| Quality Check | Damaged, mismatched, or pending goods |
| Bulk Storage | Cartons and reserve stock |
| Picking | Fast-moving branch replenishment |
| Dispatch | Packed transfers waiting to leave |
| Returns | Customer and branch returns |
| Damaged | Unsellable or supplier return stock |
| Dead Stock | Slow/non-moving clearance stock |

## Stock Level Strategy

| Concept | Meaning | Owner Benefit |
|---|---|---|
| Minimum Stock | Lowest acceptable level before reorder | Prevents lost sales |
| Maximum Stock | Highest desired quantity | Prevents overbuying |
| Reorder Point | Trigger quantity for purchase | Automates purchasing discipline |
| Dead Stock | No meaningful sales after defined period | Releases trapped cash |
| Fast Moving | High sales velocity | Prioritize replenishment |
| Slow Moving | Low sales velocity | Discount, transfer, or stop buying |
| ABC Analysis | Classifies stock by value and importance | Focuses control on high-impact items |
| FIFO | First in, first out | Reduces aging, damage, expiry |

## ABC Analysis

| Class | Description | Control Level |
|---|---|---|
| A | Highest value or most important products | Frequent audit, strict approval |
| B | Moderate value products | Monthly review |
| C | Low value products | Efficient bulk control |

## Stock Transfers

Transfers should be treated like controlled internal sales:

1. Request.
2. Approval.
3. Picking.
4. Dispatch.
5. In-transit tracking.
6. Receiving confirmation.
7. Variance investigation.

## Stock Audits

| Audit Type | Frequency | Scope |
|---|---|---|
| Daily spot check | Daily | High-value or high-risk items |
| Cycle count | Weekly | Selected categories |
| Monthly audit | Monthly | Branch-level stock review |
| Annual audit | Yearly | Full financial inventory valuation |

## RFID Readiness

STD Group does not need RFID in v1, but should design product, location, and movement records so RFID can be added later without changing the business model.

---

# 7. Sales System

## Sales Operation Objective

The sales system must make billing fast, stock accurate, cash controlled, and exceptions visible to the owner.

## Billing Workflow

```text
Scan Items -> Confirm Price -> Apply Allowed Discount -> Select Payment -> Complete Sale -> Print/Send Receipt -> Reduce Stock -> Update Dashboard
```

## Payment Methods

| Method | Control |
|---|---|
| Cash | Cashier float, denomination count, closing reconciliation |
| Card | Terminal settlement reference |
| QR Payment | Transaction reference and settlement check |
| Bank Transfer | Proof and bank reconciliation |
| Multiple Payment | Split payment must show exact allocation |
| Gift Card | Future liability tracking |
| Loyalty Points | Future earning and redemption control |

## Discounts

Discount levels should be controlled by role:

| Level | Example Limit | Approver |
|---|---|---|
| Cashier | Very small discount | Automatic within limit |
| Supervisor | Moderate discount | Supervisor PIN/approval |
| Branch Manager | Higher branch discount | Manager approval |
| Owner | Margin-impacting discount | Remote approval |

## Returns, Refunds, and Exchanges

| Action | Business Rule |
|---|---|
| Return | Linked to original sale where possible |
| Refund | Follows original payment method where possible |
| Exchange | New sale and return are both recorded |
| Damaged return | Goes to damaged or supplier return stock |
| No receipt | Manager approval required |

## Layaway

Optional future feature for clothing or high-value items:

1. Customer pays deposit.
2. Item is reserved for limited period.
3. Balance payment completes sale.
4. Expired layaway follows cancellation policy.

---

# 8. Finance

## Finance Objective

Finance must show whether the business is making money, where cash is, what liabilities exist, and whether branches are financially healthy.

## Financial Areas

| Area | What Must Be Tracked |
|---|---|
| Income | Sales, rental income, agriculture income, wholesale income |
| Expenses | Rent, salaries, utilities, transport, repairs, supplies, marketing |
| Profit | Gross profit, net profit, branch profit, category profit |
| Cash Flow | Cash in, cash out, bank position, pending deposits |
| Bank | Deposits, withdrawals, transfers, reconciliations |
| Loans | Principal, interest, due dates, repayment history |
| Assets | Stock, property, equipment, vehicles, plantation assets |
| Liabilities | Supplier payables, loans, deposits, unpaid expenses |

## Monthly Closing

1. Sales totals are finalized.
2. Cash differences are resolved.
3. Supplier invoices are checked.
4. Expenses are categorized.
5. Payroll is posted.
6. Stock valuation is reviewed.
7. Rental and agriculture income are included.
8. Profit and cash flow reports are approved.

## Annual Closing

1. Full stock audit.
2. Asset review.
3. Liability confirmation.
4. Supplier balance confirmation.
5. Tax and statutory preparation.
6. Final annual performance report.

---

# 9. Rental Management

## Objective

Rental operations should become a predictable, low-leakage income stream visible to the owner.

| Component | Design |
|---|---|
| Tenant | Name, contact, ID, emergency contact |
| Agreement | Start date, end date, rent, deposit, escalation, terms |
| Rent | Monthly charge, due date, payment status |
| Late Payments | Grace period, penalty, reminders, escalation |
| Maintenance | Request, cost, vendor, status, evidence |
| History | Tenant payment history, complaints, renewals |
| Reports | Income, overdue, property profit, maintenance cost |

## Rental Workflow

```text
Agreement Created -> Monthly Rent Due -> Reminder -> Payment Received -> Receipt Issued -> Overdue Escalation if Unpaid -> Owner Report
```

---

# 10. Agriculture

## Objective

The coconut plantation should be managed as a business unit with yield, income, expenses, and profitability.

| Area | What to Track |
|---|---|
| Trees | Count, age group, location, condition |
| Harvest | Date, quantity, quality, buyer, price |
| Expenses | Labor, fertilizer, tools, transport, maintenance |
| Income | Coconut sales, by-products, internal consumption valuation |
| Workers | Attendance, task, payment |
| Equipment | Tools, machines, repairs |
| Yield Reports | Yield per harvest, season, area, worker group |
| Season Planning | Fertilizer schedule, expected harvest, labor needs |

## Harvest Workflow

```text
Plan Harvest -> Assign Workers -> Record Quantity -> Record Sale or Storage -> Record Expenses -> Calculate Profit -> Report Yield Trend
```

---

# 11. Reports

## Reporting Philosophy

Reports should not only show history. They should help the owner decide what to do next.

| Frequency | Reports |
|---|---|
| Daily | Sales summary, cash closing, branch status, refunds, discounts, attendance, low stock |
| Weekly | Sales by category, staff performance, supplier orders, stock transfers, expense summary |
| Monthly | Profit and loss, stock valuation, branch comparison, payroll, supplier performance, dead stock |
| Quarterly | Growth trend, category strategy, cash flow, rental profitability, agriculture yield |
| Yearly | Annual profit, tax support, branch ranking, asset summary, expansion readiness |

## Core Management Reports

| Report | Purpose |
|---|---|
| Branch Comparison | Identify best and worst branches |
| Top Products | Know what to reorder and promote |
| Dead Stock | Release cash from unsold inventory |
| Employee Performance | Reward strong staff and correct weak behavior |
| Supplier Performance | Improve purchasing decisions |
| Customer Analysis | Understand repeat customers and return behavior |
| Cash Flow | Protect liquidity |
| Profit Analysis | Understand true business health |
| Inventory Valuation | Know capital tied in stock |
| Rental Income | Track property performance |
| Agriculture Income | Track plantation profitability |

---

# 12. Owner Dashboard

## Five-Second Dashboard

Within five seconds, the owner should know:

1. Are all branches open and operating?
2. How much has been sold today?
3. How much cash should be available?
4. Which branch has a problem?
5. What needs owner approval?
6. Which stock or supplier issue can hurt sales?
7. Is the business making money this month?

## Primary KPIs

| KPI | Meaning |
|---|---|
| Today Sales | Total live sales across branches |
| Branch Sales Ranking | Best and worst branch today |
| Gross Profit Estimate | Sales minus estimated cost |
| Cash Position | Expected cash, card, QR, bank transfer |
| Open Alerts | Problems needing attention |
| Pending Approvals | Discounts, refunds, purchases, salary, adjustments |
| Low Stock Items | Products that may cause lost sales |
| Dead Stock Value | Cash trapped in slow inventory |
| Attendance Status | Present, absent, late employees |
| Monthly Profit Trend | Whether the month is improving or declining |

## Alerts

| Alert | Trigger |
|---|---|
| Branch not opened | Opening time passed |
| Cash shortage | Closing variance above threshold |
| High discount | Discount above normal pattern |
| Unusual refund | Refund frequency or value spike |
| Stockout risk | Fast-moving item below minimum stock |
| Supplier delay | Purchase order late |
| Attendance issue | Key employee absent or late |
| Rental overdue | Rent unpaid after due date |
| Agriculture cost spike | Harvest expenses above expected level |

---

# 13. Mobile App

## Owner Mobile App Objective

The mobile app should allow the owner to approve, monitor, and intervene without visiting branches.

## Required Features

| Feature | Purpose |
|---|---|
| Live Sales | See today sales by branch and category |
| Notifications | Receive urgent exceptions |
| Employee Attendance | Know who is present, absent, or late |
| Cash Position | View expected cash and closing status |
| Stock Alerts | See low stock, dead stock, transfer issues |
| Branch Status | Open, closed, late, abnormal activity |
| Approval Requests | Approve discounts, refunds, purchases, payroll, adjustments |
| Report Snapshot | Daily and monthly summary |
| Rental Alerts | Overdue rent and maintenance issues |
| Agriculture Snapshot | Latest harvest, income, and expense |

## Mobile Approval Rules

1. Approval request must show amount, reason, requester, branch, evidence, and risk.
2. Owner can approve, reject, or request more information.
3. Every decision is logged.
4. Repeated approvals for same issue should become a management report.

---

# 14. Security

## Security Objective

Protect money, stock, customer trust, employee data, and business continuity.

## Authentication

1. Unique user account for every employee.
2. No shared cashier or manager accounts.
3. Strong password policy.
4. Optional PIN for POS approvals.
5. Multi-factor authentication for owner, accountant, and administrators.

## Authorization

1. Role-based permissions.
2. Branch-based access.
3. Approval limits by value and risk.
4. Sensitive data restricted to authorized users.
5. Temporary access must expire automatically.

## Audit Logs

Audit logs must record:

1. Who performed the action.
2. What changed.
3. When it happened.
4. Which branch or module was affected.
5. Previous and new value for sensitive changes.
6. Approval or rejection decision.

## Backups and Recovery

| Area | Requirement |
|---|---|
| Backup Frequency | Daily minimum; more frequent for sales data |
| Backup Location | Separate secure location/cloud |
| Recovery Test | Scheduled test restores |
| Disaster Plan | Branch can continue limited sales during outage |
| Data Retention | Business, tax, payroll, and audit requirements |

## Approval Levels

| Approval Type | Low | Medium | High |
|---|---|---|---|
| Discount | Cashier/Supervisor | Branch Manager | Owner |
| Refund | Supervisor | Branch Manager | Owner |
| Purchase | Purchasing Officer | General Manager | Owner |
| Stock Adjustment | Branch Manager | General Manager | Owner |
| Payroll | Accountant | Finance Director | Owner |
| User Access | IT Admin | General Manager | Owner |

---

# 15. Scalability

## Scalability Principle

The system must support growth by adding branches, warehouses, users, roles, and channels without changing the core operating model.

| Scale | Operating Model |
|---|---|
| 2 branches | Owner dashboard, branch controls, stock accuracy |
| 5 branches | General manager, standardized SOPs, central purchasing |
| 10 branches | Central warehouse, branch comparison, formal HR/payroll |
| 25 branches | Regional managers, internal audit, supplier contracts |
| 50 branches | Distribution planning, automated replenishment, BI dashboards |
| 100 branches | Enterprise governance, AI forecasting, advanced security, regional warehouses |

## Scalability Requirements

1. Every branch uses the same product master.
2. Every branch follows the same cash closing process.
3. Every stock movement is traceable.
4. Every employee has a role and branch assignment.
5. Reports can compare branch, region, category, and period.
6. Approval thresholds can change as the company grows.
7. Warehouse model can support multiple branches and future regions.

---

# 16. Future Roadmap

## Year 1: Control Foundation

1. Standardize product master, barcode, category, and branch setup.
2. Implement POS discipline, daily cash closing, and stock receiving controls.
3. Create owner dashboard and mobile alerts.
4. Introduce attendance and salary preparation.
5. Begin monthly stock audit process.

## Year 2: Centralization

1. Build central purchasing discipline.
2. Formalize supplier scorecards.
3. Improve warehouse and stock transfer operations.
4. Introduce customer records and basic loyalty planning.
5. Add rental and agriculture reporting.

## Year 3: Growth Readiness

1. Prepare branch-opening playbook.
2. Add regional-style reporting even before regions exist.
3. Improve forecasting and reorder planning.
4. Introduce stronger internal audit.
5. Launch early wholesale controls.

## Year 5: Multi-Branch Chain

1. Operate 10+ branches with central warehouse.
2. Launch online store integrated with stock controls.
3. Use customer loyalty and promotions.
4. Establish department heads.
5. Use advanced analytics for purchasing and stock planning.

## Year 10: Enterprise Retail Group

1. Operate retail, wholesale, online, rental, and agriculture as managed divisions.
2. Add AI-assisted demand forecasting.
3. Use automated replenishment.
4. Expand regional management.
5. Prepare for 50-100 branch scale.

---

# 17. Best Practices Inspired by Leading Retailers

## Walmart

| Practice | STD Group Adaptation |
|---|---|
| Strong supply chain control | Central purchasing and warehouse before major expansion |
| Data-driven replenishment | Reorder alerts and fast-moving product reports |
| Everyday operational discipline | Standard opening, closing, cash, and stock processes |

## Costco

| Practice | STD Group Adaptation |
|---|---|
| Limited but strong product selection | Focus on profitable, fast-moving SKUs |
| Supplier negotiation power | Build purchase volume records for better terms |
| Membership loyalty | Future loyalty program for repeat customers |

## IKEA

| Practice | STD Group Adaptation |
|---|---|
| Product coding and location discipline | Strong SKU, rack, shelf, and warehouse coding |
| Self-service supported by clear layout | Better branch layout and product findability |
| Flat-pack/logistics thinking | Efficient storage and transfer processes |

## Amazon

| Practice | STD Group Adaptation |
|---|---|
| Real-time operational visibility | Owner live dashboard and mobile alerts |
| Automation and exception handling | Alerts for cash, stock, refunds, late suppliers |
| Customer behavior analytics | Future customer analysis and online personalization |

## Cargills and Arpico

| Practice | STD Group Adaptation |
|---|---|
| Sri Lankan retail network discipline | Branch standardization for local conditions |
| Multi-category retailing | Clothing, general retail, agriculture, rental, and wholesale reporting |
| Local payment methods | Cash, card, QR, bank transfer, and future loyalty support |

---

# Master Design Decisions

| Decision | Reason |
|---|---|
| Owner dashboard first | Remote management is the central goal |
| Standardized SKU and barcode model | Prevents inventory chaos during growth |
| No transaction deletion | Protects auditability and trust |
| Approval thresholds | Allows control without slowing normal work |
| Branch comparison reports | Makes managers accountable |
| Central purchasing roadmap | Improves supplier power and cost control |
| Warehouse readiness | Required before 10+ branch expansion |
| Rental and agriculture included | STD Group is a diversified business, not only retail |
| Mobile approvals | Owner can manage without being physically present |
| Future RFID/AI readiness | Avoids redesign when the company grows |

---

# Implementation Guidance for Future Developers

Developers should treat this blueprint as the business source of truth. Before building any software feature, they should identify:

1. Which business process it supports.
2. Which user role uses it.
3. Which approval or audit control applies.
4. Which owner dashboard or report output it improves.
5. Whether it helps remote management.

Features that do not improve control, visibility, accountability, scalability, or decision-making should be deferred.

---

# Final Operating Model

STD Group should become a system-led business. The owner should not need to visit shops to know whether sales are strong, stock is accurate, cash is safe, employees are present, suppliers are performing, rent is collected, or the plantation is profitable.

The first version of the business system must therefore be designed less like a simple POS and more like the foundation of a future Sri Lankan retail enterprise.
