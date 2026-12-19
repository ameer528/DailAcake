DIAL A CAKE WEBSITE
===================

Files:
- index.html       Main website
- styles.css       Responsive styling
- app.js           Product filtering, cart and WhatsApp checkout
- products.js      Product catalogue and prices
- config.js        Business name and WhatsApp number
- vercel.json      Vercel deployment configuration
- assets/          Product thumbnail crops taken from the supplied catalogue screenshots

IMPORTANT BEFORE PUBLISHING
1. Open config.js.
2. Set whatsappNumber to the business WhatsApp number in international format, digits only.
   Example format for Nigeria: 2348012345678
3. Save, upload the complete folder contents to GitHub, and import the repository into Vercel.

The checkout creates a WhatsApp message containing the selected products, quantities and subtotal.
Delivery fee and final availability are confirmed by the business on WhatsApp.
