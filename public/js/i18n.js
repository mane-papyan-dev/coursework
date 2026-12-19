/* i18n.js — English / Armenian switcher.
   Translates the page text at runtime (no HTML changes needed), including dialogs and toasts
   that other scripts add later. Pick a language with the EN | ՀԱՅ switch in the top bar.
   To add or fix a translation, edit the HY dictionary or PATTERNS below. */
(function () {
  "use strict";

  var HY = {
    /* people + product names (data) */
    "Mane Papyan": "Մանե Պապյան", "Aram Karapetyan": "Արամ Կարապետյան", "Lilit Movsisyan": "Լիլիթ Մովսիսյան", "Narek Sargsyan": "Նարեկ Սարգսյան",
    "Anna Poghosyan": "Աննա Պողոսյան", "Elen Badamyan": "Էլեն Բադամյան", "Milena Mnatsakanyan": "Միլենա Մնացականյան", "Sona Petrosyan": "Սոնա Պետրոսյան",
    "Ani Hakobyan": "Անի Հակոբյան", "David Petrosyan": "Դավիթ Պետրոսյան", "Karen Grigoryan": "Կարեն Գրիգորյան", "Arsen Hakobyan": "Արսեն Հակոբյան",
    "Aram K.": "Արամ Կ.", "Mane P.": "Մանե Պ.", "MP": "ՄՊ", "AK": "ԱԿ",
    "Barcode Scanner": "Շտրիխկոդի սկաներ", "Desk Lamp": "Սեղանի լամպ", "Ergonomic Chair": "Էրգոնոմիկ աթոռ", "Monitor Stand": "Մոնիտորի տակդիր",
    "Packing Tape": "Փաթեթավորման ժապավեն", "Thermal Labels": "Ջերմային պիտակներ", "USB-C Hub": "USB-C հաբ", "Wireless Keyboard": "Անլար ստեղնաշար",

    /* navigation + page titles */
    "Dashboard": "Վահանակ", "Products": "Ապրանքներ", "Inventory": "Պաշարներ", "Warehouses": "Պահեստներ",
    "Purchases": "Գնումներ", "Vendors": "Մատակարարներ", "Customers": "Հաճախորդներ", "Sales": "Վաճառքներ",
    "Statistics": "Վիճակագրություն", "Reports": "Հաշվետվություններ", "Users": "Օգտատերեր", "Categories": "Կատեգորիաներ",
    "INVENTORY MANAGEMENT": "ՊԱՇԱՐՆԵՐԻ ԿԱՌԱՎԱՐՈՒՄ", "Inventory & business management": "Պաշարների և բիզնեսի կառավարում",
    "Business performance": "Բիզնեսի արդյունավետություն", "Reports & exports": "Հաշվետվություններ և արտահանում",
    "Users & roles": "Օգտատերեր և դերեր", "Users & Roles": "Օգտատերեր և դերեր", "Sales transactions": "Վաճառքի գործարքներ",
    "Warehouse inventory": "Պահեստային պաշարներ", "Edit Product": "Խմբագրել ապրանքը", "Add Product": "Ավելացնել ապրանք",
    "Product catalog": "Ապրանքների կատալոգ", "Customers directory": "Հաճախորդների ցուցակ", "Vendors directory": "Մատակարարների ցուցակ",
    "Category list": "Կատեգորիաների ցանկ", "Team members": "Թիմի անդամներ", "Role permissions": "Դերերի թույլտվություններ",
    "Purchase history": "Գնումների պատմություն", "Transaction history": "Գործարքների պատմություն", "Report history": "Հաշվետվությունների պատմություն",
    "Report configuration": "Հաշվետվության կարգավորումներ", "Warehouse locations": "Պահեստների վայրեր", "Product quantities": "Ապրանքների քանակներ",
    "Recent stock movements": "Պաշարի վերջին շարժումներ", "Recent sales": "Վերջին վաճառքները", "Recent customer accounts": "Հաճախորդների վերջին հաշիվներ",
    "Most sold products": "Ամենաշատ վաճառվող ապրանքներ", "Sales by category": "Վաճառքներ ըստ կատեգորիաների", "Sales trend": "Վաճառքի միտում",
    "Sales over time": "Վաճառքները ժամանակի ընթացքում", "Share of revenue": "Եկամտի բաժին", "Selected month": "Ընտրված ամիս",
    "Inventory statistics": "Պաշարների վիճակագրություն", "Payment statistics": "Վճարումների վիճակագրություն",
    "Inventory, stock levels, and sales at a glance.": "Պաշարներ, մնացորդներ և վաճառքներ մեկ հայացքով։",
    "Product information": "Տեղեկություն ապրանքի մասին", "Record details": "Գրառման մանրամասներ", "Before you save": "Պահպանելուց առաջ",
    "Transaction details": "Գործարքի մանրամասներ", "Payment history": "Վճարումների պատմություն", "Audit trail": "Աուդիտի հետք",
    "Record payment": "Գրանցել վճարում", "Record Payment": "Գրանցել վճարում", "After this payment": "Այս վճարումից հետո",

    /* table headers */
    "ACTION": "ԳՈՐԾՈՂՈՒԹՅՈՒՆ", "ACTIONS": "ԳՈՐԾՈՂՈՒԹՅՈՒՆՆԵՐ", "AMOUNT": "ԳՈՒՄԱՐ", "BALANCE DUE": "ՊԱՐՏՔ", "BY": "ԿԱՏԱՐՈՂ",
    "CATEGORY": "ԿԱՏԵԳՈՐԻԱ", "CHANGE": "ՓՈՓՈԽՈՒԹՅՈՒՆ", "CODE": "ԿՈԴ", "CONTACT": "ԿՈՆՏԱԿՏ", "CUSTOMER": "ՀԱՃԱԽՈՐԴ", "DATE": "ԱՄՍԱԹԻՎ",
    "DESCRIPTION": "ՆԿԱՐԱԳՐՈՒԹՅՈՒՆ", "DOWNLOAD": "ՆԵՐԲԵՌՆՈՒՄ", "EMAIL": "ԷԼ. ՓՈՍՏ", "GENERATED": "ՍՏԵՂԾՎԵԼ Է", "ITEMS": "ԱՊՐԱՆՔՆԵՐ",
    "LOCATION": "ՏԵՂԱԿԱՅՈՒԹՅՈՒՆ", "MANAGER": "ՂԵԿԱՎԱՐ", "METHOD": "ԵՂԱՆԱԿ", "NAME": "ԱՆՈՒՆ", "ORDER ID": "ՊԱՏՎԵՐԻ №", "PAYMENT": "ՎՃԱՐՈՒՄ",
    "PERIOD": "ԺԱՄԿԵՏ", "PHONE": "ՀԵՌԱԽՈՍ", "PRICE": "ԳԻՆ", "PRODUCT": "ԱՊՐԱՆՔ", "PRODUCTS": "ԱՊՐԱՆՔՆԵՐ", "PURCHASE": "ԳՆՈՒՄ", "QTY": "ՔԱՆԱԿ",
    "QUANTITY": "ՔԱՆԱԿ", "REASON": "ՊԱՏՃԱՌ", "RECORDED BY": "ԳՐԱՆՑԵԼ Է", "REFERENCE": "ՀՂՈՒՄ", "REPORT": "ՀԱՇՎԵՏՎՈՒԹՅՈՒՆ", "REVENUE": "ԵԿԱՄՈՒՏ",
    "ROLE": "ԴԵՐ", "SALE ID": "ՎԱՃԱՌՔԻ №", "SALES": "ՎԱՃԱՌՔՆԵՐ", "SECTION / CAPABILITY": "ԲԱԺԻՆ / ՀՆԱՐԱՎՈՐՈՒԹՅՈՒՆ", "SHARE": "ԲԱԺԻՆ", "SKU": "SKU",
    "STATUS": "ԿԱՐԳԱՎԻՃԱԿ", "STOCK": "ՊԱՇԱՐ", "SUPPLIER": "ՄԱՏԱԿԱՐԱՐ", "TOTAL": "ԸՆԴԱՄԵՆԸ", "TOTAL PRICE": "ԸՆԴՀԱՆՈՒՐ ԳԻՆ", "UNIT PRICE": "ՄԻԱՎՈՐԻ ԳԻՆ",
    "UNITS": "ՄԻԱՎՈՐՆԵՐ", "VENDOR": "ՄԱՏԱԿԱՐԱՐ", "WAREHOUSE": "ՊԱՀԵՍՏ", "WAREHOUSE WORKER": "ՊԱՀԵՍՏԱՅԻՆ ԱՇԽԱՏԱԿԻՑ",

    /* buttons + actions */
    "+ Add Product": "+ Ավելացնել ապրանք", "+ Add User": "+ Ավելացնել օգտատեր", "+ Add customer": "+ Ավելացնել հաճախորդ",
    "+ Add purchase": "+ Ավելացնել գնում", "+ Add vendor": "+ Ավելացնել մատակարար", "+ Add warehouse": "+ Ավելացնել պահեստ",
    "Add category": "Ավելացնել կատեգորիա", "Add stock": "Ավելացնել պաշար", "Add user": "Ավելացնել օգտատեր", "Adjust": "Ճշգրտել",
    "Cancel": "Չեղարկել", "Close": "Փակել", "Create account": "Ստեղծել հաշիվ", "Delete": "Ջնջել", "Edit": "Խմբագրել", "View": "Դիտել",
    "Download Excel": "Ներբեռնել Excel", "Download Invoice": "Ներբեռնել հաշիվ-ապրանքագիրը", "Download PDF": "Ներբեռնել PDF",
    "Generate Report": "Ստեղծել հաշվետվություն", "Manage categories": "Կառավարել կատեգորիաները", "Next": "Հաջորդ", "Previous": "Նախորդ",
    "Remove stock": "Հանել պաշար", "Review replenishment": "Վերանայել համալրումը", "Save Product": "Պահպանել ապրանքը", "Save User": "Պահպանել օգտատիրոջը",
    "Save changes": "Պահպանել փոփոխությունները", "Search": "Որոնում", "Send reset link": "Ուղարկել վերականգնման հղում", "Set quantity": "Սահմանել քանակ",
    "Sign in": "Մուտք", "Transfer stock": "Փոխանցել պաշար", "View purchases": "Դիտել գնումները", "View sales": "Դիտել վաճառքները",
    "← Back to Products": "← Վերադառնալ ապրանքներին", "← Back to Sales": "← Վերադառնալ վաճառքներին", "Back to sign in": "Վերադառնալ մուտքին",
    "Create an account": "Ստեղծել հաշիվ", "Forgot password?": "Մոռացե՞լ եք գաղտնաբառը",

    /* labels + fields */
    "Amount ($) *": "Գումար ($) *", "Amount paid": "Վճարված գումար", "Available at source": "Հասանելի է աղբյուրում", "Category": "Կատեգորիա",
    "Category *": "Կատեգորիա *", "Confirm password": "Հաստատեք գաղտնաբառը", "Created by": "Ստեղծել է", "Customer": "Հաճախորդ", "Date": "Ամսաթիվ",
    "Date range": "Ամսաթվերի միջակայք", "Day": "Օր", "Week": "Շաբաթ", "Month": "Ամիս", "Year": "Տարի", "Description": "Նկարագրություն",
    "Due date": "Վճարման ժամկետ", "Email address": "Էլ. հասցե", "Email address *": "Էլ. հասցե *", "Email or username": "Էլ. հասցե կամ օգտանուն",
    "End date *": "Ավարտի ամսաթիվ *", "Start date *": "Սկզբի ամսաթիվ *", "Export formats": "Արտահանման ձևաչափեր", "From warehouse *": "Պահեստից *",
    "To warehouse *": "Դեպի պահեստ *", "Warehouse *": "Պահեստ *", "Full name": "Լրիվ անուն", "Full name *": "Լրիվ անուն *", "Method *": "Եղանակ *",
    "Notes": "Նշումներ", "Password": "Գաղտնաբառ", "Payment": "Վճարում", "Payment date *": "Վճարման ամսաթիվ *", "Payment status": "Վճարման կարգավիճակ",
    "Pending balance": "Սպասվող մնացորդ", "Price ($) *": "Գին ($) *", "Product": "Ապրանք", "Product SKU": "Ապրանքի SKU", "Product name *": "Ապրանքի անվանումը *",
    "Quantity *": "Քանակ *", "Quantity to transfer *": "Փոխանցվող քանակ *", "Quantity to add *": "Ավելացվող քանակ *", "Quantity to remove *": "Հանվող քանակ *",
    "New quantity *": "Նոր քանակ *", "New quantity at warehouse": "Նոր քանակը պահեստում", "Remaining at source": "Մնացորդ աղբյուրում",
    "Recorded by Mane Papyan": "Գրանցել է Մանե Պապյանը", "Reference": "Հղում", "Reference / note": "Հղում / նշում", "Registered by": "Գրանցել է",
    "Report type": "Հաշվետվության տեսակ", "Role": "Դեր", "Role *": "Դեր *", "Sale total": "Վաճառքի ընդհանուր գումար", "Select category": "Ընտրեք կատեգորիա",
    "Select supplier": "Ընտրեք մատակարար", "Sign in as": "Մուտք գործել որպես", "Status": "Կարգավիճակ", "Status *": "Կարգավիճակ *", "Stock status": "Պաշարի կարգավիճակ",
    "Supplier": "Մատակարար", "Supplier *": "Մատակարար *", "Username": "Օգտանուն", "Current stock": "Ընթացիկ պաշար", "Opening stock": "Սկզբնական պաշար",
    "Whole units only.": "Միայն ամբողջ միավորներ։", "Unit selling price in USD.": "Միավորի վաճառքի գինը՝ ԱՄՆ դոլարով։",
    "Category name": "Կատեգորիայի անվանումը", "Customer name": "Հաճախորդի անունը", "Phone": "Հեռախոս", "Vendor name": "Մատակարարի անվանումը",
    "Contact person": "Կոնտակտային անձ", "Warehouse name": "Պահեստի անվանումը", "Code": "Կոդ", "Location": "Տեղակայություն", "Manager": "Ղեկավար",
    "Vendor": "Մատակարար", "Warehouse": "Պահեստ", "Quantity × unit cost": "Քանակ × միավորի արժեք", "Purchase status": "Գնման կարգավիճակ",
    "Vendor / warehouse": "Մատակարար / պահեստ", "Items": "Ապրանքներ", "Purchase total": "Գնման ընդհանուր գումար", "Receiving status": "Ստացման կարգավիճակ",
    "Email": "Էլ. փոստ", "Search customers...": "Որոնել հաճախորդներ...",

    /* statuses + words */
    "Active": "Ակտիվ", "Inactive": "Ոչ ակտիվ", "Active vendors": "Ակտիվ մատակարարներ", "Allowed": "Թույլատրված", "Not permitted": "Արգելված է",
    "Full access": "Լիարժեք հասանելիություն", "All access": "Լիարժեք հասանելիություն", "In stock": "Առկա է", "Low stock": "Քիչ պաշար",
    "Out of stock": "Պաշարը սպառված է", "In transit": "Ճանապարհին", "Received": "Ստացված", "Draft": "Սևագիր", "Paid": "Վճարված",
    "Partially Paid": "Մասնակի վճարված", "Unpaid": "Չվճարված", "Pending": "Սպասվող", "Ready": "Պատրաստ է", "Delivery": "Առաքում",
    "Bank transfer": "Բանկային փոխանցում", "Card": "Քարտ", "Cash": "Կանխիկ", "Unchanged": "Անփոփոխ", "Assigned on save": "Կտրվի պահպանելիս",
    "Manager · All access": "Ղեկավար · Լիարժեք հասանելիություն", "Warehouse Worker": "Պահեստային աշխատակից", "Warehouse worker": "Պահեստային աշխատակից",
    "Business owner": "Բիզնեսի սեփականատեր", "Business owner · All access": "Բիզնեսի սեփականատեր · Լիարժեք հասանելիություն",
    "All categories": "Բոլոր կատեգորիաները", "All roles": "Բոլոր դերերը", "All statuses": "Բոլոր կարգավիճակները", "All suppliers": "Բոլոր մատակարարները",
    "All locations active": "Բոլոր վայրերն ակտիվ են", "All products": "Բոլոր ապրանքները", "All access.": "Լիարժեք հասանելիություն։",
    "Electronics": "Էլեկտրոնիկա", "Office": "Գրասենյակ", "Packaging": "Փաթեթավորում", "Accessories": "Պարագաներ",
    "Main warehouse": "Գլխավոր պահեստ", "North warehouse": "Հյուսիսային պահեստ", "South warehouse": "Հարավային պահեստ", "Retail stockroom": "Մանրածախ պահեստ",
    "Yerevan": "Երևան", "Gyumri": "Գյումրի", "Vanadzor": "Վանաձոր", "Kentron": "Կենտրոն", "Shengavit": "Շենգավիթ", "Industrial zone": "Արդյունաբերական գոտի",
    "East district": "Արևելյան թաղամաս", "units left": "միավոր մնաց", "Last 30 days": "Վերջին 30 օրը", "Last 7 days": "Վերջին 7 օրը",
    "This month to date": "Այս ամիս մինչ օրս", "Purchases this month": "Այս ամսվա գնումներ",
    "Electronic devices and peripherals": "Էլեկտրոնային սարքեր և ծայրամասային սարքավորումներ", "Furniture and office essentials": "Կահույք և գրասենյակային անհրաժեշտ իրեր",
    "Labels, tape and shipping materials": "Պիտակներ, սոսնձաժապավեն և փաթեթավորման նյութեր", "Unassigned accessories and cables": "Չդասակարգված պարագաներ և մալուխներ",
    "Input devices and desktop accessories": "Մուտքագրման սարքեր և սեղանի պարագաներ", "Computer peripherals": "Համակարգչային ծայրամասային սարքեր",

    /* summaries + cards */
    "Across all customers": "Բոլոր հաճախորդներով", "Across your vendor network": "Ձեր մատակարարների ցանցում", "Across your warehouse network": "Ձեր պահեստների ցանցում",
    "Approved suppliers": "Հաստատված մատակարարներ", "Availability": "Հասանելիություն", "Awaiting delivery": "Սպասում է առաքման", "Catalog products": "Կատալոգի ապրանքներ",
    "Collected": "Հավաքագրված", "Current catalog availability": "Կատալոգի ընթացիկ հասանելիություն", "Current sales payment status": "Վաճառքների վճարման ընթացիկ կարգավիճակ",
    "Customers shown": "Ցուցադրված հաճախորդներ", "Daily revenue ($)": "Օրական եկամուտ ($)", "Low-stock items": "Քիչ պաշարով ապրանքներ",
    "Low-stock products": "Քիչ պաշարով ապրանքներ", "Open invoices": "Բաց հաշիվներ", "Paid sales": "Վճարված վաճառքներ", "Payments collected": "Հավաքագրված վճարումներ",
    "Pending payments": "Սպասվող վճարումներ", "Products in stock": "Առկա ապրանքներ", "Purchase value": "Գնումների արժեք", "Received goods": "Ստացված ապրանքներ",
    "Review inventory for replenishment": "Վերանայեք պաշարները համալրման համար", "Revenue": "Եկամուտ", "Total products": "Ընդհանուր ապրանքներ",
    "Total sales": "Ընդհանուր վաճառք", "Transactions": "Գործարքներ", "Payment report": "Վճարումների հաշվետվություն", "Inventory report": "Պաշարների հաշվետվություն",
    "Product report": "Ապրանքների հաշվետվություն", "Sales report": "Վաճառքի հաշվետվություն", "Selected month": "Ընտրված ամիս",

    /* long sentences */
    "Apply a payment to the remaining balance.": "Կիրառեք վճարում մնացորդի նկատմամբ։",
    "Balances reflect unpaid sales. Open Sales to view invoices and record customer payments.": "Մնացորդները արտացոլում են չվճարված վաճառքները։ Բացեք «Վաճառքներ»՝ հաշիվները տեսնելու և հաճախորդների վճարումները գրանցելու համար։",
    "Business overview, team and settings": "Բիզնեսի ակնարկ, թիմ և կարգավորումներ",
    "Catalog & stock": "Կատալոգ և պաշար",
    "Changing the quantity here records a stock adjustment. A product with zero quantity is marked Out of stock.": "Քանակը փոխելը գրանցում է պաշարի ճշգրտում։ Զրոյական քանակով ապրանքը նշվում է որպես «Պաշարը սպառված է»։",
    "Choose a category.": "Ընտրեք կատեգորիա։", "Choose a supplier.": "Ընտրեք մատակարար։", "Choose a type and refine the included data.": "Ընտրեք տեսակը և ճշգրտեք ներառվող տվյալները։",
    "Create a new catalog item and set its opening stock quantity.": "Ստեղծեք նոր կատալոգային ապրանք և սահմանեք սկզբնական պաշարի քանակը։",
    "Create a team account and assign a role.": "Ստեղծեք թիմի հաշիվ և նշանակեք դեր։", "Create your account": "Ստեղծեք ձեր հաշիվը",
    "Daily operations and team management": "Օրական գործառնություններ և թիմի կառավարում",
    "Dashboard, Sales, Statistics and Reports": "Վահանակ, Վաճառքներ, Վիճակագրություն և Հաշվետվություններ",
    "Enter a product name.": "Մուտքագրեք ապրանքի անվանումը։", "Enter a quantity.": "Մուտքագրեք քանակը։", "Enter a valid price.": "Մուտքագրեք վավեր գին։",
    "Enter an amount up to the pending balance.": "Մուտքագրեք գումար՝ մինչև սպասվող մնացորդը։", "Enter a valid email address.": "Մուտքագրեք վավեր էլ. հասցե։",
    "Enter your details, then choose your role to sign in.": "Մուտքագրեք ձեր տվյալները, ապա ընտրեք ձեր դերը՝ մուտք գործելու համար։",
    "Enter your work email and we’ll help you get back into your workspace.": "Մուտքագրեք ձեր աշխատանքային էլ. հասցեն, և մենք կօգնենք վերադառնալ ձեր աշխատանքային տարածք։",
    "Everyone in sync.": "Բոլորը՝ համաձայնեցված։", "Everything in stock.": "Ամեն ինչ՝ պաշարում։", "Forgot your password?": "Մոռացե՞լ եք գաղտնաբառը։",
    "Generate sales, inventory, payment and product reports for the period you need.": "Ստեղծեք վաճառքի, պաշարների, վճարումների և ապրանքների հաշվետվություններ ձեզ անհրաժեշտ ժամանակահատվածի համար։",
    "Get started with NeoStock. Keep your business in sync.": "Սկսեք NeoStock-ով։ Պահեք ձեր բիզնեսը կառավարելի։", "Give your team the right access": "Տվեք ձեր թիմին ճիշտ հասանելիություն",
    "Goods purchased from vendors, receiving status and vendor payments.": "Մատակարարներից գնված ապրանքներ, ստացման կարգավիճակ և վճարումներ մատակարարներին։",
    "Inventory and stock operations": "Պաշարներ և պահեստային գործառնություններ",
    "Inventory increases only when a purchase is received. Vendor bills are tracked separately.": "Պաշարը ավելանում է միայն գնումը ստանալիս։ Մատակարարների հաշիվները հաշվառվում են առանձին։",
    "Keep inventory under control": "Պահեք պաշարները վերահսկողության տակ",
    "Maintain supplier contacts and review the goods purchased from each vendor.": "Պահպանեք մատակարարների կոնտակտները և դիտեք յուրաքանչյուրից գնված ապրանքները։",
    "Manage customer contacts and follow up on payments from sales.": "Կառավարեք հաճախորդների կոնտակտները և հետևեք վաճառքների վճարումներին։",
    "Manage team members and control access to sales and inventory work.": "Կառավարեք թիմի անդամներին և վերահսկեք վաճառքի ու պաշարների հասանելիությունը։",
    "Managers have access to every section. Warehouse Workers see inventory work only.": "Ղեկավարները հասանելիություն ունեն բոլոր բաժիններին։ Պահեստային աշխատակիցները տեսնում են միայն պաշարների հետ կապված աշխատանքը։",
    "New to NeoStock?": "Նո՞ր եք NeoStock-ում", "Already have an account?": "Արդեն ունե՞ք հաշիվ։", "Your business, organized.": "Ձեր բիզնեսը՝ կարգավորված։",
    "One workspace for your inventory, your team and your next move.": "Մեկ աշխատանքային տարածք ձեր պաշարների, թիմի և հաջորդ քայլի համար։",
    "Open Purchases to see vendor bills, receiving status and purchase details.": "Բացեք «Գնումներ»՝ մատակարարների հաշիվները, ստացման կարգավիճակը և գնման մանրամասները տեսնելու համար։",
    "Organize your catalog. Managers can add, edit and delete categories.": "Կազմակերպեք ձեր կատալոգը։ Ղեկավարները կարող են ավելացնել, խմբագրել և ջնջել կատեգորիաները։",
    "PDF for a shareable summary. Excel for detailed rows and further analysis.": "PDF՝ կիսվելու համար նախատեսված ամփոփման համար։ Excel՝ մանրամասն տողերի և հետագա վերլուծության համար։",
    "Quantities reflect the latest recorded movements.": "Քանակները արտացոլում են վերջին գրանցված շարժումները։",
    "Required fields are marked with an asterisk.": "Պարտադիր դաշտերը նշված են աստղանիշով։",
    "Saving creates the product and records an opening stock movement. A product with zero quantity is marked Out of stock.": "Պահպանելիս ստեղծվում է ապրանքը և գրանցվում է սկզբնական պաշարի շարժում։ Զրոյական քանակով ապրանքը նշվում է որպես «Պաշարը սպառված է»։",
    "See Sales for full payment history": "Տե՛ս «Վաճառքներ»՝ վճարումների ամբողջ պատմության համար",
    "Select a location to view products and adjust stock quantities.": "Ընտրեք վայր՝ ապրանքները տեսնելու և պաշարի քանակները ճշգրտելու համար։",
    "Select a product to adjust its stock. Prices and sales are not available in this view.": "Ընտրեք ապրանք՝ նրա պաշարը ճշգրտելու համար։ Գները և վաճառքները այս դիտման մեջ հասանելի չեն։",
    "Select a sale to view items, payment history and remaining balance.": "Ընտրեք վաճառք՝ ապրանքները, վճարումների պատմությունը և մնացորդը տեսնելու համար։",
    "Select Edit to update a user's details, role or status.": "Ընտրեք «Խմբագրել»՝ օգտատիրոջ տվյալները, դերը կամ կարգավիճակը թարմացնելու համար։",
    "Stay on top of your business": "Վերահսկեք ձեր բիզնեսը",
    "Stock decreased when this sale was registered. Payments do not change inventory quantities.": "Պաշարը նվազել է այս վաճառքը գրանցելիս։ Վճարումները չեն փոխում պաշարների քանակները։",
    "This field is required.": "Այս դաշտը պարտադիր է։", "Track every sale, customer payment and outstanding balance.": "Հետևեք յուրաքանչյուր վաճառքին, հաճախորդի վճարմանը և չմարված մնացորդին։",
    "Update catalog details and the current stock quantity.": "Թարմացրեք կատալոգի տվյալները և պաշարի ընթացիկ քանակը։",
    "Use a recognizable name and the correct category so your team can find the product quickly.": "Օգտագործեք ճանաչելի անվանում և ճիշտ կատեգորիա, որպեսզի ձեր թիմը արագ գտնի ապրանքը։",
    "Use the email address linked to your NeoStock account.": "Օգտագործեք ձեր NeoStock հաշվին կապված էլ. հասցեն։", "Welcome back": "Բարի վերադարձ",
    "You can edit product information later from the catalog.": "Ապրանքի տվյալները կարող եք խմբագրել հետագայում՝ կատալոգից։",
    "Add, edit details and delete": "Ավելացնել, խմբագրել մանրամասները և ջնջել", "View stock, adjust quantities": "Դիտել պաշարը, ճշգրտել քանակները",
    "View availability and record stock changes.": "Դիտեք հասանելիությունը և գրանցեք պաշարի փոփոխությունները։", "Manage users and permissions": "Կառավարեք օգտատերերին և թույլտվությունները",

    /* dialogs + messages built by scripts */
    "Edit user": "Խմբագրել օգտատիրոջը", "Purchase details": "Գնման մանրամասներ", "Check your email": "Ստուգեք ձեր էլ. փոստը", "Add purchase": "Ավելացնել գնում",
    "Review and update the record. Save returns to the directory.": "Վերանայեք և թարմացրեք գրառումը։ Պահպանելուց հետո կվերադառնաք ցանկին։",
    "Create a category for grouping products. Prefilled example for the click-through prototype.": "Ստեղծեք կատեգորիա ապրանքները խմբավորելու համար։ Նախապես լրացված օրինակ՝ նախատիպի համար։",
    "Create a new customer record. Prefilled example for the click-through prototype.": "Ստեղծեք նոր հաճախորդի գրառում։ Նախապես լրացված օրինակ՝ նախատիպի համար։",
    "Create a new vendor record. Prefilled example for the click-through prototype.": "Ստեղծեք նոր մատակարարի գրառում։ Նախապես լրացված օրինակ՝ նախատիպի համար։",
    "Create a new warehouse record. Prefilled example for the click-through prototype.": "Ստեղծեք նոր պահեստի գրառում։ Նախապես լրացված օրինակ՝ նախատիպի համար։",
    "Save a vendor purchase as a draft. No inventory is changed until the goods are received.": "Պահպանեք մատակարարից գնումը որպես սևագիր։ Պաշարը չի փոխվում մինչև ապրանքների ստացումը։",
    "Goods bought from a vendor. Purchase cost is recorded independently of the selling price.": "Մատակարարից գնված ապրանքներ։ Գնման արժեքը գրանցվում է վաճառքի գնից անկախ։",
    "Update account details, role and status.": "Թարմացրեք հաշվի տվյալները, դերը և կարգավիճակը։",
    "If an account exists for this email address, you’ll receive a password reset link. Follow the link to choose a new password.": "Եթե այս էլ. հասցեով հաշիվ գոյություն ունի, դուք կստանաք գաղտնաբառի վերականգնման հղում։ Անցեք հղումով՝ նոր գաղտնաբառ ընտրելու համար։",
    "Can’t find it? Check your spam folder or contact your administrator.": "Չե՞ք գտնում։ Ստուգեք սպամի թղթապանակը կամ դիմեք ձեր ադմինիստրատորին։",
    "Passwords do not match.": "Գաղտնաբառերը չեն համընկնում։", "Account created. Sign in to continue.": "Հաշիվը ստեղծվեց։ Շարունակելու համար մուտք գործեք։",
    "No payments recorded yet.": "Վճարումներ դեռ չեն գրանցվել։", "Inventory access only": "Միայն պաշարների հասանելիություն",
    "View products, adjust quantities and review stock movements.": "Դիտեք ապրանքները, ճշգրտեք քանակները և վերանայեք պաշարի շարժումները։",
    "Choose two different warehouses.": "Ընտրեք երկու տարբեր պահեստ։", "Not enough stock available at source.": "Աղբյուրում բավարար պաշար չկա։",

    /* attributes */
    "Add specifications, product details or handling notes...": "Ավելացրեք բնութագրեր, ապրանքի մանրամասներ կամ վարվելու նշումներ...", "Adjustment type": "Ճշգրտման տեսակ",
    "Bank transaction reference": "Բանկային գործարքի հղում", "Business summary": "Բիզնեսի ամփոփում", "Choose a username": "Ընտրեք օգտանուն",
    "Create a password": "Ստեղծեք գաղտնաբառ", "Customer summary": "Հաճախորդների ամփոփում", "Daily revenue, September 2026": "Օրական եկամուտ, Սեպտեմբեր 2026",
    "Dark theme": "Մուգ թեմա", "Enter full name": "Մուտքագրեք լրիվ անունը", "Enter product name": "Մուտքագրեք ապրանքի անվանումը",
    "Enter your password": "Մուտքագրեք ձեր գաղտնաբառը", "Key metrics": "Հիմնական ցուցանիշներ", "Log out": "Դուրս գալ", "Main navigation": "Հիմնական նավիգացիա",
    "Open assistant": "Բացել օգնականին", "Pagination": "Էջավորում", "Purchase summary": "Գնումների ամփոփում", "Re-enter your password": "Կրկին մուտքագրեք գաղտնաբառը",
    "Sales summary": "Վաճառքների ամփոփում", "Sales trend over the last 30 days": "Վաճառքի միտումը վերջին 30 օրվա ընթացքում",
    "Search name or email": "Որոնել անուն կամ էլ. հասցե", "Search product name or SKU": "Որոնել ապրանքի անվանում կամ SKU", "Search product or SKU": "Որոնել ապրանք կամ SKU",
    "Search purchase ID or vendor...": "Որոնել գնման № կամ մատակարար...", "Search sale ID or customer": "Որոնել վաճառքի № կամ հաճախորդ",
    "Search vendors...": "Որոնել մատակարարներ...", "Stock adjustment": "Պաշարի ճշգրտում", "Time range": "Ժամանակահատված", "Vendor summary": "Մատակարարների ամփոփում",
    "Warehouse summary": "Պահեստների ամփոփում", "Your full name": "Ձեր լրիվ անունը", "Toggle theme": "Փոխել թեման", "you@company.com or username": "you@company.com կամ օգտանուն", "Switch language": "Փոխել լեզուն"
  };

  var NOUN = { category: "կատեգորիա", customer: "հաճախորդ", vendor: "մատակարար", warehouse: "պահեստ", purchase: "գնում", product: "ապրանք", sale: "վաճառք", user: "օգտատեր" };
  function def(n) { return n + (/[աեէըիոօու]$/.test(n) ? "ն" : "ը"); }
  var VERB = { added: "ավելացվեց", updated: "թարմացվեց", deleted: "ջնջվեց" };
  var MONTH_SHORT = { Jan: "հունվ", Feb: "փետր", Mar: "մարտ", Apr: "ապր", May: "մայիս", Jun: "հունիս", Jul: "հուլիս", Aug: "օգոս", Sep: "սեպտ", Oct: "հոկտ", Nov: "նոյեմ", Dec: "դեկտ" };
  var MONTH_GEN = { January: "հունվարի", February: "փետրվարի", March: "մարտի", April: "ապրիլի", May: "մայիսի", June: "հունիսի", July: "հուլիսի", August: "օգոստոսի", September: "սեպտեմբերի", October: "հոկտեմբերի", November: "նոյեմբերի", December: "դեկտեմբերի" };
  var MONTH_NOM = { January: "Հունվար", February: "Փետրվար", March: "Մարտ", April: "Ապրիլ", May: "Մայիս", June: "Հունիս", July: "Հուլիս", August: "Օգոստոս", September: "Սեպտեմբեր", October: "Հոկտեմբեր", November: "Նոյեմբեր", December: "Դեկտեմբեր" };
  var DAYS = { Monday: "Երկուշաբթի", Tuesday: "Երեքշաբթի", Wednesday: "Չորեքշաբթի", Thursday: "Հինգշաբթի", Friday: "Ուրբաթ", Saturday: "Շաբաթ", Sunday: "Կիրակի" };

  /* patterns for text that contains numbers or names; r(i) translates the i-th capture */
  var PATTERNS = [
    [/^\+(\d+) this month$/, function (m) { return "+" + m[1] + " այս ամիս"; }],
    [/^(\+?[\d.]+%) vs last month$/, function (m) { return m[1] + " նախորդ ամսից"; }],
    [/^(\d+) purchases? in transit$/, function (m) { return m[1] + " գնում ճանապարհին"; }],
    [/^(\d+) units?$/, function (m) { return m[1] + " միավոր"; }],
    [/^([\d,]+) products?$/, function (m) { return m[1] + " ապրանք"; }],
    [/^(\d+) low-stock items?$/, function (m) { return m[1] + " քիչ պաշարով ապրանք"; }],
    [/^(\d+) need attention$/, function (m) { return "Ուշադրության կարիք՝ " + m[1]; }],
    [/^(\d+) recorded payments?$/, function (m) { return m[1] + " գրանցված վճարում"; }],
    [/^(\$[\d,.]+) collected to date$/, function (m) { return m[1] + " հավաքագրված է մինչ օրս"; }],
    [/^(\d+) open invoices?$/, function (m) { return m[1] + " բաց հաշիվ"; }],
    [/^(\d+) left$/, function (m) { return "մնաց " + m[1]; }],
    [/^(\d+) received purchases?$/, function (m) { return m[1] + " ստացված գնում"; }],
    [/^(\d+) users?$/, function (m) { return m[1] + " օգտատեր"; }],
    [/^([\d.]+)% available$/, function (m) { return m[1] + "% հասանելի"; }],
    [/^([\d.]+)% collection rate$/, function (m) { return "հավաքագրման մակարդակ " + m[1] + "%"; }],
    [/^([\d.]+)% of total sales$/, function (m) { return "ընդհանուր վաճառքի " + m[1] + "%"; }],
    [/^Average sale (\$[\d,.]+)$/, function (m) { return "Միջին վաճառք " + m[1]; }],
    [/^As of (.+)$/, function (m, t) { return t(m[1]) + "-ի դրությամբ"; }],
    [/^Generated (.+) at (.+)$/, function (m, t) { return "Ստեղծվել է " + t(m[1]) + ", ժ. " + m[2]; }],
    [/^Sale (SL-\d+)$/, function (m) { return "Վաճառք " + m[1]; }],
    [/^Recorded by (.+)$/, function (m) { return "Գրանցել է " + m[1]; }],
    [/^Showing ([\d–-]+) of ([\d,]+) (products|transactions)$/, function (m) { return "Ցուցադրված է " + m[1] + " " + m[2] + "-ից (" + (m[3] === "products" ? "ապրանք" : "գործարք") + ")"; }],
    [/^Amount paid: (.+) · Balance: (.+)\. The sale will be marked (Paid|Partially Paid) after you save this payment\.$/, function (m, t) {
      return "Վճարված գումար՝ " + m[1] + " · Մնացորդ՝ " + m[2] + "։ Վճարումը պահպանելուց հետո վաճառքը կնշվի որպես «" + t(m[3]) + "»։"; }],
    [/^Payment of (.+) recorded\.$/, function (m) { return m[1] + " վճարումը գրանցվեց։"; }],
    [/^Invoice for (.+) is ready \(prototype\)\.$/, function (m) { return m[1] + " հաշիվ-ապրանքագիրը պատրաստ է (նախատիպ)։"; }],
    [/^Items recorded on (.+)$/, function (m) { return "Գնման մեջ գրանցված ապրանքներ՝ " + m[1]; }],
    [/^Purchase (PO-\d+) deleted\.$/, function (m) { return "Գնում " + m[1] + " ջնջվեց։"; }],
    [/^Sale (SL-\d+) deleted\.$/, function (m) { return "Վաճառք " + m[1] + " ջնջվեց։"; }],
    [/^(Draft|Purchase) (PO-\d+) saved\. Inventory changes only when goods are received\.$/, function (m) {
      return (m[1] === "Draft" ? "Սևագիր " : "Գնում ") + m[2] + " պահպանվեց։ Պաշարը փոխվում է միայն ապրանքների ստացման դեպքում։"; }],
    [/^(Category|Customer|Vendor|Warehouse|Product|User) “(.+)” (added|updated|deleted)\.$/, function (m, t) {
      var n = NOUN[m[1].toLowerCase()]; return n.charAt(0).toUpperCase() + n.slice(1) + " «" + t(m[2]) + "» " + VERB[m[3]] + "։"; }],
    [/^Are you sure you want to delete this (category|product|purchase|sale) \((.+)\)\? This cannot be undone\.$/, function (m, t) {
      return "Վստա՞հ եք, որ ցանկանում եք ջնջել այս " + def(NOUN[m[1]]) + " (" + t(m[2]) + ")։ Այս գործողությունը հնարավոր չէ չեղարկել։"; }],
    [/^Delete (category|product|purchase|sale)\?$/, function (m) { return "Ջնջե՞լ " + def(NOUN[m[1]]); }],
    [/^Delete (category|product|purchase|sale)$/, function (m) { return "Ջնջել " + def(NOUN[m[1]]); }],
    [/^Add (category|customer|vendor|warehouse|purchase)$/, function (m) { return "Ավելացնել " + NOUN[m[1]]; }],
    [/^Edit (category|customer|vendor|warehouse)$/, function (m) { return "Խմբագրել " + def(NOUN[m[1]]); }],
    [/^Save (category|customer|vendor|warehouse|purchase)$/, function (m) { return "Պահպանել " + def(NOUN[m[1]]); }],
    [/^Adds (.+) to (.+); total stock increases\.$/, function (m, t) { return "Ավելացվում է " + t(m[1]) + " (" + t(m[2]) + "). ընդհանուր պաշարը ավելանում է։"; }],
    [/^Sets (.+) to (.+)\.$/, function (m, t) { return t(m[1]) + "-ում սահմանվում է " + t(m[2]) + "։"; }],
    [/^Removes (.+) from (.+); total stock decreases\.$/, function (m, t) { return "Հանվում է " + t(m[1]) + " (" + t(m[2]) + "). ընդհանուր պաշարը նվազում է։"; }],
    [/^Moves (.+) to (.+); total stock is unchanged\.$/, function (m, t) { return "Տեղափոխվում է " + t(m[1]) + " դեպի " + t(m[2]) + ". ընդհանուր պաշարը չի փոխվում։"; }]
  ];

  var lang = "en", cache = {};
  var origText = new WeakMap(), doneText = new WeakMap(), observer = null;
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];

  function dates(s) {
    if (!/\d|January|February|March|April|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday/.test(s)) return s;
    s = s.replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g, function (d) { return DAYS[d]; });
    s = s.replace(/(\d{1,2})\s+(January|February|March|April|June|July|August|September|October|November|December)\b/g, function (a, d, mo) { return d + " " + MONTH_GEN[mo]; });
    s = s.replace(/\b(January|February|March|April|June|July|August|September|October|November|December)\b/g, function (mo) { return MONTH_NOM[mo]; });
    s = s.replace(/(\d)\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, function (a, d, mo) { return d + " " + MONTH_SHORT[mo]; });
    return s;
  }

  function tr(key) {
    if (cache.hasOwnProperty(key)) return cache[key];
    var out = key;
    if (HY.hasOwnProperty(key)) out = HY[key];
    else if (/ \*$/.test(key) && tr(key.slice(0, -2)) !== key.slice(0, -2)) out = tr(key.slice(0, -2)) + " *";
    else {
      var hit = false;
      for (var i = 0; i < PATTERNS.length && !hit; i++) {
        var m = key.match(PATTERNS[i][0]);
        if (m) { out = PATTERNS[i][1](m, tr); hit = true; }
      }
      if (!hit) {
        var seps = [" · ", " / ", " — "];
        for (var j = 0; j < seps.length && !hit; j++) {
          if (key.indexOf(seps[j]) > -1) { out = key.split(seps[j]).map(tr).join(seps[j]); hit = true; }
        }
      }
      if (!hit) out = dates(key);
    }
    cache[key] = out;
    return out;
  }
  function t(s) {
    if (lang !== "hy" || !s) return s;
    var k = s.trim(); if (!k) return s;
    var o = tr(k);
    return o === k ? s : s.replace(k, function () { return o; });
  }

  function textNode(n) {
    if (doneText.has(n) && doneText.get(n) === n.nodeValue) return;
    var en = n.nodeValue; origText.set(n, en);
    var out = t(en); doneText.set(n, out);
    if (out !== en) n.nodeValue = out;
  }
  function attrs(el) {
    ATTRS.forEach(function (a) {
      var cur = el.getAttribute(a); if (cur === null) return;
      var en = el.getAttribute("data-en-" + a);
      if (en !== null && cur === t(en)) return;
      en = cur; el.setAttribute("data-en-" + a, en);
      var out = t(en); if (out !== cur) el.setAttribute(a, out);
    });
  }
  function skip(node) { var p = node.parentElement; return !p || p.closest("script,style,textarea,[data-no-i18n]"); }
  function applyTree(root) {
    if (root.nodeType === 3) { if (!skip(root)) textNode(root); return; }
    if (root.nodeType !== 1) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) if (!skip(n)) list.push(n);
    list.forEach(textNode);
    if (root.matches && root.matches("[placeholder],[aria-label],[title],[alt]")) attrs(root);
    Array.prototype.forEach.call(root.querySelectorAll("[placeholder],[aria-label],[title],[alt]"), attrs);
  }
  function restoreTree(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (x) { if (origText.has(x)) { x.nodeValue = origText.get(x); origText.delete(x); doneText.delete(x); } });
    Array.prototype.forEach.call(root.querySelectorAll("[data-en-placeholder],[data-en-aria-label],[data-en-title],[data-en-alt]"), function (el) {
      ATTRS.forEach(function (a) { var en = el.getAttribute("data-en-" + a); if (en !== null) { el.setAttribute(a, en); el.removeAttribute("data-en-" + a); } });
    });
  }
  var titleEn = null;
  function setTitle() {
    if (titleEn === null) titleEn = document.title;
    document.title = lang === "hy" ? tr(titleEn) : titleEn;
  }

  function observe() {
    if (observer) return;
    observer = new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === "childList") Array.prototype.forEach.call(m.addedNodes, applyTree);
        else if (m.type === "characterData") { if (!skip(m.target)) textNode(m.target); }
        else if (m.type === "attributes") attrs(m.target);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  function paint() {
    var cur = $all(".lang-menu .lang-cur")[0];
    if (cur) cur.textContent = lang === "hy" ? "ՀԱՅ" : "EN";
    $all(".lang-menu [data-lang]").forEach(function (o) {
      var on = o.dataset.lang === lang;
      o.classList.toggle("on", on); o.setAttribute("aria-selected", on ? "true" : "false");
    });
  }
  function $all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  function setLang(l, silent) {
    lang = l === "hy" ? "hy" : "en";
    try { localStorage.setItem("neo-lang", lang); } catch (e) {}
    document.documentElement.setAttribute("lang", lang);
    if (observer) { observer.disconnect(); observer = null; }
    if (lang === "hy") { applyTree(document.body); observe(); } else restoreTree(document.body);
    setTitle(); paint();
    if (!silent) document.dispatchEvent(new CustomEvent("neo-lang", { detail: lang }));
  }

  function mountSwitch() {
    if (document.querySelector(".lang-menu")) return;
    var box = document.createElement("div");
    box.className = "lang-menu"; box.setAttribute("data-no-i18n", "");
    box.innerHTML =
      '<button type="button" class="lang-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Language">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>' +
      '<span class="lang-cur">EN</span>' +
      '<svg class="lang-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<ul class="lang-list" role="listbox" hidden>' +
      '<li role="option" tabindex="0" data-lang="en"><span>English</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg></li>' +
      '<li role="option" tabindex="0" data-lang="hy"><span>Հայերեն</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg></li></ul>';
    var tt = document.querySelector(".top-right .theme-toggle") || document.querySelector(".top-right .profile");
    if (tt) tt.parentNode.insertBefore(box, tt);
    else { box.classList.add("floating"); (document.querySelector(".auth-right") || document.body).appendChild(box); }
    var btn = box.querySelector(".lang-btn"), list = box.querySelector(".lang-list");
    function open(v) { list.hidden = !v; btn.setAttribute("aria-expanded", v ? "true" : "false"); box.classList.toggle("open", v); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); open(list.hidden); });
    list.addEventListener("click", function (e) { var o = e.target.closest("[data-lang]"); if (o) { setLang(o.dataset.lang); open(false); btn.focus(); } });
    list.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.dataset.lang) { e.preventDefault(); e.target.click(); } });
    document.addEventListener("click", function (e) { if (!box.contains(e.target)) open(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
  }

  window.NeoI18n = { t: t, set: setLang, get: function () { return lang; } };

  function boot() {
    var saved = "en"; try { saved = localStorage.getItem("neo-lang") || "en"; } catch (e) {}
    mountSwitch();
    setLang(saved, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
