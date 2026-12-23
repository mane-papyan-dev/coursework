(function () {
  "use strict";

  var HY = {
    /* navigation + page titles */
    "Dashboard": "Վահանակ", "Products": "Ապրանքներ", "Inventory": "Պաշարներ", "Warehouses": "Պահեստներ",
    "Purchases": "Գնումներ", "Vendors": "Մատակարարներ", "Customers": "Հաճախորդներ", "Sales": "Վաճառքներ",
    "Statistics": "Վիճակագրություն", "Reports": "Հաշվետվություններ", "Users": "Օգտատերեր", "Categories": "Կատեգորիաներ",
    "INVENTORY MANAGEMENT": "ՊԱՇԱՐՆԵՐԻ ԿԱՌԱՎԱՐՈՒՄ", 
    "Business performance": "Բիզնեսի ցուցանիշներ", "Reports": "Հաշվետվություններ",
    "Users & roles": "Օգտատերեր և դերեր", "Users & Roles": "Օգտատերեր և դերեր", "Sales transactions": "Վաճառքի գործարքներ",
    "Warehouse inventory": "Պահեստային պաշարներ", "Edit Product": "Խմբագրել ապրանքը", "Add Product": "Ավելացնել ապրանք",
    "Customers directory": "Հաճախորդների ցուցակ", "Vendors directory": "Մատակարարների ցուցակ",
    "Category list": "Կատեգորիաների ցանկ", "Team members": "Թիմի անդամներ", "Role permissions": "Դերերի թույլտվություններ",
    "Purchase history": "Գնումների պատմություն", "Report history": "Հաշվետվությունների պատմություն",
    "Report configuration": "Հաշվետվության կարգավորումներ", "Warehouse locations": "Պահեստների վայրեր", "Product quantities": "Ապրանքների քանակներ",
    "Recent stock movements": "Պաշարի վերջին տեղաշարժեր", "Recent sales": "Վերջին վաճառքները", "Customer accounts": "Հաճախորդների հաշիվներ",
    "Most sold products": "Ամենաշատ վաճառվող ապրանքներ", "Sales by category": "Վաճառքներ ըստ կատեգորիաների", "Sales trend": "Վաճառքի միտում",
    "Sales over time": "Վաճառքները ժամանակի ընթացքում",  
    "Inventory statistics": "Պաշարների վիճակագրություն", "Payment statistics": "Վճարումների վիճակագրություն",
    "Product information": "Տեղեկություն ապրանքի մասին", "Record details": "Գրառման մանրամասներ", "Before you save": "Պահպանելուց առաջ",
    "Transaction details": "Գործարքի մանրամասներ", "Payment history": "Վճարումների պատմություն", "Audit trail": "Աուդիտի հետք",
    "Record payment": "Գրանցել վճարում", "Record Payment": "Գրանցել վճարում", "After this payment": "Այս վճարումից հետո",

    /* table headers */
    "ACTION": "ԳՈՐԾՈՂՈՒԹՅՈՒՆ", "ACTIONS": "ԳՈՐԾՈՂՈՒԹՅՈՒՆՆԵՐ", "AMOUNT": "ԳՈՒՄԱՐ", "BALANCE DUE": "ՊԱՐՏՔ", "BY": "ՈՒՄ ԿՈՂՄԻՑ",
    "CATEGORY": "ԿԱՏԵԳՈՐԻԱ", "CHANGE": "ՓՈՓՈԽՈՒԹՅՈՒՆ", "CODE": "ԿՈԴ", "CONTACT": "ԿՈՆՏԱԿՏ", "CUSTOMER": "ՀԱՃԱԽՈՐԴ", "DATE": "ԱՄՍԱԹԻՎ",
    "DESCRIPTION": "ՆԿԱՐԱԳՐՈՒԹՅՈՒՆ", "DOWNLOAD": "ՆԵՐԲԵՌՆՈՒՄ", "EMAIL": "ԷԼ. ՓՈՍՏ", "GENERATED": "ՍՏԵՂԾՎԵԼ Է", "ITEMS": "ԱՊՐԱՆՔՆԵՐ",
    "LOCATION": "ՀԱՍՑԵ", "MANAGER": "ՄԵՆԵՋԵՐ", "METHOD": "ԵՂԱՆԱԿ", "NAME": "ԱՆՈՒՆ", "ORDER ID": "ՊԱՏՎԵՐԻ ID", "PAYMENT": "ՎՃԱՐՈՒՄ",
    "PERIOD": "ԺԱՄԿԵՏ", "PHONE": "ՀԵՌԱԽՈՍ", "PRICE": "ԳԻՆ", "PRODUCT": "ԱՊՐԱՆՔ", "PRODUCTS": "ԱՊՐԱՆՔՆԵՐ", "PURCHASE": "ԳՆՈՒՄ", "QTY": "ՔԱՆԱԿ",
    "QUANTITY": "ՔԱՆԱԿ", "REASON": "ՊԱՏՃԱՌ", "RECORDED BY": "ԳՐԱՆՑԵԼ Է", "REFERENCE": "ՀՂՈՒՄ", "REPORT": "ՀԱՇՎԵՏՎՈՒԹՅՈՒՆ", "REVENUE": "ԵԿԱՄՈՒՏ",
    "ROLE": "ԴԵՐ", "SALE ID": "ՎԱՃԱՌՔԻ №", "SALES": "ՎԱՃԱՌՔՆԵՐ", "SECTION / CAPABILITY": "ԲԱԺԻՆ / ՀՆԱՐԱՎՈՐՈՒԹՅՈՒՆ", "SHARE": "ԲԱԺԻՆ", "SKU": "SKU",
    "STATUS": "ԿԱՐԳԱՎԻՃԱԿ", "STOCK": "ՊԱՇԱՐ", "SUPPLIER": "ՄԱՏԱԿԱՐԱՐ", "TOTAL": "ԸՆԴԱՄԵՆԸ", "TOTAL PRICE": "ԸՆԴՀԱՆՈՒՐ ԳԻՆ", "UNIT PRICE": "ՄԻԱՎՈՐԻ ԳԻՆ",
    "UNITS": "ՔԱՆԱԿ", "VENDOR": "ՄԱՏԱԿԱՐԱՐ", "WAREHOUSE": "ՊԱՀԵՍՏ", "WAREHOUSE WORKER": "ՊԱՀԵՍՏԱՅԻՆ ԱՇԽԱՏԱԿԻՑ",

    /* buttons + actions */
    "+ Add Product": "+ Ավելացնել ապրանք", "+ Add User": "+ Ավելացնել օգտատեր", "+ Add customer": "+ Ավելացնել հաճախորդ",
    "+ Add purchase": "+ Ավելացնել գնում", "+ Add vendor": "+ Ավելացնել մատակարար", "+ Add warehouse": "+ Ավելացնել պահեստ",
    "Add category": "Ավելացնել կատեգորիա", "Add stock": "Ավելացնել պաշար", "Add user": "Ավելացնել օգտատեր", "Adjust": "Ճշգրտել",
    "Cancel": "Չեղարկել", "Close": "Փակել", "Delete": "Ջնջել", "Edit": "Խմբագրել", "View": "Դիտել",
    "Download Excel": "Ներբեռնել Excel", "Download Invoice": "Ներբեռնել հաշիվ-ապրանքագիրը", "Download PDF": "Ներբեռնել PDF",
    "Generate Report": "Ստեղծել հաշվետվություն", "Manage categories": "Կառավարել կատեգորիաները", "Next": "Հաջորդ", "Previous": "Նախորդ",
    "Remove stock": "Հանել պաշար", "Review replenishment": "Վերանայել համալրումը", "Save Product": "Պահպանել ապրանքը", "Save User": "Պահպանել օգտատիրոջը",
    "Save changes": "Պահպանել փոփոխությունները", "Search": "Որոնում", "Set quantity": "Սահմանել քանակ",
    "Transfer stock": "Տեղափոխել պաշար", "View purchases": "Դիտել գնումները", "View sales": "Դիտել վաճառքները",
    "← Back to Products": "← Վերադառնալ ապրանքներին", "← Back to Sales": "← Վերադառնալ վաճառքներին", 

    /* labels + fields */
    "Amount ($) *": "Գումար ($) *", "Amount paid": "Վճարված գումար", "Available at source": "Առկա է", "Category": "Կատեգորիա",
    "Category *": "Կատեգորիա *", "Created by": "Ստեղծել է", "Customer": "Հաճախորդ", "Date": "Ամսաթիվ",
    "Date range": "Ամսաթվերի միջակայք", "Day": "Օր", "Week": "Շաբաթ", "Month": "Ամիս", "Year": "Տարի", "Description": "Նկարագրություն",
    "Due date": "Վճարման ժամկետ", "Email address": "Էլ. հասցե", "Email address *": "Էլ. հասցե *", 
    "End date *": "Ավարտի ամսաթիվ *", "Start date *": "Սկզբի ամսաթիվ *", "Export formats": "Արտահանման ձևաչափեր", "From warehouse *": "Որ պահեստից *",
    "To warehouse *": "Դեպի որ պահեստ *", "Warehouse *": "Պահեստ *", "Full name *": "Լրիվ անուն *", "Method *": "Եղանակ *",
    "Notes": "Նշումներ", "Payment": "Վճարում", "Payment date *": "Վճարման ամսաթիվ *", "Payment status": "Վճարման կարգավիճակ",
    "Pending balance": "Սպասվող մնացորդ", "Price ($) *": "Գին ($) *", "Product": "Ապրանք", "Product SKU": "Ապրանքի SKU", "Product name *": "Ապրանքի անվանումը *",
    "Quantity *": "Քանակ *", "Quantity to transfer *": "Տեղափոխվող ապրանքի քանակ *", "Quantity to add *": "Ավելացվող քանակ *", "Quantity to remove *": "Հանվող քանակ *",
    "New quantity *": "Նոր քանակ *", "New quantity at warehouse": "Նոր քանակը պահեստում", "Remaining at source": "Մնաց",
    "Reference": "Հղում", "Reference / note": "Հղում / նշում", "Registered by": "Գրանցել է",
    "Report type": "Հաշվետվության տեսակ", "Role": "Դեր", "Role *": "Դեր *", "Sale total": "Վաճառքի ընդհանուր գումար", "Select category": "Ընտրեք կատեգորիա",
    "Select supplier": "Ընտրեք մատակարար", "Status": "Կարգավիճակ", "Status *": "Կարգավիճակ *", "Stock status": "Պաշարի կարգավիճակ",
    "Supplier": "Մատակարար", "Supplier *": "Մատակարար *", "Username": "Օգտանուն", "Current stock": "Ընթացիկ պաշար", "Opening stock": "Սկզբնական պաշար",
    "Whole units only.": "Միայն ամբողջ միավորներ։", "Unit selling price in USD.": "Միավորի վաճառքի գինը՝ ԱՄՆ դոլարով։",
    "Category name": "Կատեգորիայի անվանումը", "Customer name": "Հաճախորդի անունը", "Phone": "Հեռախոս", "Vendor name": "Մատակարարի անվանումը",
    "Contact person": "Կոնտակտային անձ", "Warehouse name": "Պահեստի անվանումը", "Code": "Կոդ", "Location": "Տեղակայություն", "Manager": "Մենեջեր",
    "Vendor": "Մատակարար", "Warehouse": "Պահեստ", "Quantity × unit cost": "Քանակ × միավորի արժեք", "Purchase status": "Գնման կարգավիճակ",
    "Vendor / warehouse": "Մատակարար / պահեստ", "Items": "Ապրանքներ", "Purchase total": "Գնման ընդհանուր գումար", "Receiving status": "Ստացման կարգավիճակ",
    "Email": "Էլ. փոստ", "Search customers...": "Որոնել հաճախորդներ...",

    /* statuses + words */
    "Active": "Ակտիվ", "Inactive": "Ոչ ակտիվ", "Active vendors": "Ակտիվ մատակարարներ", "Allowed": "Թույլատրված", "Not permitted": "Արգելված",
    "In stock": "Առկա", "Low stock": "Վերջացող",
    "Out of stock": "Սպառված", "In transit": "Ճանապարհին", "Received": "Ստացված", "Draft": "Սևագիր", "Paid": "Վճարված",
    "Partially Paid": "Մասնակի վճարված", "Unpaid": "Չվճարված", "Pending": "Սպասվող", "Ready": "Պատրաստ է", "Delivery": "Առաքում",
    "Bank transfer": "Բանկային փոխանցում", "Card": "Քարտ", "Cash": "Կանխիկ", "Unchanged": "Անփոփոխ", "Assigned on save": "Տրվում է պահպանելիս",
    "Warehouse Worker": "Պահեստապահ", 
    "Business owner": "Բիզնեսի սեփականատեր",
    "All categories": "Բոլոր կատեգորիաները", "All roles": "Բոլոր դերերը", "All statuses": "Բոլոր կարգավիճակները", "All suppliers": "Բոլոր մատակարարները",
    "All locations active": "Բոլոր վայրերն ակտիվ են", "All products": "Բոլոր ապրանքները", 

    "units left": "ապրանքատեսակ", "Last 30 days": "Վերջին 30 օրում", "Last 7 days": "Վերջին 7 օրում",
    "This month to date": "Այս ամիս", "Purchases this month": "Այս ամսվա գնումներ",

    /* summaries + cards */
    "Across all customers": "Բոլոր հաճախորդներից", "Across your vendor network": "Ձեր մատակարարների ցանցում", "Across your warehouse network": "Ձեր պահեստների ցանցում",
    "Approved suppliers": "Հաստատված մատակարարներ", "Availability": "Հասանելիություն", "Awaiting delivery": "Սպասում է առաքման", "Catalog products": "Կատալոգի ապրանքներ",
    "Collected": "Հավաքագրված",
    "Customers shown": "Ցուցադրված հաճախորդներ", "Daily revenue ($)": "Օրական եկամուտ ($)", "Low-stock items": "Վերջացող ապրանքներ",
    "Low-stock products": "Վերջացող ապրանքներ", "Open invoices": "Բաց հաշիվներ", "Paid": "Վճարված", "Payments collected": "Հավաքագրված վճարումներ",
    "Pending payments": "Սպասվող վճարումներ", "Products in stock": "Առկա ապրանքներ", "Purchase value": "Գնումների արժեք", "Received goods": "Ստացված ապրանքներ",
    "Review inventory for replenishment": "Վերանայեք պաշարները համալրման համար", "Revenue": "Եկամուտ", "Total products": "Ընդհանուր ապրանքներ",
    "Total sales": "Ընդհանուր վաճառք", "Transactions": "Գործարքներ", "Payment report": "Վճարումների հաշվետվություն", "Inventory report": "Պաշարների հաշվետվություն",
    "Product report": "Ապրանքների հաշվետվություն", "Sales report": "Վաճառքի հաշվետվություն", "Selected month": "Ընտրված ամիս",

    /* long sentences */
    "Apply a payment to the remaining balance.": "Կիրառեք վճարում մնացորդի նկատմամբ։",
    "Business overview, team and settings": "Բիզնեսի ակնարկ, թիմ և կարգավորումներ",
    "Catalog & stock": "Կատալոգ և պաշար",
    "Changing the quantity here records a stock adjustment. A product with zero quantity is marked Out of stock.": "Քանակը փոխելը գրանցում է պաշարի ճշգրտում։ Զրոյական քանակով ապրանքը նշվում է որպես «Պաշարը սպառված է»։",
    "Choose a category.": "Ընտրեք կատեգորիա։", "Choose a supplier.": "Ընտրեք մատակարար։", "Choose a type and refine the included data.": "Ընտրեք տեսակը և ճշգրտեք ներառվող տվյալները։",
    "Create a new catalog item and set its opening stock quantity.": "Ստեղծեք նոր կատալոգային ապրանք և սահմանեք սկզբնական պաշարի քանակը։",
    "Daily operations and team management": "Օրական գործառնություններ և թիմի կառավարում",
    "Dashboard, Sales, Statistics and Reports": "Վահանակ, Վաճառքներ, Վիճակագրություն և Հաշվետվություններ",
    "Enter a product name.": "Մուտքագրեք ապրանքի անվանումը։", "Enter a quantity.": "Մուտքագրեք քանակը։", "Enter a valid price.": "Մուտքագրեք վավեր գին։",
    "Enter an amount up to the pending balance.": "Մուտքագրեք գումար՝ մինչև սպասվող մնացորդը։", "Enter a valid email address.": "Մուտքագրեք վավեր էլ. հասցե։",
    
    "Generate sales, inventory, payment and product reports for the period you need.": "Ստեղծեք վաճառքի, պաշարների, վճարումների և ապրանքների հաշվետվություններ ձեզ անհրաժեշտ ժամանակահատվածի համար։",
    "Goods purchased from vendors, receiving status and vendor payments.": "Մատակարարներից գնված ապրանքներ, ստացման կարգավիճակ և վճարումներ մատակարարներին։",
    "Inventory increases only when a purchase is received. Vendor bills are tracked separately.": "Պաշարը ավելանում է միայն գնումը ստանալիս։ Մատակարարների հաշիվները հաշվառվում են առանձին։",
    "Manage team members and control access to sales and inventory work.": "Կառավարեք թիմի անդամներին և վերահսկեք վաճառքի ու պաշարների հասանելիությունը։",
    "Managers have access to every section. Warehouse Workers see inventory work only.": "Ղեկավարները հասանելիություն ունեն բոլոր բաժիններին։ Պահեստային աշխատակիցները տեսնում են միայն պաշարների հետ կապված աշխատանքը։",
    
    "Open Purchases to see vendor bills, receiving status and purchase details.": "Տե՛ս «Գնումներ»՝ մատակարարների հաշիվները, ստացման կարգավիճակը և գնման մանրամասները տեսնելու համար։",
    "Organize your catalog. Managers can add, edit and delete categories.": "Կազմակերպեք ձեր կատալոգը։ Ղեկավարները կարող են ավելացնել, խմբագրել և ջնջել կատեգորիաները։",
    "PDF for a shareable summary. Excel for detailed rows and further analysis.": "PDF՝ կիսվելու համար նախատեսված ամփոփման համար։ Excel՝ մանրամասն տողերի և հետագա վերլուծության համար։",
    "Quantities reflect the latest recorded movements.": "Քանակները արտացոլում են վերջին գրանցված շարժումները։",
    "Required fields are marked with an asterisk.": "Պարտադիր դաշտերը նշված են աստղանիշով։",
    "Saving creates the product and records an opening stock movement. A product with zero quantity is marked Out of stock.": "Պահպանելիս ստեղծվում է ապրանքը և գրանցվում է սկզբնական պաշարի շարժում։ Զրոյական քանակով ապրանքը նշվում է որպես «Սպառված»։",
    "See Sales for full payment history": "Տե՛ս «Վաճառքներ»՝ վճարումների ամբողջ պատմության համար",
    "Select a location to view products and adjust stock quantities.": "Ընտրեք վայր՝ ապրանքները տեսնելու և պաշարի քանակները ճշգրտելու համար։",
    "Select a product to adjust its stock.": "Ընտրեք ապրանք՝ դրա պաշարը ճշգրտելու համար։",
    "Select a sale to view items, payment history and remaining balance.": "Ընտրեք վաճառք՝ ապրանքները, վճարումների պատմությունը և մնացորդը տեսնելու համար։",
    "Stock decreased when this sale was registered. Payments do not change inventory quantities.": "Պաշարը նվազել է այս վաճառքը գրանցելիս։ Վճարումները չեն փոխում պաշարների քանակները։",
    "This field is required.": "Այս դաշտը պարտադիր է։", 
    "Update catalog details and the current stock quantity.": "Թարմացրեք կատալոգի տվյալները և պաշարի ընթացիկ քանակը։",
    "Use a recognizable name and the correct category so your team can find the product quickly.": "Օգտագործեք պարզ անվանում և ճիշտ կատեգորիա, որպեսզի ձեր թիմը արագ գտնի ապրանքը։",
    "You can edit product information later from the catalog.": "Ապրանքի տվյալները կարող եք խմբագրել հետագայում՝ կատալոգից։",
    "Add, edit details and delete": "Ավելացնել, խմբագրել մանրամասները և ջնջել", "View stock, adjust quantities": "Դիտել պաշարը, ճշգրտել քանակները",
    "Manage users and permissions": "Կառավարեք օգտատերերին և թույլտվությունները",

    /* dialogs + messages built by scripts */
    "Edit user": "Խմբագրել օգտատիրոջը", "Purchase details": "Գնման մանրամասներ", "Add purchase": "Ավելացնել գնում",
    "Save a vendor purchase as a draft. No inventory is changed until the goods are received.": "Պահպանեք մատակարարից գնումը որպես սևագիր։ Պաշարը չի փոխվում մինչև ապրանքների ստացումը։",
    
    "No payments recorded yet.": "Վճարումներ դեռ չեն գրանցվել։", "Inventory access only": "Միայն պաշարների հասանելիություն",
    "View products, adjust quantities and review stock movements.": "Դիտեք ապրանքները, ճշգրտեք քանակները և վերանայեք պաշարի շարժումները։",
    "Choose two different warehouses.": "Ընտրեք երկու տարբեր պահեստ։", "Not enough stock available at source.": "Աղբյուրում բավարար պաշար չկա։",

    /* dialog placeholders */
    "Enter category name": "Մուտքագրեք կատեգորիայի անվանումը", "Enter first name": "Մուտքագրեք անունը", "Enter last name": "Մուտքագրեք ազգանունը",
    "Enter email address": "Մուտքագրեք էլ. հասցեն", "Enter phone number": "Մուտքագրեք հեռախոսահամարը", "Enter vendor name": "Մուտքագրեք մատակարարի անվանումը",
    "Enter country": "Մուտքագրեք երկիրը", "Enter warehouse name": "Մուտքագրեք պահեստի անվանումը", "Enter warehouse type": "Մուտքագրեք պահեստի տեսակը",
    "Enter volume (m³)": "Մուտքագրեք ծավալը (մ³)", "Enter quantity": "Մուտքագրեք քանակը", "Enter unit price": "Մուտքագրեք միավորի գինը",

    /* added with the database-aligned pages */
    "FIRST NAME": "ԱՆՈՒՆ",
    "LAST NAME": "ԱԶԳԱՆՈՒՆ",
    "TITLE": "ԱՆՎԱՆՈՒՄ",
    "TYPE": "ՏԵՍԱԿ",
    "VOLUME": "ԾԱՎԱԼ",
    "CREATED": "ՍՏԵՂԾՎԵԼ Է",
    "COUNTRY": "ԵՐԿԻՐ",
    "USERNAME": "ՕԳՏԱՆՈՒՆ",
    "ARTIKUL": "ԱՐՏԻԿՈՒԼ",
    "FROM": "ՈՐՏԵՂԻՑ",
    "TO": "ԴԵՊԻ ՈՒՐ",
    "PAYMENT ID": "ՎՃԱՐՄԱՆ №",
    "ADMIN": "ԱԴՄԻՆԻՍՏՐԱՏՈՐ",
    "First name": "Անուն",
    "Last name": "Ազգանուն",
    "Country": "Երկիր",
    "Type": "Տեսակ",
    "Volume": "Ծավալ",
    "Admin": "Ադմին",
    "Artikul *": "Արտիկուլ *",
    "Enter an artikul.": "Մուտքագրեք արտիկուլը։",
    "Vendor *": "Մատակարար *",
    "Select vendor": "Ընտրեք մատակարար",
    "Choose a vendor.": "Ընտրեք մատակարար։",
    "Search product name or artikul": "Որոնել ապրանքի անվանում կամ արտիկուլ",
    "Search product or artikul": "Որոնել ապրանք կամ արտիկուլ",
    "Search name or username": "Որոնել անուն կամ օգտանուն",
    "All vendors": "Բոլոր մատակարարները",
    "Price per unit ($)": "Մեկ միավորի գին ($)",
    "Quantity × price": "Քանակ × գին",
    "Product ID": "Ապրանքի ID",
    "Delivery address": "Առաքման հասցե",
    "Discount": "Զեղչ",
    "Order date": "Պատվերի ամսաթիվ",
    "Enter a number above 0.": "Մուտքագրեք 0-ից մեծ թիվ։",
    "Registered storage locations": "Գրանցված պահեստային վայրեր",
    "Registered suppliers": "Գրանցված մատակարարներ",
    "Units purchased": "Գնված ապրանքների քանակ",
    "Average purchase": "Գնումների միջին արժեք",
    "Across 4 purchases": "4 գնում",
    "Goods purchased from vendors and what they cost.": "Մատակարարներից գնված ապրանքներ և դրանց արժեքը։",
    "Purchase cost is recorded independently of the selling price.": "Գնման արժեքը գրանցվում է վաճառքի գնից առանձին։",
    "Open Purchases to see what was bought from each vendor.": "Տե՛ս «Գնումներ»՝ տեսնելու, թե ինչ է գնվել յուրաքանչյուր մատակարարից։",
    "Select Edit to update a user's details or role.": "Ընտրեք «Խմբագրել»՝ օգտատիրոջ տվյալները կամ դերը թարմացնելու համար։",
    "Products, categories, vendors and purchases": "Ապրանքներ, կատեգորիաներ, մատակարարներ և գնումներ",
    "Add and edit": "Ավելացնել և խմբագրել",
    "Sales and customers": "Վաճառքներ և հաճախորդներ",
    "Create and edit": "Ստեղծել և խմբագրել",
    "Add new": "Ավելացնել նոր",
    "Dashboard and Reports": "Վահանակ և Հաշվետվություններ",
    "Delete sales and purchases": "Ջնջել վաճառքներն ու գնումները",


    /* attributes */
    "Add specifications, product details or handling notes...": "Ավելացրեք մանրամասներ կամ գրառումներ...", "Adjustment type": "Ճշգրտման տեսակ",
    "Bank transaction reference": "Բանկային գործարքի հղում", "Business summary": "Բիզնեսի ամփոփում", "Choose a username": "Ընտրեք օգտանուն",
    "Customer summary": "Հաճախորդների ամփոփում", "Daily revenue, September 2026": "Օրական եկամուտ, Սեպտեմբեր 2026",
    "Dark theme": "Մուգ թեմա", "Enter full name": "Մուտքագրեք լրիվ անունը", "Enter product name": "Մուտքագրեք ապրանքի անվանումը",
    "Key metrics": "Հիմնական ցուցանիշներ", "Log out": "Դուրս գալ", "Main navigation": "Հիմնական նավիգացիա",
    "Open assistant": "Բացել օգնականին", "Pagination": "Էջավորում", "Purchase summary": "Գնումների ամփոփում", 
    "Sales summary": "Վաճառքների ամփոփում", "Sales trend over the last 30 days": "Վաճառքի միտումը վերջին 30 օրվա ընթացքում",
    "Search name or email": "Որոնել անուն կամ էլ. հասցե", "Search product name or SKU": "Որոնել ապրանքի անվանում կամ SKU", "Search product or SKU": "Որոնել ապրանք կամ SKU",
    "Search purchase ID or vendor...": "Որոնել գնման ID կամ մատակարար...", "Search sale ID or customer": "Որոնել վաճառքի № կամ հաճախորդ",
    "Search vendors...": "Որոնել մատակարարներ...", "Stock adjustment": "Պաշարի ճշգրտում", "Time range": "Ժամանակահատված", "Vendor summary": "Մատակարարների ամփոփում",
    "Warehouse summary": "Պահեստների ամփոփում", "Toggle theme": "Փոխել թեման", "Switch language": "Փոխել լեզուն"
  };

  /* texts with numbers, dates or separators */
  Object.assign(HY, {
    "NeoStock — Dashboard": "NeoStock — Վահանակ",
    "Monday, 21 September 2026": "Երկուշաբթի, 21 սեպտեմբերի 2026",
    "+32 this month": "+32 այս ամիս",
    "88.6% available": "88.6% հասանելի",
    "12 need attention": "Ուշադրության կարիք՝ 12",
    "+8.4% vs last month": "+8.4% նախորդ ամսից",
    "18 open invoices": "18 բաց հաշիվ",
    "Sales over time · Last 30 days": "Վաճառքները ժամանակի ընթացքում · Վերջին 30 օրում",
    "3 left": "մնաց 3",
    "6 left": "մնաց 6",
    "7 left": "մնաց 7",
    "9 left": "մնաց 9",
    "21 Sep, 10:42": "21 սեպտ, 10:42",
    "21 Sep, 09:18": "21 սեպտ, 09:18",
    "20 Sep, 16:06": "20 սեպտ, 16:06",
    "20 Sep, 14:31": "20 սեպտ, 14:31",
    "NeoStock — Add Product": "NeoStock — Ավելացնել ապրանք",
    "Opening stock · Whole units only.": "Սկզբնական պաշար · Միայն ամբողջ միավորներ։",
    "21 Sep 2026": "21 սեպտ 2026",
    "NeoStock — Categories": "NeoStock — Կատեգորիաներ",
    "10 Jan 2026": "10 հունվ 2026",
    "12 Jan 2026": "12 հունվ 2026",
    "15 Jan 2026": "15 հունվ 2026",
    "NeoStock — Customers": "NeoStock — Հաճախորդներ",
    "02 Feb 2026": "02 փետր 2026",
    "19 Mar 2026": "19 մարտ 2026",
    "07 May 2026": "07 մայիս 2026",
    "30 Jul 2026": "30 հուլիս 2026",
    "NeoStock — Edit Product": "NeoStock — Խմբագրել ապրանքը",
    "Current stock · Whole units only.": "Ընթացիկ պաշար · Միայն ամբողջ միավորներ։",
    "NeoStock — Inventory": "NeoStock — Պաշարներ",
    "1,248 products": "1,248 ապրանք",
    "42 low-stock items": "42 վերջացող ապրանք",
    "1,248 products · 42 low-stock items": "1,248 ապրանք · 42 վերջացող ապրանք",
    "12 Sep 2026": "12 սեպտ 2026",
    "02 Sep 2026": "02 սեպտ 2026",
    "28 Aug 2026": "28 օգոս 2026",
    "05 Sep 2026": "05 սեպտ 2026",
    "18 Sep 2026": "18 սեպտ 2026",
    "15 Aug 2026": "15 օգոս 2026",
    "19 Sep 2026": "19 սեպտ 2026",
    "3 units": "3 հատ",
    "1 unit": "1 հատ",
    "2 units": "2 հատ",
    "NeoStock — Products": "NeoStock — Ապրանքներ",
    "Showing 1–8 of 1,248 products": "Ցուցադրված է 1–8 1,248-ից (ապրանք)",
    "NeoStock — Purchases": "NeoStock — Գնումներ",
    "September 2026": "Սեպտեմբեր 2026",
    "20 Sep 2026": "20 սեպտ 2026",
    "NeoStock — Reports": "NeoStock — Հաշվետվություններ",
    "01 Sep 2026": "01 սեպտ 2026",
    "07 Sep 2026": "07 սեպտ 2026",
    "14 Sep 2026": "14 սեպտ 2026",
    "Sales report · Ready": "Վաճառքի հաշվետվություն · Պատրաստ է",
    "01–21 Sep 2026": "01–21 սեպտ 2026",
    "21 Sep": "21 սեպտ",
    "Generated 21 Sep at 11:30": "Ստեղծվել է 21 սեպտ, ժ. 11:30",
    "01–21 Sep 2026 · All categories · Generated 21 Sep at 11:30": "01–21 սեպտ 2026 · Բոլոր կատեգորիաները · Ստեղծվել է 21 սեպտ, ժ. 11:30",
    "21 Sep, 11:30": "21 սեպտ, 11:30",
    "As of 20 Sep 2026": "20 սեպտ 2026-ի դրությամբ",
    "20 Sep, 17:00": "20 սեպտ, 17:00",
    "01–20 Sep 2026": "01–20 սեպտ 2026",
    "20 Sep, 16:40": "20 սեպտ, 16:40",
    "01–31 Aug 2026": "01–31 օգոս 2026",
    "01 Sep, 09:10": "01 սեպտ, 09:10",
    "Sale SL-10481": "Վաճառք SL-10481",
    "21 Sep 2026, 09:18": "21 սեպտ 2026, 09:18",
    "Anna Poghosyan · 21 Sep 2026, 09:18": "Anna Poghosyan · 21 սեպտ 2026, 09:18",
    "2 recorded payments": "2 գրանցված վճարում",
    "$100.00 collected to date": "$100.00 հավաքագրված է մինչ օրս",
    "2 recorded payments · $100.00 collected to date": "2 գրանցված վճարում · $100.00 հավաքագրված է մինչ օրս",
    "21 Sep, 11:05": "21 սեպտ, 11:05",
    "NeoStock — Sales": "NeoStock — Վաճառքներ",
    "93.3% of total sales": "ընդհանուր վաճառքի 93.3%",
    "20 Sep, 12:05": "20 սեպտ, 12:05",
    "19 Sep, 15:48": "19 սեպտ, 15:48",
    "19 Sep, 11:20": "19 սեպտ, 11:20",
    "Showing 1–8 of 486 transactions": "Ցուցադրված է 1–8 486-ից (գործարք)",
    "NeoStock — Statistics": "NeoStock — Վիճակագրություն",
    "Average sale $380.49": "Միջին արժեք $380.49",
    "93.3% collection rate": "հավաքագրման մակարդակ 93.3%",
    "Daily revenue ($) · September 2026": "Օրական եկամուտ ($) · Սեպտեմբեր 2026",
    "01 Sep": "01 սեպտ",
    "07 Sep": "07 սեպտ",
    "14 Sep": "14 սեպտ",
    "NeoStock — Users": "NeoStock — Օգտատերեր",
    "4 users": "4 օգտատեր",
    "First name *": "Անուն *",
    "Last name *": "Ազգանուն *",
    "Username *": "Օգտանուն *",
    "Inventory · View stock, adjust quantities": "Պաշարներ · Դիտել պաշարը, ճշգրտել քանակները",
    "Products, categories, vendors and purchases · Add and edit": "Ապրանքներ, կատեգորիաներ, մատակարարներ և գնումներ · Ավելացնել և խմբագրել",
    "Sales and customers · Create and edit": "Վաճառքներ և հաճախորդներ · Ստեղծել և խմբագրել",
    "Warehouses · View": "Պահեստներ · Դիտել",
    "Warehouses · Add new": "Պահեստներ · Ավելացնել նոր",
    "Users & Roles · Manage users and permissions": "Օգտատերեր և դերեր · Կառավարեք օգտատերերին և թույլտվությունները",
    "NeoStock — Vendors": "NeoStock — Մատակարարներ",
    "11 Jan 2026": "11 հունվ 2026",
    "25 Feb 2026": "25 փետր 2026",
    "09 Apr 2026": "09 ապր 2026",
    "NeoStock — Warehouses": "NeoStock — Պահեստներ",
    "14 Jan 2026": "14 հունվ 2026",
    "03 Mar 2026": "03 մարտ 2026",
    "22 Jun 2026": "22 հունիս 2026"
  });

  /* messages built by scripts: {name} is filled in by t() */
  Object.assign(HY, {
    "{n} unit": "{n} հատ", "{n} units": "{n} հատ", "{n} user": "{n} օգտատեր", "{n} users": "{n} օգտատեր",
    "{n} recorded payment": "{n} գրանցված վճարում", "{n} recorded payments": "{n} գրանցված վճարում",
    "{sum} collected to date": "{sum} հավաքագրված է մինչ օրս",
    "Sale {id}": "Վաճառք {id}", "21 Sep, {time}": "21 սեպտ, {time}",
    "Purchase {id} added.": "Գնում {id} ավելացվեց։", "Purchase {id} deleted.": "Գնում {id} ջնջվեց։", "Sale {id} deleted.": "Վաճառք {id} ջնջվեց։",
    "Payment of {sum} recorded.": "{sum} վճարումը գրանցվեց։", "Invoice for {id} is ready (prototype).": "{id} հաշիվ-ապրանքագիրը պատրաստ է (նախատիպ)։",
    "Amount paid: {paid} · Balance: {left}. The sale will be marked {status} after you save this payment.":
      "Վճարված գումար՝ {paid} · Մնացորդ՝ {left}։ Վճարումը պահպանելուց հետո վաճառքը կնշվի որպես «{status}»։",
    "Adds {qty} to {from}; total stock increases.": "Ավելացվում է {qty} ({from}). ընդհանուր պաշարը ավելանում է։",
    "Sets {from} to {qty}.": "{from}-ում սահմանվում է {qty}։",
    "Removes {qty} from {from}; total stock decreases.": "Հանվում է {qty} ({from}). ընդհանուր պաշարը նվազում է։",
    "Moves {qty} to {to}; total stock is unchanged.": "Տեղափոխվում է {qty} դեպի {to}. ընդհանուր պաշարը չի փոխվում։"
  });

  /* one row per record type: English, Armenian, "the …", object form (people differ) */
  [["category", "կատեգորիա", "կատեգորիան", "կատեգորիան"], ["customer", "հաճախորդ", "հաճախորդը", "հաճախորդին"],
   ["vendor", "մատակարար", "մատակարարը", "մատակարարին"], ["warehouse", "պահեստ", "պահեստը", "պահեստը"],
   ["purchase", "գնում", "գնումը", "գնումը"], ["product", "ապրանք", "ապրանքը", "ապրանքը"], ["sale", "վաճառք", "վաճառքը", "վաճառքը"],
   ["user", "օգտատեր", "օգտատերը", "օգտատիրոջը"], ["report", "հաշվետվություն", "հաշվետվությունը", "հաշվետվությունը"]
  ].forEach(function (r) {
    var en = r[0], En = en.charAt(0).toUpperCase() + en.slice(1), Hy = r[1].charAt(0).toUpperCase() + r[1].slice(1);
    HY["Add " + en] = HY["Add " + en] || "Ավելացնել " + r[1];
    HY["Edit " + en] = HY["Edit " + en] || "Խմբագրել " + r[2];
    HY["Save " + en] = HY["Save " + en] || "Պահպանել " + r[2];
    HY["Delete " + en] = HY["Delete " + en] || "Ջնջել " + r[3];
    HY["Delete " + en + "?"] = "Ջնջե՞լ " + r[3];
    HY["Are you sure you want to delete this " + en + " ({name})? This cannot be undone."] =
      "Վստա՞հ եք, որ ցանկանում եք ջնջել այս " + r[3] + " ({name})։ Այս գործողությունը հնարավոր չէ չեղարկել։";
    [["added", "ավելացվեց"], ["updated", "թարմացվեց"], ["deleted", "ջնջվեց"]].forEach(function (v) {
      HY[En + " “{name}” " + v[0] + "."] = Hy + " «{name}» " + v[1] + "։";
    });
  });

  var lang = "en";
  try { lang = localStorage.getItem("neo-lang") || "en"; } catch (e) {}

  /* English text -> Armenian text; a trailing " *" marks a required field */
  function tr(key) {
    if (HY.hasOwnProperty(key)) return HY[key];
    if (key.slice(-2) === " *") return tr(key.slice(0, -2)) + " *";
    return key;
  }

  /* for scripts: t("Sale {id} deleted.", { id: id }) */
  window.t = function (key, values) {
    var out = lang === "hy" ? tr(key) : key;
    Object.keys(values || {}).forEach(function (k) {
      var v = String(values[k]);
      out = out.split("{" + k + "}").join(lang === "hy" ? tr(v) : v);
    });
    return out;
  };

  var ATTRS = ["placeholder", "aria-label", "title", "alt"];

  /* The English original of an element's text. Scripts that compare or copy translated text use this. */
  window.enText = function (el) {
    return Array.prototype.map.call(el.childNodes, function (n) { return n.en || n.textContent; }).join("").trim();
  };

  /* translate all text and attributes inside `root` */
  function translate(root) {
    /* an <option> without a value uses its text as the value: pin the English one first */
    var opts = root.tagName === "OPTION" ? [root] : Array.prototype.slice.call(root.querySelectorAll ? root.querySelectorAll("option") : []);
    opts.forEach(function (o) { if (!o.hasAttribute("value")) o.setAttribute("value", o.textContent.trim()); });
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), node, nodes = [];
    while ((node = walker.nextNode())) {
      if (!node.parentElement.closest("script,style,textarea,[data-no-i18n]")) nodes.push(node);
    }
    nodes.forEach(function (n) {
      var text = n.nodeValue.trim();
      if (!text) return;
      var out = tr(text);
      if (out === text) return;
      n.en = n.nodeValue.replace(/^\s+|\s+$/g, "");
      n.nodeValue = n.nodeValue.replace(text, function () { return out; });
    });
    var els = root.querySelectorAll ? Array.prototype.slice.call(root.querySelectorAll("[placeholder],[aria-label],[title],[alt]")) : [];
    els.forEach(function (el) {
      ATTRS.forEach(function (a) { if (el.getAttribute(a)) el.setAttribute(a, tr(el.getAttribute(a))); });
    });
  }

  /* language button: shows the language you will switch TO */
  function addButton() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lang-btn";
    btn.setAttribute("data-no-i18n", "");
    btn.setAttribute("aria-label", "Switch language");
    btn.innerHTML = icon("globe") +
      (lang === "hy" ? "ՀԱՅ" : "EN");
    btn.addEventListener("click", function () {
      try { localStorage.setItem("neo-lang", lang === "hy" ? "en" : "hy"); } catch (e) {}
      location.reload();
    });
    document.querySelector(".theme-toggle").after(btn);
  }

  function start() {
    addButton();
    document.documentElement.setAttribute("lang", lang);
    if (lang !== "hy") return;
    document.title = tr(document.title);
    translate(document.body);
    /* text added later by scripts (dialogs, toasts, forms) */
    new MutationObserver(function (list) {
      list.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { translate(n.nodeType === 1 ? n : n.parentNode); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  document.addEventListener("DOMContentLoaded", start);
})();
